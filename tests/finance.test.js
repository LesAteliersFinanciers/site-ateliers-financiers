// Tests du moteur de calcul. Les valeurs de référence ont été calculées
// indépendamment (Python, Decimal à 50 chiffres, recherche par dichotomie de
// l'échéance qui solde le capital), pas avec les formules testées ici.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as F from '../js/finance.js';

const near = (a, b, eps = 0.005, msg) => assert.ok(Math.abs(a - b) <= eps, `${msg || ''} attendu ${b}, obtenu ${a}`);

test('échéance constante : cas de référence', () => {
  const cases = [
    [200000, 3.5, 240, 12, 1159.919436, 78380.6646],
    [100000, 1, 180, 12, 598.494515, 7729.0126],
    [250000, 4.2, 300, 12, 1347.355795, 154206.7384],
    [15000, 6.9, 60, 12, 296.310786, 2778.6471],
    [80000, 5, 28, 4, 3403.890628, 15308.9376],
  ];
  for (const [P, a, n, ppy, pmt, int] of cases) {
    near(F.payment(P, F.periodicRate(a, ppy), n), pmt, 1e-5, `${P} à ${a} %`);
    const t = F.amortization({ principal: P, annualRate: a, periods: n, periodsPerYear: ppy });
    near(t.totalInterest, int, 1e-3, `intérêts ${P}`);
    near(t.rows.at(-1).balance, 0, 1e-6, 'solde final');
    near(t.rows.reduce((s, r) => s + r.principal, 0), P, 1e-6, 'capital remboursé');
  }
});

test('taux nul : capital divisé par la durée', () => {
  assert.equal(F.payment(120000, 0, 120), 1000);
  const t = F.amortization({ principal: 120000, annualRate: 0, periods: 120 });
  near(t.totalInterest, 0, 1e-9);
});

test('cas limites', () => {
  assert.ok(Number.isNaN(F.payment(1000, 0.01, 0)));
  assert.equal(F.payment(0, 0.01, 12), 0);
  assert.equal(F.principalFromPayment(0, 0.01, 12), 0);
  assert.equal(F.periodsToRepay(1000, 0.01, 5), Infinity); // l'échéance ne couvre pas les intérêts
  const t = F.amortization({ principal: 0, annualRate: 3, periods: 12 });
  assert.equal(t.totalPaid, 0);
});

test('fonctions inverses cohérentes', () => {
  const r = F.periodicRate(3.8);
  const m = F.payment(180000, r, 300);
  near(F.principalFromPayment(m, r, 300), 180000, 1e-6);
  near(F.periodsToRepay(180000, r, m), 300, 1e-6);
});

test('assurance sur capital initial et sur capital restant dû', () => {
  const ci = F.amortization({ principal: 200000, annualRate: 3.5, periods: 240, insuranceRate: 0.3 });
  near(ci.rows[0].insurance, 50, 1e-9);
  near(ci.totalInsurance, 12000, 1e-6);
  const crd = F.amortization({ principal: 200000, annualRate: 3.5, periods: 240, insuranceRate: 0.3, insuranceBase: 'remaining' });
  near(crd.rows[0].insurance, 50, 1e-9);
  assert.ok(crd.totalInsurance < ci.totalInsurance);
  // assurance sur CRD = 0,3 %/12 × somme des capitaux restant dus en début de période
  let s = 200000; for (const r of crd.rows.slice(0, -1)) s += r.balance;
  near(crd.totalInsurance, s * 0.003 / 12, 1e-6);
});

test('différé partiel : intérêts seuls puis amortissement sur la durée restante', () => {
  const t = F.amortization({ principal: 100000, annualRate: 4, periods: 84, deferral: 12 });
  near(t.rows[0].payment, 100000 * 0.04 / 12, 1e-9);
  near(t.rows[11].balance, 100000, 1e-9);
  near(t.regularPayment, F.payment(100000, 0.04 / 12, 72), 1e-9);
  near(t.rows.at(-1).balance, 0, 1e-6);
});

test('différé total : intérêts capitalisés', () => {
  const t = F.amortization({ principal: 100000, annualRate: 4, periods: 84, deferral: 12, deferralType: 'total' });
  assert.equal(t.rows[0].payment, 0);
  near(t.rows[11].balance, 100000 * Math.pow(1 + 0.04 / 12, 12), 1e-6);
  near(t.rows.at(-1).balance, 0, 1e-6);
});

test('prêt in fine : intérêts constants, capital à la fin', () => {
  const t = F.amortization({ principal: 50000, annualRate: 3, periods: 60, type: 'infine' });
  near(t.rows[0].payment, 125, 1e-9);
  near(t.rows.at(-1).payment, 50125, 1e-9);
  near(t.totalInterest, 7500, 1e-6);
});

test('regroupement annuel', () => {
  const t = F.amortization({ principal: 200000, annualRate: 3.5, periods: 240 });
  const y = F.groupRows(t.rows, 12);
  assert.equal(y.length, 20);
  near(y.reduce((s, r) => s + r.interest, 0), t.totalInterest, 1e-6);
});

