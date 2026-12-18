/*
 * Composants d'interface partagés par les simulateurs :
 * champs formatés, curseurs, lien de partage, graphiques SVG, export CSV,
 * formulaire d'accompagnement. Aucune donnée n'est stockée ni envoyée,
 * sauf si la personne envoie elle-même le formulaire.
 */
import { parseAmount } from './finance.js';

export const $ = (id) => document.getElementById(id);
const NB = '\u202f'; // espace fine insécable

export function eur(x, dec = 0) {
  if (!Number.isFinite(x)) return '–';
  const v = Math.abs(x) < 0.005 ? 0 : x;
  return v.toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + NB + '€';
}
export const eur2 = (x) => eur(x, 2);
export function pct(x, dec = 1) {
  if (!Number.isFinite(x)) return '–';
  return x.toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + NB + '%';
}
export function num(x, dec = 0) {
  if (!Number.isFinite(x)) return '–';
  return x.toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
}
export function duration(months) {
  if (!Number.isFinite(months)) return '–';
  const m = Math.round(months);
  const y = Math.floor(m / 12), r = m % 12;
  const ys = y ? `${y}${NB}an${y > 1 ? 's' : ''}` : '';
  const ms = r ? `${r}${NB}mois` : '';
  return [ys, ms].filter(Boolean).join(' et ') || '0 mois';
}
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- champs ---------- */

function fmtInput(el, v) {
  const dec = +(el.dataset.dec || 0);
  if (!Number.isFinite(v)) return '';
  return v.toLocaleString('fr-FR', { minimumFractionDigits: 0, maximumFractionDigits: dec });
}

/** Valeur numérique d'un champ (NaN si vide ou invalide). */
export function val(id) {
  const el = typeof id === 'string' ? $(id) : id;
  if (!el) return NaN;
  if (el.type === 'radio') return NaN;
  if (el.tagName === 'SELECT') return parseAmount(el.value);
  return parseAmount(el.value);
}
export function radio(name) {
  const el = document.querySelector(`input[name="${name}"]:checked`);
  return el ? el.value : null;
}

function setRangeFill(r) {
  const min = +r.min || 0, max = +r.max || 100;
  const p = ((Math.min(max, Math.max(min, +r.value)) - min) / (max - min || 1)) * 100;
  r.style.setProperty('--p', p + '%');
}

/** Vérifie un champ ; renvoie true s'il est valide et affiche le message sinon. */
function check(el) {
  const v = parseAmount(el.value);
  const err = el.closest('.f')?.querySelector('.err');
  let msg = '';
  if (el.value.trim() === '') msg = el.dataset.optional ? '' : 'Ce champ est nécessaire au calcul.';
  else if (!Number.isFinite(v)) msg = 'Saisissez un nombre, par exemple 1 500 ou 3,5.';
  else if (el.dataset.min !== undefined && v < +el.dataset.min) msg = `Valeur minimale : ${fmtInput(el, +el.dataset.min)}.`;
  else if (el.dataset.max !== undefined && v > +el.dataset.max) msg = `Valeur maximale : ${fmtInput(el, +el.dataset.max)}.`;
  el.setAttribute('aria-invalid', msg ? 'true' : 'false');
  if (err) err.textContent = msg;
  return !msg;
}

/**
 * Branche tous les champs numériques (input[data-n]) et curseurs (input[type=range][data-for])
 * d'un conteneur. `onChange` est appelé à chaque modification valide.
 */
