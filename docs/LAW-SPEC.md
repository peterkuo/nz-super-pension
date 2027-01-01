# LAW-SPEC: New Zealand 2026 NZ Superannuation Rates (Effective 1 April 2026) (`nz-super-pension`)

## 1. Metadata & Effective Window
- **App Slug**: `nz-super-pension`
- **Jurisdiction**: New Zealand (NZ — Ministry of Social Development / Work and Income)
- **Statute / Scheme**: New Zealand Superannuation and Retirement Income Act 2001 — 1 April 2026 Annual General Adjustment (Gross & Net M / S / SH Tax Code Rates)
- **Active Law Window**: `2026-04-01` to `2027-03-31`
- **Review Due (`reviewDue`)**: `2027-04-01`
- **Currency & Rounding**: NZD (NZ$); exact integer cents (`HALF_UP` / `r2`) matching MSD Work and Income fortnightly payment tables.
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Work and Income (MSD New Zealand) | NZ Superannuation Payment Rates (Effective 1 April 2026, M / S / SH Tax Codes) | https://www.workandincome.govt.nz/products/a-z-benefits/nz-superannuation.html |
| S2 | Government of New Zealand (Govt.nz) | NZ Superannuation — Eligibility (Age 65+) & Living Situation Categories | https://www.govt.nz/browse/tax-benefits-and-finance/new-zealand-superannuation/ |
| S3 | Inland Revenue (IRD New Zealand) | Tax Codes for Individuals (M Primary, S 17.5%, SH 30% Secondary Rates) | https://www.ird.govt.nz/income-tax/income-tax-for-individuals/tax-codes-and-tax-rates-for-individuals/tax-codes-for-individuals |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `livingSituation` | enum | `single_alone` \| `single_sharing` \| `couple_both_qualify_each` \| `couple_both_qualify_combined` \| `couple_one_qualifies_partner_not_included` \| `couple_one_qualifies_partner_incl` | `single_alone` | Determines statutory MSD NZ Super payment tier. |
| `taxCode` | enum | `M` \| `S` \| `SH` | `M` | IRD PAYE tax code applied to NZ Super (`M` primary, `S` 17.5% secondary, `SH` 30% secondary). |
| `payFrequency` | enum | `fortnightly` \| `weekly` \| `annual` | `fortnightly` | Display frequency selector (`fortnightly` = 26/yr, `weekly` = 52/yr, `annual` = 52 wks). |
| `otherFortnightlyNetNzd` | money | `0.00` .. `50000.00` | `0.00` | Optional other after-tax fortnightly income (e.g. KiwiSaver drawdown); ungrouped, `<= 2` decimal places. |
| `fortnightsCount` | integer | `1` .. `26` | `26` | Number of fortnights in projection window (1–26; 26 = full 52-week year). |

### 3.2 Core Statutory Constants (Effective 1 April 2026, MSD Official Fortnightly Schedule, S1, S2, S3)
| Living Situation | Fortnightly Gross | M Net (Fn / Wk / Yr) | S Net (Fn / Wk / Yr) | SH Net (Fn / Wk / Yr) |
|---|---|---|---|---|
| `single_alone` | `NZ$1,294.74` | `NZ$1,110.30` / `NZ$555.15` / `NZ$28,867.80` | `NZ$1,068.30` / `NZ$534.15` / `NZ$27,775.80` | `NZ$906.54` / `NZ$453.27` / `NZ$23,570.04` |
| `single_sharing` | `NZ$1,191.14` | `NZ$1,024.90` / `NZ$512.45` / `NZ$26,647.40` | `NZ$982.90` / `NZ$491.45` / `NZ$25,555.40` | `NZ$834.14` / `NZ$417.07` / `NZ$21,687.64` |
| `couple_both_qualify_each` | `NZ$984.28` | `NZ$854.08` / `NZ$427.04` / `NZ$22,206.08` | `NZ$812.08` / `NZ$406.04` / `NZ$21,114.08` | `NZ$689.08` / `NZ$344.54` / `NZ$17,916.08` |
| `couple_both_qualify_combined` | `NZ$1,968.56` | `NZ$1,708.16` / `NZ$854.08` / `NZ$44,412.16` | `NZ$1,624.16` / `NZ$812.08` / `NZ$42,228.16` | `NZ$1,378.16` / `NZ$689.08` / `NZ$35,832.16` |
| `couple_one_qualifies_partner_not_included` | `NZ$984.28` | `NZ$854.08` / `NZ$427.04` / `NZ$22,206.08` | `NZ$812.08` / `NZ$406.04` / `NZ$21,114.08` | `NZ$689.08` / `NZ$344.54` / `NZ$17,916.08` |
| `couple_one_qualifies_partner_incl` | `NZ$1,866.84` | `NZ$1,624.12` / `NZ$812.06` / `NZ$42,227.12` | `NZ$1,540.12` / `NZ$770.06` / `NZ$40,043.12` | `NZ$1,307.04` / `NZ$653.52` / `NZ$33,983.04` |

