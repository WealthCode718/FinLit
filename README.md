# FinLit

A financial-literacy course told as one continuous story: Kai, a kid on an island, learns money from "what is money" through banking, credit, earning, taxes, and insurance.

Live site: https://wealthcode718.github.io/FinLit/

## How it's built

- **`index.html`**: the home page. It lists every module in the `MODULES` registry, shows progress, and unlocks modules in order.
- **`module-N-*.html`**: one self-contained page per module. Each module has three lessons and a mastery check.
- **`finlit-core.js`**: the shared engine every page loads. It handles saving and loading progress, XP, and Resume. The top of the file explains the rules.
- **`tools/test_all.py`**: the regression checks (see below).
- **`src/`**: the source files for Modules 22 onward, plus the page template. To change one of those modules, edit `src/mN.js` and run `python3 src/build.py N`. Don't edit the generated page directly; the checks catch a page that no longer matches its source. Modules 1–21 were hand-built and have no source file.
- **`tools/patch_core.py`**: connects a module page to the shared engine. It has already been applied to every module.

Progress is saved in the learner's browser (localStorage). Nothing is sent to a server.

### Progress rules

- **XP:**
  - Each module records the XP earned in that module.
  - The course total adds them up.
  - Each activity pays out at most once, so replaying a lesson never pays twice. A learner can still earn points they missed the first time.
- **Old saves:** the first time a browser runs the current engine, its old running total becomes a one-time starting balance. Lessons already finished before the upgrade don't pay again if replayed.
- **Resume:**
  - Leaving mid-lesson offers a separate "Resume" and "Start this lesson over".
  - Resume returns to the last safe point: the start of the lesson, or its last quiz question. Any simulator state, such as the pretend bank account, is put back exactly as it was at that point.
  - Starting over restores the state the lesson began with.

### Curriculum rules

- **Vocabulary gating:** a module only uses words unlocked by earlier modules. Each tutor prompt lists the forbidden later words.
- **Concept over computation:** questions test *why* and *whether*, not arithmetic. The exception is modules where the math is the concept.
- **Show-then-name:** an idea is shown in one module and named in a later one.

## Checks

```
pip install playwright
python3 -m playwright install chromium
python3 tools/test_all.py          # full run (about 20 minutes)
python3 tools/test_all.py --quick  # everything except the full play-through
```

The checks cover:

- links between modules and the home page
- well-formed quiz questions
- XP adding up correctly, with no double payment and correct migration of old saves
- Resume and start-over
- Module 1 never passing a wrong explanation while the AI is offline
- damaged saved data not breaking any page
- an automatic learner finishing every lesson and mastery check of every module

GitHub runs the same checks on every push (`.github/workflows/checks.yml`). A red ✗ next to a commit means a check failed; click it to see which one.

## Mobile apps (iOS and Android)

The same pages install as an app with [Capacitor](https://capacitorjs.com/). The app id is `com.wealthcode718.finlit` and the display name is FinLit. Lesson pages are not edited for the app. `npm run build` copies them into `www/` and points the Google Fonts import at a copy of Fraunces bundled in the app (the SIL Open Font License is included next to the font files). Progress stays in `localStorage`, which the WebView keeps across restarts. There is no account and no server.

External links, such as the feedback form on the home page, open in the system browser. The WebView stays on the course. The app is portrait on phones. Tablets that run Android 16 can ignore a portrait lock; the manifest opts out of that for now (the opt-out goes away in a later Android release). The column layout still fits if a large screen rotates. Pages pad for the notch and the home indicator (`viewport-fit=cover` and the safe-area insets).

`www/` is generated. Do not edit it. After any course change:

```
npm install
npm run build
npx cap sync
```

`npm run sync` does the build and the sync together. Icons and splash screens are generated from `banner.jpg`:

```
npm run assets
npx cap sync
```

That refreshes every Android density and every iOS icon and launch image under `android/` and `ios/`.

### Android

Needs Android Studio Otter (2025.2.1) or newer, and JDK 21. The project targets Android SDK 36. The minimum Android version is 8.0 (API 26), which the external-browser plugin requires.

1. `npm install`
2. `npm run build`
3. `npx cap sync android`
4. `npx cap open android` (opens Android Studio), or build from the command line:

```
cd android
./gradlew assembleDebug
```

The debug APK is `android/app/build/outputs/apk/debug/app-debug.apk`. `npm run android:debug` runs the build, sync, and Gradle task together.

A release build needs a signing key, which is not stored in this repo.

1. Create a keystore (once) and keep it outside the repo.
2. Add `android/keystore.properties` (gitignored). `storeFile` is a path Gradle resolves from `android/app`, or an absolute path:

```
storeFile=/absolute/path/finlit-upload.jks
storePassword=your-store-password
keyAlias=finlit
keyPassword=your-key-password
```

3. `npm run android:release` (`./gradlew assembleRelease`) signs the APK with that file. In Android Studio, **Build → Generate Signed App Bundle / APK** produces the `.aab` Play expects.

`android/app/build.gradle` reads `keystore.properties` when the file exists. Without it, `assembleRelease` produces an unsigned APK, which Play will not accept. Pull requests also build an unsigned debug APK in `.github/workflows/android-debug.yml`.

### iOS

The `ios/` project is a Capacitor 8 Swift Package Manager app. It is ready to open in Xcode. Building it needs a Mac with Xcode 26 or newer. This cannot be compiled on Linux.

1. `npm install`
2. `npm run build`
3. `npx cap sync ios`
4. Open `ios/App/App.xcodeproj` in Xcode (or `npx cap open ios`).
5. Select the FinLit target, set your Team, and connect a device or simulator.
6. Run. For the App Store: **Product → Archive**, then Distribute App.

The deployment target is iOS 15. The app is portrait-only, including on iPad (`UIRequiresFullScreen`), because the course is a single phone-width column.

### Version numbers

```
npm run version:set -- 1.2.0
```

That sets `package.json` `"version"`, Android `versionName`, and iOS `MARKETING_VERSION` to `1.2.0`, and adds 1 to Android `versionCode` and iOS `CURRENT_PROJECT_VERSION`. Pass a build number as the second argument to set it explicitly:

```
npm run version:set -- 1.2.0 12
```

Run `npm run version:set` before a store upload. Play and the App Store both reject a build whose number was already uploaded.

### What stays on the device

Lessons, audio, and pictures are inside the app. A service worker (`www/sw.js`, copied in by `cap sync`) also caches the pages. Opening the app in airplane mode still shows the course. The read-aloud studio clips play from `audio/`. The optional tutor request is the one call that needs a network, and the lessons already run without it.

## Known limitations

- **AI tutor:** it can't work on GitHub Pages, because the page has no safe place for an API key. The lessons and quizzes work without it. Connecting the tutor needs a small server, which is planned with the move to Netlify.
- **Duplicated styling:** each module still carries its own copy of the page styles and question screens. Only the progress engine is shared so far.
