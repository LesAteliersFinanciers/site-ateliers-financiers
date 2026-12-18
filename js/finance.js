/*
 * Moteur de calcul des simulateurs des Ateliers Financiers.
 *
 * Fonctions pures, sans dépendance, utilisées par les pages et par les tests
 * automatisés (tests/finance.test.js). Les hypothèses sont documentées dans
 * la page /docs/hypotheses-de-calcul/.
 *
 * Conventions :
 * - Les taux saisis sont des taux nominaux annuels en pourcentage (ex. 3.5).
 * - Le taux périodique est le taux proportionnel : taux annuel / nombre
 *   d'échéances par an. C'est la convention des prêts amortissables en France.
 * - Le TAEG est calculé par la méthode actuarielle : (1 + i)^p - 1, où i est
 *   le taux périodique qui égalise le montant reçu et les échéances payées.
 * - Les montants sont calculés sans arrondi intermédiaire ; l'arrondi au
 *   centime ne sert qu'à l'affichage. Un tableau bancaire réel arrondit chaque
 *   échéance : des écarts de quelques centimes sont donc normaux.
 */

export const round2 = (x) => Math.round((x + Number.EPSILON * Math.sign(x)) * 100) / 100;

/** Taux périodique proportionnel. */
export function periodicRate(annualPct, periodsPerYear = 12) {
  return annualPct / 100 / periodsPerYear;
}

/** Échéance constante (hors assurance) d'un prêt amortissable. */
export function payment(principal, rate, n) {
  if (!(n > 0)) return NaN;
  if (principal <= 0) return 0;
  if (rate === 0) return principal / n;
  return (principal * rate) / (1 - Math.pow(1 + rate, -n));
}

/** Capital empruntable pour une échéance donnée (hors assurance). */
export function principalFromPayment(pmt, rate, n) {
  if (!(n > 0) || pmt <= 0) return 0;
  if (rate === 0) return pmt * n;
  return (pmt * (1 - Math.pow(1 + rate, -n))) / rate;
}

/** Nombre d'échéances (non arrondi) pour rembourser un capital avec une échéance donnée. */
export function periodsToRepay(principal, rate, pmt) {
  if (principal <= 0) return 0;
  if (pmt <= 0) return Infinity;
  if (rate === 0) return principal / pmt;
  const x = 1 - (rate * principal) / pmt;
  if (x <= 0) return Infinity; // l'échéance ne couvre pas les intérêts
  return -Math.log(x) / Math.log(1 + rate);
}

/**
 * Tableau d'amortissement complet.
 *
 * @param {object} o
 * @param {number} o.principal       capital emprunté
 * @param {number} o.annualRate      taux nominal annuel en %
 * @param {number} o.periods         nombre total d'échéances (différé compris)
 * @param {number} [o.periodsPerYear=12] 12 mensuel, 4 trimestriel, 2 semestriel, 1 annuel
 * @param {'amortizing'|'infine'} [o.type='amortizing']
 * @param {number} [o.deferral=0]    nombre d'échéances de différé (prêt amortissable)
 * @param {'partial'|'total'} [o.deferralType='partial'] partiel : intérêts payés ; total : intérêts capitalisés
 * @param {number} [o.insuranceRate=0] taux annuel d'assurance en % du capital
 * @param {'initial'|'remaining'} [o.insuranceBase='initial'] sur capital initial ou restant dû
 */
