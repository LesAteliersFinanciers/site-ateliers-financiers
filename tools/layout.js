// Gabarit commun des pages générées (simulateurs, pages éditoriales).
export const SITE = 'https://les-ateliers-financiers.netlify.app';
export const ORG = 'Les Ateliers Financiers';

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const stripTags = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const LOGO = (fill) => `<svg viewBox="10 4 100 110" aria-hidden="true"><rect x="16" y="76" width="25" height="34" rx="7" fill="${fill}"/><rect x="47" y="56" width="25" height="54" rx="7" fill="${fill}"/><rect x="78" y="34" width="25" height="76" rx="7" fill="${fill}"/><circle cx="90.5" cy="19" r="9" fill="#F2B134"/></svg>`;

export const NAV = [
  ['/#mission', "L'association"],
  ['/#ateliers', 'Ateliers'],
  ['/simulateurs/', 'Simulateurs'],
  ['/outils.html', 'Outils budget et entreprise'],
  ['/guides/', 'Guides gratuits'],
  ['/#contact', 'Contact'],
];

export function nav(active) {
  return `<a class="skip" href="#contenu">Aller au contenu</a>
<nav class="top" aria-label="Navigation principale">
  <div class="wrap">
    <a class="logo" href="/" aria-label="${ORG}, accueil">${LOGO('var(--lagon)')}<span><small>les ateliers</small><b>Financiers</b></span></a>
    <div class="links" id="menu">
      ${NAV.map(([h, l]) => `<a href="${h}"${h === active ? ' class="on" aria-current="page"' : ''}>${l}</a>`).join('\n      ')}
    </div>
    <a class="btn b1" href="/#dons">Faire un don</a>
    <button class="burger" type="button" id="burger" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="menu"><span></span></button>
  </div>
</nav>`;
}

export function footer() {
  return `<footer class="foot band">
  <div class="wrap">
    <div>
      <a class="logo" href="/" aria-label="${ORG}, accueil">${LOGO('#FBF6EC')}<span><small>les ateliers</small><b>Financiers</b></span></a>
      <p style="margin-top:14px;max-width:36ch">Association d'éducation financière gratuite et indépendante, à La Réunion. Nous ne vendons aucun produit financier.</p>
    </div>
    <div><h2>Simulateurs</h2><a href="/simulation-credit-immobilier/">Crédit immobilier</a><a href="/calcul-capacite-emprunt/">Capacité d'emprunt</a><a href="/simulation-rachat-credit/">Rachat de crédits</a><a href="/simulation-credit-professionnel/">Crédit professionnel</a><a href="/calcul-taux-endettement/">Taux d'endettement</a></div>
    <div><h2>Outils</h2><a href="/outils.html#budget">Mon budget du mois</a><a href="/outils.html#epargne">Épargne de précaution</a><a href="/outils.html#rentabilite">Seuil de rentabilité</a><a href="/outils.html#tresorerie">Trésorerie sur 12 mois</a><a href="/outils.html#micro">Cotisations micro-entreprise</a><a href="/guides/">Guides gratuits</a></div>
    <div><h2>L'association</h2><a href="/#mission">Notre mission</a><a href="/#ateliers">Nos ateliers</a><a href="/#contact">Demander une intervention</a><a href="/#dons">Faire un don</a><a href="https://www.instagram.com/lesateliersfinanciers/" target="_blank" rel="noopener">Instagram</a><a href="tel:+262692019385">06 92 01 93 85</a></div>
  </div>
  <div class="wrap legal">
    <span>© 2026 ${ORG} · Éducation financière, pas de conseil personnalisé. Les simulations sont indicatives et non contractuelles.</span>
    <span><a href="/confidentialite/">Confidentialité</a> · <span class="todo">Mentions légales à compléter</span></span>
  </div>
</footer>`;
}

/**
 * Page complète.
 * p = { path, title, description, h1?, crumbs:[[url,label]], jsonld:[], body, script, styles:[], navActive, ogTitle? }
 */
