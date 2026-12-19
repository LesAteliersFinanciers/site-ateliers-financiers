import { page, crumbsHtml, icon, TOOLS, helpBand, SITE, ORG } from '../layout.js';

const plain = (inner) => `<section class="band"><div class="wrap">${inner}</div></section>`;

function hub() {
  const path = '/simulateurs/';
  const description = "Simulateurs de crédit gratuits et indépendants : crédit immobilier, capacité d'emprunt, endettement, rachat de crédits, prêt pro. Calculs vérifiés.";
  const card = (k, tag, dark) => { const [u, t, d, ic] = TOOLS[k]; return `<a class="tile${dark ? ' dark' : ''}" href="${u}"><span class="ic">${icon(ic)}</span><span class="tag">${tag}</span><h2>${t}</h2><p>${d}</p><span class="go">Lancer la simulation →</span></a>`; };
  const body = `
<header class="band shero">
  <div class="wrap">
    ${crumbsHtml([[path, 'Simulateurs']])}
    <p class="eyebrow">Simulateurs gratuits et indépendants</p>
    <h1>Simuler, comparer, comprendre avant de signer</h1>
    <p class="lead">Des simulateurs précis et pédagogiques, conçus par une association qui ne vend aucun crédit. Les calculs sont testés automatiquement, les formules sont publiées et vos chiffres ne quittent jamais votre navigateur.</p>
  </div>
</header>
<section class="band" style="padding-top:0" aria-labelledby="h-part">
  <div class="wrap">
    <h2 id="h-part" class="sr">Particuliers</h2>
    <div class="hub-grid">
      ${card('immo', 'Projet immobilier', true)}
      ${card('capacite', 'Projet immobilier')}
      ${card('endettement', 'Budget')}
      ${card('rachat', 'Crédits en cours')}
      ${card('pro', 'Entrepreneurs')}
      ${card('outils', 'Budget et entreprise')}
    </div>
  </div>
</section>
<section class="band" style="padding-top:0">
  <div class="wrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:18px">
    <div class="card"><h2 style="font-size:22px">Des calculs vérifiables</h2><p style="color:var(--soft);margin:0">Chaque formule est testée sur des cas de référence calculés indépendamment. Les hypothèses sont publiées sur la page <a href="/docs/hypotheses-de-calcul/" style="color:var(--lagon)">Hypothèses et formules</a>.</p></div>
    <div class="card"><h2 style="font-size:22px">Aucun taux « commercial »</h2><p style="color:var(--soft);margin:0">Les taux préremplis sont des hypothèses à remplacer par ceux de votre offre. Nous ne publions pas de « meilleur taux » et ne touchons aucune commission.</p></div>
    <div class="card"><h2 style="font-size:22px">Vos données restent chez vous</h2><p style="color:var(--soft);margin:0">Les calculs se font dans votre navigateur. Rien n'est enregistré, sauf si vous nous écrivez vous-même. <a href="/confidentialite/" style="color:var(--lagon)">Confidentialité</a></p></div>
  </div>
</section>
${helpBand('Page simulateurs')}`;
  return {
    path,
    html: page({
      path, title: 'Simulateurs de crédit gratuits et indépendants | Ateliers Financiers', description,
      crumbs: [[path, 'Simulateurs']], navActive: path, body,
      jsonld: [{
        '@context': 'https://schema.org', '@type': 'ItemList', name: 'Simulateurs financiers',
        itemListElement: ['immo', 'capacite', 'endettement', 'rachat', 'pro'].map((k, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + TOOLS[k][0], name: TOOLS[k][1] })),
      }],
      script: '/js/hub.js',
    }),
  };
}

