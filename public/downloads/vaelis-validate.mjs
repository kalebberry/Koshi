#!/usr/bin/env node
/*!
 * Vaelis Markup Validator (vaelis-validate.mjs) — Vaelis Core v0.3.0
 *
 * MIT License
 *
 * Copyright (c) 2026 Sourumeiji
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
/**
 * scripts/validate-markup.mjs
 *
 * Optional, zero-dependency, standalone development-time markup validator for Vaelis consumers.
 * Can be run directly via `node validate-markup.mjs <file-or-dir>` without installing
 * any npm packages or the Vaelis website build environment.
 *
 * Uses a lightweight state-machine HTML tokenizer + DOM parent-stack parser and CSS string/comment
 * stripper to perform deterministic Vaelis contract checks while avoiding false positives on
 * Astro frontmatter, JSX/TSX, Vue, Svelte, Mustache/ERB/Liquid templates, external stylesheets,
 * native CSS overrides, and intentional layout exceptions.
 *
 * Usage:
 *   node validate-markup.mjs <file-or-directory> [--json] [--strict]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const VOID_ELEMENTS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
  'link', 'meta', 'param', 'source', 'track', 'wbr',
]);

// HTML optional-close sibling pairs (opening tag auto-closes an immediately open matching sibling)
const AUTO_CLOSE_SIBLINGS = {
  li: new Set(['li']),
  p: new Set(['p']),
  dt: new Set(['dt', 'dd']),
  dd: new Set(['dt', 'dd']),
  tr: new Set(['tr']),
  td: new Set(['td', 'th']),
  th: new Set(['td', 'th']),
  option: new Set(['option']),
};

const KNOWN_VL_ATTRS = new Set([
  'vl-cols',
  'vl-col-span',
  'vl-row-span',
  'vl-offset',
  'vl-order',
  'vl-grow',
  'vl-subgrid',
  'vl-collapse',
  'vl-ratio',
  'vl-debug',
]);

const ALIAS_SUGGESTIONS = {
  'vl-span': 'vl-col-span',
  'vl-width': 'vl-col-span',
  'vl-columns': 'vl-cols',
  'vl-col': 'vl-col-span',
  'vl-row': 'vl-row-span',
  'vl-flex-col': 'vl-col-span (inside .vl-flex-grid)',
  'vl-container': 'class="vl-container" with container-type="narrow|wide|full-bleed"',
  'vl-gap': 'class="vl-gap-0|2|4|6|8" or style="--vl-gutter: ..."',
  'vl-align': 'native CSS align-items / align-self',
};

const VALID_SETS = {
  'vl-cols': new Set(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '16', 'custom']),
  'vl-col-span': new Set(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', 'custom']),
  'vl-row-span': new Set(['1', '2', '3', '4', '5', '6', 'custom']),
  'vl-offset': new Set(['1', '2', '3', '4', '5', '6', 'custom']),
  'vl-order': new Set(['-4', '-3', '-2', '-1', '0', '1', '2', '3', '4']),
  'vl-grow': new Set(['0', '1', '2', '3']),
  'vl-subgrid': new Set(['', 'rows', 'cols', 'both']),
  'vl-collapse': new Set(['sm', 'md', 'lg', 'none']),
  'vl-ratio': new Set(['16/9', '4/3', '1/1', 'square', '3/4', 'golden', 'silver']),
  'container-type': new Set(['narrow', 'wide', 'full-bleed']),
};

function isDynamicValue(raw) {
  if (raw == null) return false;
  const v = raw.trim();
  return (
    /\{\{[\s\S]*\}\}/.test(v) ||
    /\$\{[\s\S]*\}/.test(v) ||
    /^\{[\s\S]*\}$/.test(v) ||
    /<%[\s\S]*%>/.test(v) ||
    /\{%[\s\S]*%\}/.test(v)
  );
}

function isCssExpressionValue(raw) {
  if (!raw) return false;
  return /^(var|calc|min|max|clamp)\s*\(/i.test(raw.trim());
}

/**
 * Strip CSS comments and quoted strings while preserving line breaks so line numbers stay accurate.
 */
