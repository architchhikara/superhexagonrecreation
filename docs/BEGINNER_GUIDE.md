# Hexagon Zenith — Beginner's Guide & Customization Handbook

Welcome to **Hexagon Zenith**! This guide is written for beginners to help you understand how the codebase is structured, how the game mechanics operate, and how you can easily make your own changes or add new features.

---

## 📂 Project Directory Structure

```text
/
├── android/               # Native Android workspace (Capacitor)
├── docs/                  # Engineering & Architecture docs
│   ├── ARCHITECTURE.md    # System design & modules
│   ├── BUILD.md           # Build & deployment instructions
│   └── BEGINNER_GUIDE.md  # This handbook
├── public/                # Static assets & web manifest
├── src/                   # Source code
│   ├── components/        # UI Views (Header, TitleMenu, LevelSelect, etc.)
│   ├── utils/             # Helper libraries (audio.ts synthesizer)
│   ├── App.tsx            # Main game engine & canvas controller
│   ├── constants.ts       # Level configs & achievement definitions
│   └── types.ts           # TypeScript interfaces
├── README.md              # Project overview
└── capacitor.config.ts    # Android APK bridge configuration
```

---

## 🎮 How Things Work

### 1. The Game State Machine (`App.tsx`)
The app uses a simple state machine:
- `'TITLE'`: Landing screen.
- `'DIFFICULTY_SELECT'`: Level picker (`HEXAGON`, `HEXAGONER`, `HEXAGONEST`, `HYPER HEXAGON`).
- `'PLAYING'`: Active 60fps HTML5 Canvas game loop.
- `'PAUSED'`: Game halted.
- `'GAMEOVER'`: Collision summary & score rank.

### 2. 60fps Canvas Loop & Collision (`App.tsx`)
Inside `App.tsx`, an `useEffect` hook runs `requestAnimationFrame(render)`:
- **Player Rotation**: Updates player angle based on continuous keyboard (`A`/`D`) or touch button holds.
- **Arena Rotation**: Rotates the central polygon and incoming walls over time (`state.rotation`).
- **Collision Detection**: Maps the player's screen angle relative to the rotating polygon arena to determine exact side alignment and checks if an incoming wall intersects the player radius (~85px).

### 3. Audio & Music Synthesizer (`src/utils/audio.ts`)
Instead of external audio files that might fail in sandboxes, `audioManager` uses the browser's **Web Audio API** (`AudioContext`) to generate real-time electronic arpeggios, bass lines, and sound effect beeps. Features 3 tracks (*Cyberpulse*, *Neon Drift*, *Hypergrid*).

---

## 🛠️ How to Make Changes (Tutorials)

### Tutorial 1: Add a New Level or Change Sides
Open `/src/constants.ts`:
```typescript
{
  id: 'pentagon_mode',
  name: 'PENTAGON RUSH',
  subtitle: 'LEVEL 5 — 5-SIDED VORTEX',
  sides: 5, // Change number of sides here!
  rotationSpeed: 0.022,
  speedMultiplier: 1.3,
  colorScheme: { ... }
}
```

### Tutorial 2: Adjust Player Speed or Movement
Open `/src/App.tsx` and look for `moveSpeed`:
```typescript
const moveSpeed = 0.082; // Increase this to make player rotation faster
```

### Tutorial 3: Change Colors or Themes
Open `/src/constants.ts` under `colorScheme`:
```typescript
colorScheme: {
  name: 'Cyber Crimson',
  bg1: '#1a0505',
  bg2: '#3d0a0a',
  walls: ['#ff3333', '#ff6633', ...], // Wall colors
  player: '#ffffff', // Player triangle color
  center: '#881111'  // Center polygon color
}
```

### Tutorial 4: Customize Chiptune Music
Open `/src/utils/audio.ts` to adjust BPM, arpeggio notes, or synth waveforms (`sawtooth`, `square`, `triangle`, `sine`).
