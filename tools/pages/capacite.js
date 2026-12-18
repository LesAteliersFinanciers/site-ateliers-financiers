import * as F from '../../js/finance.js';
import { page, hero, field, disclaimer, resultActions, guide, faqJsonLd, appJsonLd, related, helpBand } from '../layout.js';

const e0 = (x) => Math.round(x).toLocaleString('fr-FR').replace(/\s/g, '\u202f') + '\u202f€';

export default function build() {
  const path = '/calcul-capacite-emprunt/';
  const title = "Capacité d'emprunt : combien puis-je emprunter ? | Ateliers Financiers";
  const description = "Calculez votre capacité d'emprunt avec la règle des 35 % : mensualité maximale, taux d'endettement, reste à vivre et budget d'achat. Gratuit et indépendant.";

  const ex = F.borrowingCapacity({ income: 3000, charges: 0, maxRatio: 35, months: 300, annualRate: 3.5, insuranceRate: 0.3, contribution: 20000, feesPct: 8 });
  const ex20 = F.borrowingCapacity({ income: 3000, charges: 0, maxRatio: 35, months: 240, annualRate: 3.5, insuranceRate: 0.3 });
  const exC = F.borrowingCapacity({ income: 3000, charges: 250, maxRatio: 35, months: 300, annualRate: 3.5, insuranceRate: 0.3 });

  const faq = [
    ['Comment est calculée la capacité d\'emprunt ?', `<p>On part de la mensualité maximale : 35 % des revenus nets avant impôt, moins les mensualités des crédits déjà en cours. On en déduit le capital qu'une telle mensualité permet de rembourser, selon la durée, le taux et l'assurance. Avec 3 000 € de revenus, sans autre crédit, sur 25 ans à 3,5 % et 0,30 % d'assurance, on obtient environ ${e0(ex.principal)}.</p>`],
    ['Les 35 % comprennent-ils l\'assurance ?', '<p>Oui. Depuis les règles du Haut Conseil de stabilité financière, le taux d\'effort de 35 % se calcule assurance emprunteur comprise.</p>'],
    ['Quels revenus sont pris en compte ?', '<p>Les revenus nets avant impôt sur le revenu, réguliers et durables : salaires, revenus d\'indépendant sur plusieurs années, pensions de retraite… Les primes exceptionnelles, les revenus récents ou variables, et une partie des loyers perçus peuvent être retenus seulement en partie. Chaque banque a sa propre méthode.</p>'],
    ['Qu\'est-ce que le reste à vivre ?', '<p>C\'est ce qui reste chaque mois une fois toutes les mensualités payées. Il n\'existe pas de minimum légal : chaque banque fixe ses propres repères, selon la taille du foyer et le niveau de revenus. Un taux d\'endettement sous 35 % ne garantit pas un reste à vivre suffisant si les revenus sont modestes.</p>'],
    ['Peut-on dépasser 35 % d\'endettement ?', '<p>Les banques peuvent accorder une partie limitée de leurs crédits au-delà des règles (20 % de leur production trimestrielle), en priorité pour l\'achat d\'une résidence principale. Ce n\'est pas un droit : c\'est une dérogation que la banque décide au cas par cas.</p>'],
  ];

  const sections = [
    ['methode', 'La méthode de calcul, étape par étape', `
      <ol>
        <li><strong>Revenus retenus</strong> : revenus nets mensuels avant impôt, plus les autres revenus réguliers que vous indiquez.</li>
        <li><strong>Mensualité maximale</strong> : revenus × 35 % (ou le pourcentage que vous choisissez), moins les mensualités des crédits en cours et les pensions versées.</li>
        <li><strong>Capital empruntable</strong> : le montant dont la mensualité, assurance comprise, est égale à cette mensualité maximale, pour la durée et le taux indiqués.</li>
        <li><strong>Budget d'achat</strong> : capital empruntable + apport, moins les frais de notaire estimés.</li>
      </ol>
      <div class="ex"><h3>Exemple chiffré</h3>
        <p>Un couple gagne 3 000 € nets par mois au total, sans autre crédit. Hypothèses : 25 ans, 3,5 %, assurance 0,30 % par an, 20 000 € d'apport et 8 % de frais de notaire.</p>
        <table><tbody>
          <tr><td>Mensualité maximale (35 %)</td><td class="n">${e0(ex.maxPayment)}</td></tr>
          <tr><td>Capacité d'emprunt</td><td class="n"><strong>${e0(ex.principal)}</strong></td></tr>
          <tr><td>Budget d'achat, frais de notaire déduits</td><td class="n">${e0(ex.budget)}</td></tr>
          <tr><td>Même calcul sur 20 ans</td><td class="n">${e0(ex20.principal)}</td></tr>
          <tr><td>Avec un crédit auto de 250 € par mois en cours</td><td class="n">${e0(exC.principal)}</td></tr>
        </tbody></table>
        <p style="margin:0">Un crédit auto de 250 € par mois réduit la capacité d'emprunt de ${e0(ex.principal - exC.principal)} : c'est souvent le levier le plus fort avant un projet immobilier.</p>
      </div>`],
    ['leviers', 'Ce qui fait vraiment varier votre capacité', `
      <ul>
        <li><strong>Les crédits en cours</strong> : chaque euro de mensualité existante est retiré de la mensualité possible.</li>
        <li><strong>La durée</strong> : plus elle est longue, plus le capital empruntable augmente, mais le coût total aussi. La durée est en principe plafonnée à 25 ans.</li>
        <li><strong>Le taux et l'assurance</strong> : un demi-point de taux change sensiblement le montant. Comparez les scénarios dans le tableau du simulateur.</li>
        <li><strong>L'apport</strong> : il ne change pas la mensualité possible, mais il augmente le budget d'achat et rassure la banque, notamment pour couvrir les frais de notaire.</li>
      </ul>`],
    ['reste', 'Le reste à vivre : le vrai test de votre budget', `
      <p>Le taux d'endettement ne dit pas tout. Avec 1 800 € de revenus, 35 % d'endettement laisse 1 170 € pour vivre ; avec 6 000 €, il en laisse 3 900 €. Le simulateur affiche votre reste à vivre total et par personne : comparez-le à vos vraies dépenses avec notre outil <a href="/outils.html#budget">Mon budget du mois</a>.</p>
      <div class="callout"><p>Prévoyez aussi une épargne de précaution après l'achat : taxe foncière, entretien, imprévus. Notre outil <a href="/outils.html#epargne">Mon épargne de précaution</a> aide à fixer un objectif.</p></div>`],
  ];

  const sources = `<ul>
    <li><a href="https://www.economie.gouv.fr/hcsf/mesures/mesure-relative-loctroi-de-credits-immobiliers" rel="noopener">Haut Conseil de stabilité financière : mesure relative à l'octroi de crédits immobiliers</a></li>
    <li><a href="https://www.anil.org/adil-974/" rel="noopener">ADIL de La Réunion : conseil gratuit sur le financement du logement</a></li>
    <li><a href="/docs/hypotheses-de-calcul/">Nos hypothèses et formules de calcul</a></li>
  </ul>`;

  const body = `
${hero({
    crumbs: [['/simulateurs/', 'Simulateurs'], [path, 'Capacité d\'emprunt']],
    eyebrow: 'Simulateur gratuit · Capacité d\'emprunt',
    h1: 'Combien puis-je emprunter ?',
    lead: 'Estimez votre capacité d\'emprunt avec la règle des 35 % appliquée par les banques, et vérifiez ce qu\'il vous restera pour vivre chaque mois.',
  })}

<section class="band simu" aria-label="Simulateur">
  <div class="wrap sgrid">
    <form class="card" id="sim" novalidate onsubmit="return false">
      <fieldset class="fs"><legend><i>1</i>Vos revenus mensuels</legend>
        <div class="row">
          ${field({ id: 'ca-rev', label: 'Revenus nets du foyer', small: 'avant impôt', value: 3000, min: 0, max: 1000000, range: [500, 12000, 50], help: 'Salaires, pensions de retraite, revenus d\'indépendant réguliers.' })}
          ${field({ id: 'ca-rev2', label: 'Autres revenus réguliers', value: 0, min: 0, max: 1000000, optional: true, help: 'Loyers perçus, pension reçue… La banque peut n\'en retenir qu\'une partie.' })}
        </div>
      </fieldset>
      <fieldset class="fs"><legend><i>2</i>Vos charges mensuelles</legend>
        <div class="row">
          ${field({ id: 'ca-cred', label: 'Crédits en cours', value: 0, min: 0, max: 1000000, optional: true, help: 'Mensualités de vos prêts qui continueront après l\'achat.' })}
          ${field({ id: 'ca-pens', label: 'Pensions versées', value: 0, min: 0, max: 1000000, optional: true, help: 'Pension alimentaire, prestation compensatoire.' })}
          ${field({ id: 'ca-ch', label: 'Autres charges fixes', value: 0, min: 0, max: 1000000, optional: true, help: 'Pour le reste à vivre seulement : électricité, assurances…' })}
          ${field({ id: 'ca-pers', label: 'Personnes dans le foyer', unit: 'pers.', value: 2, min: 1, max: 15 })}
        </div>
      </fieldset>
      <fieldset class="fs"><legend><i>3</i>Votre futur crédit</legend>
        <div class="row">
          ${field({ id: 'ca-dur', label: 'Durée', unit: 'ans', value: 25, min: 1, max: 35, range: [5, 30, 1] })}
          ${field({ id: 'ca-taux', label: 'Taux nominal annuel', small: 'hypothèse', unit: '%', dec: 2, value: 3.5, min: 0, max: 25, range: [0, 8, 0.05] })}
          ${field({ id: 'ca-ass', label: 'Taux d\'assurance annuel', unit: '%', dec: 3, value: 0.3, min: 0, max: 5 })}
          ${field({ id: 'ca-max', label: 'Taux d\'endettement maximal', unit: '%', dec: 1, value: 35, min: 1, max: 60, help: '35 % : la règle appliquée par les banques.' })}
          ${field({ id: 'ca-app', label: 'Apport personnel', value: 20000, min: 0, max: 20000000, optional: true })}
          ${field({ id: 'ca-not', label: 'Frais de notaire estimés', unit: '%', dec: 2, value: 8, min: 0, max: 20, help: 'Souvent cité : 7 à 8 % dans l\'ancien, 2 à 3 % dans le neuf.' })}
        </div>
      </fieldset>
    </form>

    <aside class="card result" aria-labelledby="r-title" aria-live="polite">
      <p class="r-k" id="r-title">Capacité d'emprunt estimée</p>
      <p class="r-big" id="r-cap">–</p>
      <p class="r-sub" id="r-sub"></p>
      <p class="r-alert" id="r-alert"></p>
      <div class="r-grid">
        <div><span>Budget d'achat (hors frais)</span><b id="r-bud">–</b></div>
        <div><span>Mensualité maximale</span><b id="r-mens">–</b></div>
        <div><span>Taux d'endettement après achat</span><b id="r-ratio">–</b></div>
        <div><span>Reste à vivre</span><b id="r-rav">–</b></div>
        <div><span>Reste à vivre par personne</span><b id="r-ravp">–</b></div>
        <div><span>Coût total du crédit</span><b id="r-cout">–</b></div>
      </div>
      <p class="r-k" style="margin-top:4px">Votre taux d'endettement</p>
      <div class="gauge" id="r-gauge" aria-hidden="true"><em id="r-gl"></em><i></i><small style="left:70%">35 %</small></div>
      ${resultActions()}
    </aside>
  </div>
</section>

<section class="band ana" aria-label="Analyse détaillée">
  <div class="wrap">
    <div class="card">
      <div class="ch"><div><h2>Où vont vos revenus après l'achat</h2><p>Répartition de vos revenus mensuels.</p></div>
        <ul class="legend"><li><i style="background:var(--cor)"></i>Crédits en cours et pensions</li><li><i style="background:var(--deep)"></i>Nouveau crédit</li><li><i style="background:var(--sea)"></i>Autres charges fixes</li><li><i style="background:var(--cur)"></i>Reste à vivre</li></ul></div>
      <div id="c-split"></div>
    </div>
    <div class="card scen-band">
      <div class="ch"><div><h2>Votre capacité selon la durée et le taux</h2><p>Capital empruntable et budget d'achat correspondant. Cliquez sur une case pour l'appliquer.</p></div></div>
      <div class="scroll"><table class="scen" id="scen"></table></div>
    </div>
    <div style="margin-top:22px">${disclaimer('La banque étudiera aussi la stabilité de vos revenus, votre épargne et la tenue de vos comptes.')}</div>
  </div>
</section>

${guide(sections, faq, sources)}
${related(['immo', 'endettement', 'budget', 'rachat'])}
${helpBand('Calcul capacité d\'emprunt')}
`;

  return {
    path,
    html: page({
      path, title, description,
      ogTitle: 'Combien puis-je emprunter ? Calcul de capacité d\'emprunt',
      crumbs: [['/simulateurs/', 'Simulateurs'], [path, 'Capacité d\'emprunt']],
      jsonld: [appJsonLd({ name: 'Calcul de capacité d\'emprunt', path, description }), faqJsonLd(faq)],
      body,
      script: '/js/sim-capacite.js',
    }),
  };
}
