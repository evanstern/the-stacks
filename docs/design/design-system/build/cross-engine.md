# Gate 2: cross-engine parity (spec 142)

Measured 2026-12-09T22:58:48.210Z on Darwin 25.6.0 arm64, Apple M1 Max, 10 cores.
Engines: chromium 159.0.8154.6, webkit 27.2, firefox 159.0. Ratio 1, 1280x900, hidden-text grounds mode.

Limits: p50 grey level within 2 of 255 of Chromium; luminance standard deviation (sRGB grey levels) within +/-25% of Chromium.

**Result: WebKit PASS. Firefox PASS. Overall PASS.**

| Theme | Ground | Engine | p50 grey (Chromium) | p50 grey (engine) | diff | std (Chromium) | std (engine) | ratio | Result |
|---|---|---|---|---|---|---|---|---|---|
| light | parchment-fibre | webkit | 223.64 | 223.64 | 0.00 | 6.14 | 6.31 | 1.028 | pass |
| light | parchment-fibre | firefox | 223.64 | 225.15 | +1.51 | 6.14 | 6.00 | 0.978 | pass |
| light | parchment-mottle | webkit | 228.46 | 228.55 | +0.09 | 5.40 | 5.56 | 1.029 | pass |
| light | parchment-mottle | firefox | 228.46 | 229.12 | +0.66 | 5.40 | 5.32 | 0.984 | pass |
| light | stone | webkit | 220.24 | 220.30 | +0.06 | 5.38 | 5.59 | 1.038 | pass |
| light | stone | firefox | 220.24 | 221.24 | +1.00 | 5.38 | 5.30 | 0.985 | pass |
| light | page | webkit | 242.22 | 242.22 | 0.00 | 3.33 | 3.33 | 1.000 | pass |
| light | page | firefox | 242.22 | 242.22 | 0.00 | 3.33 | 3.33 | 1.000 | pass |
| dark | parchment-fibre | webkit | 52.88 | 52.88 | 0.00 | 3.03 | 3.16 | 1.043 | pass |
| dark | parchment-fibre | firefox | 52.88 | 54.57 | +1.69 | 3.03 | 3.14 | 1.036 | pass |
| dark | parchment-mottle | webkit | 52.68 | 52.68 | 0.00 | 2.89 | 3.04 | 1.053 | pass |
| dark | parchment-mottle | firefox | 52.68 | 53.62 | +0.94 | 2.89 | 2.97 | 1.029 | pass |
| dark | stone | webkit | 43.19 | 42.95 | -0.24 | 2.84 | 2.95 | 1.039 | pass |
| dark | stone | firefox | 43.19 | 43.65 | +0.46 | 2.84 | 2.82 | 0.991 | pass |
| dark | page | webkit | 27.70 | 27.70 | 0.00 | 1.58 | 1.58 | 1.000 | pass |
| dark | page | firefox | 27.70 | 27.70 | 0.00 | 1.58 | 1.58 | 1.000 | pass |

## Shots

Grounds mode: `docs/design/design-system/build/cross-engine/<engine>-<theme>-grounds.png`. Page ground (top-left 640x400 crop): `<engine>-<theme>-page.png`.
The p50 and standard deviation come from full-viewport samples (page) and the block interiors inset 8 CSS px (the others), taken from the same shots before cropping.
