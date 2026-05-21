# Dominoes Scoring App (Capacitor)

Native **Android** and **iOS** wrapper for the Dominoes scoring web app (`index_3.html`), built with [Capacitor](https://capacitorjs.com/).

## Project layout

| Path | Purpose |
|------|---------|
| `index_3.html` | Source HTML (edit this, then run `npm run build`) |
| `www/` | Web assets copied into native apps |
| `android/` | Android Studio project |
| `ios/` | Xcode project (build on macOS only) |
| `capacitor.config.json` | App id, name, and web directory |

**App ID:** `com.dominoes.scoring`  
**Display name:** Dominoes Scoring

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ (you have v22)
- **Android:** [Android Studio](https://developer.android.com/studio) with SDK, emulator or USB device
- **iOS:** Mac with [Xcode](https://developer.apple.com/xcode/) and CocoaPods (`sudo gem install cocoapods`)

## Quick start

```bash
cd c:\Users\HP\Downloads\Dominoes
npm install
npm run cap:sync
```

After you change `index_3.html`:

```bash
npm run build          # copies index_3.html → www/index.html
npm run cap:sync       # pushes www into android/ and ios/
```

## Run on Android (Windows)

1. Open the Android project:
   ```bash
   npm run cap:open:android
   ```
2. In Android Studio, wait for Gradle sync.
3. Choose a device/emulator and click **Run**.

Or from the command line (with SDK on `PATH`):

```bash
cd android
.\gradlew assembleDebug
```

### Create an APK file

**Debug APK** (install on your own phone, share with friends for testing):

```bash
npm run android:apk
```

Output file:

`android/app/build/outputs/apk/debug/app-debug.apk`

Copy that file to your phone (USB, email, Google Drive, etc.) and tap it to install. You may need to allow “Install unknown apps” for your file manager.

**Release APK** (smaller, for wider distribution — must be signed):

```bash
npm run android:apk:release
```

Unsigned release output: `android/app/build/outputs/apk/release/app-release-unsigned.apk`

For Play Store or a properly signed release, use Android Studio: **Build → Generate Signed Bundle / APK** and create a keystore once, then reuse it for updates.

> **Java note:** Builds use Android Studio’s JDK automatically. If `gradlew` fails with “Unsupported class file major version”, do not use system Java 24; run `npm run android:apk` (it points to Studio’s JDK) or open the project in Android Studio.

APK output (debug): `android/app/build/outputs/apk/debug/app-debug.apk`

## Run on iOS (macOS only)

1. On a Mac, install pods once:
   ```bash
   cd ios/App
   pod install
   ```
2. Open Xcode:
   ```bash
   npm run cap:open:ios
   ```
3. Select a simulator or device and press **Run**.

The `ios/` folder is generated on Windows for convenience; you still need a Mac to compile and ship to the App Store.

## Publishing

- **Android:** Build a signed release APK/AAB in Android Studio (Build → Generate Signed Bundle/APK). Update `versionCode` / `versionName` in `android/app/build.gradle` before each store upload.
- **iOS:** Archive in Xcode (Product → Archive), then distribute via App Store Connect. Update version in Xcode target settings.

To change the bundle identifier or app name, edit `capacitor.config.json` and run `npm run cap:sync`.

## Notes

- Game state uses `localStorage` in the WebView (same as the browser app).
- Copy/paste for save codes uses the Web Clipboard API inside the native WebView.
- Screen wake lock uses the browser Wake Lock API where supported.
- Safe-area padding is applied for notched phones (`viewport-fit=cover`).
