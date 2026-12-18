import * as F from '../../js/finance.js';
import { page, hero, field, disclaimer, resultActions, guide, faqJsonLd, appJsonLd, related, helpBand } from '../layout.js';

export default function build() {
  const path = '/calcul-taux-endettement/';
  const title = "Calcul du taux d'endettement : formule et simulateur | Ateliers Financiers";
  const description = "Calculez votre taux d'endettement : part de vos revenus consacrée aux crédits, marge avant 35 % et effet d'un nouveau prêt. Formule expliquée et exemple.";
  const faq = [
    ['Quelle est la formule du taux d\'endettement ?', '<p>Taux d\'endettement = total des mensualités de crédit (assurance comprise) ÷ revenus nets mensuels avant impôt × 100. Avec 700 € de mensualités pour 2 000 € de revenus, le taux est de 35 %.</p>'],
    ['Le loyer compte-t-il dans le taux d\'endettement ?', '<p>Pour un achat de résidence principale, le loyer actuel disparaît après l\'achat : il n\'entre pas dans le calcul. Les pensions versées, en revanche, sont généralement comptées comme des charges. Les méthodes varient selon les banques.</p>'],
    ['Quel taux d\'endettement maximum ?', '<p>Pour les crédits immobiliers, les banques appliquent la règle du Haut Conseil de stabilité financière : 35 % maximum, assurance comprise, avec une marge de dérogation limitée. Pour un crédit à la consommation, il n\'y a pas de seuil réglementaire chiffré, mais le prêteur doit vérifier votre solvabilité.</p>'],
    ['Comment baisser son taux d\'endettement ?', '<p>Solder un petit crédit, éviter les nouveaux achats à crédit (y compris le paiement fractionné), allonger une durée ou regrouper des crédits. Attention : allonger la durée réduit la mensualité mais augmente presque toujours le coût total.</p>'],
  ];
  const sections = [
    ['formule', 'La formule, simplement', `
      <p>Le taux d'endettement mesure la part de vos revenus qui part chaque mois dans des remboursements de crédit.</p>
      <div class="callout"><p><strong>Taux d'endettement = mensualités de crédit ÷ revenus nets avant impôt × 100</strong></p></div>
      <div class="ex"><h3>Exemple</h3><p>Revenus : 2 400 € par mois. Crédit auto : 280 €. Crédit renouvelable : 90 €. Total des mensualités : 370 €. Taux d'endettement : 370 ÷ 2 400 = ${(370 / 2400 * 100).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} %. Marge avant 35 % : ${(2400 * 0.35 - 370).toLocaleString('fr-FR')} € de mensualité.</p></div>`],
    ['limites', 'Ce que ce chiffre ne dit pas', `
      <p>Deux foyers au même taux d'endettement peuvent vivre des situations très différentes. Avec des revenus modestes, il reste peu une fois les crédits payés. Regardez aussi votre <strong>reste à vivre</strong>, et faites le point avec <a href="/outils.html#budget">Mon budget du mois</a>.</p>
      <p>Si vos mensualités deviennent trop lourdes, n'attendez pas les incidents de paiement : parlez-en à votre banque, et sachez qu'un dossier de surendettement peut être déposé gratuitement : à La Réunion, la commission de surendettement est tenue par l'IEDOM (Institut d'émission des départements d'outre-mer), qui joue ce rôle à la place de la Banque de France. Vous pouvez aussi nous écrire : l'association vous aide gratuitement à y voir clair.</p>`],
  ];
  const sources = `<ul>
    <li><a href="https://www.economie.gouv.fr/hcsf/mesures/mesure-relative-loctroi-de-credits-immobiliers" rel="noopener">Haut Conseil de stabilité financière : mesure relative à l'octroi de crédits immobiliers</a></li>
    <li><a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2900" rel="noopener">Service-Public.fr : déposer un dossier de surendettement</a></li>
    <li><a href="https://www.iedom.fr/" rel="noopener">IEDOM : commission de surendettement de La Réunion</a></li>
  </ul>`;
  const body = `
${hero({
    crumbs: [['/simulateurs/', 'Simulateurs'], [path, 'Taux d\'endettement']],
    eyebrow: 'Simulateur gratuit · Taux d\'endettement',
    h1: 'Calculer son taux d\'endettement',
    lead: 'Quelle part de vos revenus part dans vos crédits ? Calculez-la, voyez votre marge avant 35 % et testez l\'effet d\'un nouveau prêt.',
  })}
<section class="band simu" aria-label="Simulateur">
  <div class="wrap sgrid">
    <form class="card" id="sim" novalidate onsubmit="return false">
      <fieldset class="fs"><legend><i>1</i>Vos revenus mensuels</legend>
        <div class="row">
          ${field({ id: 'ed-rev', label: 'Revenus nets du foyer', small: 'avant impôt', value: 2400, min: 0, max: 1000000, range: [500, 10000, 50] })}
          ${field({ id: 'ed-rev2', label: 'Autres revenus réguliers', value: 0, min: 0, max: 1000000, optional: true })}
        </div>
      </fieldset>
      <fieldset class="fs"><legend><i>2</i>Vos mensualités actuelles</legend>
        <div class="row">
          ${field({ id: 'ed-c1', label: 'Crédit immobilier', value: 0, min: 0, max: 1000000, optional: true })}
          ${field({ id: 'ed-c2', label: 'Crédit auto ou prêt personnel', value: 280, min: 0, max: 1000000, optional: true })}
          ${field({ id: 'ed-c3', label: 'Crédit renouvelable', value: 90, min: 0, max: 1000000, optional: true })}
          ${field({ id: 'ed-c4', label: 'Paiements fractionnés, autres', value: 0, min: 0, max: 1000000, optional: true, help: 'Achats en 3 ou 4 fois, location avec option d\'achat…' })}
          ${field({ id: 'ed-pens', label: 'Pensions versées', value: 0, min: 0, max: 1000000, optional: true })}
          ${field({ id: 'ed-max', label: 'Seuil de référence', unit: '%', dec: 1, value: 35, min: 1, max: 100 })}
        </div>
      </fieldset>
      <fieldset class="fs"><legend><i>3</i>Un nouveau crédit ?</legend>
        <div class="row">
          ${field({ id: 'ed-new', label: 'Mensualité envisagée', value: 0, min: 0, max: 1000000, optional: true, range: [0, 3000, 10], help: 'Assurance comprise. Laissez 0 pour voir votre situation actuelle.', full: true })}
        </div>
      </fieldset>
    </form>
    <aside class="card result" aria-labelledby="r-title" aria-live="polite">
      <p class="r-k" id="r-title">Taux d'endettement actuel</p>
      <p class="r-big" id="r-ratio">–</p>
      <p class="r-sub" id="r-sub"></p>
      <div class="gauge" id="r-gauge" aria-hidden="true"><em id="r-gl"></em><i></i><small style="left:70%">35 %</small></div>
      <p class="r-alert" id="r-alert"></p>
      <div class="r-grid">
        <div><span>Mensualités actuelles</span><b id="r-ch">–</b></div>
        <div><span>Marge avant le seuil</span><b id="r-marge">–</b></div>
        <div><span>Taux avec le nouveau crédit</span><b id="r-after">–</b></div>
        <div><span>Reste après crédits</span><b id="r-rest">–</b></div>
      </div>
      ${resultActions()}
    </aside>
  </div>
</section>
<section class="band ana" style="padding-bottom:0"><div class="wrap">${disclaimer('Chaque banque a sa propre méthode pour retenir les revenus et les charges.')}</div></section>
${guide(sections, faq, sources)}
${related(['capacite', 'rachat', 'immo', 'budget'])}
${helpBand('Calcul taux d\'endettement')}
`;
  return {
    path,
    html: page({
      path, title, description, ogTitle: 'Calculer son taux d\'endettement en 30 secondes',
      crumbs: [['/simulateurs/', 'Simulateurs'], [path, 'Taux d\'endettement']],
      jsonld: [appJsonLd({ name: 'Calcul du taux d\'endettement', path, description }), faqJsonLd(faq)],
      body, script: '/js/sim-endettement.js',
    }),
  };
}
