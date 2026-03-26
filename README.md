# WeakRef Repro Steps

This project is a minimal bare React Native repro for the React Navigation `WeakRef` crash in nested navigation.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Confirm Android is using legacy architecture (this is required for the missing `WeakRef` runtime):

- `android/gradle.properties` contains `newArchEnabled=false`

3. Start Metro in one terminal:

```bash
npm start
```

4. Run Android in another terminal:

```bash
npm run android
```

## Reproduce crash (without workaround)

By default, this project already runs in a runtime where `WeakRef` is unavailable (Legacy Architecture).
If your environment unexpectedly has `WeakRef`, you can optionally force it missing in `index.js`:

```js
(globalThis as any).WeakRef = undefined;
```

Keep the polyfill disabled in `index.js`:

```js
// import './weakRefPolyfill';
```

1. Open the app.
2. Go to the `Other` tab.
3. Tap `Navigate to nested stack screen`.

## Expected crash in repro

The app crashes because nested navigation consumes params in `@react-navigation/core` and calls `new WeakRef(...)` in a runtime where `WeakRef` is missing:

In this repo, missing `WeakRef` is the default runtime behavior. The forcing line in `index.js` is optional.

## Verify workaround

In `index.js`, enable the startup polyfill:

```js
import './weakRefPolyfill';
```

Recommended state:

```js
// (globalThis as any).WeakRef = undefined;
import './weakRefPolyfill';
```

With the same navigation steps, the app should no longer crash, and you should see a warning log from the polyfill on startup.