function hypotheses() {
  const path = '/docs/hypotheses-de-calcul/';
  const body = plain(`${crumbsHtml([['/simulateurs/', 'Simulateurs'], [path, 'Hypothèses et formules']])}
  <div class="prose">
  <p class="eyebrow">Transparence</p>
  <h1 style="font-size:clamp(34px,4.4vw,54px)">Hypothèses et formules de calcul</h1>
  <p class="lead">Tout ce que font nos simulateurs, expliqué. Les calculs sont vérifiés par des tests automatisés.</p>
  <h2>Conventions générales</h2>
  <ul>
    <li><strong>Taux périodique</strong> : taux nominal annuel ÷ nombre d'échéances par an (taux proportionnel), convention des prêts amortissables en France.</li>
    <li><strong>Échéance constante</strong> : E = C × t ÷ (1 − (1 + t)<sup>−n</sup>), où C est le capital, t le taux périodique et n le nombre d'échéances. Si le taux est nul, E = C ÷ n.</li>
    <li><strong>Intérêts d'une échéance</strong> : capital restant dû au début de la période × t. La part de capital remboursée est l'échéance moins ces intérêts. La dernière échéance solde exactement le capital.</li>
    <li><strong>Arrondis</strong> : aucun arrondi intermédiaire ; l'affichage est arrondi à l'euro ou au centime. Une banque arrondit chaque échéance au centime : des écarts de quelques centimes sont normaux.</li>
  </ul>
  <h2>Assurance emprunteur</h2>
  <ul>
    <li>Sur capital initial : cotisation constante = capital emprunté × taux annuel ÷ nombre d'échéances par an.</li>
    <li>Sur capital restant dû : cotisation = capital restant dû au début de la période × taux annuel ÷ nombre d'échéances par an.</li>
  </ul>
  <h2>Différé et prêt in fine</h2>
  <ul>
    <li>Différé partiel : pendant le différé, seuls les intérêts et l'assurance sont payés ; le capital est ensuite amorti sur la durée restante.</li>
    <li>Prêt in fine : intérêts payés à chaque échéance, capital remboursé en totalité à la dernière.</li>
  </ul>
  <h2>TAEG estimé</h2>
  <p>Méthode actuarielle : on cherche le taux périodique i tel que le montant réellement mis à disposition (capital − frais de dossier − frais de garantie) égale la somme des échéances (assurance comprise) actualisées au taux i. TAEG = (1 + i)<sup>p</sup> − 1, où p est le nombre d'échéances par an. Résolution par dichotomie. Le TAEG officiel est celui de l'offre de prêt.</p>
  <h2>Capacité d'emprunt et taux d'endettement</h2>
  <ul>
    <li>Taux d'endettement = mensualités de crédit (assurance comprise) et pensions versées ÷ revenus mensuels retenus × 100.</li>
    <li>Mensualité maximale = revenus × taux d'endettement maximal (35 % par défaut, règle du HCSF) − charges de crédit existantes.</li>
    <li>Capital empruntable = mensualité maximale ÷ (facteur d'annuité + taux d'assurance mensuel), l'assurance étant supposée calculée sur le capital initial.</li>
    <li>Budget d'achat = (capital empruntable + apport) ÷ (1 + frais de notaire en %).</li>
  </ul>
  <h2>Rachat de crédits</h2>
  <ul>
    <li>Reste à payer d'un crédit = mensualité actuelle × nombre de mensualités restantes. Les intérêts restants sont ce montant moins le capital restant dû.</li>
    <li>Indemnités de remboursement anticipé, plafonds légaux appliqués par défaut : crédit immobilier, min(6 mois d'intérêts au taux du prêt ; 3 % du capital restant dû) ; crédit à la consommation à taux fixe, 1 % du capital remboursé s'il reste plus d'un an, 0,5 % sinon, et rien si le remboursement ne dépasse pas 10 000 € (règles des contrats antérieurs au 20 novembre 2026). Crédit renouvelable et autres dettes : 0 par défaut, modifiable.</li>
    <li>Capital du nouveau prêt = capitaux restant dus + indemnités + frais + trésorerie supplémentaire.</li>
    <li>Différence de coût = total des nouvelles échéances − total restant à payer aujourd'hui − trésorerie supplémentaire reçue.</li>
    <li>Durée d'équilibre = durée la plus longue pour laquelle la différence de coût reste nulle ou négative.</li>
  </ul>
  <h2>Crédit professionnel</h2>
  <ul>
    <li>Montant emprunté = coût du projet − apport + frais de dossier + frais de garantie.</li>
    <li>Périodicités mensuelle, trimestrielle, semestrielle ou annuelle, avec taux proportionnel.</li>
    <li>Couverture = capacité d'autofinancement annuelle ÷ annuités d'emprunt (nouveau prêt et prêts en cours).</li>
  </ul>
  <h2>Ce que les simulateurs ne font pas</h2>
  <ul>
    <li>Ils ne connaissent pas les taux du marché : les taux préremplis sont des hypothèses.</li>
    <li>Ils ne calculent pas les frais de notaire au barème : un pourcentage modifiable est utilisé.</li>
    <li>Ils ne tiennent pas compte de la fiscalité, des aides (PTZ, prêts aidés) ni des taux variables.</li>
    <li>Ils ne remplacent pas l'étude d'un dossier par un établissement de crédit.</li>
  </ul>
  <h2>Tests automatisés</h2>
  <p>Les fonctions de calcul (<code>js/finance.js</code>) sont couvertes par des tests (<code>tests/finance.test.js</code>) : échéances sur des cas de référence calculés indépendamment en précision étendue, soldes finaux nuls, cohérence des fonctions inverses, assurance, différés, prêt in fine, TAEG, capacité d'emprunt, plafonds d'indemnités, rachat de crédits et cas limites (taux nul, durée nulle, saisies invalides).</p>
  <p><a href="/simulateurs/">← Retour aux simulateurs</a></p>
  </div>`);
  return { path, html: page({ path, title: 'Hypothèses et formules de calcul des simulateurs | Les Ateliers Financiers', description: 'Formules, conventions et hypothèses utilisées par les simulateurs de crédit des Ateliers Financiers : échéance, assurance, TAEG, capacité d\'emprunt, rachat de crédits.', crumbs: [['/simulateurs/', 'Simulateurs'], [path, 'Hypothèses et formules']], body, styles: ['/css/sim.css'] }) };
}

