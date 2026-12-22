// Gabarit des guides PDF (format A5, lisible sur téléphone et imprimable à deux pages par feuille).
export const SITE = 'https://les-ateliers-financiers.netlify.app';
export const EDITION = 'Décembre 2026';

/** Typographie française : apostrophes courbes et espaces insécables, hors balises HTML. */
export const typo = (html) => html.split(/(<[^>]+>)/).map((s) => (s.startsWith('<') ? s : s
  .replace(/'/g, '’')
  .replace(/ ([:;!?»%€])/g, '\u00a0$1')
  .replace(/« /g, '«\u00a0')
  .replace(/([−+÷×]) (?=\d)/g, '$1\u00a0')
  .replace(/(?<!\d ?)[1-9]\d{0,2}(?: \d{3})+(?![\d]| \d)/g, (n) => n.replace(/ /g, '\u202f'))
  .replace(/(?<!\d)0[\d ]{8,}\d/g, (n) => n.replace(/ /g, '\u00a0')))).join('');

/* ---------- composants ---------- */
export const page = (title, body, o = {}) => ({ title, body, ...o });
export const p = (s) => `<p>${s}</p>`;
export const h = (s) => `<h3>${s}</h3>`;
export const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
export const steps = (items) => `<ol class="steps">${items.map(([t, d]) => `<li><b>${t}</b>${d ? `<span>${d}</span>` : ''}</li>`).join('')}</ol>`;
export const checks = (items) => `<ul class="checks">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
export const note = (t, s) => `<aside class="note"><b>${t}</b><p>${s}</p></aside>`;
/** Chiffre-clé mis en avant. */
export const big = (n, s) => `<div class="big"><b>${n}</b><p>${s}</p></div>`;
/** Barres horizontales proportionnelles : [libellé, valeur, affichage, à mettre en avant]. */
export const chart = (rows) => {
  const max = Math.max(...rows.map((r) => r[1]));
  return `<div class="chart">${rows.map(([l, v, d, hot]) => `<div${hot ? ' class="hot"' : ''}><span>${l}</span><b>${d}</b><i style="width:${(100 * v) / max}%"></i></div>`).join('')}</div>`;
};
/** Frise : [moment, ce qui se passe]. */
export const timeline = (rows) => `<ol class="tl">${rows.map(([w, d]) => `<li><b>${w}</b><span>${d}</span></li>`).join('')}</ol>`;
export const table = (head, rows, o = {}) => `<table class="${o.cls || ''}">${head ? `<thead><tr>${head.map((c) => `<th>${c}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map((r) => `<tr${r.total ? ' class="total"' : ''}>${(r.cells || r).map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
/** Tableau à remplir : premières cellules imprimées, les autres vides. */
export const fill = (head, labels) => table(head, labels.map((l) => {
  const [label, total] = Array.isArray(l) ? l : [l, false];
  return { total, cells: [label, ...head.slice(1).map(() => '')] };
}), { cls: `fill c${head.length}` });
export const lines = (questions) => `<div class="lines">${questions.map((q) => `<div><b>${q}</b><i></i></div>`).join('')}</div>`;
export const tool = (path, name, why) => `<a class="tool" href="${SITE}${path}"><span>Outil en ligne</span><b>${name}</b><small>${why}</small></a>`;
export const letter = (s) => `<div class="letter">${s}</div>`;
export const contacts = (rows) => `<dl class="contacts">${rows.map(([n, c, d]) => `<div><dt>${n}</dt><dd><b>${c}</b>${d ? `<span>${d}</span>` : ''}</dd></div>`).join('')}</dl>`;
export const sources = (rows) => `<ul class="srcs">${rows.map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul>`;

const bars = (fill, dot, box = '10 4 100 110') => `<svg viewBox="${box}"><rect x="16" y="76" width="25" height="34" rx="7" fill="${fill}"/><rect x="47" y="56" width="25" height="54" rx="7" fill="${fill}"/><rect x="78" y="34" width="25" height="76" rx="7" fill="${fill}"/><circle cx="90.5" cy="19" r="9" fill="${dot}"/></svg>`;

const css = (t) => `
@page{size:148mm 210mm;margin:0}
*{box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;color:#1B2430;font:11.4pt/1.45 "DM Sans",sans-serif}
a{color:inherit}
.pg{width:148mm;height:210mm;overflow:hidden;position:relative;background:#FBF6EC;page-break-after:always;padding:13mm 13mm 17mm}
.pg:last-child{page-break-after:auto}
h1,h2,h3{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;margin:0;text-wrap:balance}
h2{font-size:23pt;line-height:1.05;letter-spacing:-.02em;color:#0F4C5C;margin-bottom:5mm}
h3{font-size:13.5pt;line-height:1.2;margin:4.5mm 0 1.5mm;color:#0F4C5C}
p{margin:0 0 2.6mm;text-wrap:pretty}
ul,ol{margin:0 0 2.6mm;padding-left:5mm}
li{margin-bottom:1.2mm}
.foot{position:absolute;left:13mm;right:13mm;bottom:7mm;display:flex;justify-content:space-between;font-size:8.5pt;color:#4F5966}
.steps{list-style:none;padding:0;counter-reset:s}
.steps li{counter-increment:s;position:relative;padding-left:11mm;margin-bottom:3mm;min-height:7.5mm}
.steps li::before{content:counter(s);position:absolute;left:0;top:0;width:7.5mm;height:7.5mm;border-radius:50%;background:${t.accent};color:${t.on};display:grid;place-items:center;font:800 11pt "Bricolage Grotesque"}
.steps li>b{display:block}
.steps span{display:block;color:#3C4754;font-size:10.6pt}
.checks{list-style:none;padding:0}
.checks li{position:relative;padding-left:8mm;margin-bottom:2.2mm}
.checks li::before{content:"";position:absolute;left:0;top:.7mm;width:4.4mm;height:4.4mm;border:.45mm solid #0F4C5C;border-radius:1.1mm;background:#fff}
.note{background:${t.tint};border-radius:4mm;padding:3.6mm 4.5mm;margin:3.5mm 0}
.note>b{font-family:"Bricolage Grotesque";font-size:12pt}
.note p{margin:.6mm 0 0;font-size:10.6pt}
table{width:100%;border-collapse:collapse;margin:1mm 0 3mm;font-size:10.4pt;font-variant-numeric:tabular-nums;line-height:1.3}
th{text-align:left;font-size:9.2pt;color:#4F5966;font-weight:700;padding:1mm 1.6mm;vertical-align:bottom}
td{padding:1.7mm 1.6mm;border-top:.25mm solid #DCCFB4;vertical-align:top}
td:first-child,th:first-child{padding-left:0}
.total td{font-weight:700;border-top:.5mm solid #0F4C5C}
.fill{table-layout:fixed}.c2 th:first-child{width:72%}.c3 th:first-child{width:52%}.c4 th:first-child{width:34%}.c5 th:first-child{width:36%}
.fill td{height:8.2mm;vertical-align:middle;background:#fff;border:.25mm solid #DCCFB4;padding:1mm 2mm!important}
.fill td:first-child{background:transparent;border-left:0;padding-left:0!important}
.fill .total td{background:${t.tint}}
.lines div{margin-bottom:2.6mm}
.lines b{display:block;font-size:10.8pt;line-height:1.3}
.lines i{display:block;height:8mm;border-bottom:.3mm solid #9AA3A8}
.tool{display:block;text-decoration:none;background:#0F4C5C;color:#FBF6EC;border-radius:4mm;padding:3.4mm 4.5mm;margin:3mm 0}
.tool span{display:block;font-size:8.8pt;color:#F2B134;font-weight:700}
.tool b{display:block;font:800 13pt/1.2 "Bricolage Grotesque"}
.tool b::after{content:" →"}
.tool small{font-size:9.8pt;color:#D7E8EA}
.big{display:grid;grid-template-columns:auto 1fr;gap:5mm;align-items:center;margin:0 0 4mm}
.big>b{font:800 31pt/1 "Bricolage Grotesque";letter-spacing:-.03em;color:#0F4C5C;white-space:nowrap}
.big>p{margin:0;font-size:11pt;line-height:1.35}
.chart{margin:1.5mm 0 3mm}
.chart>div{display:grid;grid-template-columns:1fr auto;gap:.6mm 3mm;margin-bottom:1.7mm;font-size:10.2pt;line-height:1.25}
.chart b{font-variant-numeric:tabular-nums}
.chart i{grid-column:1/-1;display:block;height:3.4mm;border-radius:1mm;background:#9CC3C9}
.chart .hot i{background:${t.accent === '#0F4C5C' ? '#F2B134' : t.accent}}
.tl{list-style:none;padding:0;margin:1mm 0 3mm}
.tl li{position:relative;padding:0 0 2mm 8mm;margin:0;border-left:.6mm solid #9CC3C9;margin-left:2mm}
.tl li:last-child{border-color:transparent;padding-bottom:0}
.tl li::before{content:"";position:absolute;left:-2.3mm;top:.9mm;width:4mm;height:4mm;border-radius:50%;background:#0F4C5C}
.tl li>b{display:block;color:#0F4C5C}
.tl li>span{display:block;font-size:10.6pt;color:#3C4754}
.letter{background:#fff;border:.25mm solid #DCCFB4;border-radius:3mm;padding:4mm 5mm;font-size:10.2pt;line-height:1.42}
.letter p:last-child{margin:0}
.letter+p{margin-top:2.6mm}
.contacts{margin:0}
.contacts div{display:grid;grid-template-columns:46mm 1fr;gap:4mm;border-top:.25mm solid #DCCFB4;padding:2mm 0;line-height:1.3;font-size:10.4pt}
.contacts dt{font-weight:500}.contacts dd{margin:0}
.contacts dd span{display:block;font-size:9.4pt;color:#4F5966}
.srcs{list-style:none;padding:0;font-size:8.8pt;line-height:1.27}
.srcs li{margin-bottom:.7mm}
.legal{font-size:9pt;line-height:1.4;color:#3C4754}
.toc{list-style:none;padding:0;margin:0 0 4mm}
.toc li{display:flex;justify-content:space-between;border-top:.25mm solid #DCCFB4;padding:.55mm 0;margin:0;font-size:10pt}
.toc a{text-decoration:none}
.toc b{color:#0F4C5C}
.cover{background:${t.cover};color:${t.coverInk};padding:14mm 13mm}
.cover .brand{display:flex;align-items:center;gap:3mm;font:800 13pt/1 "Bricolage Grotesque"}
.cover .brand svg{width:10mm}
.cover h1{font-size:${t.size || 46}pt;line-height:.94;letter-spacing:-.035em;margin-top:15mm}
.cover .sub{font-size:14pt;line-height:1.35;margin-top:6mm;max-width:104mm}
.cover .art{position:absolute;right:0;bottom:0;width:82mm}
.cover .art svg{display:block;width:100%;height:auto}
.cover .ed{position:absolute;left:13mm;bottom:13mm;font-size:10pt;line-height:1.4;max-width:36mm}
`;

// Le paramètre « outil » ouvre le bon outil même si l'application qui lit le PDF supprime le #.
const toolLinks = (html) => html.replace(/outils\.html#(\w+)/g, 'outils.html?outil=$1#$1');

export function render(g) {
  const t = g.theme;
  const total = g.pages.length + 2;
  const foot = (n) => `<div class="foot"><span>${g.short} · Les Ateliers Financiers</span><span>${n} / ${total}</span></div>`;
  const cover = `<section class="pg cover"><div class="brand">${bars(t.coverInk, t.dot)}<span>Les Ateliers Financiers</span></div>
    <h1>${g.title}</h1><p class="sub">${g.subtitle}</p><div class="art">${bars(t.art, t.dot, '14 8 93 92')}</div>
    <p class="ed">Guide gratuit<br>${EDITION}<br>Édition La Réunion</p></section>`;
  const toc = `<section class="pg"><h2>${g.introTitle}</h2>${g.intro}<ul class="toc">${g.pages.map((x, i) => (x.skipToc ? '' : `<li><a href="#p${i + 3}">${x.title}</a><b>${i + 3}</b></li>`)).join('')}</ul>${foot(2)}</section>`;
  const body = g.pages.map((x, i) => `<section class="pg" id="p${i + 3}"><h2>${x.title}</h2>${x.body}${foot(i + 3)}</section>`).join('');
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>${g.docTitle}</title><link rel="stylesheet" href="/fonts/fonts.css"><style>${css(t)}</style></head><body>${toolLinks(typo(cover + toc + body))}</body></html>`;
}

export const legal = `<p class="legal">Ce guide donne une information générale, à jour en décembre 2026. Il ne remplace pas un conseil personnalisé, juridique ou fiscal. Les montants et les dates changent : vérifiez-les sur le site officiel avant de faire une démarche. Les exemples chiffrés sont fictifs. L'association ne vend aucun produit financier et ne touche aucune commission. Les organismes cités ne sont pas partenaires de ce guide.</p>
<p class="legal"><b>Les Ateliers Financiers</b>, éducation financière gratuite à La Réunion<br><a href="${SITE}/">les-ateliers-financiers.netlify.app</a> · <a href="https://www.instagram.com/lesateliersfinanciers/">@lesateliersfinanciers</a><br><a href="mailto:lesateliersfinanciers@outlook.fr">lesateliersfinanciers@outlook.fr</a> · 06 92 01 93 85</p>`;
