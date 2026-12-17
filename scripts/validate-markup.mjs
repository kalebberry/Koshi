#!/usr/bin/env node
/**
 * scripts/validate-markup.mjs
 *
 * Optional, zero-dependency, development-time markup validator for Vaelis consumers.
 * Uses a lightweight state-machine HTML tokenizer/stack parser (not whole-file regexes)
 * to perform deterministic technical checks while avoiding false positives on dynamic
 * framework templates, native CSS overrides, and intentional layout exceptions.
 *
 * Usage:
 *   node scripts/validate-markup.mjs <file-or-directory> [--json] [--strict]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const VOID_ELEMENTS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
  'link', 'meta', 'param', 'source', 'track', 'wbr',
]);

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

/**
 * Detect dynamic template bindings (Vue, Astro, JSX, Mustache, Liquid, ERB, Svelte).
 */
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

/**
 * Parse inline CSS style declarations into a map of property -> value.
 */
function parseInlineStyle(styleStr) {
  const map = new Map();
  if (!styleStr || isDynamicValue(styleStr)) return map;
  let current = '';
  let depth = 0;
  let quote = null;
  const parts = [];
  for (let i = 0; i < styleStr.length; i++) {
    const ch = styleStr[i];
    if (quote) {
      if (ch === quote && styleStr[i - 1] !== '\\') quote = null;
      current += ch;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
    } else if (ch === '(') {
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

/**
 * State-machine HTML tokenizer producing start-tag, end-tag, and style-content tokens
 * with exact 1-based line and column positions.
 */
function tokenizeHtml(source) {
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

  while (i < len) {
    if (source[i] !== '<') {
      advance();
      continue;
    }

    // HTML comment
    if (source.startsWith('<!--', i)) {
      const end = source.indexOf('-->', i + 4);
      advance(end === -1 ? len - i : end + 3 - i);
      continue;
    }

    // Doctype or processing instruction or template tag (<% ... %>)
    if (source[i + 1] === '!' || source[i + 1] === '?' || source[i + 1] === '%') {
      const end = source.indexOf('>', i + 2);
      advance(end === -1 ? len - i : end + 1 - i);
      continue;
    }

    const tagLine = line;
    const tagCol = col;
    advance(); // '<'

    // Closing tag
    if (source[i] === '/') {
      advance();
      const nameStart = i;
      while (i < len && /[A-Za-z0-9:-]/.test(source[i])) advance();
      const tagName = source.slice(nameStart, i).toLowerCase();
      while (i < len && source[i] !== '>') advance();
      if (i < len && source[i] === '>') advance();
      if (tagName) tokens.push({ type: 'end', tagName, line: tagLine, col: tagCol });
      continue;
    }

    // Opening tag name
    if (!/[A-Za-z]/.test(source[i] || '')) {
      continue;
    }
    const nameStart = i;
    while (i < len && /[A-Za-z0-9:-]/.test(source[i])) advance();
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

      // Skip JSX/Astro spread attributes `{...props}`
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

    // Capture raw text inside <style> or <script> so CSS/JS isn't misparsed as HTML tags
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
  const tokens = tokenizeHtml(source);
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
      const lines = tok.text.split(/\r?\n/);
      lines.forEach((ln, idx) => {
        if (/grid-row\s*:\s*subgrid\b/i.test(ln)) {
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

    // Start tag
    const attrMap = new Map();
    for (const a of tok.attrs) {
      attrMap.set(a.name, a);
    }

    const classAttr = attrMap.get('class');
    const classes = new Set(
      classAttr && classAttr.value && !isDynamicValue(classAttr.value)
        ? classAttr.value.trim().split(/\s+/).filter(Boolean)
        : []
    );
    const styleAttr = attrMap.get('style');
    const inlineStyle = parseInlineStyle(styleAttr?.value);
    const parent = stack.length > 0 ? stack[stack.length - 1] : null;
    const isGrid = classes.has('vl-grid');
    const isFlexGrid = classes.has('vl-flex-grid');
    const isContainer = classes.has('vl-container');
    const allowImplicit = attrMap.has('data-vl-allow-implicit') || parent?.allowImplicit;

    // Check invalid CSS in inline style
    if (styleAttr && styleAttr.value && /grid-row\s*:\s*subgrid\b/i.test(styleAttr.value)) {
      push(
        'error',
        'invalid-subgrid-css',
        styleAttr.line,
        styleAttr.col,
        'Invalid inline CSS "grid-row: subgrid".',
        'Use "grid-template-rows: subgrid" or vl-subgrid="rows".'
      );
    }

    // 1. Validate every attribute on this element
    for (const attr of tok.attrs) {
      // Skip framework directive bindings like :vl-col-span, v-bind:vl-col-span, bind:vl-cols
      if (/^(:|v-bind:|bind:|@|on:)/.test(attr.rawName)) {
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
            push('info', 'dynamic-attribute-value', attr.line, attr.col, `Dynamic binding on "${attr.rawName}" cannot be statically range-checked.`);
          }
        }
        continue;
      }

      // Unknown vl-* attribute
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

      // Dynamic template expression inside known attribute
      if (KNOWN_VL_ATTRS.has(attr.name) || (attr.name === 'container-type' && isContainer)) {
        if (attr.isExpr || isDynamicValue(attr.value)) {
          push('info', 'dynamic-attribute-value', attr.line, attr.col, `Dynamic expression in ${attr.name}="${attr.value}" cannot be statically validated.`);
          continue;
        }
      }

      // Validate known attribute literal values
      if (attr.name === 'vl-debug') {
        continue; // Boolean attribute
      }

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
          // Special note: integer vl-cols > 12 (other than 16) works only in typed-attr() browsers unless vl-cols="custom" + --vl-cols is used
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
      if (a && a.value === 'custom' && !isDynamicValue(styleAttr?.value)) {
        if (!inlineStyle.has(chk.prop)) {
          push(
            'warning',
            'missing-custom-property',
            a.line,
            a.col,
            `${chk.attr}="custom" has no inline "${chk.prop}" declaration (may be set via external CSS).`,
            `Add style="${chk.prop}: <integer>;" or ensure a stylesheet rule defines ${chk.prop}.`
          );
        }
      }
      if (inlineStyle.has(chk.prop)) {
        const rawPropVal = inlineStyle.get(chk.prop);
        if (!isDynamicValue(rawPropVal) && !/^var\(/i.test(rawPropVal)) {
          const num = Number(rawPropVal);
          if (!Number.isInteger(num) || num < chk.min) {
            push(
              'error',
              'invalid-custom-property-value',
              styleAttr.line,
              styleAttr.col,
              `Invalid ${chk.prop}: "${rawPropVal}" (expected integer >= ${chk.min}).`,
              `Provide a nonnegative integer >= ${chk.min} for ${chk.prop}.`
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
        const n = Number(inlineStyle.get('--vl-offset'));
        if (Number.isInteger(n) && n >= 0) resolvedOffset = n;
      }
    } else if (inlineStyle.has('--vl-offset')) {
      const n = Number(inlineStyle.get('--vl-offset'));
      if (Number.isInteger(n) && n >= 0) resolvedOffset = n;
    }

    let resolvedSpan = null;
    const spanAttr = attrMap.get('vl-col-span');
    if (spanAttr && !spanAttr.isExpr && !isDynamicValue(spanAttr.value)) {
      if (/^\d+$/.test(spanAttr.value || '')) {
        resolvedSpan = Number(spanAttr.value);
      } else if (spanAttr.value === 'custom' && inlineStyle.has('--vl-col-span')) {
        const n = Number(inlineStyle.get('--vl-col-span'));
        if (Number.isInteger(n) && n >= 1) resolvedSpan = n;
      }
    } else if (inlineStyle.has('--vl-col-span')) {
      const n = Number(inlineStyle.get('--vl-col-span'));
      if (Number.isInteger(n) && n >= 1) resolvedSpan = n;
    }

    if (parent?.isGrid) {
      // If parent had no explicit vl-cols and a direct child has vl-col-span, Vaelis opts into 12 tracks
      if (parent.declaredCols === null && spanAttr) {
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

      // Contextual same-row overlap notice for consecutive explicitly offset siblings
      if (resolvedOffset !== null) {
        const prev = parent.lastExplicitChild;
        if (prev && prev.offset !== null && resolvedOffset < prev.offset + prev.span && resolvedOffset >= prev.offset) {
          push(
            'info',
            'explicit-placement-overlap-or-wrap',
            tok.line,
            tok.col,
            `Sibling offset (${resolvedOffset}) is less than previous explicit item end (${prev.offset} + ${prev.span} = ${prev.offset + prev.span}); item will wrap to a new row unless intentionally overlapping on the same grid-row.`,
            null
          );
        }
        parent.lastExplicitChild = { offset: resolvedOffset, span: effectiveSpan };
      } else {
        parent.lastExplicitChild = null;
      }
    }

    // Push element onto DOM stack if non-void
    if (!tok.selfClosing) {
      let declaredCols = null;
      if (isGrid) {
        const colsAttr = attrMap.get('vl-cols');
        if (colsAttr && !colsAttr.isExpr && !isDynamicValue(colsAttr.value)) {
          if (/^\d+$/.test(colsAttr.value || '')) {
            declaredCols = Number(colsAttr.value);
          } else if (colsAttr.value === 'custom' && inlineStyle.has('--vl-cols')) {
            const n = Number(inlineStyle.get('--vl-cols'));
            if (Number.isInteger(n) && n >= 1) declaredCols = n;
          }
        } else if (inlineStyle.has('--vl-cols')) {
          const n = Number(inlineStyle.get('--vl-cols'));
          if (Number.isInteger(n) && n >= 1) declaredCols = n;
        }
      }
      stack.push({
        tagName: tok.tagName,
        isGrid,
        isFlexGrid,
        declaredCols,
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

// CLI entrypoint
const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const args = process.argv.slice(2);
  const jsonMode = args.includes('--json');
  const strictMode = args.includes('--strict');
  const targets = args.filter((a) => !a.startsWith('--'));

  if (targets.length === 0) {
    console.error('Usage: node scripts/validate-markup.mjs <file-or-dir> [--json] [--strict]');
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
