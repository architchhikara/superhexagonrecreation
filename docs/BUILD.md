# Hexagon Zenith — Build & Deployment Documentation

## 1. Development Prerequisites
- Node.js (v18+)
- npm or pnpm
- Android Studio (for native Android APK builds)

---

## 2. Local Development Server
To start the Vite development server with hot module reload:
```bash
npm install
npm run dev
```
The application will run on port `3000`.

---

## 3. Production Web Build
To compile optimized static web bundles:
```bash
npm run build
```
Output files are generated in the `/dist` directory.

---

## 4. Android Native APK Build
To build and sync the application for Android deployment:
```bash
npm run android:build
```
Open the generated `/android` project in Android Studio and build the APK via **Build > Build APK(s)**.