export function amortization(o) {
  const ppy = o.periodsPerYear || 12;
  const P = Math.max(0, +o.principal || 0);
  const N = Math.max(0, Math.round(+o.periods || 0));
  const r = periodicRate(+o.annualRate || 0, ppy);
  const type = o.type || 'amortizing';
  const D = type === 'amortizing' ? Math.min(Math.max(0, Math.round(+o.deferral || 0)), Math.max(0, N - 1)) : 0;
  const dType = o.deferralType || 'partial';
  const ir = (+o.insuranceRate || 0) / 100 / ppy;
  const iBase = o.insuranceBase || 'initial';

  const rows = [];
  let bal = P;
  let pmtAmort = NaN;
  for (let k = 1; k <= N; k++) {
    const interest = bal * r;
    const insurance = (iBase === 'remaining' ? bal : P) * ir;
    let pay, princ;
    if (type === 'infine') {
      princ = k === N ? bal : 0;
      pay = interest + princ;
    } else if (k <= D) {
      if (dType === 'total') {
        // intérêts capitalisés : rien n'est payé hors assurance
        pay = 0;
        princ = -interest;
      } else {
        pay = interest;
        princ = 0;
      }
    } else {
      if (Number.isNaN(pmtAmort)) pmtAmort = payment(bal, r, N - D);
      pay = pmtAmort;
      princ = pay - interest;
      if (k === N) { princ = bal; pay = princ + interest; } // solde exact
    }
    bal = bal - princ;
    if (Math.abs(bal) < 1e-7) bal = 0;
    rows.push({ k, payment: pay, interest, principal: princ, insurance, total: pay + insurance, balance: bal });
  }
  const sum = (f) => rows.reduce((a, x) => a + x[f], 0);
  const totalInterest = sum('interest');
  const totalInsurance = sum('insurance');
  const totalPaid = sum('payment');
  return {
    rows,
    periodsPerYear: ppy,
    principal: P,
    deferral: D,
    regularPayment: type === 'infine' ? P * r : (Number.isNaN(pmtAmort) ? 0 : pmtAmort),
    deferralPayment: D ? (dType === 'total' ? 0 : P * r) : null,
    regularInsurance: iBase === 'initial' ? P * ir : (rows[0] ? rows[0].insurance : 0),
    totalInterest,
    totalInsurance,
    totalPaid,
    totalCost: totalInterest + totalInsurance,
  };
}

/** Regroupe un tableau d'amortissement par année (ou par groupe de `size` échéances). */
export function groupRows(rows, size) {
  const out = [];
  for (let i = 0; i < rows.length; i += size) {
    const g = rows.slice(i, i + size);
    out.push({
      index: out.length + 1,
      payment: g.reduce((a, x) => a + x.payment, 0),
      interest: g.reduce((a, x) => a + x.interest, 0),
      principal: g.reduce((a, x) => a + x.principal, 0),
      insurance: g.reduce((a, x) => a + x.insurance, 0),
      total: g.reduce((a, x) => a + x.total, 0),
      balance: g[g.length - 1].balance,
    });
  }
  return out;
}

/**
 * TAEG estimé (méthode actuarielle).
 * @param {number} netReceived montant effectivement mis à disposition (capital - frais payés au départ)
 * @param {number[]} flows      montants payés à chaque échéance (dans l'ordre)
 * @param {number} periodsPerYear
 * @returns {number} TAEG en % (NaN si non calculable)
 */
export function apr(netReceived, flows, periodsPerYear = 12) {
  if (!(netReceived > 0) || !flows.length) return NaN;
  const pv = (i) => flows.reduce((a, f, k) => a + f / Math.pow(1 + i, k + 1), 0);
  const total = flows.reduce((a, f) => a + f, 0);
  if (total < netReceived) return NaN; // coût négatif : pas de sens
  let lo = 0, hi = 1; // taux périodique entre 0 et 100 %
  if (pv(hi) > netReceived) return NaN;
  for (let it = 0; it < 200; it++) {
    const mid = (lo + hi) / 2;
    if (pv(mid) > netReceived) lo = mid; else hi = mid;
  }
  const i = (lo + hi) / 2;
  return (Math.pow(1 + i, periodsPerYear) - 1) * 100;
}

/* ------------------------------------------------------------------ */
/* Capacité d'emprunt et endettement                                   */
/* ------------------------------------------------------------------ */

/** Taux d'endettement (taux d'effort) en %. */
export function debtRatio(monthlyCharges, monthlyIncome) {
  if (!(monthlyIncome > 0)) return NaN;
  return (monthlyCharges / monthlyIncome) * 100;
}

/**
 * Capacité d'emprunt.
 * La mensualité maximale (assurance comprise) est : revenus × taux max − charges de crédit existantes.
 * Le capital vérifie : capital × (facteur d'annuité + taux d'assurance mensuel) = mensualité maximale,
 * l'assurance étant supposée calculée sur le capital initial.
 */
