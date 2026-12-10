// Fonts gate (spec 142 T035): the serif ships from the app's own origin,
// with its licence, within budget, and is preloaded.
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const appDir = join(root, "app");
const fontDir = join(root, "public/fonts/literata");

function cssFiles(dir) {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...cssFiles(p));
    else if (e.name.endsWith(".css")) out.push(p);
  }
  return out;
}

const fontsCss = readFileSync(join(appDir, "styles/fonts.css"), "utf8");

test("every @font-face src starts with /fonts/", () => {
  const faces = fontsCss.match(/@font-face\s*\{[^}]*\}/g) ?? [];
  assert.ok(faces.length >= 3, "expected regular, italic and semibold faces");
  for (const face of faces) {
    const urls = [...face.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)].map(
      (m) => m[1],
    );
    assert.ok(urls.length > 0, "face has no src url");
    for (const u of urls) assert.ok(u.startsWith("/fonts/"), `src ${u}`);
  }
});

test("no http: or https: URL appears in any CSS under app/", () => {
  for (const f of cssFiles(appDir)) {
    const text = readFileSync(f, "utf8");
    assert.ok(!/https?:/i.test(text), `${f} holds an http(s) URL`);
  }
});

test("OFL.txt sits beside the files", () => {
  assert.ok(statSync(join(fontDir, "OFL.txt")).isFile());
  assert.match(readFileSync(join(fontDir, "OFL.txt"), "utf8"), /1\.1/);
});

test("total serif bytes are at most 200 KB", () => {
  const woff = readdirSync(fontDir).filter((n) => n.endsWith(".woff2"));
  assert.ok(woff.length >= 3);
  const total = woff.reduce((s, n) => s + statSync(join(fontDir, n)).size, 0);
  assert.ok(total <= 200 * 1024, `${total} bytes`);
});

test("every src file exists and root.tsx preloads exactly one /fonts/ file", () => {
  for (const m of fontsCss.matchAll(/url\("(\/fonts\/[^"]+)"\)/g)) {
    assert.ok(statSync(join(root, "public", m[1])).isFile(), m[1]);
  }
  const rootTsx = readFileSync(join(appDir, "root.tsx"), "utf8");
  const preloads = [
    ...rootTsx.matchAll(/rel:\s*"preload"[^}]*href:\s*"(\/fonts\/[^"]+)"/g),
  ];
  assert.equal(preloads.length, 1);
});
