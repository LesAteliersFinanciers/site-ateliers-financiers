import * as F from './finance.js';
import { $, val, radio, eur, eur2, pct, duration, initFields, setField, readState, stateUrl, copyText, donut, stackedBars, downloadCsv, initNav, initMobileBar, initHelpForm } from './ui.js';

initNav();
initMobileBar();
const KEYS = { p: 'im-prix', tr: 'im-trav', n: 'im-not', a: 'im-app', d: 'im-dur', t: 'im-taux', ty: 'im-type', df: 'im-df', as: 'im-ass', b: 'im-base', g: 'im-gar', ds: 'im-dos', o: 'im-aut' };
const v0 = (id) => { const x = val(id); return Number.isFinite(x) ? x : 0; };
let last = null;

function inputs() {
  const type = radio('im-type');
  return {
    price: v0('im-prix'), works: v0('im-trav'), notaryPct: v0('im-not'), contribution: v0('im-app'),
    years: v0('im-dur'), rate: v0('im-taux'), type, deferral: type === 'deferral' ? Math.round(v0('im-df')) : 0,
    insRate: v0('im-ass'), insBase: radio('im-base'), guarantee: v0('im-gar'), fileFees: v0('im-dos'), other: v0('im-aut'),
  };
}

function compute(i, over = {}) {
  const x = { ...i, ...over };
  const notary = (x.price * x.notaryPct) / 100;
  const need = x.price + x.works + notary + x.guarantee + x.fileFees + x.other;
  const principal = Math.max(0, need - x.contribution);
  const periods = Math.round(x.years * 12);
  const t = F.amortization({
    principal, annualRate: x.rate, periods,
    type: x.type === 'infine' ? 'infine' : 'amortizing', deferral: x.deferral,
    insuranceRate: x.insRate, insuranceBase: x.insBase,
  });
  const fees = x.guarantee + x.fileFees;
  const taeg = F.apr(principal - fees, t.rows.map((r) => r.total));
  return { ...t, notary, need, fees, taeg, periods, x };
}

function render() {
  const i = inputs();
  $('im-df-wrap').hidden = i.type !== 'deferral';
  const r = compute(i);
  last = r;
  $('im-not-eur').textContent = `Soit ${eur(r.notary)}.`;
  const alert = $('r-alert');
  alert.className = 'r-alert';
  if (!(i.years > 0) || !(r.periods > 0)) {
    $('r-mens').textContent = '–'; alert.textContent = 'Indiquez une durée pour lancer le calcul.'; return;
  }
  if (r.principal <= 0) {
    $('r-mens').innerHTML = '0&nbsp;€'; $('r-sub').textContent = '';
    alert.className = 'r-alert ok'; alert.textContent = `Votre apport couvre tout le projet (${eur(r.need)}) : pas besoin d'emprunter.`;
    ['r-cap', 'r-cout', 'r-int', 'r-ass', 'r-taeg', 'r-tot'].forEach((id) => { $(id).textContent = '–'; });
    $('r-donut').innerHTML = ''; return;
  }
  const regIns = i.insBase === 'initial' ? r.regularInsurance : r.rows[Math.min(r.deferral, r.rows.length - 1)].insurance;
  const main = i.type === 'infine' ? r.rows[0].total : r.regularPayment + regIns;
  $('r-mens').innerHTML = eur2(main).replace(/\s€$/, '') + '<small>€/mois</small>';
  let sub = i.type === 'infine'
    ? `Intérêts et assurance chaque mois, puis ${eur(r.principal)} de capital à rembourser à la fin.`
    : `Dont ${eur2(r.regularPayment)} de crédit et ${eur2(regIns)} d'assurance${i.insBase === 'remaining' ? ' la première année (puis en baisse)' : ''}.`;
  if (r.deferral) sub = `Pendant les ${r.deferral} mois de différé : ${eur2(r.rows[0].total)} par mois. Ensuite : ` + sub.charAt(0).toLowerCase() + sub.slice(1);
  $('r-sub').textContent = sub;
  const msgs = [];
  if (i.years > 25) msgs.push('Au-delà de 25 ans, les banques n\'accordent en principe le crédit que par dérogation (27 ans possibles pour un achat sur plan, une construction ou de gros travaux).');
  if (i.type === 'infine') msgs.push('Un prêt in fine coûte beaucoup plus cher en intérêts : il faut disposer du capital à la fin.');
  alert.textContent = msgs.join(' ');
  const cost = r.totalInterest + r.totalInsurance + r.fees;
  $('r-cap').textContent = eur(r.principal);
  $('r-cout').textContent = eur(cost);
  $('r-int').textContent = eur(r.totalInterest);
  $('r-ass').textContent = eur(r.totalInsurance);
  $('r-taeg').textContent = pct(r.taeg, 2);
  $('r-tot').textContent = eur(r.totalPaid + r.totalInsurance);
  donut($('r-donut'), [
    { label: 'Capital', value: r.principal, color: '#D7E8EA' },
    { label: 'Intérêts', value: r.totalInterest, color: '#E4572E' },
    { label: 'Assurance', value: r.totalInsurance, color: '#F2B134' },
    { label: 'Frais bancaires', value: r.fees, color: '#5FB3BF' },
  ]);

  const years = F.groupRows(r.rows, 12);
  stackedBars($('c-years'), {
    title: `Remboursements annuels sur ${duration(r.periods)} : capital, intérêts et assurance, avec le capital restant dû.`,
    labels: years.map((y) => 'An ' + y.index),
    rows: years.map((y) => ({ ...y, principal: Math.max(0, y.principal) })),
    series: [{ key: 'principal', label: 'Capital', color: 'var(--deep)' }, { key: 'interest', label: 'Intérêts', color: 'var(--cor)' }, { key: 'insurance', label: 'Assurance', color: 'var(--cur)' }],
    line: { key: 'balance', label: 'Capital restant dû', color: 'var(--sea)' },
  });
  scenarios(i);
  table();
}