export function initFields(root, onChange) {
  const fresh = (el) => (el.dataset.bound ? false : (el.dataset.bound = '1'));
  const nums = [...root.querySelectorAll('input[data-n]')].filter(fresh);
  const ranges = [...root.querySelectorAll('input[type=range][data-for]')].filter(fresh);
  const rangeOf = (id) => [...root.querySelectorAll(`input[type=range][data-for="${id}"]`)];
  for (const el of nums) {
    el.setAttribute('autocomplete', 'off');
    el.addEventListener('input', () => {
      if (check(el)) {
        const v = parseAmount(el.value);
        rangeOf(el.id).forEach((r) => { r.value = v; setRangeFill(r); });
      }
      onChange();
    });
    el.addEventListener('blur', () => {
      const v = parseAmount(el.value);
      if (Number.isFinite(v)) el.value = fmtInput(el, v);
    });
    el.addEventListener('focus', () => { const v = parseAmount(el.value); if (Number.isFinite(v)) el.value = String(v).replace('.', ','); });
    const v = parseAmount(el.value);
    if (Number.isFinite(v)) el.value = fmtInput(el, v);
  }
  for (const r of ranges) {
    const target = $(r.dataset.for);
    const v = parseAmount(target.value);
    if (Number.isFinite(v)) r.value = v;
    setRangeFill(r);
    r.addEventListener('input', () => {
      target.value = fmtInput(target, +r.value);
      check(target);
      setRangeFill(r);
      onChange();
    });
  }
  [...root.querySelectorAll('select, input[type=radio], input[type=checkbox]')].filter(fresh).forEach((el) => el.addEventListener('change', onChange));
}

/** Modifie un champ depuis le code (scénario cliqué, lien partagé). */
export function setField(id, v) {
  const el = $(id);
  if (!el) return;
  if (el.tagName === 'SELECT') { el.value = v; return; }
  const n = parseAmount(v);
  el.value = Number.isFinite(n) ? fmtInput(el, n) : v;
  check(el);
  document.querySelectorAll(`input[type=range][data-for="${id}"]`).forEach((r) => { r.value = n; setRangeFill(r); });
}

/* ---------- lien de partage ---------- */

/** Relit les paramètres de l'URL (?m=200000&t=3.5…) pour préremplir les champs. */
export function readState(keys) {
  const q = new URLSearchParams(location.search);
  let any = false;
  for (const [k, id] of Object.entries(keys)) {
    if (!q.has(k)) continue;
    const v = q.get(k);
    const el = $(id) || document.querySelector(`input[name="${id}"][value="${CSS.escape(v)}"]`);
    if (!el) continue;
    if (el.type === 'radio') el.checked = true; else setField(id, v);
    any = true;
  }
  return any;
}
export function stateUrl(keys) {
  const q = new URLSearchParams();
  for (const [k, id] of Object.entries(keys)) {
    const el = $(id);
    if (el && el.type !== 'radio') {
      const v = el.tagName === 'SELECT' ? el.value : parseAmount(el.value);
      if (v !== '' && !(typeof v === 'number' && Number.isNaN(v))) q.set(k, v);
    } else {
      const r = radio(id);
      if (r != null) q.set(k, r);
    }
  }
  return location.origin + location.pathname + '?' + q.toString();
}
export async function copyText(text, btn) {
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); try { ok = document.execCommand('copy'); } catch (e2) { ok = false; } ta.remove();
  }
  if (btn) {
    const old = btn.dataset.label || btn.innerHTML; btn.dataset.label = old;
    btn.textContent = ok ? 'Lien copié' : 'Copie impossible';
    setTimeout(() => { btn.innerHTML = old; }, 2200);
  }
  announce(ok ? 'Lien de la simulation copié.' : 'La copie du lien a échoué.');
  return ok;
}

let live;
export function announce(msg) {
  if (!live) { live = document.createElement('div'); live.className = 'sr'; live.setAttribute('aria-live', 'polite'); document.body.appendChild(live); }
  live.textContent = ''; setTimeout(() => { live.textContent = msg; }, 50);
}

