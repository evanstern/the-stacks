// WCAG AA contrast for the B5 palette (spec 142, T008, SC-006; contracts/
// tokens.md "Contrast pairs"). Ports docs/design/design-system/round-5/
// contrast-check.py: palette pairs come from palettes.json (including the
// floor-* and ceil-* measured texture extremes, which never become custom
// properties), and the contract's added pairs come from app.css's three
// blocks. Every failing pair is reported by name and ratio.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (rel) => readFileSync(new URL(rel, import.meta.url), "utf8");
const css = read("../app/app.css");
const palettes = JSON.parse(
  read("../../../docs/design/design-system/round-5/palettes.json"),
);

function tokensIn(block) {
  const tokens = {};
  for (const m of block.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{3,8})\s*;/g)) {
    tokens[m[1]] = m[2];
  }
  return tokens;
}

function extract(regex) {
  const match = css.match(regex);
  assert.ok(match, `pattern not found in app.css: ${regex}`);
  return tokensIn(match[1]);
}

const appBlocks = {
  light: extract(/(?<!\[data-theme="light"\]\s*)^:root\s*\{([^}]*)\}/m),
  "dark (media query)": extract(
    /@media \(prefers-color-scheme: dark\)\s*\{\s*:root:not\(\[data-theme="light"\]\)\s*\{([^}]*)\}/,
  ),
  "dark (data-theme)": extract(/:root\[data-theme="dark"\]\s*\{([^}]*)\}/),
};

function hexToRgb(hex) {
  let h = hex.slice(1);
  if (h.length === 3) {
    h = [...h].map((c) => c + c).join("");
  }
  const num = Number.parseInt(h.slice(0, 6), 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function channel(c) {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

function luminance(hex) {
  const [r, g, b] = hexToRgb(hex).map(channel);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

// Python's round() rounds half to even; contrast-check.py uses it in shade().
function pyRound(x) {
  const f = Math.floor(x);
  const d = x - f;
  if (d > 0.5) return f + 1;
  if (d < 0.5) return f;
  return f % 2 === 0 ? f : f + 1;
}

function shade(hex, f) {
  const [r, g, b] = hexToRgb(hex);
  return `#${[r, g, b]
    .map((c) =>
      Math.max(0, Math.min(255, pyRound(c * f)))
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}

const TEXT = [
  "ink",
  "muted",
  "link",
  "accent",
  "ok",
  "proc",
  "danger",
  "spell",
  "condition",
  "action",
  "rule",
  "item",
  "monster",
];
const NON_TEXT = ["ring", "input"];
const GROUNDS = [
  "bg",
  "surface",
  "sunk",
  "page",
  "parchment",
  "stone",
  "cell",
  "cell2",
  "stone-cell",
  "stone-cell2",
  "floor-parchment",
  "floor-stone",
  "floor-page",
  "ceil-parchment",
  "ceil-stone",
  "ceil-page",
];
const isMeasured = (g) => g.startsWith("floor-") || g.startsWith("ceil-");

// Added pairs (research R3) that contrast-check.py does not cover. Names are
// app.css tokens: [foreground, background].
const ADDED_PAIRS = [
  ["ok", "ok-surface"],
  ["proc", "proc-surface"],
  ["destructive", "destructive-surface"],
  ["foreground", "mark"],
  ["rubric", "mark"],
  ["muted-foreground", "queued-surface"],
];

let checked = 0;
const failures = [];
function check(label, fg, bg, min, ratioValue) {
  checked++;
  if (ratioValue < min) {
    failures.push(
      `${label}: ${fg} on ${bg}: ${ratioValue.toFixed(2)}:1 (needs ${min}:1)`,
    );
  }
}

for (const [option, themes] of Object.entries(palettes)) {
  for (const [theme, t] of Object.entries(themes)) {
    const label = `${option}/${theme}`;
    const grounds = GROUNDS.filter((g) => g in t);
    const flat = grounds.filter((g) => !isMeasured(g));
    test(`${label}: palette text pairs meet 4.5:1 on every ground`, () => {
      const before = failures.length;
      for (const k of TEXT.filter((x) => x in t)) {
        for (const g of grounds) {
          const r = isMeasured(g)
            ? ratio(t[k], t[g])
            : Math.min(
                ratio(t[k], t[g]),
                ratio(t[k], shade(t[g], theme === "light" ? 0.97 : 1.04)),
              );
          check(label, `${k} ${t[k]}`, `${g} ${t[g]}`, 4.5, r);
        }
      }
      assert.deepEqual(failures.slice(before), []);
    });
    test(`${label}: ring and input meet 3:1 on every flat ground`, () => {
      const before = failures.length;
      for (const k of NON_TEXT) {
        for (const g of flat) {
          check(label, `${k} ${t[k]}`, `${g} ${t[g]}`, 3, ratio(t[k], t[g]));
        }
      }
      assert.deepEqual(failures.slice(before), []);
    });
    test(`${label}: on-accent meets 4.5:1 on accent-fill`, () => {
      const before = failures.length;
      check(
        label,
        `on-accent ${t["on-accent"]}`,
        `accent-fill ${t["accent-fill"]}`,
        4.5,
        ratio(t["on-accent"], t["accent-fill"]),
      );
      assert.deepEqual(failures.slice(before), []);
    });
  }
}

for (const [name, tokens] of Object.entries(appBlocks)) {
  test(`${name}: added pairs from app.css meet 4.5:1`, () => {
    const before = failures.length;
    for (const [fg, bg] of ADDED_PAIRS) {
      assert.ok(tokens[fg], `--${fg} missing in ${name}`);
      assert.ok(tokens[bg], `--${bg} missing in ${name}`);
      check(
        name,
        `--${fg} ${tokens[fg]}`,
        `--${bg} ${tokens[bg]}`,
        4.5,
        ratio(tokens[fg], tokens[bg]),
      );
    }
    assert.deepEqual(failures.slice(before), []);
  });
}

// Spec 090 (TASK-0236): the margin, mini-strip and status strip use only
// `text-muted-foreground` on `bg-card`. Keep that pair covered in every block.
test("table-margin surfaces use only covered colour pairs (spec 090)", () => {
  const files = ["margin", "mini-strip", "status-strip"];
  const allowed = new Set([
    "text-muted-foreground",
    "bg-card",
    "border-border",
  ]);
  for (const f of files) {
    const src = readFileSync(
      new URL(`../app/play/components/${f}.tsx`, import.meta.url),
      "utf8",
    );
    for (const m of src.matchAll(
      /\b(?:text|bg)-(?:muted-foreground|card|foreground|background|muted|primary|destructive|ok|proc|mark)\b/g,
    )) {
      assert.ok(
        allowed.has(m[0]),
        `${f}.tsx uses uncovered colour class ${m[0]}`,
      );
    }
  }
  for (const [name, tokens] of Object.entries(appBlocks)) {
    const r = ratio(tokens["muted-foreground"], tokens.card);
    assert.ok(
      r >= 4.5,
      `muted-foreground on card in ${name}: ${r.toFixed(2)}:1`,
    );
  }
});

test("every checked pair passes (summary)", () => {
  assert.ok(checked > 0, "no pairs were checked");
  assert.deepEqual(
    failures,
    [],
    `${failures.length} of ${checked} pairs failed`,
  );
  console.log(`contrast: ${checked} pairs checked, ${failures.length} failed`);
});
