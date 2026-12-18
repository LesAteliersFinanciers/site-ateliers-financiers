import * as F from '../../js/finance.js';
import { page, hero, field, disclaimer, resultActions, guide, faqJsonLd, appJsonLd, related, helpBand } from '../layout.js';

const e0 = (x) => Math.round(x).toLocaleString('fr-FR').replace(/\s/g, '\u202f') + '\u202f€';

export default function build() {
  const path = '/simulation-rachat-credit/';
  const title = "Simulation rachat de crédits : mensualité et vrai coût | Ateliers Financiers";
  const description = "Comparez mensualité, durée et surtout coût total avant et après un rachat de crédits, indemnités et frais compris. Simulateur indépendant, sans démarchage.";

  const loans = [
    { type: 'auto', balance: 12000, monthly: 350, monthsLeft: 38, rate: 5 },
    { type: 'renouvelable', balance: 4000, monthly: 150, monthsLeft: 30, rate: 18 },
    { type: 'perso', balance: 8000, monthly: 250, monthsLeft: 36, rate: 7 },
  ];
  const ex = F.consolidation({ loans, fees: 800, annualRate: 6, months: 84, income: 2200 });
  const ex60 = F.consolidation({ loans, fees: 800, annualRate: 6, months: 60, income: 2200 });

  const faq = [
    ['Un rachat de crédits fait-il faire des économies ?', '<p>Il fait presque toujours baisser la mensualité, parce que la durée s\'allonge. Mais le coût total augmente le plus souvent : on rembourse plus longtemps, avec des frais en plus. Il n\'y a une vraie économie que si le nouveau taux est nettement plus bas que ceux des crédits regroupés, sans allonger beaucoup la durée.</p>'],
    ['Quels frais prévoir pour un rachat de crédits ?', '<p>Les indemnités de remboursement anticipé des anciens crédits, les frais de dossier du nouveau prêt, les frais de garantie (caution ou hypothèque si un crédit immobilier est inclus), l\'assurance emprunteur et, le cas échéant, les frais d\'un intermédiaire. Tous doivent figurer dans l\'offre.</p>'],
    ['Combien coûtent les indemnités de remboursement anticipé ?', '<p>Pour un crédit immobilier : au plus 6 mois d\'intérêts sur la somme remboursée, dans la limite de 3 % du capital restant dû. Pour un crédit à la consommation à taux fixe : au plus 1 % de la somme remboursée s\'il reste plus d\'un an, 0,5 % sinon, et rien si le remboursement ne dépasse pas 10 000 € sur 12 mois. Le simulateur applique ces plafonds par défaut ; votre contrat peut prévoir moins.</p>'],
    ['Le rachat de crédits est-il une solution au surendettement ?', '<p>Pas toujours. Si les difficultés viennent d\'un budget durablement déséquilibré, un nouveau crédit plus long peut retarder le problème sans le régler. La procédure de surendettement est gratuite et peut être plus adaptée ; à La Réunion, le dossier se dépose auprès de l\'IEDOM, qui tient la commission de surendettement. L\'association peut vous aider à faire le point, gratuitement.</p>'],
    ['Faut-il passer par un intermédiaire ?', '<p>Ce n\'est pas obligatoire : vous pouvez demander directement à des banques. Un intermédiaire en opérations de banque doit être immatriculé à l\'ORIAS et ne peut pas vous réclamer d\'argent avant le déblocage des fonds. Vérifiez son immatriculation sur orias.fr.</p>'],
  ];

  const sections = [
    ['principe', 'Le principe du regroupement de crédits', `
      <p>Un nouveau prêt rembourse d'un coup tous vos crédits en cours. Il ne reste qu'une seule mensualité, en général plus basse, car elle est étalée sur une durée plus longue.</p>
      <p>C'est utile pour soulager un budget trop tendu. Mais <strong>une mensualité plus basse n'est pas une économie</strong> : il faut regarder ce que vous paierez au total.</p>`],
    ['exemple', 'Exemple : la mensualité baisse, le coût monte', `
      <div class="ex"><h3>Trois crédits regroupés</h3>
        <p>Un crédit auto (12 000 € restant dus, 350 € par mois pendant 38 mois), un crédit renouvelable (4 000 €, 150 € par mois pendant 30 mois) et un prêt personnel (8 000 €, 250 € par mois pendant 36 mois). Hypothèse de regroupement : 6 % sur 7 ans, 800 € de frais.</p>
        <div class="scroll"><table><thead><tr><th></th><th class="n">Aujourd'hui</th><th class="n">Regroupé sur 7 ans</th><th class="n">Regroupé sur 5 ans</th></tr></thead><tbody>
          <tr><td>Mensualité</td><td class="n">${e0(ex.sumMonthly)}</td><td class="n">${e0(ex.newMonthly)}</td><td class="n">${e0(ex60.newMonthly)}</td></tr>
          <tr><td>Durée</td><td class="n">${ex.maxMonths} mois</td><td class="n">84 mois</td><td class="n">60 mois</td></tr>
          <tr><td>Total restant à payer</td><td class="n">${e0(ex.sumRemaining)}</td><td class="n">${e0(ex.totalAfter)}</td><td class="n">${e0(ex60.totalAfter)}</td></tr>
          <tr><td>Différence de coût</td><td class="n">–</td><td class="n"><strong>+${e0(ex.extraCost)}</strong></td><td class="n"><strong>${ex60.extraCost >= 0 ? '+' : ''}${e0(ex60.extraCost)}</strong></td></tr>
        </tbody></table></div>
        <p style="margin:0">Sur 7 ans, la mensualité baisse de ${e0(ex.monthlyGain)}, mais l'opération coûte ${e0(ex.extraCost)} de plus. Dans cet exemple, il faudrait une durée de ${ex.breakEven} mois au plus pour ne pas payer davantage qu'aujourd'hui.</p>
      </div>`],
    ['quand', 'Quand un regroupement peut avoir du sens', `
      <ul>
        <li>Vos mensualités vous empêchent de payer vos charges courantes, et vous préférez payer plus au total pour retrouver de l'air chaque mois.</li>
        <li>Vos crédits actuels ont des taux élevés (crédit renouvelable notamment) et le nouveau taux est nettement plus bas, sur une durée proche.</li>
        <li>Vous voulez simplifier : une seule échéance, une seule date.</li>
      </ul>
      <div class="callout"><p>Avant de signer, comparez toujours trois chiffres de l'offre : la nouvelle mensualité, la nouvelle durée et le <strong>coût total du crédit</strong> (avec le TAEG). Notre simulateur les met côte à côte.</p></div>`],
    ['alternatives', 'Les autres pistes à regarder d\'abord', `
      <ul>
        <li><strong>Négocier avec vos prêteurs</strong> : report d'échéances, modulation, renégociation du taux.</li>
        <li><strong>Solder le crédit le plus cher</strong> avec une épargne disponible, souvent un crédit renouvelable.</li>
        <li><strong>Revoir le budget</strong> avec notre outil <a href="/outils.html#budget">Mon budget du mois</a>.</li>
        <li><strong>En cas de difficultés durables</strong>, le dossier de surendettement est gratuit (à La Réunion, il se dépose auprès de l'IEDOM), et des structures sociales comme les Points conseil budget accompagnent gratuitement.</li>
      </ul>`],
  ];

  const sources = `<ul>
    <li><a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F1669" rel="noopener">Service-Public.fr : remboursement anticipé d'un crédit immobilier</a></li>
    <li><a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2440" rel="noopener">Service-Public.fr : remboursement anticipé d'un crédit à la consommation</a> (règles des contrats signés avant le 20 novembre 2026 ; une réforme s'applique aux offres émises depuis cette date)</li>
    <li><a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2900" rel="noopener">Service-Public.fr : déposer un dossier de surendettement</a></li>
    <li><a href="https://www.orias.fr/" rel="noopener">ORIAS : registre des intermédiaires</a></li>
    <li><a href="/docs/hypotheses-de-calcul/">Nos hypothèses et formules de calcul</a></li>
  </ul>`;

  const body = `
${hero({
    crumbs: [['/simulateurs/', 'Simulateurs'], [path, 'Rachat de crédits']],
    eyebrow: 'Simulateur indépendant · Rachat de crédits',
    h1: 'Simulation de rachat de crédits',
    lead: 'Regrouper ses crédits fait baisser la mensualité. Mais combien cela coûte-t-il au total ? Entrez vos crédits : le simulateur compare honnêtement les deux situations.',
  })}

<section class="band simu" aria-label="Simulateur">
  <div class="wrap sgrid">
    <form class="card" id="sim" novalidate onsubmit="return false">
      <fieldset class="fs"><legend><i>1</i>Vos crédits en cours</legend>
        <p class="help" style="margin:-6px 0 14px;font-size:14.5px;color:var(--soft)">Les montants figurent sur vos relevés ou votre tableau d'amortissement. Les indemnités de remboursement anticipé sont estimées au plafond légal ; corrigez-les si votre contrat prévoit moins.</p>
        <div class="loans" id="loans"></div>
        <button type="button" class="add" id="add" style="margin-top:14px">+ Ajouter un crédit</button>
      </fieldset>
      <fieldset class="fs"><legend><i>2</i>Le regroupement envisagé</legend>
        <div class="row">
          ${field({ id: 'rc-taux', label: 'Taux nominal annuel', small: 'hypothèse', unit: '%', dec: 2, value: 6, min: 0, max: 25, range: [0, 12, 0.05], help: 'Prenez le taux de l\'offre reçue.' })}
          ${field({ id: 'rc-dur', label: 'Durée', unit: 'mois', value: 84, min: 6, max: 420, range: [12, 300, 6] })}
          ${field({ id: 'rc-ass', label: 'Taux d\'assurance annuel', unit: '%', dec: 3, value: 0, min: 0, max: 5, optional: true, help: 'Sur le capital emprunté.' })}
          ${field({ id: 'rc-tre', label: 'Trésorerie supplémentaire', value: 0, min: 0, max: 1000000, optional: true, help: 'Somme en plus demandée pour un projet.' })}
          ${field({ id: 'rc-fd', label: 'Frais de dossier', value: 800, min: 0, max: 100000, optional: true })}
          ${field({ id: 'rc-fg', label: 'Frais de garantie', value: 0, min: 0, max: 100000, optional: true, help: 'Caution ou hypothèque, surtout si un crédit immobilier est inclus.' })}
          ${field({ id: 'rc-fi', label: 'Frais d\'intermédiaire', value: 0, min: 0, max: 100000, optional: true, help: 'Jamais payables avant le déblocage des fonds.' })}
          ${field({ id: 'rc-rev', label: 'Revenus mensuels du foyer', small: 'facultatif', value: 2200, min: 0, max: 1000000, optional: true, help: 'Pour comparer le taux d\'endettement.' })}
        </div>
      </fieldset>
    </form>

    <aside class="card result" aria-labelledby="r-title" aria-live="polite">
      <p class="r-k" id="r-title">Nouvelle mensualité estimée</p>
      <p class="r-big" id="r-mens">–</p>
      <p class="r-sub" id="r-sub"></p>
      <p class="r-alert" id="r-alert"></p>
      <div class="r-grid">
        <div><span>Gain de trésorerie mensuel</span><b id="r-gain">–</b></div>
        <div><span>Différence de coût total</span><b id="r-cost">–</b></div>
        <div><span>Capital regroupé</span><b id="r-fin">–</b></div>
        <div><span>Durée</span><b id="r-dur">–</b></div>
        <div><span>Indemnités et frais</span><b id="r-fees">–</b></div>
        <div><span>Taux d'endettement</span><b id="r-ratio">–</b></div>
      </div>
      ${resultActions()}
    </aside>
  </div>
</section>

<section class="band ana" aria-label="Comparaison détaillée">
  <div class="wrap">
    <div class="card">
      <div class="ch"><div><h2>Avant et après, côte à côte</h2><p>Deux questions différentes : combien je paie chaque mois, et combien je paie en tout.</p></div></div>
      <div class="cmp">
        <div><h3>Aujourd'hui</h3><dl id="cmp-before"></dl></div>
        <div class="after"><h3>Après regroupement</h3><dl id="cmp-after"></dl></div>
      </div>
      <div class="verdict">
        <div class="v1" id="v-month"><span>Chaque mois</span><b>–</b><p></p></div>
        <div class="v2" id="v-total"><span>Au total</span><b>–</b><p></p></div>
      </div>
    </div>
    <div class="card">
      <div class="ch"><div><h2>Vos mensualités dans le temps</h2><p>Aujourd'hui, vos crédits s'arrêtent les uns après les autres. Après regroupement, une seule mensualité, plus longtemps.</p></div>
        <ul class="legend"><li><i class="line" style="background:var(--cor)"></i>Situation actuelle</li><li><i class="line" style="background:var(--deep)"></i>Après regroupement</li></ul></div>
      <div class="chart" id="c-time"></div>
    </div>
    <div class="card">
      <div class="ch"><div><h2>Détail de vos crédits</h2><p>Ce qu'il reste à payer sur chaque crédit, et l'indemnité retenue.</p></div></div>
      <div class="scroll"><table class="amort" id="detail"></table></div>
    </div>
    <div style="margin-top:22px">${disclaimer('Cette comparaison ne remplace pas l\'offre de prêt, qui doit indiquer le coût total, le TAEG et la durée.')}</div>
  </div>
</section>

${guide(sections, faq, sources)}
${related(['endettement', 'budget', 'capacite', 'immo'])}
${helpBand('Simulation rachat de crédits')}
`;

  return {
    path,
    html: page({
      path, title, description,
      ogTitle: 'Rachat de crédits : la mensualité baisse, mais le coût total ?',
      crumbs: [['/simulateurs/', 'Simulateurs'], [path, 'Rachat de crédits']],
      jsonld: [appJsonLd({ name: 'Simulateur de rachat de crédits', path, description }), faqJsonLd(faq)],
      body,
      script: '/js/sim-rachat.js',
    }),
  };
}