/* ---------- export CSV ---------- */
export function downloadCsv(filename, header, rows) {
  const cell = (v) => typeof v === 'number' ? v.toFixed(2).replace('.', ',') : '"' + String(v).replace(/"/g, '""') + '"';
  const csv = '\ufeff' + [header, ...rows].map((r) => r.map(cell).join(';')).join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---------- graphiques ---------- */

/** Anneau de répartition. parts = [{label, value, color}] */
export function donut(el, parts, fmt = eur) {
  const total = parts.reduce((a, p) => a + Math.max(0, p.value), 0) || 1;
  const R = 52, C = 2 * Math.PI * R;
  let off = 0;
  const arcs = parts.map((p) => {
    const len = (Math.max(0, p.value) / total) * C;
    const s = `<circle r="${R}" cx="60" cy="60" stroke="${p.color}" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}"/>`;
    off += len; return s;
  }).join('');
  el.innerHTML = `<svg viewBox="0 0 120 120" role="img" aria-label="${esc(parts.map((p) => `${p.label} ${fmt(p.value)}`).join(', '))}">${arcs}</svg>
  <ul>${parts.map((p) => `<li><span><i style="background:${p.color}"></i>${esc(p.label)}</span><b>${fmt(p.value)}</b></li>`).join('')}</ul>`;
}

function niceMax(v) {
  if (!(v > 0)) return 1;
  const e = Math.pow(10, Math.floor(Math.log10(v)));
  const f = v / e;
  const n = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10;
  return n * e;
}
const kfmt = (v) => Math.abs(v) >= 1e6 ? num(v / 1e6, Number.isInteger(v / 1e6) ? 0 : 1) + ' M€' : Math.abs(v) >= 1e3 ? num(v / 1e3, Number.isInteger(v / 1e3) ? 0 : 1) + ' k€' : num(v, 0) + ' €';

function tooltip(el) {
  let t = el.querySelector('.tip');
  if (!t) { t = document.createElement('div'); t.className = 'tip'; t.setAttribute('aria-hidden', 'true'); el.appendChild(t); }
  return t;
}

/**
 * Barres empilées par période + courbe sur un axe secondaire.
 * opts = { labels:[], series:[{key,label,color}], rows:[{...}], line?:{key,label,color}, title, xTitle }
 */
export function stackedBars(el, opts) {
  const W = 760, H = 300, L = 56, Rm = opts.line ? 60 : 12, T = 14, B = 34;
  const iw = W - L - Rm, ih = H - T - B;
  const n = opts.rows.length;
  const tot = opts.rows.map((r) => opts.series.reduce((a, s) => a + Math.max(0, r[s.key]), 0));
  const ymax = niceMax(Math.max(...tot, 1));
  const lmax = opts.line ? niceMax(Math.max(...opts.rows.map((r) => r[opts.line.key]), 1)) : 1;
  const bw = iw / n;
  const gap = Math.min(6, bw * 0.25);
  let g = '';
  for (let i = 0; i <= 4; i++) {
    const y = T + ih - (ih * i) / 4;
    g += `<line class="grid" x1="${L}" x2="${W - Rm}" y1="${y}" y2="${y}"/><text class="ax" x="${L - 8}" y="${y + 4}" text-anchor="end">${kfmt((ymax * i) / 4)}</text>`;
    if (opts.line) g += `<text class="ax" x="${W - Rm + 8}" y="${y + 4}">${kfmt((lmax * i) / 4)}</text>`;
  }
  const every = Math.ceil(n / 12);
  let bars = '';
  opts.rows.forEach((r, i) => {
    const x = L + i * bw + gap / 2;
    let y = T + ih;
    let rects = '';
    for (const s of opts.series) {
      const h = (Math.max(0, r[s.key]) / ymax) * ih;
      y -= h;
      rects += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(1, bw - gap).toFixed(1)}" height="${h.toFixed(1)}" fill="${s.color}" rx="${Math.min(3, (bw - gap) / 4).toFixed(1)}"/>`;
    }
    bars += `<g class="bar" data-i="${i}">${rects}<rect class="hit" x="${(L + i * bw).toFixed(1)}" y="${T}" width="${bw.toFixed(1)}" height="${ih}"/></g>`;
    if (i % every === 0 || i === n - 1) bars += `<text class="ax" x="${(L + i * bw + bw / 2).toFixed(1)}" y="${H - 12}" text-anchor="middle">${esc(opts.labels[i])}</text>`;
  });
  let line = '';
  if (opts.line) {
    const pts = opts.rows.map((r, i) => `${(L + i * bw + bw / 2).toFixed(1)},${(T + ih - (r[opts.line.key] / lmax) * ih).toFixed(1)}`);
    line = `<polyline points="${pts.join(' ')}" fill="none" stroke="${opts.line.color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" pointer-events="none"/>`;
  }
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.title)}">${g}${bars}${line}</svg>`;
  const tip = tooltip(el);
  const svg = el.querySelector('svg');
  svg.addEventListener('pointermove', (e) => {
    const gEl = e.target.closest('g.bar');
    if (!gEl) { tip.classList.remove('on'); return; }
    const i = +gEl.dataset.i, r = opts.rows[i];
    tip.innerHTML = `<b>${esc(opts.labels[i])}</b><br>` + opts.series.map((s) => `${esc(s.label)} : ${eur(r[s.key])}`).join('<br>') + (opts.line ? `<br>${esc(opts.line.label)} : ${eur(r[opts.line.key])}` : '');
    const box = el.getBoundingClientRect();
    tip.style.left = Math.min(box.width - 90, Math.max(90, e.clientX - box.left)) + 'px';
    tip.style.top = (e.clientY - box.top - 12) + 'px';
    tip.classList.add('on');
  });
  svg.addEventListener('pointerleave', () => tip.classList.remove('on'));
}

