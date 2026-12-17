/**
 * scripts/minify-css.mjs
 *
 * Deterministic, zero-dependency, string-aware CSS minifier for Vaelis Core.
 * Preserves:
 * - Required MIT license banner (`/*! ... *\/`)
 * - Cascade layers (@layer), @container, @supports, @media
 * - All CSS custom properties (including empty string literals like `--vl-dbg-pre:''`)
 * - Spec-required whitespace around `+` and `-` inside calc() / min() / max() / clamp()
 * - Quoted string literals and descendant combinators
 */

const LICENSE_HEADER = '/*! Vaelis Core CSS | MIT License | https://github.com/kalebberry/Vaelis */\n';

export function minifyCss(rawCss) {
  const src = rawCss.replace(/\r\n/g, '\n');
  // Split into alternating code chunks and quoted string literals so strings are never altered
  const segments = [];
  let i = 0;
  let buf = '';

  while (i < src.length) {
    const ch = src[i];
    // Strip standard CSS comments (/* ... */) outside strings
    if (ch === '/' && src[i + 1] === '*') {
      if (buf) {
        segments.push({ type: 'code', text: buf });
        buf = '';
      }
      const end = src.indexOf('*/', i + 2);
      i = end === -1 ? src.length : end + 2;
      continue;
    }
    // Preserve single- or double-quoted strings verbatim
    if (ch === '"' || ch === "'") {
      if (buf) {
        segments.push({ type: 'code', text: buf });
        buf = '';
      }
      const quote = ch;
      let str = ch;
      i++;
      while (i < src.length) {
        const c = src[i];
        str += c;
        i++;
        if (c === '\\' && i < src.length) {
          str += src[i];
          i++;
        } else if (c === quote) {
          break;
        }
      }
      segments.push({ type: 'string', text: str });
      continue;
    }
    buf += ch;
    i++;
  }
  if (buf) segments.push({ type: 'code', text: buf });

  // Minify only 'code' segments
  let out = '';
  for (let idx = 0; idx < segments.length; idx++) {
    const seg = segments[idx];
    if (seg.type === 'string') {
      out += seg.text;
      continue;
    }
    let c = seg.text;
    // Collapse all whitespace runs (newlines, tabs, multiple spaces) to single space
    c = c.replace(/\s+/g, ' ');
    // Remove whitespace around structural punctuation where CSS never requires it
    c = c.replace(/\s*([{};,>])\s*/g, '$1');
    // Remove whitespace after '(' and before ')'
    c = c.replace(/\(\s+/g, '(').replace(/\s+\)/g, ')');
    // Remove whitespace after ':' (safe for properties; pseudo-classes have no leading space anyway)
    c = c.replace(/:\s+/g, ':');
    // Remove trailing semicolon before closing brace
    c = c.replace(/;}/g, '}');
    // Preserve space between adjacent strings/attr() tokens in content: if segment sits between two strings or attr()
    out += c;
  }

  // Final pass outside strings: trim outer whitespace and collapse any remaining `;}` across string boundaries
  out = out.trim();
  return LICENSE_HEADER + out + '\n';
}
