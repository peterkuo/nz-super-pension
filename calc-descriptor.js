'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "nz-super-pension",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "NZ",
    "jurisdiction": "NZ-MSD-WorkAndIncome",
    "taxYear": 2026,
    "effectiveFrom": "2026-04-01",
    "effectiveTo": "2027-03-31",
    "reviewDue": "2027-04-01",
    "authority": "Work and Income (Ministry of Social Development, New Zealand)",
    "officialUrl": "https://www.workandincome.govt.nz/products/a-z-benefits/nz-superannuation.html",
    "checkedAt": "2027-01-01",
    "timeZone": "Pacific/Auckland",
    "sources": [
      "Work and Income (MSD NZ) — NZ Superannuation Payment Rates Effective 1 April 2026 (M, S, SH Tax Codes)",
      "Govt.nz — New Zealand Superannuation Eligibility (Age 65+) & Living Situation Categories",
      "Inland Revenue (IRD NZ) — Tax Codes for Individuals (M Primary, S 17.5%, SH 30%)"
    ],
    "exclusions": [
      "Excludes Winter Energy Payment, Accommodation Supplement, Overseas Pension Direct Deductions (s 187), and non-standard tax codes (ST, SA, CAE, EDW)"
    ],
    "assumptions": [
      "All NZD amounts use exact integer cents rounded half-up (HALF_UP) matching MSD fortnightly payment tables; annual totals equal 26 fortnights (52 weeks)"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "nz-super-2026",
      "from": "2026-04-01",
      "toExclusive": "2027-04-01",
      "paramsRef": "nz2026"
    },
    {
      "id": "nz-super-2025",
      "from": "2025-04-01",
      "toExclusive": "2026-04-01",
      "paramsRef": "nz2025"
    }
  ],
  "format": {
    "currency": "NZD",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "livingSituation",
      "type": "enum",
      "options": [
        "single_alone",
        "single_sharing",
        "couple_both_qualify_each",
        "couple_both_qualify_combined",
        "couple_one_qualifies_partner_not_included",
        "couple_one_qualifies_partner_incl"
      ],
      "default": "single_alone",
      "privacy": "private",
      "required": true
    },
    {
      "id": "taxCode",
      "type": "enum",
      "options": [
        "M",
        "S",
        "SH"
      ],
      "default": "M",
      "privacy": "private",
      "required": true
    },
    {
      "id": "payFrequency",
      "type": "enum",
      "options": [
        "fortnightly",
        "weekly",
        "annual"
      ],
      "default": "fortnightly",
      "privacy": "private",
      "required": true
    },
    {
      "id": "otherFortnightlyNetNzd",
      "type": "money",
      "min": "0",
      "max": "5000000",
      "default": "0.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "fortnightsCount",
      "type": "integer",
      "min": "1",
      "max": "26",
      "default": "26",
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "singleAloneM",
      "kind": "synthetic",
      "values": {
        "livingSituation": "single_alone",
        "taxCode": "M",
        "payFrequency": "fortnightly",
        "otherFortnightlyNetNzd": "0.00",
        "fortnightsCount": "26"
      }
    },
    {
      "id": "coupleBothCombinedM",
      "kind": "synthetic",
      "values": {
        "livingSituation": "couple_both_qualify_combined",
        "taxCode": "M",
        "payFrequency": "fortnightly",
        "otherFortnightlyNetNzd": "0.00",
        "fortnightsCount": "26"
      }
    },
    {
      "id": "coupleOnePartnerInclM",
      "kind": "synthetic",
      "values": {
        "livingSituation": "couple_one_qualifies_partner_incl",
        "taxCode": "M",
        "payFrequency": "fortnightly",
        "otherFortnightlyNetNzd": "0.00",
        "fortnightsCount": "26"
      }
    },
    {
      "id": "singleAloneWorkingS",
      "kind": "synthetic",
      "values": {
        "livingSituation": "single_alone",
        "taxCode": "S",
        "payFrequency": "fortnightly",
        "otherFortnightlyNetNzd": "600.00",
        "fortnightsCount": "26"
      }
    }
  ],
  "params": {
    "nz2026": {
      "saGross": "129474",
      "saM": "111030",
      "saS": "106830",
      "saSH": "90654",
      "ssGross": "119114",
      "ssM": "102490",
      "ssS": "98290",
      "ssSH": "83414",
      "cbeGross": "98428",
      "cbeM": "85408",
      "cbeS": "81208",
      "cbeSH": "68908",
      "cbcGross": "196856",
      "cbcM": "170816",
      "cbcS": "162416",
      "cbcSH": "137816",
      "conGross": "98428",
      "conM": "85408",
      "conS": "81208",
      "conSH": "68908",
      "coiGross": "186684",
      "coiM": "162412",
      "coiS": "154012",
      "coiSH": "130704"
    },
    "nz2025": {
      "saGross": "125428",
      "saM": "107684",
      "saS": "103484",
      "saSH": "87808",
      "ssGross": "115360",
      "ssM": "99400",
      "ssS": "95200",
      "ssSH": "80800",
      "cbeGross": "95294",
      "cbeM": "82834",
      "cbeS": "78634",
      "cbeSH": "66734",
      "cbcGross": "190588",
      "cbcM": "165668",
      "cbcS": "157268",
      "cbcSH": "133468",
      "conGross": "95294",
      "conM": "82834",
      "conS": "78634",
      "conSH": "66734",
      "coiGross": "180740",
      "coiM": "157508",
      "coiS": "149108",
      "coiSH": "126560"
    }
  },
  "nodes": [
    {
      "id": "isSA",
      "op": "logic.eq",
      "args": [
        "$in.livingSituation",
        "single_alone"
      ]
    },
    {
      "id": "isSS",
      "op": "logic.eq",
      "args": [
        "$in.livingSituation",
        "single_sharing"
      ]
    },
    {
      "id": "isCBE",
      "op": "logic.eq",
      "args": [
        "$in.livingSituation",
        "couple_both_qualify_each"
      ]
    },
    {
      "id": "isCBC",
      "op": "logic.eq",
      "args": [
        "$in.livingSituation",
        "couple_both_qualify_combined"
      ]
    },
    {
      "id": "isCON",
      "op": "logic.eq",
      "args": [
        "$in.livingSituation",
        "couple_one_qualifies_partner_not_included"
      ]
    },
    {
      "id": "grossStep5",
      "op": "logic.if",
      "args": [
        "$n.isCON",
        "$p.conGross",
        "$p.coiGross"
      ]
    },
    {
      "id": "grossStep4",
      "op": "logic.if",
      "args": [
        "$n.isCBC",
        "$p.cbcGross",
        "$n.grossStep5"
      ]
    },
    {
      "id": "grossStep3",
      "op": "logic.if",
      "args": [
        "$n.isCBE",
        "$p.cbeGross",
        "$n.grossStep4"
      ]
    },
    {
      "id": "grossStep2",
      "op": "logic.if",
      "args": [
        "$n.isSS",
        "$p.ssGross",
        "$n.grossStep3"
      ]
    },
    {
      "id": "grossStep1",
      "op": "logic.if",
      "args": [
        "$n.isSA",
        "$p.saGross",
        "$n.grossStep2"
      ]
    },
    {
      "id": "fortnightlyGrossNzd",
      "op": "math.add",
      "args": [
        "$n.grossStep1",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "mStep5",
      "op": "logic.if",
      "args": [
        "$n.isCON",
        "$p.conM",
        "$p.coiM"
      ]
    },
    {
      "id": "mStep4",
      "op": "logic.if",
      "args": [
        "$n.isCBC",
        "$p.cbcM",
        "$n.mStep5"
      ]
    },
    {
      "id": "mStep3",
      "op": "logic.if",
      "args": [
        "$n.isCBE",
        "$p.cbeM",
        "$n.mStep4"
      ]
    },
    {
      "id": "mStep2",
      "op": "logic.if",
      "args": [
        "$n.isSS",
        "$p.ssM",
        "$n.mStep3"
      ]
    },
    {
      "id": "mStep1",
      "op": "logic.if",
      "args": [
        "$n.isSA",
        "$p.saM",
        "$n.mStep2"
      ]
    },
    {
      "id": "mFortnightlyNetNzd",
      "op": "math.add",
      "args": [
        "$n.mStep1",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "sStep5",
      "op": "logic.if",
      "args": [
        "$n.isCON",
        "$p.conS",
        "$p.coiS"
      ]
    },
    {
      "id": "sStep4",
      "op": "logic.if",
      "args": [
        "$n.isCBC",
        "$p.cbcS",
        "$n.sStep5"
      ]
    },
    {
      "id": "sStep3",
      "op": "logic.if",
      "args": [
        "$n.isCBE",
        "$p.cbeS",
        "$n.sStep4"
      ]
    },
    {
      "id": "sStep2",
      "op": "logic.if",
      "args": [
        "$n.isSS",
        "$p.ssS",
        "$n.sStep3"
      ]
    },
    {
      "id": "sStep1",
      "op": "logic.if",
      "args": [
        "$n.isSA",
        "$p.saS",
        "$n.sStep2"
      ]
    },
    {
      "id": "sFortnightlyNetNzd",
      "op": "math.add",
      "args": [
        "$n.sStep1",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "shStep5",
      "op": "logic.if",
      "args": [
        "$n.isCON",
        "$p.conSH",
        "$p.coiSH"
      ]
    },
    {
      "id": "shStep4",
      "op": "logic.if",
      "args": [
        "$n.isCBC",
        "$p.cbcSH",
        "$n.shStep5"
      ]
    },
    {
      "id": "shStep3",
      "op": "logic.if",
      "args": [
        "$n.isCBE",
        "$p.cbeSH",
        "$n.shStep4"
      ]
    },
    {
      "id": "shStep2",
      "op": "logic.if",
      "args": [
        "$n.isSS",
        "$p.ssSH",
        "$n.shStep3"
      ]
    },
    {
      "id": "shStep1",
      "op": "logic.if",
      "args": [
        "$n.isSA",
        "$p.saSH",
        "$n.shStep2"
      ]
    },
    {
      "id": "shFortnightlyNetNzd",
      "op": "math.add",
      "args": [
        "$n.shStep1",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isTaxM",
      "op": "logic.eq",
      "args": [
        "$in.taxCode",
        "M"
      ]
    },
    {
      "id": "isTaxS",
      "op": "logic.eq",
      "args": [
        "$in.taxCode",
        "S"
      ]
    },
    {
      "id": "netNonM",
      "op": "logic.if",
      "args": [
        "$n.isTaxS",
        "$n.sFortnightlyNetNzd",
        "$n.shFortnightlyNetNzd"
      ]
    },
    {
      "id": "fortnightlyNetNzd",
      "op": "logic.if",
      "args": [
        "$n.isTaxM",
        "$n.mFortnightlyNetNzd",
        "$n.netNonM"
      ]
    },
    {
      "id": "fortnightlyTaxNzd",
      "op": "math.sub",
      "args": [
        "$n.fortnightlyGrossNzd",
        "$n.fortnightlyNetNzd"
      ]
    },
    {
      "id": "weeklyGrossNzd",
      "op": "math.mulDivRound",
      "args": [
        "$n.fortnightlyGrossNzd",
        {
          "int": "1"
        },
        {
          "int": "2"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "weeklyNetNzd",
      "op": "math.mulDivRound",
      "args": [
        "$n.fortnightlyNetNzd",
        {
          "int": "1"
        },
        {
          "int": "2"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "weeklyTaxNzd",
      "op": "math.mulDivRound",
      "args": [
        "$n.fortnightlyTaxNzd",
        {
          "int": "1"
        },
        {
          "int": "2"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "annualGrossNzd",
      "op": "math.mul",
      "args": [
        "$n.fortnightlyGrossNzd",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "annualNetNzd",
      "op": "math.mul",
      "args": [
        "$n.fortnightlyNetNzd",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "annualTaxNzd",
      "op": "math.mul",
      "args": [
        "$n.fortnightlyTaxNzd",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "isFreqWeekly",
      "op": "logic.eq",
      "args": [
        "$in.payFrequency",
        "weekly"
      ]
    },
    {
      "id": "isFreqAnnual",
      "op": "logic.eq",
      "args": [
        "$in.payFrequency",
        "annual"
      ]
    },
    {
      "id": "dispNetNonWk",
      "op": "logic.if",
      "args": [
        "$n.isFreqAnnual",
        "$n.annualNetNzd",
        "$n.fortnightlyNetNzd"
      ]
    },
    {
      "id": "displayNetNzd",
      "op": "logic.if",
      "args": [
        "$n.isFreqWeekly",
        "$n.weeklyNetNzd",
        "$n.dispNetNonWk"
      ]
    },
    {
      "id": "dispGrossNonWk",
      "op": "logic.if",
      "args": [
        "$n.isFreqAnnual",
        "$n.annualGrossNzd",
        "$n.fortnightlyGrossNzd"
      ]
    },
    {
      "id": "displayGrossNzd",
      "op": "logic.if",
      "args": [
        "$n.isFreqWeekly",
        "$n.weeklyGrossNzd",
        "$n.dispGrossNonWk"
      ]
    },
    {
      "id": "dispTaxNonWk",
      "op": "logic.if",
      "args": [
        "$n.isFreqAnnual",
        "$n.annualTaxNzd",
        "$n.fortnightlyTaxNzd"
      ]
    },
    {
      "id": "displayTaxNzd",
      "op": "logic.if",
      "args": [
        "$n.isFreqWeekly",
        "$n.weeklyTaxNzd",
        "$n.dispTaxNonWk"
      ]
    },
    {
      "id": "fnDiffVsM",
      "op": "math.sub",
      "args": [
        "$n.fortnightlyNetNzd",
        "$n.mFortnightlyNetNzd"
      ]
    },
    {
      "id": "annualDiffVsMNzd",
      "op": "math.mul",
      "args": [
        "$n.fnDiffVsM",
        {
          "int": "26"
        }
      ]
    },
    {
      "id": "effectiveTaxRateBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.fortnightlyTaxNzd",
        {
          "int": "10000"
        },
        "$n.fortnightlyGrossNzd"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "projectedSuperNetNzd",
      "op": "math.mul",
      "args": [
        "$n.fortnightlyNetNzd",
        "$in.fortnightsCount"
      ]
    },
    {
      "id": "totalFortnightlyIncomeNzd",
      "op": "math.add",
      "args": [
        "$n.fortnightlyNetNzd",
        "$in.otherFortnightlyNetNzd"
      ]
    },
    {
      "id": "totalAnnualIncomeNzd",
      "op": "math.mul",
      "args": [
        "$n.totalFortnightlyIncomeNzd",
        {
          "int": "26"
        }
      ]
    }
  ],
  "outputs": [
    {
      "id": "displayNetNzd",
      "ref": "$n.displayNetNzd",
      "type": "money",
      "primary": true
    },
    {
      "id": "displayGrossNzd",
      "ref": "$n.displayGrossNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "displayTaxNzd",
      "ref": "$n.displayTaxNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "fortnightlyGrossNzd",
      "ref": "$n.fortnightlyGrossNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "fortnightlyNetNzd",
      "ref": "$n.fortnightlyNetNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "fortnightlyTaxNzd",
      "ref": "$n.fortnightlyTaxNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "weeklyGrossNzd",
      "ref": "$n.weeklyGrossNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "weeklyNetNzd",
      "ref": "$n.weeklyNetNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "weeklyTaxNzd",
      "ref": "$n.weeklyTaxNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "annualGrossNzd",
      "ref": "$n.annualGrossNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "annualNetNzd",
      "ref": "$n.annualNetNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "annualTaxNzd",
      "ref": "$n.annualTaxNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "mFortnightlyNetNzd",
      "ref": "$n.mFortnightlyNetNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "sFortnightlyNetNzd",
      "ref": "$n.sFortnightlyNetNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "shFortnightlyNetNzd",
      "ref": "$n.shFortnightlyNetNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "annualDiffVsMNzd",
      "ref": "$n.annualDiffVsMNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "effectiveTaxRateBps",
      "ref": "$n.effectiveTaxRateBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "projectedSuperNetNzd",
      "ref": "$n.projectedSuperNetNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalFortnightlyIncomeNzd",
      "ref": "$n.totalFortnightlyIncomeNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalAnnualIncomeNzd",
      "ref": "$n.totalAnnualIncomeNzd",
      "type": "money",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