function privacy() {
  const path = '/confidentialite/';
  const body = plain(`${crumbsHtml([[path, 'Confidentialité']])}
  <div class="prose">
  <h1 style="font-size:clamp(34px,4.4vw,54px)">Confidentialité et données personnelles</h1>
  <p class="lead">En bref : pas de cookie publicitaire, pas d'outil de mesure d'audience, et les chiffres saisis dans nos simulateurs restent dans votre navigateur.</p>
  <h2>Responsable du traitement</h2>
  <p>${ORG}, association. <span class="todo">Adresse du siège et n° RNA à compléter</span> · E-mail : <a href="mailto:lesateliersfinanciers@outlook.fr">lesateliersfinanciers@outlook.fr</a></p>
  <h2>Ce que nous ne collectons pas</h2>
  <ul>
    <li><strong>Les simulateurs</strong> calculent tout dans votre navigateur. Aucun montant saisi n'est envoyé ni enregistré sur nos serveurs.</li>
    <li>Le bouton « Copier le lien » place vos chiffres dans l'adresse de la page : ils ne sont transmis à personne, sauf si vous partagez ce lien.</li>
    <li>La page « Outils » peut mémoriser certains montants dans le stockage local de votre navigateur, pour vous éviter de les ressaisir. Ils ne quittent pas votre appareil ; vous pouvez les effacer en vidant les données du site dans votre navigateur.</li>
    <li>Nous n'utilisons ni cookie publicitaire, ni outil de mesure d'audience, ni pixel de réseau social. Les polices de caractères sont hébergées sur notre site : aucune requête n'est faite vers Google.</li>
  </ul>
  <h2>Ce que nous collectons, si vous nous écrivez</h2>
  <p>Quand vous envoyez un formulaire (demande d'intervention, question sur une simulation), nous recevons les informations que vous saisissez : prénom ou nom, e-mail, téléphone si vous le donnez, votre message et, seulement si vous cochez la case, le résumé chiffré de votre simulation.</p>
  <ul>
    <li><strong>Finalité</strong> : vous répondre et, si vous le souhaitez, organiser un accompagnement ou un atelier.</li>
    <li><strong>Base légale</strong> : votre consentement, que vous pouvez retirer à tout moment.</li>
    <li><strong>Destinataires</strong> : les seuls membres de l'association chargés de vous répondre. Vos données ne sont jamais vendues ni transmises à une banque, un courtier ou un partenaire commercial.</li>
    <li><strong>Hébergement</strong> : le site et ses formulaires sont hébergés par Netlify, qui traite ces données pour notre compte.</li>
    <li><strong>Durée de conservation</strong> : <span class="todo">durée à fixer par l'association</span></li>
  </ul>
  <h2>Vos droits</h2>
  <p>Vous pouvez demander l'accès à vos données, leur rectification ou leur effacement, et retirer votre consentement, en nous écrivant à <a href="mailto:lesateliersfinanciers@outlook.fr">lesateliersfinanciers@outlook.fr</a> ou en appelant le 06 92 01 93 85. Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir la <a href="https://www.cnil.fr/fr/plaintes" rel="noopener">CNIL</a>.</p>
  <h2>Sécurité</h2>
  <p>Le site est servi uniquement en HTTPS. Les formulaires sont protégés contre les envois automatisés. Nous vous demandons de ne jamais nous transmettre de numéro de compte, de code ou d'identifiant bancaire : nous ne vous les demanderons jamais.</p>
  </div>`);
  return { path, html: page({ path, title: 'Confidentialité et données personnelles | Les Ateliers Financiers', description: 'Comment Les Ateliers Financiers protègent vos données : simulateurs sans collecte, pas de cookie publicitaire, formulaires utilisés uniquement pour vous répondre.', crumbs: [[path, 'Confidentialité']], body, navActive: '' }) };
}