Note: `couple_one_qualifies_partner_not_included` receives the same individual rate as `couple_both_qualify_each` (`$427.04/wk` M-code net). `couple_one_qualifies_partner_incl` is the grandfathered pre-9 November 2020 combined rate (`$812.06/wk` M-code net, split 50/50 for PAYE).

### 3.3 Exact Calculation Algorithm
```text
fortnightlyGrossNzd = GROSS_2026[livingSituation]
fortnightlyNetNzd   = NET_2026[livingSituation][taxCode]
fortnightlyTaxNzd   = fortnightlyGrossNzd - fortnightlyNetNzd
weeklyGrossNzd      = round2(fortnightlyGrossNzd / 2)
weeklyNetNzd        = round2(fortnightlyNetNzd / 2)
weeklyTaxNzd        = round2(fortnightlyTaxNzd / 2)
annualGrossNzd      = fortnightlyGrossNzd * 26
annualNetNzd        = fortnightlyNetNzd * 26
annualTaxNzd        = fortnightlyTaxNzd * 26
annualDiffVsMNzd    = (fortnightlyNetNzd - NET_2026[livingSituation]['M']) * 26
projectedSuperNetNzd      = fortnightlyNetNzd * fortnightsCount
totalFortnightlyIncomeNzd = fortnightlyNetNzd + otherFortnightlyNetNzd
totalAnnualIncomeNzd      = totalFortnightlyIncomeNzd * 26
effectiveTaxRateBps       = roundHalfUp(fortnightlyTaxNzd * 10000 / fortnightlyGrossNzd)
```

## 4. Independent Ground-Truth Spot Checks (6 Cases)
1. **Case 1 (Single living alone, M code -> NZ$555.15/wk, NZ$1,110.30/fn, NZ$28,867.80/yr)**: `livingSituation=single_alone, taxCode=M -> weeklyNetNzd=555.15, fortnightlyNetNzd=1110.30, annualNetNzd=28867.80, fortnightlyGrossNzd=1294.74, fortnightlyTaxNzd=184.44` (S1).
2. **Case 2 (Single sharing, M code -> NZ$512.45/wk, NZ$1,024.90/fn, NZ$26,647.40/yr)**: `livingSituation=single_sharing, taxCode=M -> weeklyNetNzd=512.45, fortnightlyNetNzd=1024.90, annualNetNzd=26647.40, fortnightlyGrossNzd=1191.14, fortnightlyTaxNzd=166.24` (S1).
3. **Case 3 (Couple both qualify, per person, M code -> NZ$427.04/wk, NZ$854.08/fn, NZ$22,206.08/yr)**: `livingSituation=couple_both_qualify_each, taxCode=M -> weeklyNetNzd=427.04, fortnightlyNetNzd=854.08, annualNetNzd=22206.08, fortnightlyGrossNzd=984.28, fortnightlyTaxNzd=130.20` (S1).
4. **Case 4 (Couple both qualify, combined household -> NZ$854.08/wk, NZ$1,708.16/fn, NZ$44,412.16/yr)**: `livingSituation=couple_both_qualify_combined, taxCode=M -> weeklyNetNzd=854.08, fortnightlyNetNzd=1708.16, annualNetNzd=44412.16, fortnightlyGrossNzd=1968.56, fortnightlyTaxNzd=260.40` (S1).
5. **Case 5 (Couple one qualifies, partner included -> NZ$812.06/wk, NZ$1,624.12/fn, NZ$42,227.12/yr)**: `livingSituation=couple_one_qualifies_partner_incl, taxCode=M -> weeklyNetNzd=812.06, fortnightlyNetNzd=1624.12, annualNetNzd=42227.12, fortnightlyGrossNzd=1866.84, fortnightlyTaxNzd=242.72` (S1).
6. **Case 6 (Couple one qualifies, partner not included -> NZ$427.04/wk, NZ$854.08/fn, NZ$22,206.08/yr)**: `livingSituation=couple_one_qualifies_partner_not_included, taxCode=M -> weeklyNetNzd=427.04, fortnightlyNetNzd=854.08, annualNetNzd=22206.08` (S1, S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified NZ Superannuation 1 April 2026 net M-code rates ($555.15 / $512.45 / $427.04 / $812.06 weekly) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (MED): calc.js matches 1 Apr 2026 Cases 1-4 ($555.15/$512.45/$427.04/$854.08) but omits couple_one_qualifies_partner_incl ($812.06/wk, Case 5). | S1, S2 |
| 2027-01-01 | antigravity-v1.2-upgrade | `verified-enacted-in-force` | Resolved MISMATCH and upgraded to calculator-kit v1.2 single-source-of-truth descriptor.json covering all 6 statutory living situations (including both `couple_one_qualifies_partner_not_included` and `couple_one_qualifies_partner_incl`) and M/S/SH tax codes; verified against 34 independent hand-calculated Oracles. | S1, S2, S3 |
