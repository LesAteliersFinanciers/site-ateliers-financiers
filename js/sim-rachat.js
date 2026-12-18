import * as F from './finance.js';
import { $, val, eur, pct, duration, esc, initFields, readState, stateUrl, copyText, stepLines, initNav, initMobileBar, initHelpForm } from './ui.js';

initNav();
initMobileBar();
const KEYS = { t: 'rc-taux', d: 'rc-dur', as: 'rc-ass', tr: 'rc-tre', fd: 'rc-fd', fg: 'rc-fg', fi: 'rc-fi', r: 'rc-rev' };
const v0 = (id) => { const x = val(id); return Number.isFinite(x) ? x : 0; };
const DEFAULTS = [
  { type: 'auto', balance: 12000, monthly: 350, monthsLeft: 38, rate: 5 },
  { type: 'renouvelable', balance: 4000, monthly: 150, monthsLeft: 30, rate: 18 },
  { type: 'perso', balance: 8000, monthly: 250, monthsLeft: 36, rate: 7 },
];
let seq = 0;
let last = null;

const fmt = (v, dec = 0) => Number.isFinite(v) ? v.toLocaleString('fr-FR', { maximumFractionDigits: dec }) : '';
function f(id, label, value, unit, o = {}) {
  return `<div class="f"><label for="${id}">${label}</label><div class="inp"><input id="${id}" type="text" inputmode="decimal" data-n value="${value === '' ? '' : fmt(value, o.dec || 0)}"${o.dec ? ` data-dec="${o.dec}"` : ''} data-min="0"${o.optional ? ' data-optional="1"' : ''} aria-describedby="${id}-e"${o.ph ? ` placeholder="${o.ph}"` : ''}><span class="u" aria-hidden="true">${unit}</span></div><p class="err" id="${id}-e" role="alert"></p></div>`;
}
function addLoan(l = { type: 'conso', balance: 5000, monthly: 150, monthsLeft: 36, rate: 6 }) {
  const k = ++seq;
  const el = document.createElement('div');
  el.className = 'loan';
  el.dataset.k = k;
  el.innerHTML = `<div class="lh"><span>Crédit ${k}</span><button type="button" class="rm" aria-label="Retirer le crédit ${k}">Retirer</button></div>
    <div class="row">
      <div class="f full"><label for="l${k}-type">Type de crédit</label><select id="l${k}-type">${Object.entries(F.LOAN_TYPES).map(([v, t]) => `<option value="${v}"${v === l.type ? ' selected' : ''}>${t}</option>`).join('')}</select></div>
      ${f(`l${k}-crd`, 'Capital restant dû', l.balance, '€')}
      ${f(`l${k}-m`, 'Mensualité actuelle', l.monthly, '€')}
      ${f(`l${k}-n`, 'Mensualités restantes', l.monthsLeft, 'mois')}
      ${f(`l${k}-t`, 'Taux nominal', l.rate, '%', { dec: 2, optional: true })}
      ${f(`l${k}-ira`, 'Indemnité de remboursement anticipé', l.ira ?? '', '€', { optional: true, ph: 'estimation auto' })}
    </div>
    <p class="meta" id="l${k}-meta"></p>`;
  $('loans').appendChild(el);
  el.querySelector('.rm').addEventListener('click', () => { el.remove(); relabel(); render(); $('add').focus(); });
  initFields(el, render);
  relabel();
}
function relabel() {
  const all = [...$('loans').children];
  all.forEach((el, i) => { el.querySelector(".lh span").textContent = `Crédit ${i + 1}`; el.querySelector('.rm').hidden = all.length < 2; });
}
function readLoans() {
  return [...$('loans').children].map((el) => {
    const k = el.dataset.k;
    const ira = val(`l${k}-ira`);
    return { k, type: $(`l${k}-type`).value, balance: v0(`l${k}-crd`), monthly: v0(`l${k}-m`), monthsLeft: Math.round(v0(`l${k}-n`)), rate: v0(`l${k}-t`), ira: Number.isFinite(ira) ? ira : null };
  });
}

function dl(el, rows) { el.innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join(''); }

