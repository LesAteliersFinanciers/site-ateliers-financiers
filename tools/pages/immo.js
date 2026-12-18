import * as F from '../../js/finance.js';
import { page, hero, field, seg, disclaimer, resultActions, guide, faqJsonLd, appJsonLd, related, helpBand, icon } from '../layout.js';

const e0 = (x) => Math.round(x).toLocaleString('fr-FR').replace(/\s/g, '\u202f') + '\u202f€';
const e2 = (x) => x.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\s/g, '\u202f') + '\u202f€';

export default function build() {
  const path = '/simulation-credit-immobilier/';
  const title = "Simulation crédit immobilier : mensualité, coût total, TAEG | Ateliers Financiers";
  const description = "Simulateur de prêt immobilier gratuit : mensualité avec et sans assurance, coût total, TAEG estimé, tableau d'amortissement et scénarios de taux et de durée.";

  // exemples chiffrés calculés avec le même moteur que le simulateur
  const ex = F.amortization({ principal: 200000, annualRate: 3.5, periods: 240, insuranceRate: 0.3 });
  const ex25 = F.amortization({ principal: 200000, annualRate: 3.5, periods: 300, insuranceRate: 0.3 });
  const exCrd = F.amortization({ principal: 200000, annualRate: 3.5, periods: 240, insuranceRate: 0.3, insuranceBase: 'remaining' });
  const taeg = F.apr(200000 - 3500, ex.rows.map((r) => r.total));

  const faq = [
    ['Comment calculer la mensualité d\'un prêt immobilier ?', `<p>Pour un prêt à mensualités constantes, la mensualité hors assurance vaut : capital × t ÷ (1 − (1 + t)<sup>−n</sup>), où t est le taux annuel divisé par 12 et n le nombre de mensualités. Pour 200 000 € à 3,5 % sur 20 ans, cela donne ${e2(ex.regularPayment)} par mois, hors assurance.</p>`],
    ['Quelle différence entre le taux nominal et le TAEG ?', '<p>Le taux nominal sert à calculer les intérêts. Le TAEG (taux annuel effectif global) ajoute tous les frais obligatoires pour obtenir le crédit : assurance exigée, frais de dossier, frais de garantie… C\'est le TAEG qu\'il faut comparer entre deux offres.</p>'],
    ['Le simulateur donne-t-il les taux actuels du marché ?', '<p>Non. Le taux proposé au départ est une hypothèse pour faire tourner le calcul. Remplacez-le par le taux de votre offre ou de votre devis. Les taux varient selon les banques, les profils et les périodes ; nous ne publions pas de « meilleur taux ».</p>'],
    ['Quelle durée maximale pour un crédit immobilier ?', '<p>Depuis la décision du Haut Conseil de stabilité financière (HCSF), les banques doivent en principe limiter la durée à 25 ans, ou 27 ans dans certains cas où l\'entrée dans le logement est différée (achat sur plan, construction, gros travaux). Elles disposent d\'une petite marge de dérogation.</p>'],
    ['L\'assurance emprunteur est-elle obligatoire ?', '<p>La loi ne l\'impose pas, mais les banques l\'exigent presque toujours pour un prêt immobilier. Vous pouvez choisir une autre assurance que celle de la banque si elle offre des garanties équivalentes, et en changer en cours de prêt.</p>'],
    ['Puis-je rembourser mon prêt plus tôt ?', '<p>Oui. Des indemnités de remboursement anticipé peuvent être prévues au contrat, mais elles sont plafonnées : au maximum 6 mois d\'intérêts sur la somme remboursée, dans la limite de 3 % du capital restant dû. Dans certains cas (vente liée à une mutation, un licenciement ou un décès), elles ne sont pas dues.</p>'],
  ];

  const sections = [
    ['calcul', 'Comment le simulateur calcule votre crédit', `
      <p>Le simulateur part du coût total de votre projet : prix du bien, travaux, frais de notaire, frais de garantie et de dossier. Il retire votre apport : le reste, c'est le montant à emprunter.</p>
      <p>Il calcule ensuite une mensualité constante avec la formule des prêts amortissables utilisée par les banques. Chaque mensualité contient une part d'intérêts, calculée sur le capital qui reste à rembourser, et une part de capital. Au début, les intérêts pèsent lourd ; à la fin, presque tout sert à rembourser le capital.</p>
      <div class="ex"><h3>Exemple chiffré</h3>
      <p>200 000 € empruntés à 3,5 % sur 20 ans, avec une assurance à 0,30 % par an sur le capital initial :</p>
      <table><tbody>
        <tr><td>Mensualité hors assurance</td><td class="n">${e2(ex.regularPayment)}</td></tr>
        <tr><td>Assurance par mois</td><td class="n">${e2(ex.regularInsurance)}</td></tr>
        <tr><td>Mensualité assurance comprise</td><td class="n"><strong>${e2(ex.regularPayment + ex.regularInsurance)}</strong></td></tr>
        <tr><td>Intérêts sur 20 ans</td><td class="n">${e0(ex.totalInterest)}</td></tr>
        <tr><td>Assurance sur 20 ans</td><td class="n">${e0(ex.totalInsurance)}</td></tr>
        <tr><td>Intérêts de la première mensualité</td><td class="n">${e2(ex.rows[0].interest)}</td></tr>
        <tr><td>Intérêts de la dernière mensualité</td><td class="n">${e2(ex.rows.at(-1).interest)}</td></tr>
      </tbody></table>
      <p style="margin:0">Le même prêt sur 25 ans fait baisser la mensualité à ${e2(ex25.regularPayment + ex25.regularInsurance)}, mais le coût des intérêts et de l'assurance passe de ${e0(ex.totalCost)} à ${e0(ex25.totalCost)}.</p></div>
      <p>Ces chiffres sont des exemples : ils ne décrivent pas les conditions d'une banque en particulier.</p>`],
    ['taeg', 'Taux nominal, assurance, TAEG : trois chiffres à ne pas confondre', `
      <ul>
        <li><strong>Le taux nominal</strong> sert à calculer les intérêts. Le simulateur utilise le taux mensuel proportionnel (taux annuel ÷ 12), comme les banques pour les prêts immobiliers.</li>
        <li><strong>Le taux d'assurance</strong> s'applique soit au capital emprunté au départ (la cotisation est la même chaque mois), soit au capital restant dû (elle diminue avec le temps).</li>
        <li><strong>Le TAEG</strong> regroupe tout ce que coûte le crédit : intérêts, assurance exigée, frais de dossier, frais de garantie. C'est le seul taux qui permet de comparer deux offres.</li>
      </ul>
      <p>Dans l'exemple ci-dessus, avec 1 000 € de frais de dossier et 2 500 € de frais de garantie, le TAEG estimé atteint ${taeg.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} % pour un taux nominal de 3,5 %. Le simulateur le calcule par la méthode actuarielle : il cherche le taux qui égalise l'argent reçu et l'ensemble des mensualités versées.</p>
      <div class="callout"><p>Le TAEG affiché ici est une estimation. Le TAEG officiel figure sur l'offre de prêt et sur la fiche d'information standardisée européenne (FISE) remise par la banque.</p></div>`],
    ['assurance', 'Assurance sur capital initial ou sur capital restant dû', `
      <p>À taux égal, une assurance calculée sur le capital restant dû coûte moins cher au total, car la base diminue. Pour 200 000 € sur 20 ans à 0,30 % : ${e0(ex.totalInsurance)} sur le capital initial, contre ${e0(exCrd.totalInsurance)} sur le capital restant dû.</p>
      <p>Comparez donc le coût total de l'assurance en euros, pas seulement son taux. Vous avez le droit de choisir une assurance externe à garanties équivalentes et d'en changer à tout moment.</p>`],
    ['banque', 'Ce que la banque regarde avant d\'accepter', `
      <p>Les banques appliquent les règles du Haut Conseil de stabilité financière (HCSF) :</p>
      <ul>
        <li>les mensualités de tous vos crédits, assurance comprise, ne doivent pas dépasser <strong>35 % de vos revenus nets avant impôt</strong> ;</li>
        <li>la durée ne doit pas dépasser <strong>25 ans</strong> (27 ans dans certains cas d'achat sur plan, de construction ou de gros travaux) ;</li>
        <li>une part limitée des dossiers peut déroger à ces règles, en priorité pour la résidence principale et les primo-accédants.</li>
      </ul>
      <p>Elles regardent aussi votre <strong>reste à vivre</strong>, votre apport, la stabilité de vos revenus et la tenue de vos comptes. Pour estimer ce que vous pouvez emprunter, utilisez notre <a href="/calcul-capacite-emprunt/">calcul de capacité d'emprunt</a>.</p>`],
    ['types', 'Prêt amortissable, différé, in fine', `
      <p><strong>Amortissable</strong> : la mensualité est constante et rembourse un peu de capital chaque mois. C'est le cas le plus courant pour une résidence principale.</p>
      <p><strong>Avec différé partiel</strong> : pendant quelques mois (par exemple le temps d'une construction), vous ne payez que les intérêts et l'assurance. Le capital est ensuite remboursé sur la durée restante, ce qui augmente le coût total.</p>
      <p><strong>In fine</strong> : vous ne payez que les intérêts chaque mois et remboursez tout le capital à la fin. Ce montage coûte beaucoup plus cher en intérêts et suppose de disposer du capital à l'échéance ; il est surtout utilisé pour certains investissements.</p>`],
    ['reunion', 'Acheter à La Réunion : les bons interlocuteurs', `
      <p>Avant de signer, vous pouvez faire relire votre projet gratuitement par l'<a href="https://www.anil.org/adil-974/" rel="noopener">ADIL de La Réunion</a>, qui donne des conseils juridiques, financiers et fiscaux neutres sur le logement.</p>
      <p>Les aides à l'accession (prêt à taux zéro, prêts des collectivités ou d'Action Logement…) ont des conditions qui changent régulièrement : vérifiez-les sur <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F10871" rel="noopener">Service-Public.fr</a> ou auprès de l'ADIL avant de les intégrer à votre plan de financement.</p>
      <p>Pour les frais de notaire, demandez une estimation au notaire. Le simulateur utilise un pourcentage que vous pouvez modifier.</p>`],
  ];

  const sources = `<ul>
    <li><a href="https://www.economie.gouv.fr/hcsf/mesures/mesure-relative-loctroi-de-credits-immobiliers" rel="noopener">Haut Conseil de stabilité financière : mesure relative à l'octroi de crédits immobiliers</a></li>
    <li><a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F1669" rel="noopener">Service-Public.fr : rembourser un crédit immobilier par anticipation</a></li>
    <li><a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F10871" rel="noopener">Service-Public.fr : prêt à taux zéro (PTZ)</a></li>
    <li><a href="https://www.anil.org/adil-974/" rel="noopener">ADIL de La Réunion</a></li>
    <li><a href="/docs/hypotheses-de-calcul/">Nos hypothèses et formules de calcul</a></li>
  </ul>`;

  const body = `
${hero({
    crumbs: [['/simulateurs/', 'Simulateurs'], [path, 'Crédit immobilier']],
    eyebrow: 'Simulateur gratuit · Crédit immobilier',
    h1: 'Simulation de crédit immobilier',
    lead: 'Calculez votre mensualité, le coût réel de votre prêt et voyez, année après année, ce que vous remboursez en capital, en intérêts et en assurance.',
  })}

<section class="band simu" aria-label="Simulateur">
  <div class="wrap sgrid">
    <form class="card" id="sim" novalidate onsubmit="return false">
      <fieldset class="fs"><legend><i>1</i>Votre projet</legend>
        <div class="row">
          ${field({ id: 'im-prix', label: 'Prix du bien', value: 250000, min: 0, max: 20000000, range: [20000, 1000000, 5000] })}
          ${field({ id: 'im-trav', label: 'Travaux', value: 0, min: 0, max: 5000000, optional: true })}
          ${field({ id: 'im-not', label: 'Frais de notaire', unit: '%', dec: 2, value: 8, min: 0, max: 20, help: 'Ordre de grandeur souvent cité : 7 à 8 % dans l\'ancien, 2 à 3 % dans le neuf. <span id="im-not-eur"></span>' })}
          ${field({ id: 'im-app', label: 'Apport personnel', value: 30000, min: 0, max: 20000000, range: [0, 300000, 1000] })}
        </div>
      </fieldset>
      <fieldset class="fs"><legend><i>2</i>Votre crédit</legend>
        <div class="row">
          ${field({ id: 'im-dur', label: 'Durée', unit: 'ans', value: 20, min: 1, max: 35, range: [5, 30, 1], help: 'Les banques se limitent en principe à 25 ans.' })}
          ${field({ id: 'im-taux', label: 'Taux nominal annuel', small: 'hypothèse', unit: '%', dec: 2, value: 3.5, min: 0, max: 25, range: [0, 8, 0.05], help: 'Remplacez-le par le taux de votre offre.' })}
          ${seg('im-type', 'Type de prêt', [['amortizing', 'Amortissable'], ['deferral', 'Avec différé'], ['infine', 'In fine']], 'amortizing')}
          ${field({ id: 'im-df', wid: 'im-df-wrap', hidden: true, full: true, label: 'Durée du différé partiel', unit: 'mois', value: 12, min: 1, max: 60, help: 'Pendant le différé, vous ne payez que les intérêts et l\'assurance.' })}
        </div>
      </fieldset>
      <fieldset class="fs"><legend><i>3</i>Assurance et frais bancaires</legend>
        <div class="row">
          ${field({ id: 'im-ass', label: 'Taux d\'assurance annuel', unit: '%', dec: 3, value: 0.3, min: 0, max: 5, range: [0, 1, 0.01], help: 'Pour l\'ensemble des emprunteurs.' })}
          ${seg('im-base', 'Calculée sur', [['initial', 'Le capital emprunté'], ['remaining', 'Le capital restant dû']], 'initial')}
          ${field({ id: 'im-gar', label: 'Frais de garantie', small: 'caution ou hypothèque', value: 2500, min: 0, max: 200000, optional: true })}
          ${field({ id: 'im-dos', label: 'Frais de dossier', value: 1000, min: 0, max: 50000, optional: true })}
          ${field({ id: 'im-aut', label: 'Autres frais financés', value: 0, min: 0, max: 500000, optional: true, help: 'Frais d\'intermédiaire, mobilier…', full: true })}
        </div>
      </fieldset>
    </form>

    <aside class="card result" aria-labelledby="r-title" aria-live="polite">
      <p class="r-k" id="r-title">Mensualité assurance comprise</p>
      <p class="r-big" id="r-mens">–</p>
      <p class="r-sub" id="r-sub"></p>
      <p class="r-alert" id="r-alert"></p>
      <div class="r-grid">
        <div><span>Montant emprunté</span><b id="r-cap">–</b></div>
        <div><span>Coût total du crédit</span><b id="r-cout">–</b></div>
        <div><span>Intérêts</span><b id="r-int">–</b></div>
        <div><span>Assurance</span><b id="r-ass">–</b></div>
        <div><span>TAEG estimé</span><b id="r-taeg">–</b></div>
        <div><span>Total remboursé</span><b id="r-tot">–</b></div>
      </div>
      <div class="donut" id="r-donut"></div>
      ${resultActions()}
    </aside>
  </div>
</section>

<section class="band ana" aria-label="Analyse détaillée">
  <div class="wrap">
    <div class="card">
      <div class="ch"><div><h2>Ce que vous remboursez chaque année</h2><p>Survolez une barre pour le détail. La courbe montre le capital qui reste à rembourser.</p></div>
        <ul class="legend"><li><i style="background:var(--deep)"></i>Capital</li><li><i style="background:var(--cor)"></i>Intérêts</li><li><i style="background:var(--cur)"></i>Assurance</li><li><i class="line" style="background:var(--sea)"></i>Capital restant dû</li></ul></div>
      <div class="chart" id="c-years"></div>
    </div>
    <div class="card scen-band">
      <div class="ch"><div><h2>Comparer d'autres taux et d'autres durées</h2><p>Mensualité assurance comprise et coût total du crédit (intérêts, assurance et frais bancaires). Cliquez sur une case pour l'appliquer.</p></div></div>
      <div class="scroll"><table class="scen" id="scen"></table></div>
    </div>
    <div class="card">
      <div class="tbar"><div class="ch" style="margin:0"><div><h2>Tableau d'amortissement</h2><p id="t-cap"></p></div></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <div class="seg" role="radiogroup" aria-label="Affichage du tableau"><label><input type="radio" name="t-view" value="y" checked><span>Par année</span></label><label><input type="radio" name="t-view" value="m"><span>Par mois</span></label></div>
          <button type="button" class="btn b2 sm" id="t-csv">${icon('down')}Télécharger (CSV)</button>
        </div></div>
      <div class="tscroll"><table class="amort" id="amort"></table></div>
    </div>
    <div style="margin-top:22px">${disclaimer('Les frais de notaire, de garantie et de dossier sont des hypothèses : demandez-en le montant exact au notaire et à la banque.')}</div>
  </div>
</section>

${guide(sections, faq, sources)}
${related(['capacite', 'endettement', 'rachat', 'budget'])}
${helpBand('Simulation crédit immobilier')}
`;

  return {
    path,
    html: page({
      path, title, description,
      ogTitle: 'Simulation de crédit immobilier gratuite et pédagogique',
      crumbs: [['/simulateurs/', 'Simulateurs'], [path, 'Crédit immobilier']],
      jsonld: [appJsonLd({ name: 'Simulateur de crédit immobilier', path, description }), faqJsonLd(faq)],
      body,
      script: '/js/sim-immo.js',
    }),
  };
}
