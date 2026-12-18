import * as F from '../../js/finance.js';
import { page, hero, field, seg, disclaimer, resultActions, guide, faqJsonLd, appJsonLd, related, helpBand, icon } from '../layout.js';

const e0 = (x) => Math.round(x).toLocaleString('fr-FR').replace(/\s/g, '\u202f') + '\u202f€';

export default function build() {
  const path = '/simulation-credit-professionnel/';
  const title = "Simulation crédit professionnel : échéances et coût | Ateliers Financiers";
  const description = "Prêt pro pour création, reprise, murs, matériel ou BFR : échéances mensuelles ou trimestrielles, différé, coût total et couverture par la CAF. Gratuit.";

  const ex = F.amortization({ principal: 60000, annualRate: 5, periods: 84 });
  const exQ = F.amortization({ principal: 60000, annualRate: 5, periods: 28, periodsPerYear: 4 });
  const exD = F.amortization({ principal: 60000, annualRate: 5, periods: 84, deferral: 6 });
  const annuity = ex.regularPayment * 12;

  const faq = [
    ['Quel apport pour un prêt professionnel ?', '<p>Il n\'existe pas de règle fixe. Les banques attendent en général que le porteur de projet apporte une partie du financement, en fonds propres ou en quasi-fonds propres (prêt d\'honneur, par exemple), pour partager le risque. L\'apport attendu varie selon le projet, le secteur et les garanties.</p>'],
    ['Sur quelle durée financer un investissement professionnel ?', '<p>Le principe est d\'aligner la durée du prêt sur la durée d\'utilisation du bien : quelques années pour du matériel ou un véhicule, plus longtemps pour un fonds de commerce ou des murs. Financer un bien sur une durée plus longue que sa vie utile oblige à rembourser un bien qui ne produit plus.</p>'],
    ['Qu\'est-ce que la capacité d\'autofinancement (CAF) ?', '<p>C\'est l\'argent que l\'activité dégage pour rembourser ses emprunts et investir : en simplifiant, le résultat net plus les dotations aux amortissements et provisions. Si l\'annuité d\'emprunt dépasse la CAF, l\'entreprise doit puiser dans sa trésorerie pour rembourser.</p>'],
    ['Qu\'est-ce qu\'un différé d\'amortissement ?', '<p>Pendant les premiers mois, vous ne remboursez que les intérêts (différé partiel). Cela soulage la trésorerie au démarrage, le temps que l\'activité monte en charge, mais le prêt coûte un peu plus cher au total.</p>'],
    ['Échéances mensuelles ou trimestrielles : quelle différence ?', `<p>Avec des échéances trimestrielles, chaque paiement est plus gros et les intérêts sont un peu plus élevés, car le capital baisse moins vite. Pour 60 000 € à 5 % sur 7 ans : ${e0(ex.totalInterest)} d'intérêts en mensuel, ${e0(exQ.totalInterest)} en trimestriel. Le trimestriel peut convenir à une activité saisonnière.</p>`],
  ];

  const sections = [
    ['calcul', 'Ce que calcule le simulateur', `
      <p>Le montant emprunté est le coût du projet moins votre apport, plus les frais de dossier et de garantie si vous choisissez de les financer. Le simulateur calcule ensuite l'échéance constante selon la périodicité choisie, avec un éventuel différé partiel, et compare l'annuité à la capacité d'autofinancement que vous prévoyez.</p>
      <div class="ex"><h3>Exemple : reprise d'un petit commerce</h3>
        <p>60 000 € empruntés à 5 % sur 7 ans (hypothèse) :</p>
        <table><tbody>
          <tr><td>Échéance mensuelle</td><td class="n">${e0(ex.regularPayment)}</td></tr>
          <tr><td>Annuité (12 échéances)</td><td class="n">${e0(annuity)}</td></tr>
          <tr><td>Intérêts sur 7 ans</td><td class="n">${e0(ex.totalInterest)}</td></tr>
          <tr><td>Avec 6 mois de différé partiel</td><td class="n">${e0(exD.totalInterest)} d'intérêts</td></tr>
        </tbody></table>
        <p style="margin:0">Si la CAF prévue est de 15 000 € par an, elle couvre ${(15000 / annuity).toLocaleString('fr-FR', { maximumFractionDigits: 2 })} fois l'annuité : il reste peu de marge pour les imprévus ou la rémunération du dirigeant.</p>
      </div>`],
    ['banque', 'Ce que la banque regarde', `
      <ul>
        <li><strong>La cohérence du prévisionnel</strong> : chiffre d'affaires réaliste, charges complètes, trésorerie de départ.</li>
        <li><strong>L'apport et les fonds propres</strong> : la part du projet que vous financez vous-même.</li>
        <li><strong>La capacité de remboursement</strong> : la CAF doit couvrir les annuités avec une marge.</li>
        <li><strong>Les garanties</strong> : caution personnelle, nantissement du fonds de commerce, hypothèque sur des murs, garantie d'un organisme spécialisé.</li>
        <li><strong>Votre expérience</strong> et la séparation claire entre finances personnelles et professionnelles.</li>
      </ul>`],
    ['reunion', 'Financer son projet à La Réunion', `
      <p>Avant d'aller voir la banque, renseignez-vous sur les prêts d'honneur, des prêts personnels à taux zéro qui renforcent l'apport, par exemple auprès d'<a href="https://les-aides.fr/aide/aFX9/initiative-reunion-entreprendre/pret-d-honneur-creation.html" rel="noopener">Initiative Réunion Entreprendre</a>. Les réseaux consulaires (CCI, Chambre de métiers) accompagnent aussi les créateurs.</p>
      <p>Pour tester la rentabilité de votre projet, utilisez nos outils <a href="/outils.html#rentabilite">seuil de rentabilité</a>, <a href="/outils.html#financement">plan de financement</a>, <a href="/outils.html#bfr">besoin en fonds de roulement</a> et <a href="/outils.html#tresorerie">trésorerie sur 12 mois</a>.</p>`],
  ];

  const sources = `<ul>
    <li><a href="https://bpifrance-creation.fr/" rel="noopener">Bpifrance Création : guides du financement de la création d'entreprise</a></li>
    <li><a href="https://les-aides.fr/aide/aFX9/initiative-reunion-entreprendre/pret-d-honneur-creation.html" rel="noopener">Initiative Réunion Entreprendre : prêt d'honneur création (fiche les-aides.fr)</a></li>
    <li><a href="/docs/hypotheses-de-calcul/">Nos hypothèses et formules de calcul</a></li>
  </ul>`;

  const OBJ = [['creation', 'Création'], ['fonds', 'Fonds de commerce'], ['murs', 'Murs'], ['immo', 'Immobilier pro'], ['materiel', 'Travaux, matériel'], ['bfr', 'BFR']];

  const body = `
${hero({
    crumbs: [['/simulateurs/', 'Simulateurs'], [path, 'Crédit professionnel']],
    eyebrow: 'Simulateur gratuit · Entrepreneurs',
    h1: 'Simulation de crédit professionnel',
    lead: 'Création, reprise, murs, matériel ou besoin en fonds de roulement : calculez vos échéances, le coût du financement et vérifiez que votre activité peut rembourser.',
  })}

<section class="band simu" aria-label="Simulateur">
  <div class="wrap sgrid">
    <form class="card" id="sim" novalidate onsubmit="return false">
      <fieldset class="fs"><legend><i>1</i>Votre projet</legend>
        <div class="row">
          ${seg('pr-obj', 'Objet du financement', OBJ, 'fonds')}
          <p class="help full" id="pr-obj-h" style="margin:-6px 0 0;font-size:13.5px;color:var(--soft)"></p>
          ${field({ id: 'pr-mt', label: 'Coût du projet', small: 'HT', value: 80000, min: 0, max: 50000000, range: [5000, 1000000, 1000] })}
          ${field({ id: 'pr-app', label: 'Apport', small: 'fonds propres, prêt d\'honneur', value: 20000, min: 0, max: 50000000, range: [0, 300000, 1000] })}
          ${field({ id: 'pr-fd', label: 'Frais de dossier', value: 500, min: 0, max: 100000, optional: true })}
          ${field({ id: 'pr-fg', label: 'Frais de garantie', value: 1000, min: 0, max: 100000, optional: true, help: 'Garantie d\'un organisme, nantissement, hypothèque.' })}
        </div>
      </fieldset>
      <fieldset class="fs"><legend><i>2</i>Le prêt</legend>
        <div class="row">
          ${field({ id: 'pr-dur', label: 'Durée', unit: 'ans', value: 7, min: 1, max: 30, range: [1, 25, 1] })}
          ${field({ id: 'pr-taux', label: 'Taux nominal annuel', small: 'hypothèse', unit: '%', dec: 2, value: 5, min: 0, max: 25, range: [0, 10, 0.05] })}
          ${seg('pr-per', 'Échéances', [['12', 'Mensuelles'], ['4', 'Trimestrielles'], ['2', 'Semestrielles'], ['1', 'Annuelles']], '12')}
          ${field({ id: 'pr-df', label: 'Différé partiel', unit: 'mois', value: 0, min: 0, max: 36, optional: true, help: 'Intérêts seuls au démarrage.' })}
          ${field({ id: 'pr-ass', label: 'Assurance emprunteur', unit: '%', dec: 3, value: 0.3, min: 0, max: 5, optional: true, help: 'Taux annuel sur le capital emprunté.' })}
        </div>
      </fieldset>
      <fieldset class="fs"><legend><i>3</i>Votre capacité de remboursement</legend>
        <div class="row">
          ${field({ id: 'pr-caf', label: 'Capacité d\'autofinancement annuelle', small: 'prévisionnelle', value: 25000, min: 0, max: 100000000, optional: true, help: 'Résultat net + dotations aux amortissements, d\'après votre prévisionnel.' })}
          ${field({ id: 'pr-ann', label: 'Annuités d\'emprunts déjà en cours', value: 0, min: 0, max: 100000000, optional: true })}
        </div>
      </fieldset>
    </form>

    <aside class="card result" aria-labelledby="r-title" aria-live="polite">
      <p class="r-k" id="r-title">Échéance</p>
      <p class="r-big" id="r-ech">–</p>
      <p class="r-sub" id="r-sub"></p>
      <p class="r-alert" id="r-alert"></p>
      <div class="r-grid">
        <div><span>Montant emprunté</span><b id="r-cap">–</b></div>
        <div><span>Part d'apport</span><b id="r-app">–</b></div>
        <div><span>Coût total du crédit</span><b id="r-cout">–</b></div>
        <div><span>Annuité (1re année pleine)</span><b id="r-ann">–</b></div>
        <div><span>Couverture par la CAF</span><b id="r-cov">–</b></div>
        <div><span>TAEG estimé</span><b id="r-taeg">–</b></div>
      </div>
      <div class="donut" id="r-donut"></div>
      ${resultActions()}
    </aside>
  </div>
</section>

<section class="band ana" aria-label="Analyse détaillée">
  <div class="wrap">
    <div class="card">
      <div class="ch"><div><h2>Vos remboursements année par année</h2><p>La courbe montre le capital restant dû en fin d'année.</p></div>
        <ul class="legend"><li><i style="background:var(--deep)"></i>Capital</li><li><i style="background:var(--cor)"></i>Intérêts</li><li><i style="background:var(--cur)"></i>Assurance</li><li><i class="line" style="background:var(--sea)"></i>Capital restant dû</li></ul></div>
      <div class="chart" id="c-years"></div>
    </div>
    <div class="card scen-band">
      <div class="ch"><div><h2>Plusieurs scénarios de financement</h2><p>Échéance selon la durée et l'apport, au taux indiqué. Cliquez sur une case pour l'appliquer.</p></div></div>
      <div class="scroll"><table class="scen" id="scen"></table></div>
    </div>
    <div class="card">
      <div class="tbar"><div class="ch" style="margin:0"><div><h2>Tableau d'amortissement annuel</h2></div></div>
        <button type="button" class="btn b2 sm" id="t-csv">${icon('down')}Télécharger le détail (CSV)</button></div>
      <div class="tscroll"><table class="amort" id="amort"></table></div>
    </div>
    <div style="margin-top:22px">${disclaimer('Le taux, les garanties et la durée dépendent de votre dossier et de la banque.')}</div>
  </div>
</section>

${guide(sections, faq, sources)}
${related(['outils', 'immo', 'endettement', 'rachat'])}
${helpBand('Simulation crédit professionnel')}
`;

  return {
    path,
    html: page({
      path, title, description,
      ogTitle: 'Simulation de crédit professionnel pour entrepreneurs',
      crumbs: [['/simulateurs/', 'Simulateurs'], [path, 'Crédit professionnel']],
      jsonld: [appJsonLd({ name: 'Simulateur de crédit professionnel', path, description }), faqJsonLd(faq)],
      body,
      script: '/js/sim-pro.js',
    }),
  };
}
