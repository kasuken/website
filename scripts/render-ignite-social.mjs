import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  const svg = await readFile(new URL('../public/ignite2026/social.svg', import.meta.url), 'utf8');
  await page.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500&family=Outfit:wght@600&display=swap" rel="stylesheet"><style>body{margin:0}svg{display:block}</style></head><body>${svg}</body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: fileURLToPath(new URL('../public/ignite2026/social.png', import.meta.url)) });
} finally {
  await browser.close();
}
