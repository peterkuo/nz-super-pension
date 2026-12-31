# LAW-SPEC: New Zealand 2026 NZ Superannuation Rates (Effective 1 April 2026) (`nz-super-pension`)

## 1. Metadata & Effective Window
- **App Slug**: `nz-super-pension`
- **Jurisdiction**: New Zealand (NZ — Ministry of Social Development / Work and Income)
- **Statute / Scheme**: New Zealand Superannuation and Retirement Income Act 2001 — 1 April 2026 Annual General Adjustment (Net After-Tax M Tax Code Rates)
- **Active Law Window**: `2026-04-01` to `2027-03-31`
- **Review Due (`reviewDue`)**: `2027-04-01`
- **Currency & Rounding**: NZD (NZ$); exact statutory 2-decimal weekly/fortnightly/annual amounts (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Work and Income (MSD New Zealand) | NZ Superannuation Payment Rates (Effective 1 April 2026, Standard M Tax Code) | https://www.workandincome.govt.nz/products/a-z-benefits/nz-superannuation.html |
| S2 | Government of New Zealand (Govt.nz) | NZ Superannuation — Eligibility (Age 65+) & Living Situation Categories | https://www.govt.nz/browse/tax-benefits-and-finance/new-zealand-superannuation/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `livingSituation` | enum | `single_alone` \| `single_sharing` \| `couple_both_qualify_each` \| `couple_one_qualifies_partner_incl` | `single_alone` | Determines statutory NZ Super payment tier under primary M tax code. |

### 3.2 Core Statutory Constants (Effective 1 April 2026, M Tax Code Net, S1, S2)
| Living Situation | Weekly Net | Fortnightly Net | Annual Net (52 wks) |
|---|---|---|---|
| `single_alone` | `NZ$555.15` | `NZ$1,110.30` | `NZ$28,867.80` |
| `single_sharing` | `NZ$512.45` | `NZ$1,024.90` | `NZ$26,647.40` |
| `couple_both_qualify_each` | `NZ$427.04` | `NZ$854.08` | `NZ$22,206.08` |
| `couple_one_qualifies_partner_incl` | `NZ$812.06` | `NZ$1,624.12` | `NZ$42,227.12` |

### 3.3 Exact Calculation Algorithm
```text
weeklyNetNzd = RATES_2026_M[livingSituation]
fortnightlyNetNzd = round2(weeklyNetNzd * 2)
annualNetNzd = round2(weeklyNetNzd * 52)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Single living alone, M code -> NZ$555.15/wk, NZ$1,110.30/fn, NZ$28,867.80/yr)**: `livingSituation=single_alone, weeklyNetNzd=555.15, fortnightlyNetNzd=1110.3, annualNetNzd=28867.8` (S1).
2. **Case 2 (Single sharing, M code -> NZ$512.45/wk, NZ$1,024.90/fn, NZ$26,647.40/yr)**: `livingSituation=single_sharing, weeklyNetNzd=512.45, fortnightlyNetNzd=1024.9, annualNetNzd=26647.4` (S1).
3. **Case 3 (Couple both qualify, per person, M code -> NZ$427.04/wk, NZ$854.08/fn, NZ$22,206.08/yr)**: `livingSituation=couple_both_qualify_each, weeklyNetNzd=427.04, fortnightlyNetNzd=854.08, annualNetNzd=22206.08` (S1).
4. **Case 4 (Couple both qualify, combined household -> NZ$854.08/wk, NZ$1,708.16/fn, NZ$44,412.16/yr)**: `combinedWeeklyNetNzd=854.08, combinedAnnualNetNzd=44412.16` (S1).
5. **Case 5 (Couple one qualifies partner included -> NZ$812.06/wk, NZ$1,624.12/fn, NZ$42,227.12/yr)**: `livingSituation=couple_one_qualifies_partner_incl, weeklyNetNzd=812.06, annualNetNzd=42227.12` (S1).

## 5. Uncertainties & Open Questions
- Runtime audit (`MISMATCH`, `MED`): `calc.js` (lines 9-20) defaults to the 1 April 2026 schedule and matches Cases 1-4 (`$555.15`, `$512.45`, `$427.04`, `$854.08` weekly M-code net), but fails Case 5 because `coupleOne` models partner-not-included (`$427.04/wk`) and omits `couple_one_qualifies_partner_incl` (`$812.06/wk`, `$42,227.12/yr`).

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified NZ Superannuation 1 April 2026 net M-code rates ($555.15 / $512.45 / $427.04 / $812.06 weekly) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (MED): calc.js matches 1 Apr 2026 Cases 1-4 ($555.15/$512.45/$427.04/$854.08) but omits couple_one_qualifies_partner_incl ($812.06/wk, Case 5). | S1, S2 |