export function borrowingCapacity(o) {
  const income = Math.max(0, (+o.income || 0) + (+o.otherIncome || 0));
  const charges = Math.max(0, +o.charges || 0);
  const maxRatio = (+o.maxRatio || 35) / 100;
  const n = Math.max(1, Math.round(+o.months || 0));
  const r = periodicRate(+o.annualRate || 0);
  const ir = (+o.insuranceRate || 0) / 100 / 12;
  const maxPayment = Math.max(0, income * maxRatio - charges);
  const factor = (r === 0 ? 1 / n : r / (1 - Math.pow(1 + r, -n))) + ir;
  const principal = maxPayment > 0 ? maxPayment / factor : 0;
  const pmt = payment(principal, r, n);
  const insurance = principal * ir;
  const totalPayment = pmt + insurance;
  const living = income - charges - totalPayment - Math.max(0, +o.otherCharges || 0);
  const contribution = Math.max(0, +o.contribution || 0);
  const feesPct = Math.max(0, +o.feesPct || 0) / 100;
  // budget : capital + apport = prix × (1 + frais)
  const budget = (principal + contribution) / (1 + feesPct);
  return {
    income,
    maxPayment,
    principal,
    payment: pmt,
    insurance,
    totalPayment,
    ratioBefore: debtRatio(charges, income),
    ratioAfter: debtRatio(charges + totalPayment, income),
    livingRemainder: living,
    budget,
    fees: budget * feesPct,
    totalCost: totalPayment * n - principal,
  };
}

/* ------------------------------------------------------------------ */
/* Rachat (regroupement) de crédits                                    */
/* ------------------------------------------------------------------ */

export const LOAN_TYPES = {
  immo: 'Crédit immobilier',
  auto: 'Crédit automobile',
  conso: 'Crédit à la consommation',
  renouvelable: 'Crédit renouvelable',
  perso: 'Prêt personnel',
  autre: 'Autre dette',
};

/**
 * Plafond légal estimé des indemnités de remboursement anticipé (IRA).
 * - Immobilier : au plus 6 mois d'intérêts sur le capital remboursé au taux moyen du prêt,
 *   dans la limite de 3 % du capital restant dû (service-public.gouv.fr F1669).
 * - Crédit à la consommation à taux fixe (auto, conso, prêt perso) : au plus 1 % du montant remboursé
 *   s'il reste plus d'un an, 0,5 % sinon, et seulement si les remboursements anticipés dépassent
 *   10 000 € sur 12 mois (service-public.gouv.fr F2440, contrats antérieurs au 20/11/2026).
 * - Renouvelable et autres : 0 par défaut (à saisir si le contrat en prévoit).
 * C'est un plafond : le contrat peut prévoir moins, voire rien.
 */
export function earlyRepaymentCap(loan) {
  const crd = Math.max(0, +loan.balance || 0);
  const rate = Math.max(0, +loan.rate || 0);
  const left = Math.max(0, +loan.monthsLeft || 0);
  switch (loan.type) {
    case 'immo':
      return Math.min((crd * rate) / 100 / 12 * 6, crd * 0.03);
    case 'auto':
    case 'conso':
    case 'perso':
      if (crd <= 10000) return 0;
      return crd * (left > 12 ? 0.01 : 0.005);
    default:
      return 0;
  }
}

/**
 * Compare la situation actuelle avec un regroupement.
 * @param {object} o
 * @param {Array<{type,balance,monthly,monthsLeft,rate,ira?}>} o.loans
 * @param {number} o.extraCash   trésorerie supplémentaire demandée
 * @param {number} o.fees        frais de dossier + garantie + intermédiaire
 * @param {number} o.annualRate  taux nominal du nouveau prêt
 * @param {number} o.months      durée du nouveau prêt en mois
 * @param {number} [o.insuranceRate] taux annuel d'assurance en % du capital initial
 * @param {number} [o.income]    revenus mensuels (pour le taux d'endettement)
 */
