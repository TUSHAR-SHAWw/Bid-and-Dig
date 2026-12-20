#!/usr/bin/env node
// Bid and Dig multi-platform build.  node build/build.mjs --target crazygames [--with id] [--without id] [--release] [--list]
// Source index.html stays runnable on its own; this script swaps the <!-- platform:begin/end --> block per target.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { makeZip } from './zip.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = p => fs.readFileSync(path.join(root, p), 'utf8');
const args = process.argv.slice(2), flag = n => args.includes('--' + n);
const multi = n => args.flatMap((a, i) => (a === '--' + n && args[i + 1] ? [args[i + 1]] : []));
const targets = JSON.parse(rd('build/targets.json'));
const modDir = path.join(root, 'platform/modules');
const available = fs.existsSync(modDir) ? fs.readdirSync(modDir).filter(d => fs.existsSync(path.join(modDir, d, 'module.json'))) : [];
const die = m => { console.error('\nBUILD FAILED: ' + m); process.exit(1); };

if (flag('list')) {
  console.log('Targets:'); for (const [k, t] of Object.entries(targets)) console.log(`  ${k.padEnd(11)} modules: ${t.modules.join(', ')}  - ${t.note}`);
  console.log('\nModules in platform/modules/:'); for (const m of available) { const j = JSON.parse(rd(`platform/modules/${m}/module.json`)); console.log(`  ${m.padEnd(18)} ${j.name}`); }
  process.exit(0);
}
const tName = multi('target')[0]; if (!tName) die('pass --target <' + Object.keys(targets).join('|') + '>  (or --list)');
const T = targets[tName]; if (!T) die('unknown target "' + tName + '"');
let mods = [...T.modules, ...multi('with')].filter(m => !multi('without').includes(m));
mods = [...new Set(mods)];
for (const m of mods) if (!available.includes(m)) die(`module "${m}" is not in platform/modules/ (detached or misspelled). Use --without ${m} or restore the folder.`);

// ---- config injected as window.PLATFORM_CONFIG ----
const config = JSON.parse(JSON.stringify(T.config || {}));
const admobPath = path.join(root, 'mobile/admob.config.json');
if (mods.includes('android')) {
  const a = fs.existsSync(admobPath) ? JSON.parse(fs.readFileSync(admobPath, 'utf8')) : {};
  const env = process.env;
  const ids = { interstitialId: env.ADMOB_INTERSTITIAL_ID || a.interstitialId, rewardedId: env.ADMOB_REWARDED_ID || a.rewardedId };
  const isTest = !ids.interstitialId || !ids.rewardedId || /3940256099942544/.test(ids.interstitialId + ids.rewardedId);
  config.android = { ...(config.android || {}), ...ids, testMode: isTest };
  if (isTest) { if (flag('release')) die('--release needs REAL AdMob ids in mobile/admob.config.json (or ADMOB_* env vars). Google test ids are not allowed in a release build.'); console.warn('! Android build uses Google TEST ad ids (fine for testing, never publish like this).'); }
}
if (flag('debug')) config.debug = true;

// ---- assemble ----
const out = path.join(root, 'dist', tName, tName === 'playstore' ? 'www' : '');
fs.rmSync(path.join(root, 'dist', tName), { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const platformJs = ['/* Bid and Dig platform bundle - target: ' + tName + ' - modules: ' + mods.join(', ') + ' */',
  'window.PLATFORM_CONFIG=' + JSON.stringify(config) + ';', rd('platform/core.js'),
  ...mods.map(m => `/* ---- module: ${m} ---- */\n` + rd(`platform/modules/${m}/index.js`))].join('\n');
const headTags = mods.flatMap(m => JSON.parse(rd(`platform/modules/${m}/module.json`)).headTags || []);
let html = rd('index.html');
const re = /<!-- platform:begin -->[\s\S]*?<!-- platform:end -->/;
if (!re.test(html)) die('index.html is missing the <!-- platform:begin --> ... <!-- platform:end --> block');
html = html.replace(re, () => [...headTags, '<script src="platform.js"></script>'].join('\n'));
html = html.replace(/<!-- BUILD_ID: ([^|]+)\|/, (m, v) => m); // keep as is
const buildId = (html.match(/BUILD_ID: (\S+)/) || [])[1] || 'unknown';
fs.writeFileSync(path.join(out, 'index.html'), html); fs.writeFileSync(path.join(out, 'platform.js'), platformJs);
const info = { game: 'Bid and Dig', build: buildId, target: tName, modules: mods, builtAt: new Date().toISOString() };
fs.writeFileSync(path.join(out, 'build-info.json'), JSON.stringify(info, null, 2));
console.log(`Built "${tName}" (${buildId}) with modules [${mods.join(', ')}] -> ${path.relative(root, out)}`);
if ((T.output || '').includes('zip')) {
  const files = fs.readdirSync(out).map(n => ({ name: n, data: fs.readFileSync(path.join(out, n)) }));
  const z = path.join(root, 'dist', tName + '.zip'); fs.writeFileSync(z, makeZip(files));
  console.log(`Zip: ${path.relative(root, z)} (${(fs.statSync(z).size / 1024).toFixed(0)} KB)`);
}
