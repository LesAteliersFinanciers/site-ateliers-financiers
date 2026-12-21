// Génère les guides PDF et leurs couvertures. Usage : npm run guides (nécessite Playwright et Chromium).
// S'arrête si le contenu d'une page dépasse le format. Les fichiers générés sont versionnés.
import { createServer } from 'node:http';
import { mkdirSync, readFileSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { render } from './template.js';
import etudiants from './etudiants.js';
import entrepreneurs from './entrepreneurs.js';
import coupDur from './coup-dur.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const guides = [etudiants, entrepreneurs, coupDur];
mkdirSync(join(root, 'guides', 'pdf'), { recursive: true });
mkdirSync(join(root, 'img', 'guides'), { recursive: true });

// Petit serveur local : le HTML des guides et les polices du site.
const server = createServer((req, res) => {
  const guide = guides.find((g) => req.url === `/${g.slug}`);
  if (guide) return res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(render(guide));
  const font = /^\/fonts\/([\w.-]+)$/.exec(req.url);
  if (!font) return res.writeHead(404).end();
  return res.writeHead(200, { 'content-type': font[1].endsWith('.css') ? 'text/css' : 'font/woff2' }).end(readFileSync(join(root, 'fonts', font[1])));
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch();
let failed = false;
try {
  for (const g of guides) {
    const tab = await browser.newPage({ viewport: { width: 560, height: 794 }, deviceScaleFactor: 1.5 });
    await tab.goto(`${base}/${g.slug}`);
    await tab.evaluate(() => document.fonts.ready);
    const over = await tab.$$eval('.pg:not(.cover)', (els) => els.flatMap((el) => {
      const limit = el.querySelector('.foot').getBoundingClientRect().top;
      const bottom = Math.max(...[...el.children].filter((c) => !c.classList.contains('foot')).map((c) => c.getBoundingClientRect().bottom));
      return bottom > limit - 4 ? [`${el.querySelector('h2').textContent} : +${Math.round(bottom - limit + 4)} px`] : [];
    }));
    if (over.length) { failed = true; console.error(`${g.slug}, pages trop longues :\n  ${over.join('\n  ')}`); }
    const pdf = join(root, 'guides', 'pdf', g.file);
    await tab.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
    await tab.locator('.cover').screenshot({ path: join(root, 'img', 'guides', `${g.slug}.jpg`), type: 'jpeg', quality: 86 });
    console.log(`${g.file} : ${g.pages.length + 2} pages, ${Math.round(statSync(pdf).size / 1024)} Ko`);
    await tab.close();
  }
} finally {
  await browser.close();
  server.close();
}
if (failed) process.exit(1);