export function consolidation(o) {
  const loans = (o.loans || []).filter((l) => (+l.balance || 0) > 0 || (+l.monthly || 0) > 0);
  const extraCash = Math.max(0, +o.extraCash || 0);
  const fees = Math.max(0, +o.fees || 0);
  const n = Math.max(1, Math.round(+o.months || 0));
  const r = periodicRate(+o.annualRate || 0);
  const ir = (+o.insuranceRate || 0) / 100 / 12;

  const detail = loans.map((l) => {
    const balance = Math.max(0, +l.balance || 0);
    const monthly = Math.max(0, +l.monthly || 0);
    const monthsLeft = Math.max(0, Math.round(+l.monthsLeft || 0));
    const remaining = monthly * monthsLeft;
    const ira = l.ira != null && l.ira !== '' && !Number.isNaN(+l.ira) ? Math.max(0, +l.ira) : earlyRepaymentCap(l);
    return { ...l, balance, monthly, monthsLeft, remaining, interestLeft: remaining - balance, ira, inconsistent: remaining + 0.005 < balance };
  });

  const sumBalance = detail.reduce((a, l) => a + l.balance, 0);
  const sumMonthly = detail.reduce((a, l) => a + l.monthly, 0);
  const sumRemaining = detail.reduce((a, l) => a + l.remaining, 0);
  const sumIra = detail.reduce((a, l) => a + l.ira, 0);
  const maxMonths = detail.reduce((a, l) => Math.max(a, l.monthsLeft), 0);

  const financed = sumBalance + sumIra + fees + extraCash;
  const newPayment = payment(financed, r, n);
  const newInsurance = financed * ir;
  const newMonthly = newPayment + newInsurance;
  const totalAfter = newMonthly * n;

  const totalAt = (months) => (payment(financed, r, months) + newInsurance) * months;
  // durée maximale pour que le regroupement ne coûte pas plus que la situation actuelle
  let breakEven = null;
  for (let m = 1; m <= 420; m++) {
    if (totalAt(m) <= sumRemaining + extraCash + 1e-6) breakEven = m; else break;
  }

  // calendrier des mensualités, mois par mois
  const horizon = Math.max(maxMonths, n);
  const timeline = [];
  for (let m = 0; m < horizon; m++) {
    timeline.push({
      month: m + 1,
      before: detail.reduce((a, l) => a + (m < l.monthsLeft ? l.monthly : 0), 0),
      after: m < n ? newMonthly : 0,
    });
  }

  const income = +o.income || 0;
  return {
    loans: detail,
    sumBalance,
    sumMonthly,
    sumRemaining,
    sumIra,
    maxMonths,
    fees,
    extraCash,
    financed,
    newPayment,
    newInsurance,
    newMonthly,
    months: n,
    totalAfter,
    monthlyGain: sumMonthly - newMonthly,
    // surcoût net : ce qu'on paiera en plus, une fois retirée la trésorerie supplémentaire reçue
    extraCost: totalAfter - sumRemaining - extraCash,
    interestBefore: sumRemaining - sumBalance,
    interestAfter: newPayment * n - financed,
    durationChange: n - maxMonths,
    breakEven,
    ratioBefore: income > 0 ? debtRatio(sumMonthly, income) : NaN,
    ratioAfter: income > 0 ? debtRatio(newMonthly, income) : NaN,
    timeline,
  };
}

/* ------------------------------------------------------------------ */
/* Crédit professionnel                                                */
/* ------------------------------------------------------------------ */

/**
 * Couverture de l'annuité par la capacité d'autofinancement (CAF).
 * Un ratio inférieur à 1 signifie que l'activité ne dégage pas assez pour rembourser.
 */
export function debtServiceCoverage(annualCaf, annualDebtService) {
  if (!(annualDebtService > 0)) return NaN;
  return annualCaf / annualDebtService;
}

/* ------------------------------------------------------------------ */
/* Lecture des saisies                                                 */
/* ------------------------------------------------------------------ */

/** Convertit une saisie française ("200 000,50 €", "3,5 %") en nombre. */
export function parseAmount(s) {
  if (typeof s === 'number') return s;
  if (s == null) return NaN;
  const t = String(s).replace(/[\s\u00a0\u202f€%]/g, '').replace(',', '.');
  if (t === '' || t === '-' || t === '.') return NaN;
  return /^-?\d*\.?\d+$/.test(t) ? parseFloat(t) : NaN;
}