function render() {
  const loans = readLoans();
  const o = {
    loans, extraCash: v0('rc-tre'), fees: v0('rc-fd') + v0('rc-fg') + v0('rc-fi'),
    annualRate: v0('rc-taux'), months: Math.round(v0('rc-dur')), insuranceRate: v0('rc-ass'), income: v0('rc-rev'),
  };
  const r = F.consolidation(o);
  last = { o, r };
  r.loans.forEach((l) => {
    const m = $(`l${l.k}-meta`);
    if (!m) return;
    m.className = 'meta' + (l.inconsistent ? ' bad' : '');
    m.textContent = l.inconsistent
      ? `Vérifiez ces chiffres : ${l.monthsLeft} mensualités de ${eur(l.monthly)} (${eur(l.remaining)}) ne suffisent pas à rembourser ${eur(l.balance)}.`
      : `Reste à payer : ${eur(l.remaining)}, dont environ ${eur(Math.max(0, l.interestLeft))} d'intérêts et d'assurance. Indemnité retenue : ${eur(l.ira)}${Number.isFinite(val(`l${l.k}-ira`)) ? ' (votre saisie)' : ' (plafond légal estimé)'}.`;
  });
  const a = $('r-alert');
  a.className = 'r-alert';
  if (!r.loans.length || r.sumBalance <= 0) {
    $('r-mens').textContent = '–'; a.textContent = 'Ajoutez au moins un crédit avec son capital restant dû.'; return;
  }
  $('r-mens').innerHTML = eur(r.newMonthly).replace(/\s€$/, '') + '<small>€/mois</small>';
  $('r-sub').textContent = `Au lieu de ${eur(r.sumMonthly)} par mois aujourd'hui, pendant ${duration(r.months)}.`;
  const gain = $('r-gain'); gain.textContent = (r.monthlyGain >= 0 ? '+' : '−') + eur(Math.abs(r.monthlyGain)).replace(/^-/, ''); gain.className = r.monthlyGain >= 0 ? 'pos' : 'neg';
  const cost = $('r-cost'); cost.textContent = (r.extraCost > 0 ? '+' : '−') + eur(Math.abs(r.extraCost)); cost.className = r.extraCost > 0 ? 'neg' : 'pos';
  $('r-fin').textContent = eur(r.financed);
  $('r-dur').textContent = `${r.maxMonths} → ${r.months} mois`;
  $('r-fees').textContent = eur(r.sumIra + r.fees);
  $('r-ratio').textContent = Number.isFinite(r.ratioBefore) ? `${pct(r.ratioBefore, 0)} → ${pct(r.ratioAfter, 0)}` : '–';
  const msgs = [];
  if (r.extraCost > 0 && r.monthlyGain > 0) msgs.push(`Attention : la mensualité baisse, mais vous paierez ${eur(r.extraCost)} de plus au total${r.extraCash ? ' (trésorerie supplémentaire déduite)' : ''}.` + (r.breakEven ? ` Pour ne pas payer plus qu'aujourd'hui, la durée ne devrait pas dépasser ${r.breakEven} mois.` : ' Même sur une durée courte, ce regroupement coûterait plus cher.'));
  else if (r.extraCost <= 0) { a.className = 'r-alert ok'; msgs.push(`Avec ces hypothèses, le regroupement coûterait ${eur(-r.extraCost)} de moins au total. Vérifiez que l'offre réelle confirme le taux et les frais.`); }
  if (r.monthlyGain < 0) msgs.push('La nouvelle mensualité serait plus élevée que la somme de vos mensualités actuelles.');
  if (r.loans.some((l) => l.inconsistent)) msgs.push('Un des crédits contient des chiffres incohérents : le résultat n\'est pas fiable.');
  a.textContent = msgs.join(' ');

  dl($('cmp-before'), [['Mensualités', eur(r.sumMonthly)], ['Durée restante (crédit le plus long)', duration(r.maxMonths)], ['Capital restant dû', eur(r.sumBalance)], ['Intérêts restant à payer', eur(r.interestBefore)], ['Total restant à payer', `<strong>${eur(r.sumRemaining)}</strong>`]]);
  dl($('cmp-after'), [['Mensualité', eur(r.newMonthly)], ['Durée', duration(r.months)], ['Capital emprunté (indemnités, frais et trésorerie inclus)', eur(r.financed)], ['Intérêts et assurance', eur(r.interestAfter + r.newInsurance * r.months)], ['Total à payer', `<strong>${eur(r.totalAfter)}</strong>`]]);
  const vm = $('v-month'), vt = $('v-total');
  vm.className = r.monthlyGain >= 0 ? 'v1' : 'v2';
  vm.querySelector('b').textContent = (r.monthlyGain >= 0 ? '−' : '+') + eur(Math.abs(r.monthlyGain)) + ' par mois';
  vm.querySelector('p').textContent = r.monthlyGain >= 0 ? 'de mensualité : votre trésorerie mensuelle s\'améliore.' : 'de mensualité par rapport à aujourd\'hui.';
  vt.className = r.extraCost > 0 ? 'v2' : 'v1';
  vt.querySelector('b').textContent = (r.extraCost > 0 ? '+' : '−') + eur(Math.abs(r.extraCost));
  vt.querySelector('p').textContent = r.extraCost > 0 ? `de coût total, car vous remboursez ${r.durationChange > 0 ? duration(r.durationChange) + ' de plus' : 'avec des frais en plus'}${r.extraCash ? ', une fois la trésorerie supplémentaire déduite' : ''}.` : 'de coût total : le regroupement est moins cher, à vérifier sur l\'offre.';

  stepLines($('c-time'), {
    title: `Mensualités mois par mois : situation actuelle ${eur(r.sumMonthly)} décroissante sur ${r.maxMonths} mois, regroupement ${eur(r.newMonthly)} pendant ${r.months} mois.`,
    series: [
      { label: 'Situation actuelle', color: 'var(--cor)', values: r.timeline.map((x) => x.before), fill: true },
      { label: 'Après regroupement', color: 'var(--deep)', values: r.timeline.map((x) => x.after), fill: true },
    ],
  });

  $('detail').innerHTML = `<thead><tr><th scope="col">Crédit</th><th scope="col">Capital restant dû</th><th scope="col">Mensualité</th><th scope="col">Mois restants</th><th scope="col">Reste à payer</th><th scope="col">Indemnité</th></tr></thead><tbody>`
    + r.loans.map((l, i) => `<tr><td>${i + 1}. ${esc(F.LOAN_TYPES[l.type] || l.type)}</td><td>${eur(l.balance)}</td><td>${eur(l.monthly)}</td><td>${l.monthsLeft}</td><td>${eur(l.remaining)}</td><td>${eur(l.ira)}</td></tr>`).join('')
    + `</tbody><tfoot><tr><td>Total</td><td>${eur(r.sumBalance)}</td><td>${eur(r.sumMonthly)}</td><td>${r.maxMonths}</td><td>${eur(r.sumRemaining)}</td><td>${eur(r.sumIra)}</td></tr></tfoot>`;
}

