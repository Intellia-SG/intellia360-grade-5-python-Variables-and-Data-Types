# Python Quest · Grade 5 Variables & Data Types

An interactive, story-driven Grade 5 Python Fundamentals educational module built with **React 18**, **Vite 5**, and **Tailwind CSS 3**. Students join **Maya** and **BitBot** on *Mission: Reboot BitBot!* to master Python variables, naming rules, and the four core data types (`int`, `float`, `str`, `bool`), along with `print()` and `type()`.

---

## Learning Journey (5 Phases)

1. **Intro (`IntroPhase`)** — Mission overview, 5-step learning roadmap, and curriculum highlights.
2. **Phase 1: Wonder (`WonderPhase`)** — Real-world video-game HUD hook previewing BitBot's 4 Memory Pods (`lives = 3`, `battery = 87.5`, `player = "Maya"`, `shields_on = True`).
3. **Phase 2: Story (`StoryPhase`)** — 8 illustrated story slides introducing variables as labelled storage boxes, variable naming rules, `int`, `float`, `str`, `bool`, reassignment, `print()`, and `type()`, with interactive micro-checks on key slides.
4. **Phase 3: Simulate (`SimulatePhase`)** — 3 hands-on Simulation Stations featuring **6 progressive interactive labs** (drag-and-drop, tap-to-place, live coding profile builder, bug fixing, and output tracing with hints and instant explanatory feedback):
   - **Station 1 · Variable Builders:**
     1. *Variable Box Challenge* (`VariableBoxChallenge.jsx`) — Drag/tap values into matching labelled Memory Pod boxes across 4 levels.
     2. *Build Your Profile* (`BuildProfileActivity.jsx`) — Live interactive Python profile editor (`str`, `int`, `float`, `bool`) with real-time code preview, Hero Card, terminal output, and 3 missions.
   - **Station 2 · Type Masters:**
     3. *Sort the Values* (`SortValuesActivity.jsx`) — Drag/tap values into `int`, `float`, `str`, and `bool` Memory Pods across 2 rounds (including tricky traps like `"42"`, `"True"`, and `8.0`).
     4. *Data Type Detective* (`DataTypeDetective.jsx`) — 5 progressive mystery cases using an illustrated `type()` scanner.
   - **Station 3 · Code & Output Lab:**
     5. *Fix the Variable* (`FixVariableActivity.jsx`) — 5 debugging challenges with quick-fix choices and a live "Test Typed Fix" input.
     6. *Guess the Output* (`GuessOutputActivity.jsx`) — 5 `print()` tracing puzzles with simulated terminal output.
5. **Phase 4: Practice (`PracticePhase`)** — 10 themed Python Galaxy Worlds (*Box Naming Bay* → *BitBot Master Citadel*), `10` distinct questions per world (`100` unique questions total in `src/data/practiceBank.js`) with per-question hints, 3 hearts, streak counter, star unlocks (`4/10` to unlock the next world), and instant explanation modals.
6. **Phase 5: Reflect & Celebration (`ReflectPhase`)** — Scoreboard (`Total XP`, `Stars / 30`, `Best Streak`, `W1–W10` summary), BitBot reflection prompt, and confetti celebration screen.

---

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   ├── favicon.svg
│   └── assets/images/          # Story slide illustrations (slide1.jpg – slide8.jpg)
├── scripts/
│   ├── generate_audio.js       # ElevenLabs batch MP3 generator (Voice ID: Xb7hH8MSUJpSbSDYk0k2)
│   └── clean_audio.js          # Removes orphaned .mp3 files not referenced in audioMap.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── TopNav.jsx
    │   ├── CodeBox.jsx
    │   ├── PodIllustration.jsx
    │   ├── VariableDiagram.jsx
    │   └── activities/
    │       ├── VariableBoxChallenge.jsx
    │       ├── BuildProfileActivity.jsx
    │       ├── SortValuesActivity.jsx
    │       ├── DataTypeDetective.jsx
    │       ├── FixVariableActivity.jsx
    │       └── GuessOutputActivity.jsx
    ├── data/
    │   ├── practiceBank.js     # 100 unique practice questions & hints across 10 worlds
    │   └── pythonData.js       # Story slides, simulation round data, world config & question loader
    ├── stages/
    │   ├── IntroPhase.jsx
    │   ├── WonderPhase.jsx
    │   ├── StoryPhase.jsx
    │   ├── SimulatePhase.jsx
    │   ├── PracticePhase.jsx
    │   └── ReflectPhase.jsx
    └── utils/
        ├── audio.js            # Non-overlapping, skip-safe audio engine
        ├── audioMap.js         # 225 narration keys (phases, simulation guidance/hints, 100 Qs + 100 hints)
        └── narration.js
```

---

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Locally
```bash
npm run dev
```
The app runs at `http://localhost:3000/`.

### 3. Production Build
```bash
npm run build
npm run preview
```

---

## Audio Narration Pipeline (Optional ElevenLabs MP3 Generation)

All `225` narration entries (phases, simulation guidance & hints, and all `100` practice questions + `100` hints) are mapped in `src/utils/audioMap.js`. When static `.mp3` files are present in `public/assets/audio/`, they play directly with zero latency; otherwise the engine falls back cleanly to browser speech synthesis without overlap.

To pre-generate `.mp3` files via ElevenLabs (`eleven_multilingual_v2`, Voice ID `Xb7hH8MSUJpSbSDYk0k2`):

1. Create `.env.local` in the project root:
   ```env
   VITE_ELEVENLABS_API_KEY=your_elevenlabs_api_key
   ```
2. Preview character count or generate files:
   ```bash
   node scripts/generate_audio.js --dry-run
   npm run generate:audio
   ```
3. Clean up any unused `.mp3` files:
   ```bash
   npm run clean:audio
   ```
