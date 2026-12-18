// Génère les pages statiques des simulateurs à partir de tools/pages/*.js.
// Usage : npm run build (les fichiers générés sont versionnés ; Netlify n'a rien à construire).
import { mkdirSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'tools', 'pages');
const built = [];
for (const f of readdirSync(dir).filter((x) => x.endsWith('.js')).sort()) {
  const mod = await import(join(dir, f));
  const out = [].concat(mod.default());
  for (const { path, html, file } of out) {
    const target = file ? join(root, file) : join(root, path, 'index.html');
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, html);
    built.push(path || file);
  }
}
console.log('Pages générées :\n' + built.map((p) => '  ' + p).join('\n'));
