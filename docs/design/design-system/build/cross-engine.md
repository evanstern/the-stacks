# Gate 2: cross-engine parity (spec 142)

Measured 2026-12-09T18:29:21.007Z on Darwin 25.6.0 arm64, Apple M1 Max, 10 cores.
Engines: chromium 159.0.8154.6, webkit 27.2, firefox 159.0. Ratio 1, 1280x900, hidden-text grounds mode.

Limits: p50 grey level within 2 of 255 of Chromium; luminance standard deviation (sRGB grey levels) within +/-25% of Chromium.

**Result: WebKit FAIL. Firefox PASS. Overall FAIL.**

| Theme | Ground | Engine | p50 grey (Chromium) | p50 grey (engine) | diff | std (Chromium) | std (engine) | ratio | Result |
|---|---|---|---|---|---|---|---|---|---|
| light | parchment-fibre | webkit | 224.64 | 223.93 | -0.71 | 6.01 | 6.16 | 1.025 | pass |
| light | parchment-fibre | firefox | 224.64 | 225.93 | +1.29 | 6.01 | 5.88 | 0.979 | pass |
| light | parchment-mottle | webkit | 228.99 | 228.84 | -0.16 | 5.12 | 5.23 | 1.022 | pass |
| light | parchment-mottle | firefox | 228.99 | 230.33 | +1.34 | 5.12 | 4.99 | 0.975 | pass |
| light | stone | webkit | 220.59 | 220.30 | -0.28 | 5.32 | 5.49 | 1.032 | pass |
| light | stone | firefox | 220.59 | 221.66 | +1.07 | 5.32 | 5.25 | 0.986 | pass |
| light | page | webkit | 242.22 | 242.22 | 0.00 | 3.34 | 3.22 | 0.964 | pass |
| light | page | firefox | 242.22 | 243.15 | +0.93 | 3.34 | 3.10 | 0.929 | pass |
| dark | parchment-fibre | webkit | 54.07 | 52.88 | -1.19 | 2.66 | 3.00 | 1.127 | pass |
| dark | parchment-fibre | firefox | 54.07 | 55.37 | +1.30 | 2.66 | 2.77 | 1.042 | pass |
| dark | parchment-mottle | webkit | 53.43 | 52.78 | -0.65 | 2.46 | 2.73 | 1.111 | pass |
| dark | parchment-mottle | firefox | 53.43 | 54.37 | +0.94 | 2.46 | 2.59 | 1.055 | pass |
| dark | stone | webkit | 48.52 | 47.77 | -0.76 | 1.78 | 2.23 | 1.252 | FAIL (std) |
| dark | stone | firefox | 48.52 | 49.43 | +0.91 | 1.78 | 1.81 | 1.018 | pass |
| dark | page | webkit | 28.34 | 27.99 | -0.34 | 1.70 | 2.20 | 1.291 | FAIL (std) |
| dark | page | firefox | 28.34 | 29.34 | +1.00 | 1.70 | 1.85 | 1.089 | pass |

## Shots

Grounds mode: `docs/design/design-system/build/cross-engine/<engine>-<theme>-grounds.png`. Page ground (top-left 640x400 crop): `<engine>-<theme>-page.png`.
The p50 and standard deviation come from full-viewport samples (page) and the block interiors inset 8 CSS px (the others), taken from the same shots before cropping.
