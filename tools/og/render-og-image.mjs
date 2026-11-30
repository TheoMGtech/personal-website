// Renders assets/og-image.png (1200×630) from tools/og/og-image.html.
// Usage: node tools/og/render-og-image.mjs
import { chromium } from '@playwright/test';
import { fileURLToPath } from 'node:url';

const template = new URL('./og-image.html', import.meta.url);
const output = fileURLToPath(new URL('../../assets/og-image.png', import.meta.url));

const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}
);
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(template.href);
await page.waitForLoadState('networkidle');
await page.screenshot({ path: output, type: 'png' });
await browser.close();
console.log(`Wrote ${output}`);
