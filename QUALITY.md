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
