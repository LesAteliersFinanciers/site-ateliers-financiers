import { page, crumbsHtml, icon, TOOLS, SITE, ORG } from '../layout.js';
import { EDITION } from '../guides/template.js';
import etudiants from '../guides/etudiants.js';
import entrepreneurs from '../guides/entrepreneurs.js';
import coupDur from '../guides/coup-dur.js';

const path = '/guides/';
const nb = (s) => s.replace(/ ([:?!€%])/g, '\u00a0$1');
const LIST = [
  { g: etudiants, name: 'Guide étudiant', who: 'Étudiants', tools: ['budget', 'outils'], title: 'Guide gratuit : gérer son argent quand on est étudiant à La Réunion',
    description: 'Guide PDF gratuit pour les étudiants de La Réunion : budget, bourse, aides de la Région, logement, job, impôts et arnaques. Avec tableaux à remplir.',
    get: ['Un tableau de budget à remplir', 'Les aides nationales et réunionnaises, avec les montants', "Le vrai prix d'un découvert, d'un paiement en 4 fois et d'un prêt différé", 'Ta fiche de paie et ton impôt, expliqués ligne par ligne'] },
  { g: entrepreneurs, name: 'Guide entrepreneur', who: 'Entrepreneurs', tools: ['pro', 'outils'], title: 'Guide gratuit : lancer et piloter son entreprise à La Réunion',
    description: 'Guide PDF gratuit pour les entrepreneurs de La Réunion : prix, cotisations réduites, trésorerie, financement, impayés et difficultés. Avec outils à remplir.',
    get: ['Une fiche projet en sept questions', 'Les cotisations et les seuils à surveiller à La Réunion', "Des calculs complets : remise, tarif journalier, trésorerie, crédit", 'Un modèle de relance pour les factures impayées'] },
  { g: coupDur, name: 'Guide coup dur financier', who: 'Adultes en difficulté', tools: ['budget', 'rachat'], title: 'Guide gratuit : coup dur financier, reprendre la main à La Réunion',
    description: 'Guide PDF gratuit en cas de difficultés financières à La Réunion : que payer en premier, vos droits, négocier ses dettes, surendettement et contacts locaux.',
    get: ["L'ordre dans lequel payer quand tout arrive en même temps", 'Un budget de crise et la liste de vos dettes à remplir', 'Ce qui peut être saisi, et ce que la commission de surendettement vous laisse', 'Deux modèles : demander un délai, contester une dette', 'Les numéros utiles à La Réunion'] },
];

const pdf = (g) => `/guides/pdf/${g.file}`;
const pages = (g) => g.pages.length + 2;
const cover = (g, eager) => `<img class="g-cover" src="/img/guides/${g.slug}.jpg" width="840" height="1191" alt="Couverture du guide « ${g.title} »"${eager ? '' : ' loading="lazy"'}>`;

function hub() {
  const description = "Trois guides PDF gratuits pour La Réunion : étudiants, entrepreneurs et adultes confrontés à un coup dur financier. Sans inscription.";
  const body = `<header class="band shero"><div class="wrap">
    ${crumbsHtml([[path, 'Guides gratuits']])}
    <h1>Trois guides gratuits pour passer à l'action</h1>
    <p class="lead">Des informations vérifiées, des tableaux à remplir et les bons contacts à La Réunion. Sans inscription et sans adresse e-mail à donner.</p>
  </div></header>
  <section class="band" style="padding-top:0"><div class="wrap g-list">
    ${LIST.map(({ g, name, who }) => `<a class="g-card" href="${path}${g.slug}/">${cover(g, true)}<div><span class="tag">${who}</span><h2>${name}</h2><p>${nb(g.subtitle)}</p><span class="go">Voir le guide →</span></div></a>`).join('\n    ')}
  </div></section>`;
  return { path, html: page({ path, title: `Guides gratuits : étudiants, entrepreneurs, coup dur | Ateliers Financiers`, description, crumbs: [[path, 'Guides gratuits']], body, navActive: path, styles: ['/css/sim.css', '/css/guides.css'] }) };
}

function landing({ g, name, title, description, get, tools }) {
  const url = `${path}${g.slug}/`;
  const crumbs = [[path, 'Guides gratuits'], [url, name]];
  const body = `<header class="band shero"><div class="wrap g-hero">
    <div>
      ${crumbsHtml(crumbs)}
      <h1>${nb(g.title)}</h1>
      <p class="lead">${nb(g.subtitle)}</p>
      <ul class="g-get">${get.map((x) => `<li>${icon('check')}<span>${x}</span></li>`).join('')}</ul>
      <p><a class="btn b1" href="${pdf(g)}">${icon('down')}Ouvrir le guide gratuit</a></p>
      <p class="g-meta">PDF, ${pages(g)} pages, ${EDITION.toLowerCase()}. Vous venez d'Instagram et rien ne s'ouvre ? Touchez les trois points en haut de l'écran, puis « Ouvrir dans le navigateur ».</p>
    </div>
    <a href="${pdf(g)}" tabindex="-1" aria-hidden="true">${cover(g, true)}</a>
  </div></header>
  <section class="band" style="padding-top:0"><div class="wrap g-more">
    <div><h2>Dans ce guide</h2><ol class="g-toc">${g.pages.filter((x) => x.title !== 'Sources').map((x) => `<li>${x.title}</li>`).join('')}</ol></div>
    <div><h2>Les outils qui vont avec</h2><div class="rel">${tools.map((k) => { const [u, t, d, ic] = TOOLS[k]; return `<a class="tile" href="${u}"><span class="ic">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></a>`; }).join('')}<a class="tile" href="/guides/tableau-budget.xlsx"><span class="ic">${icon('down')}</span><h3>Tableau de budget</h3><p>Un fichier Excel à remplir. Les totaux se calculent tout seuls.</p></a></div></div>
  </div></section>
  <section class="band" style="padding-top:0"><div class="wrap"><div class="disc" role="note">${icon('info')}<p>Ce guide donne une information générale et ne remplace pas un conseil personnalisé. Les sources sont en dernière page. Une question ? <a href="/#contact">Écrivez à l'association</a>.</p></div></div></section>`;
  const ld = { '@context': 'https://schema.org', '@type': 'DigitalDocument', name: g.title, description, url: SITE + url, encodingFormat: 'application/pdf', inLanguage: 'fr-FR', isAccessibleForFree: true, publisher: { '@type': 'NGO', name: ORG, url: `${SITE}/` } };
  return { path: url, html: page({ path: url, title: `${title}`, description, crumbs, body, jsonld: [ld], navActive: path, styles: ['/css/sim.css', '/css/guides.css'] }) };
}

export default function build() {
  return [hub(), ...LIST.map(landing)];
}
