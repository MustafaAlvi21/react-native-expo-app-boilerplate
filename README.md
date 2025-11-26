# Boilerplate App (Expo + React Native)

This repository contains a simple starter app built with Expo and React Native. It uses Expo Router for file-based routing and NativeWind/Tailwind for styling.

---

## Table of contents

- [About](#about)
- [Tech stack](#tech-stack)
- [Requirements & Pre-requisites](#requirements--pre-requisites)
- [Quick start](#quick-start)
- [Project structure](#project-structure)
- [Scripts](#scripts)
- [Styling & Fonts](#styling--fonts)
- [Routing (Expo Router)](#routing-expo-router)
- [Linting & Formatting](#linting--formatting)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

---

## About

This is a starter mobile app scaffold built with Expo and React Native. It demonstrates a minimal routing structure, font loading, and NativeWind/Tailwind styling.

Key features:
- Expo Router for file-based routing
- NativeWind + Tailwind CSS for utility-first styling
- `expo-font` for custom fonts
- `expo-splash-screen` for a smooth app load
- Axios and expo libraries for app functionality

---

## Tech stack

- Expo (~54) - SDK used for the project
- React Native (0.81.5)
- React (19.1.0)
- Expo Router
- NativeWind + Tailwind CSS
- Axios
- Expo packages: `expo-font`, `expo-splash-screen`, `expo-image`, `expo-constants`, `expo-status-bar`, etc.

You can find the full dependency list in `package.json`.

---

## Requirements & Pre-requisites

- Node.js (LTS recommended, e.g., Node 18+)
- npm (or yarn)
- For native builds: Android Studio / Xcode (macOS) as needed for `expo run:android` / `expo run:ios`.
- Expo CLI (optional) — you can run commands via `npx expo` or install the CLI globally.

---

## Quick start

1. Clone the repo
   ```bash
   git clone <repo-url>
   cd demo
   ```

2. Install dependencies
   ```bash
   npm install
   # or
   # yarn (not recommended)
   ```

3. Start the app (Metro + Expo)
   ```bash
   npm start
   # or
   npx expo start
   ```

4. Run on Android and iOS
   ```bash
   npm run android
   npm run ios
   npm run web
   ```

---

## Project structure

- `app/` - main app routes (Expo Router). Put page components here (e.g., `app/index.jsx`, `app/_layout.jsx`).
- `components/` - shared UI components
- `assets/` - images and fonts
- `global.css` - Tailwind / NativeWind base and utilities
- `nativewind.config.js` & `tailwind.config.js` - NativeWind/Tailwind and project theme
- `babel.config.js` / `metro.config.js` - build tool configs (NativeWind integration)
- `package.json` - scripts, dependencies, and devDependencies

Note: `app/_layout.jsx` also handles font loading using `expo-font` and hides the splash screen until fonts are ready.

---

## Scripts

The following scripts are available in `package.json`:

- `start` - starts the Expo dev server (Metro)
- `android` - runs the app on an Android device/emulator (via `expo run:android`)
- `ios` - runs the app on an iOS Simulator (via `expo run:ios`)
- `web` - runs the app in the browser
- `lint` - runs `expo lint` to lint the project
- `reset-project` - an incremental helper script (references `./scripts/reset-project.js`) — NOTE: check for the actual script file if you intend to use this.

---

## Styling & Fonts

This project uses NativeWind with Tailwind CSS utility classes. These are configured in `nativewind.config.js` and `tailwind.config.js`.

How NativeWind and Tailwind are integrated:
- `global.css` imports Tailwind layers (`@tailwind base; @tailwind components; @tailwind utilities;`).
- `babel.config.js` enables `nativewind` and `nativewind/babel` to transform class names in JS/JSX.
- `metro.config.js` wraps Metro config with `withNativeWind` and specifies the input CSS file.

Fonts
- Fonts are located in `assets/fonts`. `app/_layout.jsx` demonstrates how to load fonts via Expo's `useFonts` and hides the splash screen until fonts load.

To add new fonts:
1. Put font files in `assets/fonts`.
2. Update `useFonts` in `app/_layout.jsx`.
3. Add to `nativewind.config.js` / `tailwind.config.js` if you want to register a custom font-family for NativeWind.

---

## Routing (Expo Router)

This project uses Expo Router, which uses file-based routing. The `app/` directory maps filename to routes.

Example:
- `app/index.jsx` -> `/`
- `app/profile.jsx` -> `/profile` (if created)

Use a `_layout.jsx` file to define layout-level wrappers, global styles and fonts, and a `Stack` component to control screen options.

---

## Linting & Formatting

- The project includes `eslint` and `eslint-config-expo` as devDependencies.
- A Prettier plugin for Tailwind sorting (`prettier-plugin-tailwindcss`) is installed. Use your editor's Prettier plugin or run a local Prettier command to format files.

---

## Troubleshooting

- If you add or change fonts, stop the Metro server and restart it to ensure fonts are bundled correctly.
- If `npm run reset-project` is missing or throws an error, confirm whether `scripts/reset-project.js` exists in your repository; this script may not be present.
- After modifying `tailwind.config.js`, restart Metro to be sure CSS class parsing is up-to-date.

---

## Contributing

1. Fork this repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Make changes and commit (`git commit -m "feat: ..."`)
4. Push to your branch and open a PR

---

If you'd like, I can also add quick examples of commonly used components (Header, ProductCard) or add a `CONTRIBUTING.md` and issue templates — let me know! ✅

## Authors

- [@MustafaAlvi](https://www.github.com/MustafaAlvi21)


## 🚀 About Me
I'm a full stack developer...

