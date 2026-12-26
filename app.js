'use strict';

const el = id => document.getElementById(id);
const storageKey = 'nz-super-pension.language';
const stateKey = 'nz-super-pension.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  schedule: '2026',
  situation: 'singleAlone',
  taxCode: 'M',
  period: 'fortnightly'
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatNzd(amount) {
  const abs = Math.abs(amount);
  const formatted = '$' + abs.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return amount < 0 ? '−' + formatted : formatted;
}

const SITUATION_KEY_MAP = Object.freeze({
  singleAlone: 'sitSingleAlone',
  singleSharing: 'sitSingleSharing',
  coupleBothPerPerson: 'sitCouplePerPerson',
  coupleBothCombined: 'sitCoupleCombined',
  coupleOne: 'sitCoupleOne'
});

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'nz-super-pension', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

function render() {
  const t = messages[currentLang()];
  const res = computeSuperBreakdown(state);
  state = res.config;

  el('scheduleBadge').textContent = res.effectiveLabel;
  el('heroNet').textContent = formatNzd(res.display.net);
  el('heroTaxNote').textContent = `${res.effectiveTaxRate.toFixed(1)}% ${t.taxRateSuffix} (${state.taxCode})`;

  el('statGross').textContent = formatNzd(res.display.gross);
  el('statTax').textContent = formatNzd(res.display.tax);
  el('statWeekly').textContent = formatNzd(res.weekly.net);
  el('statAnnual').textContent = formatNzd(res.annual.net);

  for (const btn of document.querySelectorAll('[data-period]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.period === state.period));
  }
  for (const btn of document.querySelectorAll('[data-situation]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.situation === state.situation));
  }
  for (const btn of document.querySelectorAll('[data-tax]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.tax === state.taxCode));
  }
  for (const btn of document.querySelectorAll('[data-schedule]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.schedule === state.schedule));
  }

  el('compareSitTag').textContent = t[SITUATION_KEY_MAP[state.situation]];

  const tbody = el('compareBody');
  if (tbody) {
    const rows = res.comparisons.map(item => {
      const tr = document.createElement('tr');
      if (item.selected) tr.className = 'is-active';

      const tdCode = document.createElement('td');
      tdCode.textContent = item.taxCode;

      const tdFn = document.createElement('td');
      tdFn.className = 'num-col';
      tdFn.textContent = formatNzd(item.fortnightlyNet);

      const tdYr = document.createElement('td');
      tdYr.className = 'num-col';
      tdYr.textContent = formatNzd(item.annualNet);

      const tdDiff = document.createElement('td');
      if (item.taxCode === 'M') {
        tdDiff.className = 'num-col diff-base';
        tdDiff.textContent = t.diffBaseline;
      } else {
        tdDiff.className = 'num-col diff-neg';
        tdDiff.textContent = formatNzd(item.diffFromMAnnual);
      }

      tr.append(tdCode, tdFn, tdYr, tdDiff);
      return tr;
    });
    tbody.replaceChildren(...rows);
  }
}

for (const btn of document.querySelectorAll('[data-period]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, period: btn.dataset.period });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-situation]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, situation: btn.dataset.situation });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-tax]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, taxCode: btn.dataset.tax });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-schedule]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, schedule: btn.dataset.schedule });
    saveState();
    render();
  };
}

el('copySummary').onclick = async () => {
  const t = messages[currentLang()];
  const res = computeSuperBreakdown(state);
  const text = t.summaryTemplate
    .replace('{schedule}', res.effectiveLabel)
    .replace('{situation}', t[SITUATION_KEY_MAP[state.situation]])
    .replace('{taxCode}', state.taxCode)
    .replace('{fnNet}', formatNzd(res.fortnightly.net))
    .replace('{fnGross}', formatNzd(res.fortnightly.gross))
    .replace('{fnTax}', formatNzd(res.fortnightly.tax))
    .replace('{wkNet}', formatNzd(res.weekly.net))
    .replace('{yrNet}', formatNzd(res.annual.net));
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
      return;
    }
  } catch {}
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    showToast(ok ? t.copied : t.copyFallback);
  } catch {
    showToast(t.copyFallback);
  }
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();
