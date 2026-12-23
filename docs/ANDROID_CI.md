# Automatic builds on GitHub (CrazyGames zip, web zip, Android APK / Play AAB)

Every push builds, with no Android Studio needed on your computer. GitHub lends a temporary Linux machine, installs Node, Java and the Android tools, runs the same scripts you use locally (`build/build.mjs`, `mobile/scripts/setup-android.mjs`), and hands you the files.

| Output | Where | Notes |
|---|---|---|
| CrazyGames zip | Actions → the latest run → Artifacts → `Bid_and_Dig_crazygames` | upload to the CrazyGames portal |
| Web zip | `Bid_and_Dig_web` | itch.io / own site |
| Android test APK | `Bid_and_Dig_test_apk` | install on a phone; **always Google test ads** |
| Play Store AAB | `Bid_and_Dig_play_store_aab` | only when you start it by hand (below) |

Artifacts download as a zip: unzip once to get the `.apk` / `.aab`. They are kept for about 90 days.

## Everyday use
Edit the game, commit to `main`, wait ~5-10 minutes, open **Actions**, click the newest run, download from **Artifacts**.

## Play Store build (one-time setup, then one click)
Add under **Settings → Secrets and variables → Actions → New repository secret**:

| Secret | What |
|---|---|
| `ADMOB_APP_ID` | AdMob **app** id (`ca-app-pub-…~…`) |
| `ADMOB_INTERSTITIAL_ID` | interstitial **ad unit** id (`ca-app-pub-…/…`) |
| `ADMOB_REWARDED_ID` | rewarded **ad unit** id |
| `KEYSTORE_BASE64` | your signing key file, base64-encoded |
| `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD` | the key's passwords and alias |

Create the key once (needs Java), then keep the `.jks` file and passwords safe, because losing them means you cannot update the app. In Play Console use *Play App Signing*.
```
keytool -genkeypair -v -keystore bid-and-dig-upload.jks -alias bid -keyalg RSA -keysize 2048 -validity 10000
base64 -w0 bid-and-dig-upload.jks      # paste into KEYSTORE_BASE64   (Mac: base64 -i file.jks)
```
Then **Actions → Build → Run workflow → tick "release"**. The release build stops with a clear message if an ad id is still Google's test id or a secret is missing. The version name comes from `package.json`; the version code is the run number (it only grows). If you already uploaded versions to Play by hand, set a repository **variable** `VERSION_CODE_OFFSET` to your last version code.

## What the Android build changes (compared with Android Studio by hand)
`mobile/scripts/patch-android.mjs` now also: applies the launcher icons from `store-assets/android_res`, sets the version, and adds release signing. All of it only happens when the matching setting is present, so local runs behave as before.

## If a run fails
Open the failed run, click the red step, and send the last red lines. Typical causes: a secret is missing or mistyped, or Capacitor changed its generated project ("Patch failed … template").
