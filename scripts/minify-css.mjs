/**
 * scripts/minify-css.mjs
 *
 * Deterministic, CSS-spec-aware build-time minifier for Vaelis Core using esbuild.
 * Preserves:
 * - Full MIT copyright and permission notice read directly from LICENSE (`/*! ... *\/`)
 * - Cascade layers (@layer), @container, @supports, @media, typed attr(), escaped characters,
 *   custom properties, strings, descendant combinators, and calc()/min()/max()/clamp() expressions.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LICENSE_PATH = path.resolve(__dirname, '../LICENSE');

export function buildLicenseBanner() {
  const licenseText = fs.readFileSync(LICENSE_PATH, 'utf8').replace(/\r\n/g, '\n').trim();
  const indented = licenseText
    .split('\n')
    .map((line) => (line ? ` * ${line}` : ' *'))
    .join('\n');
  return `/*!\n * Vaelis Core CSS v0.3.0\n *\n${indented}\n */\n`;
}

export function minifyCss(rawCss) {
  const normalized = rawCss.replace(/\r\n/g, '\n');
  const result = esbuild.transformSync(normalized, {
    loader: 'css',
    minify: true,
    legalComments: 'none',
  });
  return buildLicenseBanner() + result.code.trim() + '\n';
}
