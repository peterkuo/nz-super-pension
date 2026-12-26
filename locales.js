'use strict';

// (A)-class New Zealand-specific app: UI supports English (en).
// Unsupported primary browser languages fall back to English per webapp-kit/languages.md.
const messages = {
  "en": {
    "name": "English",
    "appTitle": "NZ Superannuation Rates",
    "regionBadge": "NZ Only",
    "language": "Language",
    "auto": "Automatic",
    "help": "Help & Rate Schedule",
    "close": "Close",
    "heroLabel": "Estimated take-home (after tax)",
    "periodFortnightly": "Fortnightly",
    "periodWeekly": "Weekly",
    "periodAnnual": "Annual (26×)",
    "grossLabel": "Gross (before tax)",
    "taxLabel": "Tax deducted",
    "taxRateSuffix": "eff. rate",
    "weeklyShort": "Weekly net",
    "fortnightlyShort": "Fortnightly net",
    "annualShort": "Annual net (52 wks)",
    "situationLabel": "Living situation",
    "sitSingleAlone": "Single · Living alone",
    "sitSingleAloneSub": "Or with dependent child",
    "sitSingleSharing": "Single · Sharing",
    "sitSingleSharingSub": "With non-partner 18+",
    "sitCouplePerPerson": "Couple · Both qualify",
    "sitCouplePerPersonSub": "Rate per person",
    "sitCoupleCombined": "Couple · Combined",
    "sitCoupleCombinedSub": "Both qualify (total)",
    "sitCoupleOne": "Couple · One qualifies",
    "sitCoupleOneSub": "Partner not included",
    "taxCodeLabel": "IRD tax code",
    "taxM": "M",
    "taxMSub": "Primary income",
    "taxS": "S",
    "taxSSub": "Secondary 17.5%",
    "taxSH": "SH",
    "taxSHSub": "Secondary 30%",
    "compareTitle": "Tax code comparison",
    "compareColCode": "Tax code",
    "compareColFn": "Fortnightly net",
    "compareColYr": "Annual net",
    "compareColDiff": "vs M / yr",
    "diffBaseline": "Primary",
    "copySummary": "Copy summary",
    "reset": "Reset",
    "copied": "Summary copied to clipboard.",
    "copyFallback": "Copy failed. Please select and copy from screen.",
    "resetDone": "Reset to Single · Living alone (M).",
    "undo": "Undo",
    "disclaimerShort": "Local estimate only (NZ MSD / Work and Income rates, 1 Apr 2025 – 31 Mar 2027). Not official financial, tax, or legal advice.",
    "scheduleHeading": "Rate Schedule Year",
    "schedule2026": "2026–27 (from 1 Apr 2026)",
    "schedule2025": "2025–26 (1 Apr 2025 – 31 Mar 2026)",
    "scheduleNote": "NZ Super rates are adjusted annually by Work and Income (MSD) on 1 April. Secondary tax codes (S 17.5%, SH 30%) deduct higher PAYE at source when you have other taxable income alongside NZ Super.",
    "regionHeading": "Applicable Region & Disclaimer",
    "regionNotice": "Designed strictly for New Zealand Superannuation (NZ). Figures reflect official Work and Income fortnightly gross and net rates (M, S, SH tax codes) for 2025–26 and 2026–27, scaled by 26 fortnights (52 weeks) for annual reference. Overseas pensions, non-qualifying partner income tests, student loans, and tailored tax codes are not included — confirm exact entitlements with Work and Income (MSD) or Inland Revenue (IRD).",
    "share": "Share this tool",
    "shareCopied": "Link copied.",
    "shareFailed": "Unable to share or copy the link.",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "moreApps": "More apps by TaiOne ↗",
    "moreAppsAria": "More apps by TaiOne (opens in a new tab)",
    "feedback": "Report issue / suggestion / wish",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online.",
    "summaryTemplate": "NZ Superannuation Rates ({schedule})\nSituation: {situation}\nTax code: {taxCode}\nFortnightly: {fnNet} net ({fnGross} gross, {fnTax} tax)\nWeekly net: {wkNet} · Annual net (26x): {yrNet}"
  }
};

function matchLanguage(tag) {
  if (!tag) return;
  const [base] = String(tag).toLowerCase().replaceAll('_', '-').split('-');
  if (Object.hasOwn(messages, base)) return base;
}

function detectLanguage(preferences, language) {
  const primary = preferences?.[0] || language;
  return matchLanguage(primary) || 'en';
}

if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