test('TAEG : cas de référence', () => {
  const t = F.amortization({ principal: 200000, annualRate: 3.5, periods: 240, insuranceRate: 0.3 });
  near(F.apr(196000, t.rows.map((r) => r.total)), 4.296153, 1e-4);
  // sans frais ni assurance, le TAEG est le taux actuariel équivalent au taux nominal
  const t2 = F.amortization({ principal: 100000, annualRate: 3, periods: 120 });
  near(F.apr(100000, t2.rows.map((r) => r.total)), (Math.pow(1.0025, 12) - 1) * 100, 1e-6);
  assert.ok(Number.isNaN(F.apr(0, [1, 2])));
});

test('capacité d\'emprunt', () => {
  const c = F.borrowingCapacity({ income: 3000, charges: 200, maxRatio: 35, months: 300, annualRate: 3.5, insuranceRate: 0.3, contribution: 20000, feesPct: 8 });
  near(c.maxPayment, 850, 1e-9);
  near(c.totalPayment, 850, 1e-6);
  near(c.ratioAfter, 35, 1e-6);
  // vérification : la mensualité recalculée sur le capital trouvé redonne 850 €
  near(F.payment(c.principal, 0.035 / 12, 300) + c.principal * 0.003 / 12, 850, 1e-6);
  near(c.budget * 1.08, c.principal + 20000, 1e-6);
  const z = F.borrowingCapacity({ income: 1000, charges: 500, maxRatio: 35, months: 240, annualRate: 3 });
  assert.equal(z.principal, 0);
});

test('taux d\'endettement', () => {
  near(F.debtRatio(700, 2000), 35, 1e-12);
  assert.ok(Number.isNaN(F.debtRatio(700, 0)));
});

test('indemnités de remboursement anticipé (plafonds légaux)', () => {
  // immobilier : min(6 mois d'intérêts, 3 % du CRD)
  near(F.earlyRepaymentCap({ type: 'immo', balance: 150000, rate: 1.5 }), 150000 * 0.015 / 2, 1e-9);
  near(F.earlyRepaymentCap({ type: 'immo', balance: 150000, rate: 8 }), 4500, 1e-9);
  // conso : 1 % si plus d'un an, 0,5 % sinon, rien sous 10 000 €
  near(F.earlyRepaymentCap({ type: 'auto', balance: 12000, monthsLeft: 30 }), 120, 1e-9);
  near(F.earlyRepaymentCap({ type: 'perso', balance: 12000, monthsLeft: 10 }), 60, 1e-9);
  assert.equal(F.earlyRepaymentCap({ type: 'conso', balance: 9000, monthsLeft: 30 }), 0);
  assert.equal(F.earlyRepaymentCap({ type: 'renouvelable', balance: 5000, monthsLeft: 30 }), 0);
});

test('rachat de crédits : la baisse de mensualité n\'est pas une économie', () => {
  const res = F.consolidation({
    loans: [
      { type: 'auto', balance: 12000, monthly: 350, monthsLeft: 38, rate: 5 },
      { type: 'renouvelable', balance: 4000, monthly: 150, monthsLeft: 30, rate: 18 },
      { type: 'perso', balance: 8000, monthly: 250, monthsLeft: 36, rate: 7 },
    ],
    fees: 800, annualRate: 6, months: 84, income: 2200,
  });
  near(res.sumMonthly, 750, 1e-9);
  near(res.sumRemaining, 350 * 38 + 150 * 30 + 250 * 36, 1e-9);
  near(res.sumIra, 120, 1e-9); // seul le crédit auto dépasse 10 000 €
  near(res.financed, 24000 + 120 + 800, 1e-9);
  assert.ok(res.monthlyGain > 0, 'la mensualité baisse');
  assert.ok(res.extraCost > 0, 'mais le coût total augmente');
  near(res.totalAfter - res.sumRemaining, res.extraCost, 1e-9);
  assert.ok(res.breakEven < 84 && res.breakEven > 24);
  // à la durée d'équilibre, le coût ne dépasse pas l'existant ; un mois de plus, si
  const at = (m) => (F.payment(res.financed, 0.005, m) + res.newInsurance) * m;
  assert.ok(at(res.breakEven) <= res.sumRemaining);
  assert.ok(at(res.breakEven + 1) > res.sumRemaining);
  assert.equal(res.timeline.length, 84);
  near(res.timeline[0].before, 750, 1e-9);
  near(res.timeline[37].before, 350, 1e-9);
  near(res.timeline[38].before, 0, 1e-9);
});

test('rachat : IRA saisie à la main et saisie incohérente', () => {
  const r = F.consolidation({ loans: [{ type: 'immo', balance: 100000, monthly: 100, monthsLeft: 12, rate: 2, ira: 0 }], annualRate: 4, months: 120 });
  assert.equal(r.sumIra, 0);
  assert.equal(r.loans[0].inconsistent, true); // 100 × 12 < 100 000
});

test('couverture de l\'annuité par la CAF', () => {
  near(F.debtServiceCoverage(30000, 20000), 1.5, 1e-12);
  assert.ok(Number.isNaN(F.debtServiceCoverage(30000, 0)));
});

test('lecture des saisies au format français', () => {
  assert.equal(F.parseAmount('200 000'), 200000);
  assert.equal(F.parseAmount('3,5 %'), 3.5);
  assert.equal(F.parseAmount('1\u202f250,50 €'), 1250.5);
  assert.ok(Number.isNaN(F.parseAmount('abc')));
  assert.ok(Number.isNaN(F.parseAmount('')));
});
