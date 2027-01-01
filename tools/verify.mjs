import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v003');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="en"[^>]*\bdata-region="NZ"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msNetVal"/);
  assert.match(html, /id="msWeeklyVal"/);
  assert.match(html, /id="msAnnualVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Bilingual en + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const enKeys = Object.keys(messages.en).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(zhKeys, enKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.en[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('T2-MEDIUM statutory regression guards: all 6 MSD 1 Apr 2026 living situations incl. partner_incl ($812.06/wk) & partner_not_included ($427.04/wk)', () => {
  const partnerIncl = calc.computeNzSuperPension({
    ...BASE_DEFAULTS,
    livingSituation: 'couple_one_qualifies_partner_incl',
    taxCode: 'M'
  }, { evaluationDate: '2026-06-01' });
  assert.equal(partnerIncl.ok, true);
  assert.equal(partnerIncl.weeklyNetNzd, 81206);
  assert.equal(partnerIncl.fortnightlyNetNzd, 162412);
  assert.equal(partnerIncl.annualNetNzd, 4222712);

  const partnerNotIncl = calc.computeNzSuperPension({
    ...BASE_DEFAULTS,
    livingSituation: 'couple_one_qualifies_partner_not_included',
    taxCode: 'M'
  }, { evaluationDate: '2026-06-01' });
  assert.equal(partnerNotIncl.ok, true);
  assert.equal(partnerNotIncl.weeklyNetNzd, 42704);
  assert.equal(partnerNotIncl.fortnightlyNetNzd, 85408);
  assert.equal(partnerNotIncl.annualNetNzd, 2220608);

  const singleAlone = calc.computeNzSuperPension({
    ...BASE_DEFAULTS,
    livingSituation: 'single_alone',
    taxCode: 'M'
  }, { evaluationDate: '2026-06-01' });
  assert.equal(singleAlone.weeklyNetNzd, 55515);
  assert.equal(singleAlone.fortnightlyNetNzd, 111030);
  assert.equal(singleAlone.annualNetNzd, 2886780);
});

test('All 34 independent-hand-calculation Oracles match BOTH computeNzSuperPension AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeNzSuperPension(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects invalid enums, negative/grouped/3-decimal NZD, out-of-range fortnights, and out-of-window dates', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, livingSituation: 'invalid_tier' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, taxCode: 'ST' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, payFrequency: 'monthly' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, otherFortnightlyNetNzd: '-0.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, otherFortnightlyNetNzd: '1,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, otherFortnightlyNetNzd: '500.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, otherFortnightlyNetNzd: '50000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, fortnightsCount: '0' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, fortnightsCount: '27' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, fortnightsCount: '13.5' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2025-03-31'],
    [{ ...BASE_DEFAULTS }, '2027-04-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeNzSuperPension(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('nz-super-pension', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/nz-super-pension/');
  assert.equal(shell.getCleanShareUrl('nz-super-pension', { protocol: 'https:', origin: 'https://example.test', pathname: '/nz-super-pension/' }), 'https://example.test/nz-super-pension/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, otherFortnightlyNetNzd: '-5.00' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeNzSuperPension(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});
