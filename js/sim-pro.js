import * as F from './finance.js';
import { $, val, radio, eur, pct, num, initFields, setField, readState, stateUrl, copyText, donut, stackedBars, downloadCsv, initNav, initMobileBar, initHelpForm } from './ui.js';

initNav();
initMobileBar();
const KEYS = { o: 'pr-obj', m: 'pr-mt', a: 'pr-app', fd: 'pr-fd', fg: 'pr-fg', d: 'pr-dur', t: 'pr-taux', p: 'pr-per', df: 'pr-df', as: 'pr-ass', c: 'pr-caf', an: 'pr-ann' };
const v0 = (id) => { const x = val(id); return Number.isFinite(x) ? x : 0; };
const PER = { 12: ['mois', 'mensuelle'], 4: ['trimestre', 'trimestrielle'], 2: ['semestre', 'semestrielle'], 1: ['an', 'annuelle'] };
// durée proposée à titre d'exemple quand on change d'objet : modifiable
const OBJ = {
  creation: [7, 'Création : matériel, aménagement, stock et trésorerie de départ, souvent avec un prêt d\'honneur en apport.'],
  fonds: [7, 'Reprise d\'un fonds de commerce : clientèle, droit au bail, matériel. La banque demande souvent un nantissement du fonds.'],
  murs: [15, 'Achat des murs : un financement long, souvent garanti par une hypothèque ou une caution.'],
  immo: [15, 'Investissement immobilier professionnel (bureaux, entrepôt) : durée longue, apport et garantie demandés.'],
  materiel: [5, 'Travaux et matériel : alignez la durée sur la durée d\'utilisation du bien.'],
  bfr: [2, 'Besoin en fonds de roulement : à financer sur une durée courte. Calculez-le avec notre outil BFR.'],
};
let last = null;

function inputs() {
  return {
    cost: v0('pr-mt'), contribution: v0('pr-app'), fileFees: v0('pr-fd'), guarantee: v0('pr-fg'),
    years: v0('pr-dur'), rate: v0('pr-taux'), ppy: +(radio('pr-per') || 12), deferralMonths: Math.round(v0('pr-df')),
    insRate: v0('pr-ass'), caf: v0('pr-caf'), otherAnnuities: v0('pr-ann'),
  };
}
function compute(i, over = {}) {
  const x = { ...i, ...over };
  const principal = Math.max(0, x.cost - x.contribution + x.fileFees + x.guarantee);
  const periods = Math.max(1, Math.round(x.years * x.ppy));
  const deferral = Math.round((x.deferralMonths / 12) * x.ppy);
  const t = F.amortization({ principal, annualRate: x.rate, periods, periodsPerYear: x.ppy, deferral, insuranceRate: x.insRate });
  const firstFull = t.rows.slice(deferral, deferral + x.ppy);
  const annuity = firstFull.reduce((a, r) => a + r.total, 0) * (x.ppy / Math.max(1, firstFull.length));
  const taeg = F.apr(principal - x.fileFees - x.guarantee, t.rows.map((r) => r.total), x.ppy);
  return { ...t, principal, periods, annuity, taeg, x };
}

