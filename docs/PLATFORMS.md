# Platforms: CrazyGames + Google Play (and plain web)

One source (`index.html`), three builds. The game only ever talks to `window.Platform`
(`platform/core.js`). Each SDK lives in its own folder under `platform/modules/` and is
attached or detached per build target. A module that is missing, or that cannot start in its
environment, is skipped and the game keeps running on built-in fallbacks.

```
platform/core.js                 facade (required, not detachable)
platform/modules/<id>/           module.json (metadata, <head> tags, npm deps) + index.js
build/targets.json               which modules each target uses
build/build.mjs                  node build/build.mjs --target <web|crazygames|playstore>
mobile/                          Capacitor/Android wrapper (delete the folder = no Android)
dist/<target>/                   build output (git-ignored)
```

## Build

```
node build/build.mjs --list                          # targets + available modules
node build/build.mjs --target crazygames             # -> dist/crazygames.zip  (upload this)
node build/build.mjs --target playstore              # -> dist/playstore/www  (Capacitor webDir)
node build/build.mjs --target web                    # -> dist/web.zip (itch.io, own site)
npm run build:all                                    # all three
```
Attach/detach for one build without editing files:
`node build/build.mjs --target crazygames --without crazygames` or `--with analytics-console`.
Add `--debug` to log platform activity in the browser console.
Opening the source `index.html` directly also works (it loads `platform/*.js` for development).

## Attach / detach an SDK

| Want to... | Do this |
|---|---|
| Remove CrazyGames from every build | delete `platform/modules/crazygames/` and remove `"crazygames"` from `build/targets.json` |
| Remove Android/AdMob | delete `platform/modules/android/` and `mobile/`, remove it from the `playstore` target |
| Add a new SDK (e.g. analytics) | copy `platform/modules/analytics-console/`, rename, implement; add its id to a target's `modules` |
| Use a module in one build only | `--with <id>` / `--without <id>` |

Module contract (full comment at the top of `platform/core.js`): `Platform.register({id, priority, detect(), init(ctx), provides:{storage, ads, exit, on:{...}}})`.
Exclusive capabilities (`storage`, `ads`, `exit`) go to the highest-priority active module; hooks under `on` (`loadingStart/Stop`, `gameplay`, `happytime`, `track`) go to every module.

## What the game does through the platform

- **Saves:** `Platform.storage` (CrazyGames data / Android Preferences, always mirrored to localStorage; an existing local save is migrated up on first run).
- **Ads:** a midgame ad when leaving the Reveal screen after every 3rd auction round (`MID_EVERY` in `index.html`), and optional rewarded buttons: +1 X-ray scan, +25% sale bonus or loss recovery, double daily gift, and sponsor cash (3 per day). Audio is muted and the game paused while an ad plays. Tune in `PLATFORM_CONFIG` (`build/targets.json` -> `config.ads`).
- **Lifecycle:** loading start/stop, gameplay start/stop (scan, bid and dig count as gameplay; popups and the portrait warning suspend it), happytime on wins and level-ups, save on app pause, Android back button (closes popups, steps back a screen, exits from HQ).
- **Analytics:** `Platform.track(name, params)` events `unit_result`, `rewarded_xray`; attach any analytics module.

## CrazyGames

1. `node build/build.mjs --target crazygames`, upload `dist/crazygames.zip` (index.html at the zip root).
2. Test in the CrazyGames QA tool; the adapter only activates when `SDK.environment` is `crazygames` or `local`.
3. Not yet verified against the live SDK: `game.happytime`, the portal audio-setting listener (both are called defensively and ignored if missing). Check the QA tool output.

## Google Play

Requires Node >= 24, Android Studio and a Google Play developer account.
1. Edit `mobile/capacitor.config.json` -> `appId` (your package name; permanent once published) and `appName`.
2. Put your real AdMob ids in `mobile/admob.config.json` (or env `ADMOB_APP_ID`, `ADMOB_INTERSTITIAL_ID`, `ADMOB_REWARDED_ID`). Until then Google test ads are used (`testMode`).
3. `npm run android:setup` - installs Capacitor, creates `mobile/android/`, patches the manifest (AdMob id, landscape lock) and syncs.
4. After any game change: `npm run android:sync`, then in Android Studio (`cd mobile && npm run open`) use Build > Generate Signed Bundle (AAB). Keep your keystore safe and out of git.
5. Before publishing: `npm run android:release-check` (fails while test ad ids are in use), replace the launcher icon (`npx @capacitor/assets generate`), fill in Play Console Data safety (ads, AdMob) and the content rating.
- Google's consent form (UMP) is shown automatically where required.
- In-app purchases are NOT implemented. The slot is `provides.iap`; `cordova-plugin-purchase` is the usual route.

## Not tested here

The headless tests use mocked CrazyGames and Capacitor/AdMob objects. The real SDKs, a real Android build/AAB, and real ads still need testing on your side (the sandbox has Node 22, Capacitor 9 needs 24).
