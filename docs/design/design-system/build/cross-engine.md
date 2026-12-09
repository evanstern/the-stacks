# Gate 2: cross-engine parity (spec 142)

Measured 2026-12-09T21:57:12.804Z on Darwin 25.6.0 arm64, Apple M1 Max, 10 cores.
Engines: chromium 159.0.8154.6, webkit 27.2, firefox 159.0. Ratio 1, 1280x900, hidden-text grounds mode.

Limits: p50 grey level within 2 of 255 of Chromium; luminance standard deviation (sRGB grey levels) within +/-25% of Chromium.

**Result: WebKit PASS. Firefox PASS. Overall PASS.**

| Theme | Ground | Engine | p50 grey (Chromium) | p50 grey (engine) | diff | std (Chromium) | std (engine) | ratio | Result |
|---|---|---|---|---|---|---|---|---|---|
| light | parchment-fibre | webkit | 223.77 | 223.73 | -0.04 | 6.18 | 6.36 | 1.029 | pass |
| light | parchment-fibre | firefox | 223.77 | 225.41 | +1.64 | 6.18 | 6.04 | 0.978 | pass |
| light | parchment-mottle | webkit | 228.55 | 228.61 | +0.07 | 5.34 | 5.50 | 1.029 | pass |
| light | parchment-mottle | firefox | 228.55 | 229.41 | +0.87 | 5.34 | 5.26 | 0.984 | pass |
| light | stone | webkit | 220.38 | 220.38 | 0.00 | 5.47 | 5.69 | 1.040 | pass |
| light | stone | firefox | 220.38 | 221.24 | +0.87 | 5.47 | 5.39 | 0.986 | pass |
| light | page | webkit | 242.22 | 242.22 | 0.00 | 3.26 | 3.26 | 1.000 | pass |
| light | page | firefox | 242.22 | 242.22 | 0.00 | 3.26 | 3.26 | 1.000 | pass |
| dark | parchment-fibre | webkit | 52.92 | 52.88 | -0.04 | 2.97 | 3.09 | 1.040 | pass |
| dark | parchment-fibre | firefox | 52.92 | 54.51 | +1.59 | 2.97 | 3.08 | 1.038 | pass |
| dark | parchment-mottle | webkit | 52.68 | 52.63 | -0.05 | 2.85 | 3.00 | 1.051 | pass |
| dark | parchment-mottle | firefox | 52.68 | 53.62 | +0.94 | 2.85 | 2.94 | 1.030 | pass |
| dark | stone | webkit | 43.19 | 43.11 | -0.08 | 2.90 | 3.02 | 1.042 | pass |
| dark | stone | firefox | 43.19 | 43.74 | +0.55 | 2.90 | 2.88 | 0.993 | pass |
| dark | page | webkit | 28.17 | 28.17 | 0.00 | 1.57 | 1.57 | 1.000 | pass |
| dark | page | firefox | 28.17 | 28.17 | 0.00 | 1.57 | 1.57 | 1.000 | pass |

## Shots

Grounds mode: `docs/design/design-system/build/cross-engine/<engine>-<theme>-grounds.png`. Page ground (top-left 640x400 crop): `<engine>-<theme>-page.png`.
The p50 and standard deviation come from full-viewport samples (page) and the block interiors inset 8 CSS px (the others), taken from the same shots before cropping.