function stripCssCommentsAndStrings(cssText) {
  let out = '';
  let i = 0;
  const len = cssText.length;
  while (i < len) {
    const ch = cssText[i];
    if (ch === '/' && cssText[i + 1] === '*') {
      const end = cssText.indexOf('*/', i + 2);
      const slice = end === -1 ? cssText.slice(i) : cssText.slice(i, end + 2);
      out += slice.replace(/[^\n]/g, ' ');
      i = end === -1 ? len : end + 2;
      continue;
    }
    if (ch === '"' || ch === "'") {
      const q = ch;
      let j = i + 1;
      while (j < len) {
        if (cssText[j] === '\\') {
          j += 2;
          continue;
        }
        if (cssText[j] === q) {
          j++;
          break;
        }
        j++;
      }
      const slice = cssText.slice(i, j);
      out += slice.replace(/[^\n]/g, ' ');
      i = j;
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

function parseInlineStyle(styleStr) {
  const map = new Map();
  if (!styleStr || isDynamicValue(styleStr)) return map;
  const stripped = stripCssCommentsAndStrings(styleStr);
  let current = '';
  let depth = 0;
  const parts = [];
  for (let i = 0; i < stripped.length; i++) {
    const ch = stripped[i];
    if (ch === '(') {
      depth++;
      current += ch;
    } else if (ch === ')') {
      depth = Math.max(0, depth - 1);
      current += ch;
    } else if (ch === ';' && depth === 0) {
      parts.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) parts.push(current);

  for (const part of parts) {
    const idx = part.indexOf(':');
    if (idx === -1) continue;
    const prop = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (prop) map.set(prop.toLowerCase(), val);
  }
  return map;
}

function tokenizeHtml(source, filename = '') {
  const tokens = [];
  const len = source.length;
  let i = 0;
  let line = 1;
  let col = 1;

  function advance(count = 1) {
    for (let k = 0; k < count && i < len; k++) {
      if (source[i] === '\n') {
        line++;
        col = 1;
      } else {
        col++;
      }
      i++;
    }
  }

  // Skip leading Astro frontmatter (`--- ... ---`) while preserving exact line numbers
  if ((filename.endsWith('.astro') || /^---\r?\n/.test(source)) && /^---\r?\n/.test(source)) {
    const fmEnd = source.indexOf('\n---', 3);
    if (fmEnd !== -1) {
      const afterDash = source.indexOf('\n', fmEnd + 4);
      advance(afterDash === -1 ? len : afterDash + 1);
    }
  }

  while (i < len) {
    if (source[i] !== '<') {
      advance();
      continue;
    }

    if (source.startsWith('<!--', i)) {
      const end = source.indexOf('-->', i + 4);
      advance(end === -1 ? len - i : end + 3 - i);
      continue;
    }

    if (source[i + 1] === '!' || source[i + 1] === '?' || source[i + 1] === '%') {
      const end = source.indexOf('>', i + 2);
      advance(end === -1 ? len - i : end + 1 - i);
      continue;
    }

    const tagLine = line;
    const tagCol = col;
    advance(); // '<'

    if (source[i] === '/') {
      advance();
      const nameStart = i;
      while (i < len && /[A-Za-z0-9:_-]/.test(source[i])) advance();
      const tagName = source.slice(nameStart, i).toLowerCase();
      while (i < len && source[i] !== '>') advance();
      if (i < len && source[i] === '>') advance();
      if (tagName) tokens.push({ type: 'end', tagName, line: tagLine, col: tagCol });
      continue;
    }

    if (!/[A-Za-z]/.test(source[i] || '')) {
      continue;
    }
    const nameStart = i;
    while (i < len && /[A-Za-z0-9:_-]/.test(source[i])) advance();
    const tagName = source.slice(nameStart, i).toLowerCase();
    const attrs = [];
    let selfClosing = false;

    while (i < len) {
      while (i < len && /\s/.test(source[i])) advance();
      if (i >= len) break;
      if (source[i] === '>') {
        advance();
        break;
      }
      if (source[i] === '/' && source[i + 1] === '>') {
        selfClosing = true;
        advance(2);
        break;
      }

      // Skip JSX/Astro/Svelte spread attributes `{...props}` or shorthand `{var}`
      if (source[i] === '{') {
        let braceDepth = 1;
        advance();
        while (i < len && braceDepth > 0) {
          if (source[i] === '{') braceDepth++;
          else if (source[i] === '}') braceDepth--;
          advance();
        }
        continue;
      }

      const attrLine = line;
      const attrCol = col;
      const aStart = i;
      while (i < len && !/[\s=/>]/.test(source[i])) advance();
      const rawName = source.slice(aStart, i);
      if (!rawName) {
        advance();
        continue;
      }

      while (i < len && /\s/.test(source[i])) advance();
      let value = null;
      let isExpr = false;
      if (source[i] === '=') {
        advance();
        while (i < len && /\s/.test(source[i])) advance();
        if (source[i] === '"' || source[i] === "'") {
          const q = source[i];
          advance();
          const vStart = i;
          while (i < len && source[i] !== q) advance();
          value = source.slice(vStart, i);
          if (source[i] === q) advance();
        } else if (source[i] === '{') {
          isExpr = true;
          const vStart = i;
          let braceDepth = 1;
          advance();
          while (i < len && braceDepth > 0) {
            if (source[i] === '"' || source[i] === "'" || source[i] === '`') {
              const sq = source[i];
              advance();
              while (i < len && source[i] !== sq) {
                if (source[i] === '\\') advance();
                advance();
              }
              if (i < len) advance();
              continue;
            }
            if (source[i] === '{') braceDepth++;
            else if (source[i] === '}') braceDepth--;
            advance();
          }
          value = source.slice(vStart, i);
        } else {
          const vStart = i;
          while (i < len && !/[\s>]/.test(source[i])) advance();
          value = source.slice(vStart, i);
        }
      }

      attrs.push({
        rawName,
        name: rawName.toLowerCase(),
        value,
        isExpr,
        line: attrLine,
        col: attrCol,
      });
    }

    tokens.push({
      type: 'start',
      tagName,
      attrs,
      selfClosing: selfClosing || VOID_ELEMENTS.has(tagName),
      line: tagLine,
      col: tagCol,
    });

    if (!selfClosing && (tagName === 'style' || tagName === 'script')) {
      const contentLine = line;
      const contentCol = col;
      const contentStart = i;
      const closeRe = new RegExp(`</${tagName}\\s*>`, 'i');
      const rest = source.slice(i);
      const match = closeRe.exec(rest);
      const contentEnd = match ? i + match.index : len;
      const text = source.slice(contentStart, contentEnd);
      advance(contentEnd - i);
      if (tagName === 'style') {
        tokens.push({ type: 'style-text', text, line: contentLine, col: contentCol });
      }
      if (match) {
        advance(match[0].length);
        tokens.push({ type: 'end', tagName, line, col });
      }
    }
  }

  return tokens;
}

/**
 * Validate a single HTML/template string and return structured diagnostics.
 */
export function validateMarkup(source, filename = '<input>') {
  const diagnostics = [];
  const tokens = tokenizeHtml(source, filename);
  const stack = [];

  function push(severity, rule, line, col, message, suggestion = null) {
    diagnostics.push({
      file: filename,
      line,
      col,
      severity,
      rule,
      message,
      ...(suggestion ? { suggestion } : {}),
    });
  }

  for (const tok of tokens) {
    if (tok.type === 'style-text') {
      const cleanStyle = stripCssCommentsAndStrings(tok.text);
      const lines = cleanStyle.split(/\r?\n/);
      lines.forEach((ln, idx) => {
        if (/\bgrid-row\s*:\s*subgrid\b/i.test(ln)) {
          push(
            'error',
            'invalid-subgrid-css',
            tok.line + idx,
            1,
            'Invalid CSS declaration "grid-row: subgrid".',
            'Use "grid-template-rows: subgrid" (or the attribute vl-subgrid="rows").'
          );
        }
      });
      continue;
    }

    if (tok.type === 'end') {
      for (let idx = stack.length - 1; idx >= 0; idx--) {
        if (stack[idx].tagName === tok.tagName) {
          stack.splice(idx);
          break;
        }
      }
      continue;
    }

    // Handle HTML optional closing tags (e.g., <li>A<li>B, <p>A<p>B, <dt>A<dd>B)
    const closable = AUTO_CLOSE_SIBLINGS[tok.tagName];
    if (closable && stack.length > 0 && closable.has(stack[stack.length - 1].tagName)) {
      stack.pop();
    }

    const attrMap = new Map();
    for (const a of tok.attrs) {
      attrMap.set(a.name, a);
    }

    // Support both HTML `class` and JSX `className`
    const classAttr = attrMap.get('class') || attrMap.get('classname');
    const hasDynamicClass = Boolean(
      classAttr && (classAttr.isExpr || isDynamicValue(classAttr.value)) ||
      attrMap.has(':class') ||
      attrMap.has('v-bind:class')
    );
    const classes = new Set(
      classAttr && classAttr.value && !classAttr.isExpr && !isDynamicValue(classAttr.value)
        ? classAttr.value.trim().split(/\s+/).filter(Boolean)
        : []
    );

    const styleAttr = attrMap.get('style');
    const hasDynamicStyle = Boolean(
      (styleAttr && (styleAttr.isExpr || isDynamicValue(styleAttr.value))) ||
      attrMap.has(':style') ||
      attrMap.has('v-bind:style')
    );
    const inlineStyle = hasDynamicStyle ? new Map() : parseInlineStyle(styleAttr?.value);
    const parent = stack.length > 0 ? stack[stack.length - 1] : null;
    const isGrid = classes.has('vl-grid');
    const isFlexGrid = classes.has('vl-flex-grid');
    const isContainer = classes.has('vl-container');
    const allowImplicit = attrMap.has('data-vl-allow-implicit') || parent?.allowImplicit;

    // Detect explicit native CSS placement overrides in inline style
    const hasNativeColOverride =
      inlineStyle.has('grid-column') ||
      inlineStyle.has('grid-column-start') ||
      inlineStyle.has('grid-column-end');
    const hasNativeTrackOverride = inlineStyle.has('grid-template-columns');

    // Check invalid CSS in inline style (stripping comments/strings first)
    if (styleAttr && styleAttr.value && !hasDynamicStyle) {
      const cleanInline = stripCssCommentsAndStrings(styleAttr.value);
      if (/\bgrid-row\s*:\s*subgrid\b/i.test(cleanInline)) {
        push(
          'error',
          'invalid-subgrid-css',
          styleAttr.line,
          styleAttr.col,
          'Invalid inline CSS "grid-row: subgrid".',
          'Use "grid-template-rows: subgrid" or vl-subgrid="rows".'
        );
      }
    }

    // Track whether this element has a dynamic vl-cols binding (so we never falsely infer 12 tracks)
    let elementHasDynamicCols = false;

    // 1. Validate every attribute on this element
    for (const attr of tok.attrs) {
      // Framework directive bindings: Vue (:attr, v-bind:attr), Svelte (bind:attr, class:x, style:--vl-offset), events (@, on:)
      if (/^(:|v-bind:|bind:|@|on:|class:|style:)/.test(attr.rawName)) {
        if (attr.rawName.startsWith('style:--vl-')) {
          push('info', 'dynamic-custom-property-expression', attr.line, attr.col, `Svelte style directive "${attr.rawName}" is statically unverifiable.`);
          if (attr.rawName === 'style:--vl-cols') elementHasDynamicCols = true;
          continue;
        }
        const stripped = attr.rawName.replace(/^(:|v-bind:|bind:)/, '').toLowerCase();
        if (stripped.startsWith('vl-')) {
          if (!KNOWN_VL_ATTRS.has(stripped)) {
            push(
              'error',
              'unknown-vl-attribute',
              attr.line,
              attr.col,
              `Unknown bound Vaelis attribute "${attr.rawName}".`,
              ALIAS_SUGGESTIONS[stripped] ? `Did you mean ${ALIAS_SUGGESTIONS[stripped]}?` : 'Use only documented vl-* attributes.'
            );
          } else {
            if (stripped === 'vl-cols') elementHasDynamicCols = true;
            push('info', 'dynamic-attribute-value', attr.line, attr.col, `Dynamic binding on "${attr.rawName}" cannot be statically range-checked.`);
          }
        }
        continue;
      }

      if (attr.name.startsWith('vl-') && !KNOWN_VL_ATTRS.has(attr.name)) {
        push(
          'error',
          'unknown-vl-attribute',
          attr.line,
          attr.col,
          `Unknown Vaelis attribute "${attr.rawName}".`,
          ALIAS_SUGGESTIONS[attr.name] ? `Did you mean ${ALIAS_SUGGESTIONS[attr.name]}?` : 'Check Vaelis API contracts for supported vl-* attributes.'
        );
        continue;
      }

      if (KNOWN_VL_ATTRS.has(attr.name) || (attr.name === 'container-type' && isContainer)) {
        if (attr.isExpr || isDynamicValue(attr.value)) {
          if (attr.name === 'vl-cols') elementHasDynamicCols = true;
          push('info', 'dynamic-attribute-value', attr.line, attr.col, `Dynamic expression in ${attr.name}="${attr.value}" cannot be statically validated.`);
          continue;
        }
      }

      if (attr.name === 'vl-debug') continue;

      if (attr.name === 'container-type' && isContainer) {
        const val = (attr.value ?? '').trim();
        if (!VALID_SETS['container-type'].has(val)) {
          push(
            'error',
            'invalid-attribute-value',
            attr.line,
            attr.col,
            `Unsupported container-type="${val}" on .vl-container.`,
            'Use "narrow", "wide", or "full-bleed" (or omit for default).'
          );
        }
        continue;
      }

      if (VALID_SETS[attr.name]) {
        const val = (attr.value ?? '').trim();
        if (!VALID_SETS[attr.name].has(val)) {
          if (attr.name === 'vl-cols' && /^\d+$/.test(val) && Number(val) >= 1) {
            push(
              'warning',
              'unbounded-vl-cols-literal',
              attr.line,
              attr.col,
              `vl-cols="${val}" relies on CSS Values Level 5 typed attr() and is not covered by baseline Core selectors (1..12, 16).`,
              `Use vl-cols="custom" with style="--vl-cols: ${val};" for cross-browser support.`
            );
          } else {
            const allowed = Array.from(VALID_SETS[attr.name]).filter((x) => x !== '').join(', ');
            push(
              'error',
              'invalid-attribute-value',
              attr.line,
              attr.col,
              `Unsupported value ${attr.name}="${val}".`,
              `Allowed values: ${allowed || '(boolean)'}.`
            );
          }
        }
      }
    }

    // 2. Check missing or invalid custom properties for "custom" attributes
    const customChecks = [
      { attr: 'vl-cols', prop: '--vl-cols', min: 1 },
      { attr: 'vl-col-span', prop: '--vl-col-span', min: 1 },
      { attr: 'vl-row-span', prop: '--vl-row-span', min: 1 },
      { attr: 'vl-offset', prop: '--vl-offset', min: 0 },
    ];
    for (const chk of customChecks) {
      const a = attrMap.get(chk.attr);
      const hasSvelteStyleDirective = tok.attrs.some((x) => x.rawName === `style:${chk.prop}`);
      if (a && a.value === 'custom' && !hasDynamicStyle && !hasSvelteStyleDirective) {
        if (!inlineStyle.has(chk.prop)) {
          // If an element has custom CSS classes, the custom property may be supplied by an external stylesheet
          const hasNonVaelisClass = Array.from(classes).some((c) => !c.startsWith('vl-')) || hasDynamicClass;
          push(
            hasNonVaelisClass ? 'info' : 'warning',
            'missing-custom-property',
            a.line,
            a.col,
            hasNonVaelisClass
              ? `${chk.attr}="custom" has no inline "${chk.prop}" (may be supplied by external stylesheet class).`
              : `${chk.attr}="custom" has no inline "${chk.prop}" declaration.`,
            `Add style="${chk.prop}: <integer>;" or ensure a stylesheet rule defines ${chk.prop}.`
          );
        }
      }
      if (inlineStyle.has(chk.prop)) {
        const rawPropVal = inlineStyle.get(chk.prop);
        if (isDynamicValue(rawPropVal) || isCssExpressionValue(rawPropVal)) {
          if (chk.prop === '--vl-cols') elementHasDynamicCols = true;
          push(
            'info',
            'dynamic-custom-property-expression',
            styleAttr.line,
            styleAttr.col,
            `CSS expression "${chk.prop}: ${rawPropVal}" is statically unverifiable.`
          );
        } else {
          const num = Number(rawPropVal);
          if (!Number.isInteger(num) || num < chk.min) {
            push(
              'error',
              'invalid-custom-property-value',
              styleAttr.line,
              styleAttr.col,
              `Invalid ${chk.prop}: "${rawPropVal}" (expected integer >= ${chk.min}).`,
              `Provide an integer >= ${chk.min} for ${chk.prop}.`
            );
          }
        }
      }
    }

    // 3. Incompatible layout & attribute combinations
    if (parent?.isFlexGrid) {
      for (const gridOnly of ['vl-offset', 'vl-row-span', 'vl-subgrid']) {
        const bad = attrMap.get(gridOnly);
        if (bad) {
          push(
            'error',
            'incompatible-flex-child-attribute',
            bad.line,
            bad.col,
            `Attribute "${gridOnly}" has no effect on a direct child of .vl-flex-grid.`,
            'Use .vl-grid for track offsets, row spans, and subgrid.'
          );
        }
      }
      const spanAttr = attrMap.get('vl-col-span');
      if (spanAttr && spanAttr.value === 'custom') {
        push(
          'warning',
          'flex-custom-span-fallthrough',
          spanAttr.line,
          spanAttr.col,
          'vl-col-span="custom" inside .vl-flex-grid falls through to flex-grow: 1 (Decision D-1).',
          'Use numeric vl-col-span="1..12" or native CSS flex-basis inside .vl-flex-grid.'
        );
      }
    }

    if (parent?.isGrid) {
      const growAttr = attrMap.get('vl-grow');
      if (growAttr) {
        push(
          'warning',
          'incompatible-grid-child-attribute',
          growAttr.line,
          growAttr.col,
          'Attribute "vl-grow" only applies inside .vl-flex-grid and is ignored by CSS Grid.',
          'Remove vl-grow or switch parent to .vl-flex-grid.'
        );
      }
    }

    // 4. Contextual placement & unintended implicit tracks inside known N-track .vl-grid
    let resolvedOffset = null;
    const offAttr = attrMap.get('vl-offset');
    if (offAttr && !offAttr.isExpr && !isDynamicValue(offAttr.value)) {
      if (/^[1-6]$/.test(offAttr.value || '')) {
        resolvedOffset = Number(offAttr.value);
      } else if (offAttr.value === 'custom' && inlineStyle.has('--vl-offset')) {
        const rawOff = inlineStyle.get('--vl-offset');
        if (!isCssExpressionValue(rawOff)) {
          const n = Number(rawOff);
          if (Number.isInteger(n) && n >= 0) resolvedOffset = n;
        }
      }
    }

    let resolvedSpan = null;
    const spanAttr = attrMap.get('vl-col-span');
    if (spanAttr && !spanAttr.isExpr && !isDynamicValue(spanAttr.value)) {
      if (/^\d+$/.test(spanAttr.value || '')) {
        resolvedSpan = Number(spanAttr.value);
      } else if (spanAttr.value === 'custom' && inlineStyle.has('--vl-col-span')) {
        const rawSpan = inlineStyle.get('--vl-col-span');
        if (!isCssExpressionValue(rawSpan)) {
          const n = Number(rawSpan);
          if (Number.isInteger(n) && n >= 1) resolvedSpan = n;
        }
      }
    } else if (inlineStyle.has('--vl-col-span')) {
      const rawSpan = inlineStyle.get('--vl-col-span');
      if (!isCssExpressionValue(rawSpan)) {
        const n = Number(rawSpan);
        if (Number.isInteger(n) && n >= 1) resolvedSpan = n;
      }
    }

    if (parent?.isGrid && !parent.hasNativeTrackOverride && !hasNativeColOverride) {
      // Only infer implicit 12-track grid when parent has NO explicit/dynamic vl-cols attribute
      if (!parent.hasExplicitColsAttr && parent.declaredCols === null && spanAttr) {
        parent.declaredCols = 12;
      }
      const trackCount = parent.declaredCols;
      const effectiveSpan = resolvedSpan ?? 1;

      if (trackCount !== null && !allowImplicit) {
        if (resolvedOffset !== null && resolvedOffset + effectiveSpan > trackCount) {
          push(
            'warning',
            'potential-implicit-tracks',
            tok.line,
            tok.col,
            `Placement offset (${resolvedOffset}) + span (${effectiveSpan}) = ${resolvedOffset + effectiveSpan} exceeds declared ${trackCount}-track grid and may create unintended implicit tracks.`,
            `Reduce offset/span so offset + span <= ${trackCount}, increase vl-cols, or add data-vl-allow-implicit if intentional.`
          );
        } else if (resolvedOffset === null && resolvedSpan !== null && resolvedSpan > trackCount) {
          push(
            'warning',
            'potential-implicit-tracks',
            tok.line,
            tok.col,
            `Span (${resolvedSpan}) exceeds declared ${trackCount}-track grid and may create unintended implicit tracks.`,
            `Use span <= ${trackCount}, increase vl-cols, or add data-vl-allow-implicit if intentional.`
          );
        }
      }

      if (resolvedOffset !== null) {
        const prev = parent.lastExplicitChild;
        if (prev && prev.offset !== null && resolvedOffset < prev.offset + prev.span && resolvedOffset >= prev.offset) {
          push(
            'info',
            'explicit-placement-overlap-or-wrap',
            tok.line,
            tok.col,
            `Sibling offset (${resolvedOffset}) is less than previous explicit item end (${prev.offset} + ${prev.span} = ${prev.offset + prev.span}); item will wrap to a new row unless intentionally overlapping on the same grid-row.`
          );
        }
        parent.lastExplicitChild = { offset: resolvedOffset, span: effectiveSpan };
      } else {
        parent.lastExplicitChild = null;
      }
    }

    if (!tok.selfClosing) {
      let declaredCols = null;
      let hasExplicitColsAttr = elementHasDynamicCols || attrMap.has('vl-cols') || inlineStyle.has('--vl-cols');
      if (isGrid && !elementHasDynamicCols) {
        const colsAttr = attrMap.get('vl-cols');
        if (colsAttr && !colsAttr.isExpr && !isDynamicValue(colsAttr.value)) {
          if (/^\d+$/.test(colsAttr.value || '')) {
            declaredCols = Number(colsAttr.value);
          } else if (colsAttr.value === 'custom' && inlineStyle.has('--vl-cols')) {
            const rawCols = inlineStyle.get('--vl-cols');
            if (!isCssExpressionValue(rawCols)) {
              const n = Number(rawCols);
              if (Number.isInteger(n) && n >= 1) declaredCols = n;
            }
          }
        } else if (inlineStyle.has('--vl-cols')) {
          const rawCols = inlineStyle.get('--vl-cols');
          if (!isCssExpressionValue(rawCols)) {
            const n = Number(rawCols);
            if (Number.isInteger(n) && n >= 1) declaredCols = n;
          }
        }
      }
      stack.push({
        tagName: tok.tagName,
        isGrid,
        isFlexGrid,
        declaredCols,
        hasExplicitColsAttr,
        hasNativeTrackOverride,
        allowImplicit: Boolean(allowImplicit),
        lastExplicitChild: null,
      });
    }
  }

  return diagnostics;
}

const DEFAULT_EXTS = new Set(['.html', '.htm', '.astro', '.vue', '.svelte', '.jsx', '.tsx']);
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', '.astro', 'test-results']);

export function collectTargetFiles(targetPath) {
  const abs = path.resolve(targetPath);
  const stat = fs.statSync(abs);
  if (stat.isFile()) return [abs];
  const results = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (!SKIP_DIRS.has(entry.name)) walk(path.join(dir, entry.name));
      } else if (DEFAULT_EXTS.has(path.extname(entry.name).toLowerCase())) {
        results.push(path.join(dir, entry.name));
      }
    }
  }
  walk(abs);
  return results.sort();
}

export function validatePath(targetPath) {
  const files = collectTargetFiles(targetPath);
  const allDiagnostics = [];
  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    allDiagnostics.push(...validateMarkup(content, file));
  }
  const summary = {
    filesScanned: files.length,
    errors: allDiagnostics.filter((d) => d.severity === 'error').length,
    warnings: allDiagnostics.filter((d) => d.severity === 'warning').length,
    info: allDiagnostics.filter((d) => d.severity === 'info').length,
  };
  return { summary, diagnostics: allDiagnostics };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const args = process.argv.slice(2);
  const jsonMode = args.includes('--json');
  const strictMode = args.includes('--strict');
  const targets = args.filter((a) => !a.startsWith('--'));

  if (targets.length === 0) {
    console.error('Usage: node validate-markup.mjs <file-or-dir> [--json] [--strict]');
    process.exit(2);
  }

  const combined = { summary: { filesScanned: 0, errors: 0, warnings: 0, info: 0 }, diagnostics: [] };
  for (const t of targets) {
    const res = validatePath(t);
    combined.summary.filesScanned += res.summary.filesScanned;
    combined.summary.errors += res.summary.errors;
    combined.summary.warnings += res.summary.warnings;
    combined.summary.info += res.summary.info;
    combined.diagnostics.push(...res.diagnostics);
  }

  if (jsonMode) {
    console.log(JSON.stringify(combined, null, 2));
  } else {
    for (const d of combined.diagnostics) {
      const hint = d.suggestion ? ` (${d.suggestion})` : '';
      console.log(`${d.file}:${d.line}:${d.col} [${d.severity}] ${d.rule} — ${d.message}${hint}`);
    }
    console.log(
      `\nVaelis Markup Validator: scanned ${combined.summary.filesScanned} file(s) — ` +
      `${combined.summary.errors} error(s), ${combined.summary.warnings} warning(s), ${combined.summary.info} info.`
    );
  }

  if (combined.summary.errors > 0 || (strictMode && combined.summary.warnings > 0)) {
    process.exit(1);
  }
}
