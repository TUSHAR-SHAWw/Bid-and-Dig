// One-time (re-runnable): create the Android project if missing, then patch it. Needs Node >= 24 (Capacitor 9 CLI).
import fs from 'node:fs'; import path from 'node:path'; import { execSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
import { patchAndroid } from './patch-android.mjs';
const mobile = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), run = c => execSync(c, { cwd: mobile, stdio: 'inherit' });
if (!fs.existsSync(path.join(mobile, 'node_modules/@capacitor/cli'))) run(fs.existsSync(path.join(mobile, 'package-lock.json')) ? 'npm ci' : 'npm install');
if (!fs.existsSync(path.join(mobile, '../dist/playstore/www/index.html'))) { console.log('Building playstore target first...'); execSync('node build/build.mjs --target playstore', { cwd: path.join(mobile, '..'), stdio: 'inherit' }); }
if (!fs.existsSync(path.join(mobile, 'android'))) run('npx cap add android');
console.log('Patched:', patchAndroid().join(', ') || 'nothing to change');
run('npx cap sync android');
console.log('\nDone. Open Android Studio with: npm run open   (inside mobile/)');
