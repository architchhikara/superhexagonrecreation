# Hexagon Zenith — Native Android APK Generation & Installation Guide

This project is fully configured with **Capacitor** to build a native Android application package (`.apk` / `.aab`) that you can install directly on your Android phone or test in Android Studio.

---

### Step 1: Generate Android Project & Sync
Run the following build command in your terminal:
```bash
npm run android:build
```
This builds the web assets and initializes the native Android workspace (`/android`).

---

### Step 2: Open in Android Studio & Build APK
1. Open Android Studio.
2. Select **Open an Existing Project** and choose the `/android` folder inside this workspace.
3. Once Android Studio finishes syncing Gradle dependencies:
   - Go to top menu: **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
4. When the build completes, Android Studio will show a notification popup: **"Locate"**. Click it to reveal the generated `.apk` file (`app-debug.apk`).

---

### Step 3: Install on Your Android Phone
1. Transfer `app-debug.apk` to your Android device via USB cable, Google Drive, or local file transfer.
2. On your Android phone, tap the APK file to install (ensure "Install from unknown sources" / "Install unknown apps" is enabled for your file manager).
3. Open **Hexagon Zenith** from your app drawer and enjoy the game natively!
