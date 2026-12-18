// The download is generated directly from the canonical Vaelis Core v0.3.0 stylesheet.
import css from '../../styles/vaelis.css?raw';

export const prerender = true;

export function GET() {
  // Normalize line endings to CRLF to guarantee exact byte-identity with the packaged vaelis.css distribution
  const distributionCss = css.replace(/\r\n/g, '\n').replace(/\n/g, '\r\n');
  return new Response(distributionCss, {
    status: 200,
    headers: {
      'Content-Type': 'text/css; charset=utf-8',
      'Content-Disposition': 'attachment; filename="vaelis.css"',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
