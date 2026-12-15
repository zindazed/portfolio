// Prints the CV pages in dist/ to PDF and screenshots the social card.
// Uses an installed Chrome/Edge through playwright-core (no browser download).
//   PDF_BROWSER_CHANNEL=chrome|msedge|chromium (default: msedge on Windows, chrome elsewhere)
import { createServer } from 'node:http';
import { readFile, stat, mkdir, copyFile } from 'node:fs/promises';
import { join, extname, resolve } from 'node:path';
import { chromium } from 'playwright-core';

const DIST = resolve('dist');
const LENSES = ['govtech', 'lead', 'remote', 'ai'];
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.woff': 'font/woff', '.json': 'application/json' };

const server = createServer(async (req, res) => {
  let p = join(DIST, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try {
    if ((await stat(p)).isDirectory()) p = join(p, 'index.html');
    res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' });
    res.end(await readFile(p));
  } catch {
    res.writeHead(404).end('not found');
  }
});
await new Promise((r) => server.listen(0, r));
const base = `http://localhost:${server.address().port}`;

const channel = process.env.PDF_BROWSER_CHANNEL || (process.platform === 'win32' ? 'msedge' : 'chrome');
const browser = await chromium.launch({ channel: channel === 'chromium' ? undefined : channel });
const page = await browser.newPage();
await mkdir(join(DIST, 'cv'), { recursive: true });

async function pdf(path, out) {
  await page.goto(base + path, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // Fixed-size A4 pages hide anything that runs past the bottom edge: fail instead of shipping a clipped CV.
  const clipped = await page.evaluate(() => [...document.querySelectorAll('.page')].flatMap((p, i) => {
    const bottom = p.getBoundingClientRect().bottom + 1;
    return [...p.querySelectorAll('*')].filter((e) => e.getBoundingClientRect().bottom > bottom).map((e) => `page ${i + 1}: ${(e.textContent || '').trim().slice(0, 40)}`);
  }));
  if (clipped.length) throw new Error(`${out} has content cut off at the page edge:\n  ${clipped.join('\n  ')}`);
  const buf = await page.pdf({ path: join(DIST, out), format: 'A4', printBackground: true, preferCSSPageSize: true });
  const pages = Number((buf.toString('latin1').match(/\/Count (\d+)/) || [])[1]);
  if (pages !== 2) throw new Error(`${out} is ${pages} pages; every CV must be exactly 2.`);
  console.log('  ✓', out);
}

console.log(`Generating PDFs with ${channel}…`);
await pdf('/cv/', 'cv/Zindazed-Kasauli-CV.pdf');
for (const l of LENSES) await pdf(`/cv/ats/${l}/`, `cv/Zindazed-Kasauli-CV-ATS-${l}.pdf`);

// The old site served the CV at /assets/download/ZindazedCV.pdf and Google still has that link.
// GitHub Pages can't redirect, so keep a copy of the current CV at the old address.
await mkdir(join(DIST, 'assets', 'download'), { recursive: true });
await copyFile(join(DIST, 'cv', 'Zindazed-Kasauli-CV.pdf'), join(DIST, 'assets', 'download', 'ZindazedCV.pdf'));
console.log('  ✓ assets/download/ZindazedCV.pdf (old link)');

await page.setViewportSize({ width: 1200, height: 630 });
await page.goto(base + '/og/', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: join(DIST, 'og.png'), clip: { x: 0, y: 0, width: 1200, height: 630 } });
console.log('  ✓ og.png');

await browser.close();
server.close();