export function page(p) {
  const url = SITE + p.path;
  const crumbs = [['/', 'Accueil'], ...(p.crumbs || [])];
  const breadcrumb = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(([u, l], i) => ({ '@type': 'ListItem', position: i + 1, name: l, item: SITE + u })),
  };
  const ld = [breadcrumb, ...(p.jsonld || [])];
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<link rel="canonical" href="${url}">
${p.noindex ? '<meta name="robots" content="noindex">\n' : ''}<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="${ORG}">
<meta property="og:title" content="${esc(p.ogTitle || p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0F4C5C">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/bricolage-grotesque-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/fonts/fonts.css">
<link rel="stylesheet" href="/css/base.css">
${(p.styles || ['/css/sim.css']).map((s) => `<link rel="stylesheet" href="${s}">`).join('\n')}
${ld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
</head>
<body>
${nav(p.navActive || '/simulateurs/')}
<main id="contenu">
${p.body}
</main>
${footer()}
${p.script ? `<script type="module" src="${p.script}"></script>` : `<script type="module">import{initNav}from'/js/ui.js';initNav()</script>`}
</body>
</html>
`;
}

export function crumbsHtml(crumbs) {
  const all = [['/', 'Accueil'], ...crumbs];
  return `<ol class="crumb" aria-label="Fil d'Ariane">${all.map(([u, l], i) => `<li>${i === all.length - 1 ? `<span aria-current="page">${l}</span>` : `<a href="${u}">${l}</a>`}</li>`).join('')}</ol>`;
}

/* ---------- composants ---------- */

const ICONS = {
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/>',
  check: '<path d="m5 12 5 5 9-10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z M4 19a2 2 0 0 1 2-2h13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  info: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v6M12 7.5v.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  house: '<path d="M3 11 12 4l9 7M6 9.5V20h12V9.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 20v-5h4v5" fill="none" stroke="currentColor" stroke-width="2"/>',
  scale: '<path d="M12 3v18M5 21h14M4 8h16M7 8l-3 7a3 3 0 0 0 6 0L7 8Zm10 0-3 7a3 3 0 0 0 6 0l-3-7Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z M3 13l9 5 9-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  shop: '<path d="M4 9h16l-1-5H5L4 9Zm0 0v11h16V9M9 20v-6h6v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  gauge: '<path d="M4 17a8 8 0 1 1 16 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="m12 17 4-5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  wallet: '<rect x="3" y="6" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 13h2M3 10h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  chat: '<path d="M4 5h16v11H9l-5 4V5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  print: '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7v-7Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  down: '<path d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
};
export const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;

/**
 * Champ numérique formaté avec unité, aide, message d'erreur et curseur facultatif.
 */
export function field(o) {
  const hid = o.help ? ` aria-describedby="${o.id}-h ${o.id}-e"` : ` aria-describedby="${o.id}-e"`;
  return `<div class="f${o.full ? ' full' : ''}"${o.wid ? ` id="${o.wid}"` : ''}${o.hidden ? ' hidden' : ''}>
  <label for="${o.id}">${o.label}${o.small ? ` <small>${o.small}</small>` : ''}</label>
  <div class="inp"><input id="${o.id}" name="${o.id}" type="text" inputmode="decimal" data-n value="${o.value}"${o.dec ? ` data-dec="${o.dec}"` : ''}${o.min != null ? ` data-min="${o.min}"` : ''}${o.max != null ? ` data-max="${o.max}"` : ''}${o.optional ? ' data-optional="1"' : ''}${hid}><span class="u" aria-hidden="true">${o.unit || '€'}</span></div>
  ${o.range ? `<input type="range" data-for="${o.id}" min="${o.range[0]}" max="${o.range[1]}" step="${o.range[2]}" aria-label="${esc(stripTags(o.label))} (curseur)" tabindex="-1">` : ''}
  ${o.help ? `<p class="help" id="${o.id}-h">${o.help}</p>` : ''}
  <p class="err" id="${o.id}-e" role="alert"></p>
</div>`;
}

export function seg(name, legend, options, checked) {
  return `<div class="f full"><span class="lbl" id="${name}-l">${legend}</span>
  <div class="seg" role="radiogroup" aria-labelledby="${name}-l">${options.map(([v, l]) => `<label><input type="radio" name="${name}" value="${v}"${v === checked ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div></div>`;
}

export function hero({ crumbs, eyebrow, h1, lead }) {
  return `<header class="band shero">
  <div class="wrap">
    ${crumbsHtml(crumbs)}
    <p class="eyebrow">${eyebrow}</p>
    <h1>${h1}</h1>
    <p class="lead">${lead}</p>
    <ul class="trust">
      <li>${icon('bolt')}Résultat instantané</li>
      <li>${icon('lock')}Vos chiffres restent dans votre navigateur</li>
      <li>${icon('book')}Formules et hypothèses publiées</li>
      <li>${icon('check')}Gratuit, sans inscription, sans démarchage</li>
    </ul>
  </div>
</header>`;
}

export function disclaimer(extra = '') {
  return `<div class="disc" role="note">${icon('info')}<p><strong>Simulation indicative et non contractuelle.</strong> Les taux proposés par défaut sont des hypothèses à remplacer par ceux de votre offre : ce ne sont pas des taux de marché. Seule une étude de votre dossier par un établissement de crédit peut dire ce qui est réellement possible. ${extra}</p></div>`;
}

export function resultActions() {
  return `<div class="r-actions">
  <button type="button" class="btn b1 sm" id="act-share">${icon('link')}Copier le lien</button>
  <button type="button" class="btn b2 sm" id="act-print">${icon('print')}Imprimer ou PDF</button>
</div>
<p class="r-note">Le lien contient vos chiffres : partagez-le seulement avec qui vous voulez. <a href="#accompagnement" style="color:var(--cur)">Poser une question à l'association</a></p>`;
}

export function guide(sections, faq, sources) {
  const toc = sections.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('') + (faq.length ? '<li><a href="#faq">Questions fréquentes</a></li>' : '') + (sources ? '<li><a href="#sources">Sources</a></li>' : '');
  return `<section class="band" aria-label="Guide">
  <div class="wrap guide">
    <aside class="toc" aria-label="Sommaire"><p>Sur cette page</p><ol>${toc}</ol></aside>
    <div class="prose">
      ${sections.map(([id, t, html]) => `<section id="${id}"><h2>${t}</h2>${html}</section>`).join('\n')}
      ${faq.length ? `<section id="faq" class="faq"><h2>Questions fréquentes</h2>${faq.map(([q, a]) => `<details><summary>${q}</summary><div>${a}</div></details>`).join('')}</section>` : ''}
      ${sources ? `<section id="sources" class="srcs"><h2>Sources</h2>${sources}</section>` : ''}
    </div>
  </div>
</section>`;
}

export function faqJsonLd(faq) {
  return {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: stripTags(q), acceptedAnswer: { '@type': 'Answer', text: stripTags(a) } })),
  };
}