function merci() {
  const path = '/merci/';
  const body = plain(`<div class="prose"><p class="eyebrow">Message envoyé</p><h1 style="font-size:clamp(34px,4.4vw,54px)">Merci, votre message est bien arrivé</h1><p class="lead">Nous vous répondons par e-mail ou par téléphone. En attendant, nos simulateurs et nos outils restent à votre disposition.</p><p style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn b1" href="/simulateurs/">Voir les simulateurs</a><a class="btn b2" href="/">Retour à l'accueil</a></p></div>`);
  return { path, html: page({ path, title: 'Message envoyé | Les Ateliers Financiers', description: 'Votre message a bien été envoyé aux Ateliers Financiers.', crumbs: [[path, 'Merci']], body, noindex: true, navActive: '' }) };
}

function notFound() {
  const body = plain(`<div class="prose"><p class="eyebrow">Erreur 404</p><h1 style="font-size:clamp(34px,4.4vw,54px)">Cette page n'existe pas (ou plus)</h1><p class="lead">L'adresse a peut-être changé. Voici les pages les plus utiles :</p>
  <ul><li><a href="/">Accueil de l'association</a></li><li><a href="/simulateurs/">Simulateurs de crédit</a></li><li><a href="/outils.html">Outils budget et entreprise</a></li><li><a href="/#contact">Nous contacter</a></li></ul></div>`);
  return { file: '404.html', path: '/404.html', html: page({ path: '/404.html', title: 'Page introuvable | Les Ateliers Financiers', description: 'Page introuvable.', crumbs: [], body, noindex: true, navActive: '' }) };
}

export default function build() {
  return [hub(), hypotheses(), privacy(), merci(), notFound()];
}