/**
 * Courbes en escalier (mensualités dans le temps).
 * opts = { series:[{label,color,values,fill?}], title, step:'mois' }
 */
export function stepLines(el, opts) {
  const W = 760, H = 280, L = 60, Rm = 14, T = 14, B = 34;
  const iw = W - L - Rm, ih = H - T - B;
  const n = Math.max(...opts.series.map((s) => s.values.length));
  const ymax = niceMax(Math.max(...opts.series.flatMap((s) => s.values), 1) * 1.05);
  const X = (i) => L + (i / n) * iw;
  const Y = (v) => T + ih - (v / ymax) * ih;
  let g = '';
  for (let i = 0; i <= 4; i++) {
    const y = T + ih - (ih * i) / 4;
    g += `<line class="grid" x1="${L}" x2="${W - Rm}" y1="${y}" y2="${y}"/><text class="ax" x="${L - 8}" y="${y + 4}" text-anchor="end">${kfmt((ymax * i) / 4)}</text>`;
  }
  const yrs = Math.ceil(n / 12);
  const stepY = yrs > 20 ? 5 : yrs > 8 ? 2 : 1;
  for (let y = 0; y <= yrs; y += stepY) {
    const x = X(Math.min(n, y * 12));
    g += `<text class="ax" x="${x.toFixed(1)}" y="${H - 12}" text-anchor="middle">${y ? y + ' an' + (y > 1 ? 's' : '') : 'auj.'}</text>`;
  }
  const paths = opts.series.map((s) => {
    let d = `M${X(0).toFixed(1)},${Y(s.values[0] || 0).toFixed(1)}`;
    for (let i = 0; i < n; i++) {
      const v = s.values[i] || 0;
      d += ` L${X(i).toFixed(1)},${Y(v).toFixed(1)} L${X(i + 1).toFixed(1)},${Y(v).toFixed(1)}`;
    }
    const area = s.fill ? `<path d="${d} L${X(n).toFixed(1)},${Y(0).toFixed(1)} L${X(0).toFixed(1)},${Y(0).toFixed(1)}Z" fill="${s.color}" opacity=".14"/>` : '';
    return `${area}<path d="${d}" fill="none" stroke="${s.color}" stroke-width="3" stroke-linejoin="round"/>`;
  }).join('');
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.title)}">${g}${paths}<line class="cursor" x1="0" x2="0" y1="${T}" y2="${T + ih}" stroke="var(--soft)" stroke-dasharray="3 3" opacity="0"/><rect class="hit" x="${L}" y="${T}" width="${iw}" height="${ih}"/></svg>`;
  const tip = tooltip(el), svg = el.querySelector('svg'), cur = svg.querySelector('.cursor');
  svg.addEventListener('pointermove', (e) => {
    const box = svg.getBoundingClientRect();
    const sx = ((e.clientX - box.left) / box.width) * W;
    const i = Math.floor(((sx - L) / iw) * n);
    if (i < 0 || i >= n) { tip.classList.remove('on'); cur.setAttribute('opacity', 0); return; }
    cur.setAttribute('x1', X(i + 0.5)); cur.setAttribute('x2', X(i + 0.5)); cur.setAttribute('opacity', 1);
    tip.innerHTML = `<b>Mois ${i + 1}</b> (${duration(i + 1)})<br>` + opts.series.map((s) => `${esc(s.label)} : ${eur(s.values[i] || 0)}`).join('<br>');
    const eb = el.getBoundingClientRect();
    tip.style.left = Math.min(eb.width - 100, Math.max(100, e.clientX - eb.left)) + 'px';
    tip.style.top = (e.clientY - eb.top - 12) + 'px';
    tip.classList.add('on');
  });
  svg.addEventListener('pointerleave', () => { tip.classList.remove('on'); cur.setAttribute('opacity', 0); });
}

