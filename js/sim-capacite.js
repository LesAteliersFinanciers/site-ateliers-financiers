import * as F from './finance.js';
import { $, val, eur, pct, initFields, setField, readState, stateUrl, copyText, initNav, initMobileBar, initHelpForm, esc } from './ui.js';

initNav();
initMobileBar();
const KEYS = { r: 'ca-rev', r2: 'ca-rev2', c: 'ca-cred', pe: 'ca-pens', ch: 'ca-ch', n: 'ca-pers', d: 'ca-dur', t: 'ca-taux', as: 'ca-ass', mx: 'ca-max', a: 'ca-app', no: 'ca-not' };
const v0 = (id) => { const x = val(id); return Number.isFinite(x) ? x : 0; };
let last = null;

const inputs = () => ({
  income: v0('ca-rev'), otherIncome: v0('ca-rev2'), charges: v0('ca-cred') + v0('ca-pens'), otherCharges: v0('ca-ch'),
  persons: Math.max(1, Math.round(v0('ca-pers'))), months: Math.round(v0('ca-dur') * 12), annualRate: v0('ca-taux'),
  insuranceRate: v0('ca-ass'), maxRatio: v0('ca-max'), contribution: v0('ca-app'), feesPct: v0('ca-not'),
});

function render() {
  const i = inputs();
  const r = F.borrowingCapacity(i);
  last = { i, r };
  const alert = $('r-alert');
  alert.className = 'r-alert';
  $('r-cap').innerHTML = eur(r.principal).replace(/\s€$/, '') + '<small>€</small>';
  $('r-sub').textContent = r.principal > 0
    ? `Sur ${Math.round(i.months / 12)} ans, pour une mensualité de ${eur(r.totalPayment)} assurance comprise.`
    : '';
  $('r-bud').textContent = eur(r.budget);
  $('r-mens').textContent = eur(r.totalPayment);
  $('r-ratio').textContent = pct(r.ratioAfter);
  const rav = r.livingRemainder;
  $('r-rav').textContent = eur(rav);
  $('r-rav').className = rav < 0 ? 'neg' : '';
  $('r-ravp').textContent = eur(rav / i.persons);
  $('r-cout').textContent = eur(r.totalCost);
  const msgs = [];
  if (!(r.income > 0)) msgs.push('Indiquez vos revenus pour lancer le calcul.');
  else if (r.maxPayment <= 0) msgs.push(`Vos charges de crédit représentent déjà ${pct(r.ratioBefore)} de vos revenus : au-delà de ${pct(i.maxRatio, 0)}, un nouveau crédit n'est en principe pas possible. Un rachat de crédits ou la fin d'un prêt en cours peut changer la situation.`);
  if (i.months > 300) msgs.push('Au-delà de 25 ans, les banques n\'accordent en principe le crédit que par dérogation.');
  if (r.principal > 0 && rav < 0) msgs.push('Avec vos autres charges, le reste à vivre devient négatif : ce projet déséquilibrerait votre budget.');
  alert.textContent = msgs.join(' ');
  const ratio = Number.isFinite(r.ratioAfter) ? r.ratioAfter : 0;
  const g = $('r-gauge');
  g.style.setProperty('--v', Math.min(100, (ratio / 50) * 100) + '%');
  $('r-gl').textContent = pct(ratio, 1);

  // répartition des revenus
  const inc = r.income || 1;
  const parts = [
    ['Crédits en cours et pensions', i.charges, 'var(--cor)', ''],
    ['Nouveau crédit', r.totalPayment, 'var(--deep)', ''],
    ['Autres charges fixes', i.otherCharges, 'var(--sea)', 'lt'],
    ['Reste à vivre', Math.max(0, rav), 'var(--cur)', 'lt'],
  ];
  $('c-split').innerHTML = `<div class="hbar" role="img" aria-label="${esc(parts.map((p) => `${p[0]} ${eur(p[1])}`).join(', '))}">${parts.filter((p) => p[1] > 0).map((p) => `<span class="${p[3]}" style="flex-basis:${(p[1] / inc) * 100}%;background:${p[2]}">${(p[1] / inc) > 0.09 ? Math.round((p[1] / inc) * 100) + ' %' : ''}</span>`).join('')}</div>
  <ul class="hbar-l">${parts.map((p) => `<li>${p[0]}<b>${eur(p[1])}</b></li>`).join('')}</ul>`;

  // scénarios
  const rates = [-1, -0.5, 0, 0.5, 1].map((d) => Math.round((i.annualRate + d) * 100) / 100).filter((x) => x >= 0);
  const durs = [...new Set([15, 20, 25, Math.round(i.months / 12)])].filter((d) => d > 0 && d <= 35).sort((a, b) => a - b);
  const fr = (x) => x.toLocaleString('fr-FR', { maximumFractionDigits: 2 });
  let h = `<thead><tr><th scope="col">Durée \\ taux</th>${rates.map((t) => `<th scope="col">${fr(t)} %</th>`).join('')}</tr></thead><tbody>`;
  for (const d of durs) {
    h += `<tr><th scope="row">${d} ans</th>`;
    for (const t of rates) {
      const s = F.borrowingCapacity({ ...i, months: d * 12, annualRate: t });
      const on = d * 12 === i.months && Math.abs(t - i.annualRate) < 1e-9;
      h += `<td><button type="button" class="${on ? 'on' : ''}${d > 25 ? ' bad' : ''}" data-d="${d}" data-t="${t}" aria-pressed="${on}" aria-label="${d} ans à ${fr(t)} % : capacité ${eur(s.principal)}, budget ${eur(s.budget)}"><b>${eur(s.principal)}</b><small>budget ${eur(s.budget)}</small></button></td>`;
    }
    h += '</tr>';
  }
  $('scen').innerHTML = h + '</tbody>';
}
$('scen').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-d]');
  if (!b) return;
  setField('ca-dur', b.dataset.d); setField('ca-taux', b.dataset.t); render();
});

function summary() {
  if (!last) return '';
  const { i, r } = last;
  return ['Calcul de capacité d\'emprunt (Les Ateliers Financiers)',
    `Revenus retenus : ${eur(r.income)} / mois ; crédits en cours et pensions : ${eur(i.charges)}`,
    `Hypothèses : ${Math.round(i.months / 12)} ans, taux ${i.annualRate} %, assurance ${i.insuranceRate} %, endettement max ${i.maxRatio} %`,
    `Capacité d'emprunt : ${eur(r.principal)} ; mensualité ${eur(r.totalPayment)} ; budget d'achat ${eur(r.budget)}`,
    `Reste à vivre : ${eur(r.livingRemainder)}`].join('\n');
}
$('act-share').addEventListener('click', (e) => copyText(stateUrl(KEYS), e.currentTarget));
$('act-print').addEventListener('click', () => print());
initFields($('sim'), render);
readState(KEYS);
render();
initHelpForm(summary);
