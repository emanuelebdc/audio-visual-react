# Verification — Visual Catalog 7.0 candidate
- Static: pinned nine upstream HTML effects, no remote script/link/fetch/iframe/microphone dependencies found; embedded script syntax parsing, static WebP previews, cache manifest and unique IDs checked.
- Mock DOM/canvas smoke checks PASS: 12-card startup, single isolated iframe mount, ready handshake, ignoring messages from a foreign source, shader error fallback, native play, Escape returns to gallery, Spanish language selection. QR regression test PASS: encoder quiet zone, default 30s/8s timer, mode cancellation, six sizes and five effects, persistence and invalid URL recovery.
- Preview deployment for commit 435dab4e14cc6dbbec1a083b8871dcbbdbd7f8e9 confirmed successful on Cloudflare. Vendored folder: 20 files, 855,688 bytes.
- Browser, actual GPU performance, shader compilation, physical screen capture, offline unzip, full localization and real QR scanning: NOT_RUN. External effect failure falls back to static preview. No claim of browser certification.

# Verification — Audio Visual React 6.0 release candidate
Design targets: desktop screencast first, iPhone-inspired responsive controls, 44px touch targets, progressive disclosure, keyboard recovery, reduced motion, explicit microphone permission, local-only runtime. Preview frame work throttled to ~30 fps, preview DPR capped at 1; runtime FPS and real device performance not benchmarked; no new dependencies.
Completed simulated DOM/canvas smoke checks: startup, default visual, all five settings tabs, preview frame, launch, Escape recovery, 9:16 stage geometry. Static JavaScript parse, required unique IDs and cache/version checks passed.
Manual browser, mobile Safari, physical QR scan, actual microphone, clip export, offline ZIP and performance acceptance remain required before certification.

# Verification — Audio Visual React 5.8.0

## Completed
- JavaScript syntax parsing: app, visual engine, QR controller, bundled QR library and service worker.
- HTML required IDs and uniqueness; cache version and local script references.
- QR controller deterministic tests using the bundled encoder with simulated DOM/canvas and time: four-module quiet zone, 30-second cadence, 8-second hold, cancellation, six desktop sizes, five effects, settings persistence, invalid URL recovery.
- Application startup with DOM and canvas doubles: default Silver Wave / Silver Mono, animation frame, drawer, five tabs, clean screen and Escape recovery, no microphone activation at startup.
- Cloudflare Pages preview deployment completed.

## Manual acceptance still required
- Real Chrome/Safari/Firefox desktop and mobile layout and performance.
- Microphone authorization and responsiveness with real hardware.
- Scan QR on physical phone at intended capture resolution, including small presets.
- Extract ZIP and launch from file and localhost on macOS and Windows; verify cold offline and PWA reload.
- Screen capture with OBS and confirm clean screen has no controls.

The automated tests use simulated browser interfaces; they are not a real-browser or device certification.

Re-run QR unit tests with Node.js: `node tests/qr.test.cjs`.