function scenarios(i) {
  const rates = [-1, -0.5, 0, 0.5, 1].map((d) => Math.round((i.rate + d) * 100) / 100).filter((x) => x >= 0);
  const durs = [...new Set([10, 15, 20, 25, Math.round(i.years)])].filter((d) => d > 0 && d <= 35).sort((a, b) => a - b);
  const fr = (x) => x.toLocaleString('fr-FR', { maximumFractionDigits: 2 });
  let h = `<thead><tr><th scope="col">Durée \\ taux</th>${rates.map((t) => `<th scope="col">${fr(t)} %</th>`).join('')}</tr></thead><tbody>`;
  for (const d of durs) {
    h += `<tr><th scope="row">${d} ans</th>`;
    for (const t of rates) {
      const s = compute(i, { rate: t, years: d });
      const m = i.type === 'infine' ? s.rows[0].total : s.regularPayment + (i.insBase === 'initial' ? s.regularInsurance : s.rows[0].insurance);
      const on = d === Math.round(i.years) && Math.abs(t - i.rate) < 1e-9;
      h += `<td><button type="button" class="${on ? 'on' : ''}${d > 25 ? ' bad' : ''}" data-d="${d}" data-t="${t}" aria-pressed="${on}" aria-label="${d} ans à ${fr(t)} % : ${eur(m)} par mois, coût total ${eur(s.totalInterest + s.totalInsurance + s.fees)}"><b>${eur(m)}</b><small>coût ${eur(s.totalInterest + s.totalInsurance + s.fees)}</small></button></td>`;
    }
    h += '</tr>';
  }
  $('scen').innerHTML = h + '</tbody>';
}
$('scen').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-d]');
  if (!b) return;
  setField('im-dur', b.dataset.d); setField('im-taux', b.dataset.t); render();
  $('r-title').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
});

function table() {
  if (!last || !last.rows.length) { $('amort').innerHTML = ''; return; }
  const view = radio('t-view');
  const rows = view === 'm' ? last.rows.map((x) => ({ ...x, index: x.k })) : F.groupRows(last.rows, 12);
  const unit = view === 'm' ? 'Mois' : 'Année';
  $('t-cap').textContent = `${rows.length} ${view === 'm' ? 'mensualités' : 'années'}. Montants arrondis à l'euro près ; une banque arrondit chaque échéance au centime.`;
  const f = view === 'm' ? eur2 : eur;
  $('amort').innerHTML = `<caption class="sr">Tableau d'amortissement ${view === 'm' ? 'mensuel' : 'annuel'}</caption><thead><tr><th scope="col">${unit}</th><th scope="col">Échéances</th><th scope="col">Capital</th><th scope="col">Intérêts</th><th scope="col">Assurance</th><th scope="col">Capital restant dû</th></tr></thead><tbody>`
    + rows.map((x) => `<tr><td>${x.index}</td><td>${f(x.total)}</td><td>${f(x.principal)}</td><td>${f(x.interest)}</td><td>${f(x.insurance)}</td><td>${f(x.balance)}</td></tr>`).join('')
    + `</tbody><tfoot><tr><td>Total</td><td>${eur(last.totalPaid + last.totalInsurance)}</td><td>${eur(last.principal)}</td><td>${eur(last.totalInterest)}</td><td>${eur(last.totalInsurance)}</td><td></td></tr></tfoot>`;
}
document.querySelectorAll('input[name="t-view"]').forEach((el) => el.addEventListener('change', table));
$('t-csv').addEventListener('click', () => {
  if (!last) return;
  downloadCsv('tableau-amortissement.csv', ['Mois', 'Echeance hors assurance', 'Capital', 'Interets', 'Assurance', 'Echeance totale', 'Capital restant du'],
    last.rows.map((x) => [x.k, x.payment, x.principal, x.interest, x.insurance, x.total, x.balance]));
});

function summary() {
  if (!last) return '';
  const i = last.x;
  return [
    'Simulation de crédit immobilier (Les Ateliers Financiers)',
    `Projet : ${eur(i.price)} + travaux ${eur(i.works)} + notaire ${eur(last.notary)} ; apport ${eur(i.contribution)}`,
    `Emprunt : ${eur(last.principal)} sur ${i.years} ans à ${i.rate} % (hypothèse), assurance ${i.insRate} %`,
    `Mensualité assurance comprise : ${$('r-mens').textContent.replace('€/mois', ' €')}`,
    `Coût total : ${$('r-cout').textContent} ; TAEG estimé : ${$('r-taeg').textContent}`,
  ].join('\n');
}

$('act-share').addEventListener('click', (e) => copyText(stateUrl(KEYS), e.currentTarget));
$('act-print').addEventListener('click', () => print());
initFields($('sim'), render);
readState(KEYS);
render();
initHelpForm(summary);
