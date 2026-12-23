// Idempotent patch of the generated Capacitor Android project: AdMob app id, landscape lock, fullscreen theme, launcher icons.
// Extra settings used by the GitHub build (all optional; nothing changes when they are not set):
//   VERSION_CODE / VERSION_NAME                                   Play version (VERSION_CODE must grow with every upload)
//   KEYSTORE_PATH, KEYSTORE_PASSWORD, KEY_ALIAS, KEY_PASSWORD     release signing
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const mobile = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export function patchAndroid(dir = path.join(mobile, 'android')) {
  const manifest = path.join(dir, 'app/src/main/AndroidManifest.xml'), strings = path.join(dir, 'app/src/main/res/values/strings.xml');
  if (!fs.existsSync(manifest)) throw new Error('No Android project at ' + dir + ' - run `npm run setup` first.');
  const a = JSON.parse(fs.readFileSync(path.join(mobile, 'admob.config.json'), 'utf8'));
  const appId = process.env.ADMOB_APP_ID || a.appId; if (!/^ca-app-pub-\d+~\d+$/.test(appId || '')) throw new Error('Invalid AdMob app id: ' + appId);
  let m = fs.readFileSync(manifest, 'utf8'), changed = [];
  if (!m.includes('com.google.android.gms.ads.APPLICATION_ID')) {
    m = m.replace(/<\/application>/, '    <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="@string/admob_app_id" />\n    </application>'); changed.push('AdMob meta-data');
  }
  if (!/android:screenOrientation=/.test(m)) { m = m.replace(/(<activity\b)/, '$1\n            android:screenOrientation="sensorLandscape"'); changed.push('landscape lock'); }
  if (!/android:name="android.permission.INTERNET"/.test(m)) { m = m.replace(/<\/manifest>/, '    <uses-permission android:name="android.permission.INTERNET" />\n</manifest>'); changed.push('INTERNET'); }
  fs.writeFileSync(manifest, m);
  let s = fs.readFileSync(strings, 'utf8');
  if (s.includes('name="admob_app_id"')) s = s.replace(/(<string name="admob_app_id"[^>]*>)[^<]*(<\/string>)/, `$1${appId}$2`);
  else s = s.replace(/<\/resources>/, `    <string name="admob_app_id">${appId}</string>\n</resources>`), changed.push('admob_app_id string');
  fs.writeFileSync(strings, s);

  // ---- launcher icons: the prepared set in store-assets/android_res replaces Capacitor's default icon
  const res = path.join(mobile, '../store-assets/android_res'), appRes = path.join(dir, 'app/src/main/res');
  if (fs.existsSync(res)) {
    const cp = (from, to) => { for (const e of fs.readdirSync(from, { withFileTypes: true })) { const f = path.join(from, e.name), t = path.join(to, e.name); if (e.isDirectory()) { fs.mkdirSync(t, { recursive: true }); cp(f, t); } else fs.copyFileSync(f, t); } };
    cp(res, appRes); changed.push('launcher icons');
    m = fs.readFileSync(manifest, 'utf8');   // the round icon would otherwise stay Capacitor's default logo
    if (m.includes('@mipmap/ic_launcher_round')) { m = m.replace(/@mipmap\/ic_launcher_round/g, '@mipmap/ic_launcher'); fs.writeFileSync(manifest, m); changed.push('round icon'); }
  }

  // ---- app/build.gradle: version and release signing (only for the settings that are present)
  const gradle = path.join(dir, 'app/build.gradle'), e = process.env;
  if (fs.existsSync(gradle)) {
    let g = fs.readFileSync(gradle, 'utf8'); const must = (c, msg) => { if (!c) throw new Error('Patch failed: ' + msg + ' (did Capacitor\'s generated template change?)'); };
    if (e.VERSION_CODE) { must(/versionCode \d+/.test(g), 'versionCode line'); g = g.replace(/versionCode \d+/, `versionCode ${parseInt(e.VERSION_CODE, 10)}`); changed.push('versionCode ' + e.VERSION_CODE); }
    if (e.VERSION_NAME) { must(/versionName "[^"]*"/.test(g), 'versionName line'); g = g.replace(/versionName "[^"]*"/, `versionName "${e.VERSION_NAME}"`); changed.push('versionName ' + e.VERSION_NAME); }
    if (!g.includes('signingConfigs')) {
      must(/\n    buildTypes \{/.test(g), 'buildTypes block');
      g = g.replace(/\n    buildTypes \{/, `\n    signingConfigs {\n        release {\n            if (System.getenv("KEYSTORE_PATH")) {\n                storeFile file(System.getenv("KEYSTORE_PATH"))\n                storePassword System.getenv("KEYSTORE_PASSWORD")\n                keyAlias System.getenv("KEY_ALIAS")\n                keyPassword System.getenv("KEY_PASSWORD")\n            }\n        }\n    }\n    buildTypes {`);
      const bt = g.indexOf('buildTypes {'), rel = g.indexOf('release {\n', bt); must(rel > bt, 'release build type inside buildTypes');
      const at = rel + 'release {\n'.length;
      g = g.slice(0, at) + '            if (System.getenv("KEYSTORE_PATH")) { signingConfig signingConfigs.release }\n' + g.slice(at);
      changed.push('release signing');
    }
    fs.writeFileSync(gradle, g);
  }
  return changed;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { try { const c = patchAndroid(process.argv[2]); console.log('Android project patched' + (c.length ? ': ' + c.join(', ') : ' (already up to date)')); } catch (e) { console.error(e.message); process.exit(1); } }
