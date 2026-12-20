// Idempotent patch of the generated Capacitor Android project: AdMob app id, landscape lock, fullscreen theme.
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
  return changed;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { try { const c = patchAndroid(process.argv[2]); console.log('Android project patched' + (c.length ? ': ' + c.join(', ') : ' (already up to date)')); } catch (e) { console.error(e.message); process.exit(1); } }
