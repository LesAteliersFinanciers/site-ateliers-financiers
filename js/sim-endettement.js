import * as F from './finance.js';
import { $, val, eur, pct, initFields, readState, stateUrl, copyText, initNav, initMobileBar, initHelpForm } from './ui.js';

initNav();
initMobileBar();
const KEYS = { r: 'ed-rev', r2: 'ed-rev2', c1: 'ed-c1', c2: 'ed-c2', c3: 'ed-c3', c4: 'ed-c4', pe: 'ed-pens', mx: 'ed-max', nw: 'ed-new' };
const v0 = (id) => { const x = val(id); return Number.isFinite(x) ? x : 0; };
let last = null;

function render() {
  const inc = v0('ed-rev') + v0('ed-rev2');
  const ch = ['ed-c1', 'ed-c2', 'ed-c3', 'ed-c4', 'ed-pens'].reduce((a, id) => a + v0(id), 0);
  const nw = v0('ed-new'), mx = v0('ed-max');
  const now = F.debtRatio(ch, inc), after = F.debtRatio(ch + nw, inc);
  const marge = inc * mx / 100 - ch;
  last = { inc, ch, nw, mx, now, after, marge };
  const shown = nw > 0 ? after : now;
  $('r-title').textContent = nw > 0 ? 'Taux d\'endettement avec le nouveau crédit' : 'Taux d\'endettement actuel';
  $('r-ratio').innerHTML = Number.isFinite(shown) ? shown.toLocaleString('fr-FR', { maximumFractionDigits: 1, minimumFractionDigits: 1 }) + '<small>%</small>' : '–';
  $('r-sub').textContent = inc > 0 ? `${eur(ch + nw)} de mensualités pour ${eur(inc)} de revenus.` : '';
  $('r-gauge').style.setProperty('--v', Math.min(100, ((Number.isFinite(shown) ? shown : 0) / 50) * 100) + '%');
  $('r-gl').textContent = pct(shown);
  $('r-ch').textContent = eur(ch);
  $('r-marge').textContent = eur(marge);
  $('r-marge').className = marge < 0 ? 'neg' : 'pos';
  $('r-after').textContent = nw > 0 ? pct(after) : '–';
  $('r-rest').textContent = eur(inc - ch - nw);
  const a = $('r-alert');
  a.className = 'r-alert';
  if (!(inc > 0)) a.textContent = 'Indiquez vos revenus pour lancer le calcul.';
  else if (shown > mx) a.textContent = `Vous dépassez le seuil de ${pct(mx, 0)}. Pour un crédit immobilier, la banque ne pourrait accorder le prêt que par dérogation. Si vos mensualités pèsent trop, parlez-en tôt à votre banque ou écrivez-nous.`;
  else { a.className = 'r-alert ok'; a.textContent = `Vous êtes sous le seuil de ${pct(mx, 0)} : il reste une marge de ${eur(inc * mx / 100 - ch - nw)} de mensualité.`; }
}
function summary() {
  if (!last) return '';
  return ['Calcul du taux d\'endettement (Les Ateliers Financiers)', `Revenus : ${eur(last.inc)} ; mensualités : ${eur(last.ch)} ; taux actuel : ${pct(last.now)}`,
    last.nw > 0 ? `Avec un nouveau crédit de ${eur(last.nw)} : ${pct(last.after)}` : ''].filter(Boolean).join('\n');
}
$('act-share').addEventListener('click', (e) => copyText(stateUrl(KEYS), e.currentTarget));
$('act-print').addEventListener('click', () => print());
initFields($('sim'), render);
readState(KEYS);
render();
initHelpForm(summary);