export function appJsonLd({ name, path, description }) {
  return {
    '@context': 'https://schema.org', '@type': 'WebApplication', name, url: SITE + path, description,
    applicationCategory: 'FinanceApplication', operatingSystem: 'Tous navigateurs', inLanguage: 'fr-FR',
    isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    provider: { '@type': 'NGO', name: ORG, url: SITE + '/' },
  };
}

export const TOOLS = {
  immo: ['/simulation-credit-immobilier/', 'Simulation de crédit immobilier', 'Mensualité, coût total, assurance, TAEG estimé et tableau d\'amortissement.', 'house'],
  capacite: ['/calcul-capacite-emprunt/', 'Capacité d\'emprunt', 'Combien emprunter selon vos revenus, vos charges et la règle des 35 %.', 'wallet'],
  rachat: ['/simulation-rachat-credit/', 'Rachat de crédits', 'Comparer la mensualité et surtout le coût total avant et après un regroupement.', 'layers'],
  pro: ['/simulation-credit-professionnel/', 'Crédit professionnel', 'Création, reprise, murs, matériel, BFR : échéances, coût et capacité de remboursement.', 'shop'],
  endettement: ['/calcul-taux-endettement/', 'Taux d\'endettement', 'Calculer la part de vos revenus consacrée aux crédits, avant et après un nouveau prêt.', 'gauge'],
  budget: ['/outils.html#budget', 'Mon budget du mois', 'Faire le point sur ce qui rentre et ce qui sort, et voir son reste à vivre.', 'wallet'],
  outils: ['/outils.html', '13 outils budget et entreprise', 'Épargne de précaution, seuil de rentabilité, trésorerie, cotisations micro-entreprise…', 'scale'],
};

