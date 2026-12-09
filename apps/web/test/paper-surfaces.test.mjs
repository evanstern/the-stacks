// Paper surfaces carry no material (spec 142, TASK-0389 T025). Every file that the
// materials contract lists with paper rows only must hold no material class token and
// no --tex- reference. Files that also hold material rows are covered by per-row render
// assertions elsewhere.

import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const CONTRACT = new URL(
  "../../../specs/142-design-system/contracts/materials.md",
  import.meta.url,
);
const WEB = new URL("../", import.meta.url);

const TOKENS = [
  "parchment-fibre",
  "parchment-mottle",
  "stone",
  "stone-chip",
  "end-caps",
];
// Whole class tokens: `stone` must not match `milestone`, `stone-chip` or `--stone`.
const tokenRe = (t) => new RegExp(`(?<![\\w-])${t}(?![\\w-])`);

/** Resolve a path cell entry against the section it sits in. */
function resolve(entry, section) {
  if (entry.startsWith("apps/web/")) return entry.slice("apps/web/".length);
  if (entry.includes("/")) return `app/${entry}`;
  return section === "play" ? `app/play/components/${entry}` : `app/${entry}`;
}

/** Map each source file to the list of materials its rows assign. */
export function contractRows(markdown) {
  const byFile = new Map();
  let section = null;
  for (const line of markdown.split("\n")) {
    if (line.startsWith("### Play stream")) section = "play";
    else if (line.startsWith("### ")) section = "other";
    else if (line.startsWith("## ")) section = null;
    if (!section || !line.startsWith("|")) continue;
    const cells = line.split("|").map((c) => c.trim());
    const [, , fileCell, material] = cells;
    if (
      !fileCell ||
      !material ||
      material === "Material" ||
      /^-+$/.test(material)
    )
      continue;
    const kind = material.startsWith("paper") ? "paper" : "material";
    for (const m of fileCell.matchAll(/`([^`]+)`/g)) {
      const file = resolve(m[1], section);
      if (!/\.(tsx|ts|css)$/.test(file)) continue;
      byFile.set(file, [...(byFile.get(file) ?? []), kind]);
    }
  }
  return byFile;
}

const rows = contractRows(readFileSync(CONTRACT, "utf8"));
const paperOnly = [...rows]
  .filter(([file, kinds]) => kinds.every((k) => k === "paper"))
  .map(([file]) => file)
  // app.css holds the body (page) row; it is not a paper surface.
  .filter((file) => !file.endsWith(".css"))
  .sort();

test("the contract lists paper-only files", () => {
  assert.ok(paperOnly.length >= 15, `found ${paperOnly.length}`);
  assert.ok(paperOnly.includes("app/play/components/roll-row.tsx"));
  assert.ok(!paperOnly.includes("app/play/components/transcript.tsx"));
  assert.ok(!paperOnly.includes("app/routes/ask.tsx"));
});

for (const file of paperOnly) {
  test(`${file} is paper: no material class, no --tex- reference`, () => {
    const url = new URL(file, WEB);
    assert.ok(existsSync(url), `${file} is listed in the contract but missing`);
    const src = readFileSync(url, "utf8");
    for (const t of TOKENS) {
      assert.ok(!tokenRe(t).test(src), `${file} contains the class token ${t}`);
    }
    assert.ok(!src.includes("--tex-"), `${file} references --tex-`);
  });
}
