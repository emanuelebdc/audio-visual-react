# Audio Visual React — Visual Catalog 7.0

Desktop screencast-first, offline web app. **Choose a visual → Play or Customize.**

12 curated presets: nine self-contained Radiant effects and three native visuals, including audio-reactive Voice. Only one active renderer. Static upstream previews for Radiant; stylized icons for native presets. Eco targets 24 FPS for external visuals and approximately 30 FPS for native playback; actual performance depends on hardware. Catalog navigation in IT/EN/ES; advanced legacy controls retain Italian/English labels. QR and existing overlays remain available in Customize. External visual capture requires a screen recorder; native canvas-only clip export remains browser-dependent. ZIP works from local files, subject to browser restrictions; localhost recommended for mic/PWA. No account or remote API.

## Licenses
Original AVR application code is private non-commercial under [LICENSE](LICENSE). Vendored Radiant sources and previews remain MIT under [vendor/radiant/LICENSE](vendor/radiant/LICENSE), with upstream attribution in [UPSTREAM.md](vendor/radiant/UPSTREAM.md). QRCode.js remains separately MIT licensed. Third-party rights are not restricted by AVR's license.

## Previous version documentation

# AUDIO VISUAL REACT — 3D Geometric Audio-Reactive Studio Visualizer & Stage Backdrop

<p align="center">
  <img src="assets/social-preview.jpg" alt="Audio Visual React Social Cover Artwork" width="100%">
</p>

> **"Pure geometric architecture in motion. Zero clutter. Instant audio reactivity."**  
> A high-performance, client-side Web Audio & 2D/3D Canvas engine engineered for live streamers, podcast broadcasts, keynote stages, and generative visual sets. Features 8 procedural scenes, Minimal & Turbo motion profiles, 13 atmospheric palettes (including Swiss Paper White light mode), draggable title & QR stations, digital LED marquee ticker, mobile 1-tap animation switching, and instant offline PWA capability.