/* ---------- navigation ---------- */
export function initNav() {
  const b = $('burger');
  if (!b) return;
  const nv = b.closest('nav');
  b.addEventListener('click', () => {
    const o = nv.classList.toggle('open');
    b.setAttribute('aria-expanded', o);
    b.setAttribute('aria-label', o ? 'Fermer le menu' : 'Ouvrir le menu');
  });
  nv.querySelectorAll('.links a').forEach((a) => a.addEventListener('click', () => { nv.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); }));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nv.classList.contains('open')) { nv.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); b.focus(); } });
}

/* ---------- formulaire d'accompagnement (Netlify Forms) ---------- */
/**
 * @param {() => string} summary  résumé texte de la simulation, joint seulement si la case est cochée
 */
export function initHelpForm(summary) {
  const f = $('hform');
  if (!f) return;
  const box = $('h-join'), pre = $('h-preview'), hidden = $('h-resume'), st = $('h-status');
  const refresh = () => {
    const on = box && box.checked;
    if (pre) { pre.hidden = !on; pre.textContent = on ? summary() : ''; }
    if (hidden) hidden.value = on ? summary() : '';
  };
  box && box.addEventListener('change', refresh);
  f.addEventListener('focusin', refresh);
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    refresh();
    st.className = 'status';
    if (!f.reportValidity()) return;
    const data = new URLSearchParams(new FormData(f));
    const btn = f.querySelector('button[type=submit]');
    btn.disabled = true;
    try {
      const r = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: data.toString() });
      if (!r.ok) throw new Error(r.status);
      f.reset(); refresh();
      st.textContent = 'Merci, votre demande est bien partie. Nous vous répondons par e-mail ou par téléphone.';
      st.classList.add('ok');
    } catch (err) {
      st.textContent = "L'envoi n'a pas fonctionné. Réessayez dans un instant ou appelez-nous au 06 92 01 93 85.";
      st.classList.add('ko');
    } finally { btn.disabled = false; }
  });
}

/* ---------- barre de résultat flottante (mobile) ---------- */
export function initMobileBar() {
  const card = document.querySelector('.result');
  const k = card && card.querySelector('.r-k'), big = card && card.querySelector('.r-big');
  const form = document.getElementById('sim');
  if (!card || !k || !big || !form) return;
  const bar = document.createElement('a');
  bar.className = 'mbar off';
  bar.href = '#' + (k.id || 'r-title');
  bar.innerHTML = '<span><span class="l"></span><b></b></span><em>Voir le détail</em>';
  bar.setAttribute('aria-hidden', 'true');
  bar.tabIndex = -1;
  document.body.appendChild(bar);
  const sync = () => { bar.querySelector('.l').textContent = k.textContent; bar.querySelector('b').innerHTML = big.innerHTML; };
  new MutationObserver(sync).observe(big, { childList: true, characterData: true, subtree: true });
  sync();
  let formIn = false, cardIn = false;
  const upd = () => bar.classList.toggle('off', !(formIn && !cardIn));
  new IntersectionObserver((es) => { es.forEach((e) => { if (e.target === form) formIn = e.isIntersecting; else cardIn = e.isIntersecting; }); upd(); }, { threshold: 0 }).observe(form);
  new IntersectionObserver((es) => { cardIn = es[0].isIntersecting; upd(); }, { threshold: 0.15 }).observe(card);
}