function render() {
  const i = inputs();
  const o = radio('pr-obj');
  $('pr-obj-h').textContent = OBJ[o] ? OBJ[o][1] : '';
  const r = compute(i);
  last = r;
  const [unit, adj] = PER[i.ppy];
  const a = $('r-alert'); a.className = 'r-alert';
  if (r.principal <= 0) {
    $('r-ech').textContent = '–'; $('r-sub').textContent = ''; a.className = 'r-alert ok'; a.textContent = 'Votre apport couvre le projet : pas besoin d\'emprunter.'; return;
  }
  const ech = r.regularPayment + r.regularInsurance;
  $('r-title').textContent = `Échéance ${adj}`;
  $('r-ech').innerHTML = eur(ech).replace(/\s€$/, '') + `<small>€/${unit}</small>`;
  $('r-sub').textContent = (r.deferral ? `Après ${r.deferral} ${unit}${r.deferral > 1 && unit !== 'mois' ? 's' : ''} de différé à ${eur(r.rows[0].total)}. ` : '') + `Sur ${num(i.years)} an${i.years > 1 ? 's' : ''}, assurance comprise.`;
  $('r-cap').textContent = eur(r.principal);
  $('r-app').textContent = pct(i.cost > 0 ? (i.contribution / i.cost) * 100 : 0, 0);
  const cost = r.totalInterest + r.totalInsurance + i.fileFees + i.guarantee;
  $('r-cout').textContent = eur(cost);
  $('r-ann').textContent = eur(r.annuity);
  const cov = F.debtServiceCoverage(i.caf, r.annuity + i.otherAnnuities);
  const covEl = $('r-cov');
  covEl.textContent = i.caf > 0 ? num(cov, 2).replace(/,?0+$/, (m) => m.startsWith(',') ? '' : m) + ' ×' : '–';
  covEl.className = i.caf > 0 ? (cov < 1 ? 'neg' : 'pos') : '';
  $('r-taeg').textContent = pct(r.taeg, 2);
  const msgs = [];
  if (i.caf > 0 && cov < 1) msgs.push(`La CAF prévue (${eur(i.caf)}) ne couvre pas les annuités (${eur(r.annuity + i.otherAnnuities)}) : l'entreprise devrait puiser dans sa trésorerie pour rembourser.`);
  else if (i.caf > 0) { a.className = 'r-alert ok'; msgs.push(`La CAF prévue couvre ${num(cov, 2)} fois les annuités. Il reste ${eur(i.caf - r.annuity - i.otherAnnuities)} par an pour les imprévus, les investissements et la rémunération.`); }
  a.textContent = msgs.join(' ');
  donut($('r-donut'), [
    { label: 'Capital', value: r.principal, color: '#D7E8EA' },
    { label: 'Intérêts', value: r.totalInterest, color: '#E4572E' },
    { label: 'Assurance', value: r.totalInsurance, color: '#F2B134' },
    { label: 'Frais', value: i.fileFees + i.guarantee, color: '#5FB3BF' },
  ]);
  const years = F.groupRows(r.rows, i.ppy);
  stackedBars($('c-years'), {
    title: 'Remboursements annuels : capital, intérêts, assurance et capital restant dû.',
    labels: years.map((y) => 'An ' + y.index), rows: years.map((y) => ({ ...y, principal: Math.max(0, y.principal) })),
    series: [{ key: 'principal', label: 'Capital', color: 'var(--deep)' }, { key: 'interest', label: 'Intérêts', color: 'var(--cor)' }, { key: 'insurance', label: 'Assurance', color: 'var(--cur)' }],
    line: { key: 'balance', label: 'Capital restant dû', color: 'var(--sea)' },
  });
  $('amort').innerHTML = `<caption class="sr">Tableau d'amortissement annuel</caption><thead><tr><th scope="col">Année</th><th scope="col">Échéances</th><th scope="col">Capital</th><th scope="col">Intérêts</th><th scope="col">Assurance</th><th scope="col">Capital restant dû</th></tr></thead><tbody>`
    + years.map((y) => `<tr><td>${y.index}</td><td>${eur(y.total)}</td><td>${eur(y.principal)}</td><td>${eur(y.interest)}</td><td>${eur(y.insurance)}</td><td>${eur(y.balance)}</td></tr>`).join('')
    + `</tbody><tfoot><tr><td>Total</td><td>${eur(r.totalPaid + r.totalInsurance)}</td><td>${eur(r.principal)}</td><td>${eur(r.totalInterest)}</td><td>${eur(r.totalInsurance)}</td><td></td></tr></tfoot>`;

  // scénarios : durée × apport
  const durs = [...new Set([3, 5, 7, 10, 15, Math.round(i.years)])].filter((d) => d > 0 && d <= 30).sort((x, y) => x - y);
  const apps = [...new Set([0, 0.1, 0.2, 0.3].map((p) => Math.round(i.cost * p)).concat(Math.round(i.contribution)))].sort((x, y) => x - y);
  let h = `<thead><tr><th scope="col">Durée \\ apport</th>${apps.map((v) => `<th scope="col">${eur(v)}</th>`).join('')}</tr></thead><tbody>`;
  for (const d of durs) {
    h += `<tr><th scope="row">${d} an${d > 1 ? 's' : ''}</th>`;
    for (const ap of apps) {
      const s = compute(i, { years: d, contribution: ap });
      const on = d === Math.round(i.years) && ap === Math.round(i.contribution);
      h += `<td><button type="button" class="${on ? 'on' : ''}" data-d="${d}" data-a="${ap}" aria-pressed="${on}" aria-label="${d} ans, apport ${eur(ap)} : ${eur(s.regularPayment + s.regularInsurance)} par ${unit}"><b>${eur(s.regularPayment + s.regularInsurance)}</b><small>coût ${eur(s.totalInterest + s.totalInsurance)}</small></button></td>`;
    }
    h += '</tr>';
  }
  $('scen').innerHTML = h + '</tbody>';
}
$('scen').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-d]');
  if (!b) return;
  setField('pr-dur', b.dataset.d); setField('pr-app', b.dataset.a); render();
});
document.querySelectorAll('input[name="pr-obj"]').forEach((el) => el.addEventListener('change', () => { setField('pr-dur', OBJ[el.value][0]); render(); }));
$('t-csv').addEventListener('click', () => {
  if (!last) return;
  downloadCsv('pret-professionnel.csv', ['Echeance', 'Echeance hors assurance', 'Capital', 'Interets', 'Assurance', 'Echeance totale', 'Capital restant du'],
    last.rows.map((x) => [x.k, x.payment, x.principal, x.interest, x.insurance, x.total, x.balance]));
});
function summary() {
  if (!last) return '';
  const i = last.x;
  return ['Simulation de crédit professionnel (Les Ateliers Financiers)',
    `Objet : ${document.querySelector('input[name="pr-obj"]:checked + span').textContent} ; coût ${eur(i.cost)}, apport ${eur(i.contribution)}`,
    `Prêt : ${eur(last.principal)} sur ${i.years} ans à ${i.rate} % (hypothèse), échéance ${$('r-ech').textContent}`,
    `Coût total : ${$('r-cout').textContent} ; annuité ${eur(last.annuity)} ; CAF prévue ${eur(i.caf)}`].join('\n');
}
$('act-share').addEventListener('click', (e) => copyText(stateUrl(KEYS), e.currentTarget));
$('act-print').addEventListener('click', () => print());
initFields($('sim'), render);
readState(KEYS);
render();
initHelpForm(summary);
