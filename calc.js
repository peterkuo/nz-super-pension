'use strict';

// Official MSD / Work and Income New Zealand Superannuation fortnightly rates (NZD).
// Schedules:
// - '2026': Effective from 1 April 2026 (2026-2027 tax year)
// - '2025': 1 April 2025 - 31 March 2026 (2025-2026 tax year)
// Note: Under NZ Super rules, Couple (one qualifies, partner not included) receives
// the same individual rate as Couple (both qualify — per person).
const RATE_SCHEDULES = Object.freeze({
  '2026': Object.freeze({
    id: '2026',
    effectiveLabel: 'From 1 Apr 2026 (2026–27)',
    sourceUrl: 'https://www.workandincome.govt.nz/products/a-z-benefits/nz-superannuation.html',
    rates: Object.freeze({
      singleAlone: Object.freeze({ gross: 1294.74, M: 1110.30, S: 1068.30, SH: 906.54 }),
      singleSharing: Object.freeze({ gross: 1191.14, M: 1024.90, S: 982.90, SH: 834.14 }),
      coupleBothPerPerson: Object.freeze({ gross: 984.28, M: 854.08, S: 812.08, SH: 689.08 }),
      coupleBothCombined: Object.freeze({ gross: 1968.56, M: 1708.16, S: 1624.16, SH: 1378.16 }),
      coupleOne: Object.freeze({ gross: 984.28, M: 854.08, S: 812.08, SH: 689.08 })
    })
  }),
  '2025': Object.freeze({
    id: '2025',
    effectiveLabel: '1 Apr 2025 – 31 Mar 2026 (2025–26)',
    sourceUrl: 'https://www.workandincome.govt.nz/products/a-z-benefits/nz-superannuation.html',
    rates: Object.freeze({
      singleAlone: Object.freeze({ gross: 1254.28, M: 1076.84, S: 1034.84, SH: 878.08 }),
      singleSharing: Object.freeze({ gross: 1153.60, M: 994.00, S: 952.00, SH: 808.00 }),
      coupleBothPerPerson: Object.freeze({ gross: 952.94, M: 828.34, S: 786.34, SH: 667.34 }),
      coupleBothCombined: Object.freeze({ gross: 1905.88, M: 1656.68, S: 1572.68, SH: 1334.68 }),
      coupleOne: Object.freeze({ gross: 952.94, M: 828.34, S: 786.34, SH: 667.34 })
    })
  })
});

const SITUATIONS = Object.freeze([
  'singleAlone',
  'singleSharing',
  'coupleBothPerPerson',
  'coupleBothCombined',
  'coupleOne'
]);

const TAX_CODES = Object.freeze(['M', 'S', 'SH']);

const FORTNIGHTS_PER_YEAR = 26;

function roundCents(n) {
  return Math.round(n * 100) / 100;
}

function normalizeConfig(raw = {}) {
  const schedule = Object.hasOwn(RATE_SCHEDULES, raw.schedule) ? raw.schedule : '2026';
  const situation = SITUATIONS.includes(raw.situation) ? raw.situation : 'singleAlone';
  const taxCode = TAX_CODES.includes(raw.taxCode) ? raw.taxCode : 'M';
  const period = ['fortnightly', 'weekly', 'annual'].includes(raw.period) ? raw.period : 'fortnightly';
  return {
    schemaVersion: 1,
    schedule,
    situation,
    taxCode,
    period
  };
}

function computeSuperBreakdown(rawConfig = {}) {
  const config = normalizeConfig(rawConfig);
  const sched = RATE_SCHEDULES[config.schedule];
  const row = sched.rates[config.situation];

  const fortnightlyGross = row.gross;
  const fortnightlyNet = row[config.taxCode];
  const fortnightlyTax = roundCents(fortnightlyGross - fortnightlyNet);
  const effectiveTaxRate = fortnightlyGross > 0 ? roundCents((fortnightlyTax / fortnightlyGross) * 1000) / 10 : 0;

  const weeklyGross = roundCents(fortnightlyGross / 2);
  const weeklyNet = roundCents(fortnightlyNet / 2);
  const weeklyTax = roundCents(fortnightlyTax / 2);

  const annualGross = roundCents(fortnightlyGross * FORTNIGHTS_PER_YEAR);
  const annualNet = roundCents(fortnightlyNet * FORTNIGHTS_PER_YEAR);
  const annualTax = roundCents(fortnightlyTax * FORTNIGHTS_PER_YEAR);

  const multiplier = config.period === 'weekly' ? 0.5 : config.period === 'annual' ? FORTNIGHTS_PER_YEAR : 1;
  const displayGross = roundCents(fortnightlyGross * multiplier);
  const displayNet = roundCents(fortnightlyNet * multiplier);
  const displayTax = roundCents(fortnightlyTax * multiplier);

  const comparisons = TAX_CODES.map(code => {
    const netFn = row[code];
    const taxFn = roundCents(fortnightlyGross - netFn);
    const diffFromMFn = roundCents(netFn - row.M);
    return {
      taxCode: code,
      fortnightlyGross,
      fortnightlyNet: netFn,
      fortnightlyTax: taxFn,
      weeklyNet: roundCents(netFn / 2),
      annualNet: roundCents(netFn * FORTNIGHTS_PER_YEAR),
      diffFromMFortnight: diffFromMFn,
      diffFromMAnnual: roundCents(diffFromMFn * FORTNIGHTS_PER_YEAR),
      selected: code === config.taxCode
    };
  });

  return {
    config,
    effectiveLabel: sched.effectiveLabel,
    sourceUrl: sched.sourceUrl,
    fortnightly: { gross: fortnightlyGross, net: fortnightlyNet, tax: fortnightlyTax },
    weekly: { gross: weeklyGross, net: weeklyNet, tax: weeklyTax },
    annual: { gross: annualGross, net: annualNet, tax: annualTax },
    display: { gross: displayGross, net: displayNet, tax: displayTax },
    effectiveTaxRate,
    comparisons
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    RATE_SCHEDULES,
    SITUATIONS,
    TAX_CODES,
    FORTNIGHTS_PER_YEAR,
    normalizeConfig,
    computeSuperBreakdown
  };
}