// lien de partage : les crédits sont encodés dans le paramètre « c »
function loansParam() {
  return readLoans().map((l) => [l.type, l.balance, l.monthly, l.monthsLeft, l.rate, l.ira ?? ''].join(':')).join('|');
}
function shareUrl() { const u = new URL(stateUrl(KEYS)); u.searchParams.set('c', loansParam()); return u.toString(); }
function loansFromUrl() {
  const c = new URLSearchParams(location.search).get('c');
  if (!c) return null;
  const out = c.split('|').map((s) => { const [type, b, m, n, t, ira] = s.split(':'); return { type: F.LOAN_TYPES[type] ? type : 'autre', balance: +b || 0, monthly: +m || 0, monthsLeft: +n || 0, rate: +t || 0, ira: ira === '' || ira == null ? undefined : +ira }; });
  return out.slice(0, 12);
}

function summary() {
  if (!last) return '';
  const { r } = last;
  return ['Simulation de rachat de crédits (Les Ateliers Financiers)',
    ...r.loans.map((l, i) => `Crédit ${i + 1} (${F.LOAN_TYPES[l.type]}) : ${eur(l.balance)} restant dû, ${eur(l.monthly)}/mois, ${l.monthsLeft} mois`),
    `Hypothèse de regroupement : ${last.o.annualRate} % sur ${r.months} mois, frais ${eur(r.fees)}, indemnités ${eur(r.sumIra)}`,
    `Mensualité : ${eur(r.sumMonthly)} → ${eur(r.newMonthly)} ; coût total : ${eur(r.sumRemaining)} → ${eur(r.totalAfter)}`].join('\n');
}

(loansFromUrl() || DEFAULTS).forEach((l) => addLoan(l));
$('add').addEventListener('click', () => { if ($('loans').children.length >= 12) return; addLoan(); render(); $('loans').lastElementChild.querySelector('select').focus(); });
$('act-share').addEventListener('click', (e) => copyText(shareUrl(), e.currentTarget));
$('act-print').addEventListener('click', () => print());
initFields($('sim'), render);
readState(KEYS);
render();
initHelpForm(summary);