[![Live Web App](https://img.shields.io/badge/Live_App-Cloudflare_Pages-dfff00?style=for-the-badge&logo=googlechrome&logoColor=000000)](https://audio-visual-react.pages.dev/)
[![Ideas Hub](https://img.shields.io/badge/Ideas_Hub-emanuelebdc.com%2Fideas-black?style=for-the-badge&logo=safari&logoColor=white)](https://emanuelebdc.com/ideas/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-emanuelebdc%2Faudio--visual--react-black?style=for-the-badge&logo=github&logoColor=white)](https://github.com/emanuelebdc/audio-visual-react)
[![Version 6.0.0](https://img.shields.io/badge/Version-6.0.0-black?style=for-the-badge)](VERSION.txt)
[![License: Private Non-Commercial](https://img.shields.io/badge/License-Private%20Non--Commercial-black?style=for-the-badge)](LICENSE)
[![60 FPS Canvas](https://img.shields.io/badge/Performance-60_FPS-00f0ff?style=for-the-badge&logo=webgl&logoColor=000000)](https://audio-visual-react.pages.dev/)

---

## ✦ The Genesis & Why This Exists

Most audio visualizers and live streaming overlays on the web suffer from two fatal extremes:
1. **The Over-Engineered Blob**: Bloated GPU shaders that drown the screen in blurry neon soup, melting laptop CPUs and obscuring speaker facial feeds.
2. **The Generic Spectrum Bar**: Plain, sterile 2D frequency bars that look like an audio editor from 2004.

When broadcasting a podcast, delivering a keynote, or performing live, you need **architectural authority**. You need graphics that feel like high-end Swiss kinetic poster design: crisp geometric wireframes, mathematically precise rotations, high-contrast typography, and tactile control stations that you can freely reposition across the frame.

I built **AUDIO VISUAL REACT** in Milan to establish a new gold standard for browser-native broadcast visuals. It runs at a target **60 FPS** on pure Canvas 2D without Three.js or heavy 3D engine bloat, listens dynamically to your microphone via the Web Audio API, and stores your entire layout, avatar, and QR codes locally with zero server dependencies.

---

## ✦ Live Interface & Visual Showcase

<p align="center">
  <img src="screenshots/desktop.png" alt="Desktop Studio Layout with 3D Geodesic Spectrum and Draggable Stations" width="68%">
  <img src="screenshots/mobile.png" alt="Mobile Viewport with 1-Tap Scene Switcher Pill" width="28%">
</p>

<p align="center">
  <img src="screenshots/drawer.png" alt="Studio Controls iOS Drawer with Bold Buttons and Palette Selectors" width="100%">
</p>

---

## ✦ The 8 Kinetic Channels

Every channel is built on pure geometric mathematics, calculating 3D perspective projections, vertex noise perturbations, polygon face lighting, and depth sorting in real time:

- **CH 01 // 3D GEODESIC SPECTRUM**:
  - **Dual Nested Geodesic Shell**: 42-vertex, 80-face geodesic outer sphere coupled with an internal stellated icosahedron counter-rotating on an inverted phase.
  - **Triple-Axis Gimbal Gyroscope**: Equatorial Vernier tick-ring, meridian counter-ring, and polar zenith fork reacting to vocal resonance.
  - **Keplerian Particle Swarm**: 48 micro-nodes orbiting along eccentric 3D Keplerian ellipses with starlight flare intensity.

- **CH 02 // 3D HYPER TESSERACT**:
  - **4D Hypercube Projection**: 4D-to-3D isometric projection executing simultaneous rotation across $XW$, $YZ$, $ZW$, and $XY$ coordinate planes.
  - **Volumetric Translucent Facets**: Shaded polygonal planes providing tangible volumetric mass.
  - **Acoustic Shockwave Rings**: Concentric octagonal ripples detonated by bass transients and percussive vocal attacks.

- **CH 03 // 3D CYBER WARP TUNNEL**:
  - **Wandering Wormhole Flight**: Continuous 3D pitch, yaw, and roll navigation driven by Lissajous harmonic curves.
  - **32 Decagonal Structural Rings**: Ranging from 30 to 1600 units depth with reinforced bulkheads and aerospace cross-truss lattice (`/\/\/\`).
  - **Relativistic Warp Streaks**: 140 star particles stretching into hyper-speed lines as vocal intensity increases.

- **CH 04 // 3D QUANTUM SYNCHROTRON**:
  - **Tri-Toroidal Particle Accelerator**: Three interlocked relativistic rings rotating along mutually inclined magnetic planes.
  - **Relativistic Photon Packets**: 54 energy particles orbiting at frequencies modulated by real-time audio FFT bins.
  - **Central Singularity Beacon**: Pulsing core emitting radial corona discharge spikes.

- **CH 05 // 3D MATRIX MONOLITH**:
  - **Brutalist Obelisk**: Towering geometric monolith hovering in gravitational levitation.
  - **Audio Terrain Horizon**: 20×16 vector mesh undulating in response to bass and mid-frequency pressure.
  - **Ascending Runic Rings**: Concentric levitating rings climbing and expanding around the obelisk column.

- **CH 06 // 3D POLYHEDRAL STELLATION**:
  - **Kepler-Poinsot 60-Facet Star Polyhedron**: 60 shaded triangular facets erecting from an icosahedron seed with Lambertian diffuse cosine shading $\mathbf{N} \cdot \mathbf{L}$ and specular highlights.
  - **Dynamic Audio Stellation Extrusion**: Radial stellation spikes bursting dynamically with bass and high-frequency audio transients.
  - **Kinetic Deep Nebula Background**: Concentric 12-sided acoustic shockwave ripples rippling behind 28 drifting 3D micro-crystals.

- **CH 07 // 3D CYBER HELIX LATTICE**:
  - **Monumental Double-Helical Macromolecule**: 38-level helical superstructure with dual continuous ribbon backbones and diamond junction nodes.
  - **3D Polygonal Equalizer Rungs**: Horizontal cross-struts functioning as a vertical spectrum VU-meter, illuminating with neon and specular emission in response to frequency bins.
  - **Atmospheric Cyber Atrium**: Undulating 3D perspective floor and ceiling vector meshes receding into infinite distance with vertical data conduit beams.

---

- **CH 08 // SILVER WAVE**: layered procedural perspective waves, tuned for low-distraction screen backgrounds.

## ✦ Creator Studio 6.0 — Desktop Screencast First
Start with the short splash, configure the live preview, choose 16:9 / 9:16 / 1:1 / fit, then select **Avvia studio**. Escape or double tap returns to setup. The preview targets 30 FPS and caps device pixel ratio at 1 before recording. Desktop setup prioritizes a large 16:9 preview and a compact sidebar; fullscreen on launch is optional and subject to browser permissions. Presets and JSON contain scalar settings, not uploaded images. The optional clip export records the canvas at its current preview pixel dimensions, without audio or overlays, when the browser supports MediaRecorder and canvas capture. It is not a guaranteed Full HD or 4K export. Use OBS or another screen recorder for the complete stage.

## ✦ Silver Studio — Creator Workflow

Open settings with the single gear button. Five tabs: Visual, Audio, Overlay, Playback, Studio.

- **Background**: calm autonomous visuals for screen capture, no microphone.
- **Audio Reactive**: explicit microphone permission, live response and sensitivity.
- **Ambient**: autonomous rhythmic animation, no microphone.
- Eight scene selectors (including Silver Wave) and thirteen palettes; intensity, speed and optional timed rotation.
- **Clean Screen (H)** hides controls without removing selected overlays. Escape, H or double-click/tap on the canvas restores controls. Capture using OBS or another screen recorder; this application does not record or export video itself.
- Local personal/non-commercial use only. Public or commercial usage requires permission under the application license.

## ✦ Studio Stations & Broadcast Controls

- **Station 1: Dynamic Speaker Card & Profile Avatar**:
  - Draggable anywhere on the canvas with spring settling.
  - Toggleable circular profile photo badge (upload custom file or paste image URL).
  - Modular S / M / L typography scales with tight Swiss tracking.
- **Station 2: Theme-Reactive Geometric Digital Clock Widget**:
  - Live architectural digital clock (`HH:MM:SS` with toggleable seconds and calendar date/UTC offset).
  - Dynamically adopts the active visualizer atmosphere colors (`--clock-accent`, `--clock-glow`, `--clock-primary`).
  - Draggable separately or dockable in unified mode.
- **Station 3: Independent QR & Custom Image**:
  - Image-only QR with a four-module white quiet zone; no CTA, URL label or decorative frame.
  - S / M / L / XL / XXL / XXXL, relative to the shorter viewport side, with a minimum module size: on small screens or with long URLs, smaller presets can coincide.
  - OFF, ALWAYS, AUTO (every 30 seconds; 8 seconds visible) and MANUAL (Q).
  - Fade, Zoom, Glitch, Slide or Random transition; static QR while visible; respects reduced motion.
  - Drag the QR anywhere; settings saved locally where storage is available.
  - The custom image has its own independent toggle and local upload; the main QR & Media switch enables the station.
- **Station 4: Digital LED Marquee Ticker ("Farmacia" Style)**:
  - Customizable scrolling LED digital ticker floating across the screen above animations.
  - Color palettes: **Pharmacy Green** `✚`, **Theme Reactive** `⚡`, **Amber LED** `●`, **Cyber Cyan** `◈`.
  - Speed presets: Slow (45s), Normal (25s), Fast (14s).
  - Top or bottom positioning with automatic clearance above the spectrogram dock.
- **Station 5: Unified Vertical Dock (Stack Mode)**:
  - Dock all chosen stations (Title, Clock, Media) into a single vertical movable card.
  - Drag the entire column together as one unit or toggle off to float them separately.
- **Station 6: Bottom Spectrogram Dock (1/3 Viewport Height)**:
  - Generous 1/3 screen height frequency analyzer featuring 72 precision audio bars with gradient fills and peak pip retention.
  - Real-time frequency axis labels (32Hz to 16kHz).
- **Motion Profiles (Minimal vs. Turbo)**:
  - **Minimal**: Calibrated for keynote speeches, live interviews, and distraction-free webcam backdrops. Crisp vector lines and serene motion.
  - **Turbo**: High-energy broadcast mode with particle sparks, warp speed, and explosive transient spikes.
- **13 Curated Atmospheric Palettes**:
  - **Cobalt Horizon**: Electric Cyan `#00F0FF` + Cobalt Blue `#0072FF` on Deep Obsidian Slate.
  - **Campari Nocturne**: Intense Campari Red `#FF1A35` + Radiant Amber `#FF7A00` on Roasted Crimson.
  - **Emerald Cyber**: Acid Lime `#00FF88` + Matrix Mint `#00E5FF` on Cyber Pine.
  - **Ultra Violet**: Toxic Violet `#CC00FF` + Electric Magenta `#FF0066` on Deep Void.
  - **Amber Gold**: Pure Gold `#FFD700` + Warm Bronze `#FF8800` on Carbon Graphite.
  - **Mono Ice**: Optical White `#FFFFFF` + Subdued Platinum `#888888` on Deep Black.
  - **Swiss Paper White (Light Mode)**: Pure Architectural Black `#000000` line art on Warm Swiss Paper `#F8F8F6` with subtle dark gridlines.

---

## ✦ Mobile 1-Tap Ergonomics & Touch Gestures

Designed from the ground up for mobile broadcasting and instant smartphone operation:

1. **Floating Mobile Scene Pill**:
   - Ergonomic capsule pinned at bottom-left with touch target > 44px.
   - Shows active channel badge (`01-07`), uppercase scene title, and prev/next touch arrows (`‹` / `›`).
2. **Direct Background Tap**:
   - Tap anywhere on the open 3D canvas background (< 15px movement, < 350ms duration) to advance to the next geometric scene instantly.
3. **Swipe Gestures**:
   - Swipe Left: Next scene (`engine.nextScene()`).
   - Swipe Right: Previous scene (`engine.prevScene()`).
4. **Haptic Feedback**:
   - Integrated `navigator.vibrate(12)` provides a crisp tactile click on supported mobile devices.

---

## ✦ Complete Keyboard Shortcuts Matrix

| Key | Action | Details |
|:---:|---|---|
| <kbd>1</kbd> – <kbd>8</kbd> | **Direct Scene Select** | Lock directly into channels 01 through 08 |
| <kbd>→</kbd> / <kbd>↓</kbd> | **Next Scene** | Advance to next 3D geometric engine |
| <kbd>←</kbd> / <kbd>↑</kbd> | **Previous Scene** | Cycle backward through scenes |
| <kbd>Space</kbd> | **Next Atmosphere Palette** | Cycle through the 13 curated color themes |
| <kbd>R</kbd> | **Randomize & Auto-Rotate** | Pick a random scene & theme, resume auto-rotation |
| <kbd>T</kbd> | **Toggle Marquee Ticker** | Show / hide the digital LED marquee ticker tape |
| <kbd>S</kbd> | **Toggle Spectrogram** | Show / hide the 1/3 screen bottom frequency dock |
| <kbd>M</kbd> | **Mute / Unmute Microphone** | Toggle microphone input stream |
| <kbd>F</kbd> | **Toggle Fullscreen** | Expand to edge-to-edge broadcast display |
| <kbd>H</kbd> | **Clean Screen** | Hide controls; keep configured overlays |
| <kbd>Esc</kbd> | **Close Drawer / Exit Fullscreen** | Restore focus and dismiss active overlay |

---

## ✦ Scheda Tecnica // Technical Specifications

| Parametro | Specifica Tecnica |
|:---|:---|
| **Piattaforma di Esecuzione** | 100% Client-Side Web Audio & 3D Canvas Stage (PWA & Offline) |
| **Tecnologie Core** | HTML5 Canvas 2D (con calcolo prospettico 3D custom), Web Audio API, Vanilla ES6+ |
| **Dipendenze 3D Esterne** | **0** (Zero Three.js, zero WebGL shaders, zero librerie npm grafiche) |
| **Prestazioni Grafiche** | Locked **60 FPS** su Canvas 2D con depth sorting e vertex noise real-time |
| **Motori Geometrici** | **8 scene procedurali** (Geodesic Spectrum, Hyper Tesseract, Cyber Warp Tunnel, ecc.) |
| **Analisi Acustica** | Fast Fourier Transform (`fftSize: 512`, `smoothingTimeConstant: 0.8`), RMS metering |
| **Design System** | Silver Studio: 13 atmosfere cromatiche (inclusa Swiss Paper White light mode) |
| **Controlli Broadcast** | HUD a scomparsa (<kbd>H</kbd>), marquee LED digitale (<kbd>T</kbd>), stazioni QR riposizionabili |
| **Accessibilità & Ergonomia** | Conforme alla costituzione di Emanuele BDC (testo >=16px, focus-visible WCAG AA) |
| **Privacy e Dati** | 100% Locale, elaborazione audio in RAM senza registrazione su server, safeStorageSet |

---

## ✦ Technical Highlights & Architecture

```text
audio-visual-react/
├── index.html           # Semantic HTML5 stage layout & ARIA dialog drawer
├── style.css            # Swiss Total Bold design system, 100dvh, :focus-visible
├── visuals.js           # 8 procedural Canvas scenes (zero external 3D libs)
├── app.js               # Web Audio API graph, safeStorageSet, touch & keyboard loop
├── qrcode.min.js        # Bundled zero-dependency offline QR code generator
├── manifest.webmanifest # PWA configuration (standalone, display-override)
├── service-worker.js    # Resilient cache-busting offline asset caching
├── VERSION.txt          # Semantic version tracker (v5.2.1)
├── CHANGELOG.md         # Comprehensive release notes
├── project.txt          # Ideas Hub metadata and classification
└── screenshots/         # High-resolution desktop and mobile previews
```

- **Pure Vanilla Web Standards**: Zero React, zero Vue, zero Three.js bloat. Pure ES6+ modern modules.
- **Web Audio API Real-Time Graph**: Fast Fourier Transform (`fftSize: 512`, `smoothingTimeConstant: 0.8`) with RMS volume calculation and split frequency energy bins (Bass, Mid, High).
- **Storage Resilience**: All client configuration writes use `safeStorageSet` to prevent unhandled `QuotaExceededError` or data corruption crashes.
- **Accessibility Features**: Full keyboard focus trap on settings drawer, `:focus-visible` high-contrast focus rings, and semantic ARIA labeling on all icon controls.

---

## ✦ Quickstart & Offline Execution

**[Download the ZIP](https://github.com/emanuelebdc/audio-visual-react/archive/refs/heads/main.zip)** · [Live app](https://audio-visual-react.pages.dev/)

1. Extract the entire ZIP into a folder.
2. Open `index.html` in a recent browser. The visualizer, built-in images and QR generation do not require internet, an account, npm or an API.
3. For reliable microphone permissions, local storage and service-worker/PWA support, use the included launcher with Python 3: run `python3 START-LOCAL.py` (Windows: `py -3 START-LOCAL.py`). It opens a loopback-only local web server at http://127.0.0.1:8765 and your browser. The fixed local address preserves browser preferences between runs; if the port is occupied, close the previous launcher. Internet is not needed. Keep the terminal open while using the app; Ctrl+C stops it.
4. Allow the microphone when prompted. Direct-file microphone support varies by browser; use localhost if unavailable. External image URLs and QR destinations still need network access if they refer to online resources.

Alternative developer startup:

```bash
# Clone the repository
git clone https://github.com/emanuelebdc/audio-visual-react.git
cd audio-visual-react

# Start any local HTTP server
python3 -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080) in Chrome, Safari, or Edge. Click **Enable Microphone** or click anywhere on the canvas to activate the audio context.

---

## ✦ Author & Credits

Designed and engineered by **[Emanuele BDC](https://emaf205.com)** in Milan.  
Published on the **[EmaF205 Ideas Hub](https://emanuelebdc.com/ideas/)**.

Original application code and assets are provided under the [Private Non-Commercial License](LICENSE), for private non-commercial use only. Public broadcasts, commercial use, redistribution and republication require prior written permission, except where applicable law or an existing valid license grants rights. The bundled QRCode.js library remains under its separate [MIT license](THIRD-PARTY-NOTICES.md).
