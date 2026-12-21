// Page de liens pour la bio Instagram. Pour changer un bouton, modifier GUIDES ou LINKS puis lancer « npm run build ».
import { icon, SITE, ORG } from '../layout.js';

const GUIDES = [
  ['/guides/etudiants/', 'Guide étudiant', 'Budget, aides, logement, arnaques', 'l-etu'],
  ['/guides/entrepreneurs/', 'Guide entrepreneur', 'Prix, trésorerie, financement', 'l-ent'],
  ['/guides/coup-dur/', 'Guide coup dur financier', 'Quoi payer, qui appeler, vos droits', 'l-dur'],
];
const LINKS = [
  ['/outils.html', '13 outils gratuits', 'Budget, épargne, entreprise', 'wallet'],
  ['/simulateurs/', 'Simulateurs de crédit', 'Comprendre avant de signer', 'gauge'],
  ['/guides/tableau-budget.xlsx', 'Tableau de budget', 'Fichier Excel à remplir', 'down'],
  ['/#contact', "Demander un atelier ou poser une question", "Lycées, associations, entreprises, particuliers", 'chat'],
  ['/', "Découvrir l'association", 'Notre mission et nos ateliers', 'house'],
];
const MARK = '<svg viewBox="10 4 100 110" aria-hidden="true"><rect x="16" y="76" width="25" height="34" rx="7" fill="currentColor"/><rect x="47" y="56" width="25" height="54" rx="7" fill="currentColor"/><rect x="78" y="34" width="25" height="76" rx="7" fill="currentColor"/><circle class="dot" cx="90.5" cy="19" r="9"/></svg>';

export default function build() {
  const path = '/liens/';
  const description = "Guides gratuits, outils et simulateurs de l'association Les Ateliers Financiers, à La Réunion.";
  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${ORG} : tous nos liens</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${SITE}${path}">
<meta name="robots" content="noindex">
<meta property="og:title" content="${ORG} : tous nos liens">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${SITE}/og.png">
<meta name="theme-color" content="#0F4C5C">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/bricolage-grotesque-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/fonts/fonts.css">
<link rel="stylesheet" href="/css/base.css">
<link rel="stylesheet" href="/css/guides.css">
</head>
<body class="l-body">
<header class="l-head">${MARK}<h1>${ORG}</h1><p>Comprendre l'argent pour mieux décider. Association gratuite et indépendante, à La Réunion.</p></header>
<main class="l-main">
<h2>Guides gratuits</h2>
${GUIDES.map(([u, t, d, c]) => `<a class="l-guide ${c}" href="${u}"><span><b>${t}</b><small>${d}</small></span>${MARK}</a>`).join('\n')}
<h2>Outils et contact</h2>
${LINKS.map(([u, t, d, ic]) => `<a class="l-link" href="${u}">${icon(ic)}<span><b>${t}</b><small>${d}</small></span></a>`).join('\n')}
<p class="l-foot"><a href="tel:+262692019385">06 92 01 93 85</a><a href="mailto:lesateliersfinanciers@outlook.fr">lesateliersfinanciers@outlook.fr</a><a href="/confidentialite/">Confidentialité</a></p>
</main>
</body>
</html>
`;
  return { path, html };
}
