# Hexagon Zenith

**Hexagon Zenith** is a high-speed, hypnotic polygon-dodging arcade game inspired by *Super Hexagon*. Built with React, TypeScript, Tailwind CSS, and HTML5 Canvas, it delivers smooth 60fps rotational twitch gameplay backed by polyphonic Web Audio API chiptune music synthesis and speech synthesis announcers.

---

## ✨ Features

- **High-Performance 60fps HTML5 Canvas Engine**: Smooth rotation, pulsating background color palettes, screen shake, and particle explosion effects on collision.
- **Iconic Difficulty Tiers**: 
  - `Hexagon` (Level 1: 6 sides)
  - `Hexagoner` (Level 2: 6 sides, faster velocity)
  - `Hexagonest` (Level 3: 6 sides, intensive rotation)
  - `Hyper Hexagon` (Level 4: 8-sided octagonal madness)
- **Super Hexagon Wall Variations**: Spiral staircases, alternating gates, wide double gaps, and tunnel maze bars.
- **Engaging Chiptune Soundtracks**: Choose from 3 free built-in procedural synthwave tracks (*Courtesy*, *Focus*, *Distortion*).
- **Speech Announcer**: Dynamic arcade voice prompts for game start and game over.
- **Cross-Platform & Android Ready**: Responsive touch controls for mobile browsers plus native Capacitor integration to compile and install as an Android APK.

---

## 🎮 Controls

| Platform | Action | Controls |
| :--- | :--- | :--- |
| **Desktop** | Rotate Left / Right | Hold `A` / `D` or Left / Right Arrow Keys |
| **Desktop** | Pause / Resume | Press `Esc` or `P` |
| **Mobile / Touch** | Rotate Left / Right | Hold On-Screen Left / Right Touch Buttons |

---

## 🚀 Quick Start (Local Development)

1. **Install Dependencies**:
   ```bash
   npm install
   ```
2. **Start Dev Server**:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser.

---

## 📱 Android Installation & APK Build

1. **Build and Sync for Android**:
   ```bash
   npm run android:build
   ```
2. **Compile APK in Android Studio**:
   - Open Android Studio and open the `/android` folder.
   - Go to **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
   - Install the generated `app-debug.apk` onto your Android device.

---

## 📚 Documentation
- [Architecture Documentation (`docs/ARCHITECTURE.md`)](docs/ARCHITECTURE.md)
- [Build Documentation (`docs/BUILD.md`)](docs/BUILD.md)
- [Android Guide (`ANDROID_LOCAL_GUIDE.md`)](ANDROID_LOCAL_GUIDE.md)

---

## 📄 License
Licensed under the Apache-2.0 License.
