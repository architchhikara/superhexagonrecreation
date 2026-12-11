# Hexagon Zenith — Architecture Documentation

## 1. Overview
Hexagon Zenith is a high-performance, reflex-based arcade game inspired by *Super Hexagon*. Built with React, TypeScript, Tailwind CSS, and HTML5 Canvas, it delivers 60fps rotational twitch gameplay backed by Web Audio API chiptune synthesis and Speech API announcers.

---

## 2. Core Architectural Layers

```
┌────────────────────────────────────────────────────────┐
│                     React UI Shell                     │
│  (TitleMenu, LevelSelect, SettingsView, Achievements)  │
└──────────────────────────┬─────────────────────────────┘
                           │
┌──────────────────────────v─────────────────────────────┐
│                   App Controller State                 │
│         (GameState: Title | Playing | Gameover)        │
└──────────────────────────┬─────────────────────────────┘
                           │
       ┌───────────────────┴───────────────────┐
       ▼                                       ▼
┌─────────────────────────────┐         ┌─────────────────────────────┐
│       HTML5 Canvas 60fps    │         │      Web Audio API & TTS    │
│  (Wall Rendering, Rotation, │         │   (Chiptune Arpeggios &     │
│    Polygon Collision Engine)│         │     Speech Announcers)      │
└─────────────────────────────┘         └─────────────────────────────┘
```

---

## 3. Key Modules & Directory Structure
- `/src/types.ts`: Domain type definitions (GameState, LevelConfig, HighScores, Achievement).
- `/src/constants.ts`: Difficulty tier configurations, side counts, rotation speeds, and unlock criteria.
- `/src/utils/audio.ts`: Polyphonic Web Audio synthesizer, multi-track chiptune music loops (*Courtesy*, *Focus*, *Distortion*), and speech synthesis announcer.
- `/src/components/`: Modular UI components following Google 60-30-10 design principles.
- `/android/`: Capacitor native Android bridge for compiling `.apk` binaries.
