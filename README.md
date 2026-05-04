# BooksProject

A React Native app for searching and browsing books, built with React Native 0.85 and TypeScript.

## Prerequisites

Before you begin, make sure you have the following installed:

- [Node.js](https://nodejs.org/) >= 22.11.0
- [npm](https://www.npmjs.com/) (comes with Node.js)
- [Ruby](https://www.ruby-lang.org/) >= 2.6.10 (required for iOS)
- [Xcode](https://developer.apple.com/xcode/) (required for iOS, macOS only)
- [Android Studio](https://developer.android.com/studio) with an Android emulator or a connected device (required for Android)
- [React Native environment setup](https://reactnative.dev/docs/set-up-your-environment) completed

## Installation

Clone the repository and install dependencies:

```sh
git clone <repository-url>
cd BooksProject
npm install
```

### iOS — additional setup

Install CocoaPods (first time only):

```sh
bundle install
```

Install iOS native dependencies (run again whenever native deps change):

```sh
bundle exec pod install
```

## Running the app

### iOS

```sh
npm run ios
```

### Android

Make sure an Android emulator is running or a device is connected via USB with USB debugging enabled.

```sh
npm run android
```

## Running the tests

Run the full test suite:

```sh
npm test
```

The test suite covers:

- `__tests__/App.spec.tsx` — app entry point
- `__tests__/api/` — API integration (Open Library)
- `__tests__/cache/` — cache reducer logic
- `__tests__/hooks/` — custom hooks (`useBookSearch`, `useBookDetail`, `useAuthorDetail`)

## Project structure

```
src/
  api/          # API client (Open Library)
  cache/        # Caching layer and reducer
  components/   # Reusable UI components
  hooks/        # Custom React hooks
  screens/      # App screens
  interfaces/   # TypeScript interfaces
  types/        # TypeScript types
  enums/        # Enumerations
  constants/    # App-wide constants
  styles/       # Shared styles
  assets/       # Images and static files
__tests__/      # Test files mirroring src structure
```

## Troubleshooting

**Metro bundler port conflict** — if port 8081 is in use, start Metro on a different port:

```sh
npm start -- --port 8082
```

**iOS build fails after `npm install`** — re-run pod install:

```sh
bundle exec pod install
```

**Android build fails** — make sure `ANDROID_HOME` is set and your SDK is up to date in Android Studio under **SDK Manager**.

**General React Native issues** — see the [React Native troubleshooting guide](https://reactnative.dev/docs/troubleshooting).