export function related(keys, title = 'Aller plus loin') {
  return `<section class="band rel-band" aria-labelledby="rel-t" style="padding-top:0">
  <div class="wrap">
    <h2 id="rel-t" style="font-size:clamp(24px,2.6vw,32px)">${title}</h2>
    <div class="rel">${keys.map((k) => { const [u, t, d, ic] = TOOLS[k]; return `<a class="tile" href="${u}"><span class="ic">${icon(ic)}</span><h3>${t}</h3><p>${d}</p><span class="go">Ouvrir →</span></a>`; }).join('')}</div>
  </div>
</section>`;
}

/** Bandeau d'accompagnement gratuit avec formulaire Netlify « accompagnement ». */
export function helpBand(context) {
  return `<section class="band help-band" id="accompagnement" aria-labelledby="acc-t">
  <div class="wrap hgrid">
    <div>
      <p class="eyebrow">Accompagnement gratuit</p>
      <h2 id="acc-t">Une question sur votre simulation ? On vous aide à y voir clair.</h2>
      <p class="lead">L'association ne vend pas de crédit et ne touche aucune commission. Nous vous aidons à comprendre votre situation, à préparer vos questions pour la banque et à éviter les pièges.</p>
      <ul class="pts">
        <li>${icon('check')}<span>Un échange pédagogique, gratuit et sans engagement.</span></li>
        <li>${icon('check')}<span>Vos coordonnées ne sont jamais transmises à une banque, un courtier ou un partenaire commercial.</span></li>
        <li>${icon('check')}<span>Vous choisissez si vous joignez ou non le résumé de votre simulation.</span></li>
      </ul>
    </div>
    <form class="hform" id="hform" name="accompagnement" method="POST" data-netlify="true" netlify-honeypot="site-web" action="/merci/">
      <input type="hidden" name="form-name" value="accompagnement">
      <input type="hidden" name="page" value="${esc(context)}">
      <p hidden><label>Ne pas remplir <input name="site-web" tabindex="-1" autocomplete="off"></label></p>
      <label>Vous êtes
        <select name="profil"><option>Un particulier</option><option>Un entrepreneur ou porteur de projet</option><option>Une structure (lycée, association, entreprise)</option></select>
      </label>
      <label>Prénom<input name="prenom" autocomplete="given-name" required></label>
      <label>E-mail<input name="email" type="email" autocomplete="email" required></label>
      <label>Téléphone <span style="font-weight:400;color:var(--soft)">(facultatif)</span><input name="telephone" type="tel" autocomplete="tel"></label>
      <label class="full">Votre question<textarea name="message" required placeholder="Ex. : je ne comprends pas l'écart entre le taux et le TAEG de mon offre."></textarea></label>
      <label class="check full" id="h-join-row"><input type="checkbox" id="h-join">Joindre le résumé de ma simulation (montants uniquement, aucune donnée d'identité)</label>
      <pre class="full" id="h-preview" hidden></pre>
      <input type="hidden" name="resume" id="h-resume">
      <label class="check full"><input type="checkbox" name="consentement" value="oui" required>J'accepte que l'association utilise ces informations uniquement pour me répondre, sans les transmettre à qui que ce soit. <a href="/confidentialite/">En savoir plus</a></label>
      <div class="full" style="display:flex;flex-wrap:wrap;gap:12px;align-items:center"><button class="btn b1" type="submit">Envoyer ma question</button><span class="small">Réponse par e-mail ou téléphone.</span></div>
      <p class="status" id="h-status" role="status"></p>
    </form>
  </div>
</section>`;
}
