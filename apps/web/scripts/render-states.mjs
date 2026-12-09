// Gate 4: states and gaps (spec 142, contracts/texture-gates.md).
// Run on a worktree stack: pnpm env:up, create the operator, then
//   OPERATOR_PASSWORD=<test value> [STATES_URL=http://127.0.0.1:<port>] \
//     pnpm --filter @the-stacks/web design:states
// The operator account is the project's own `create-operator` CLI result on the
// worktree stack. The script never stores or prints the password.
// Writes shots under docs/design/design-system/build/states/ and states.json.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { decodePng, regionStats } from "./texture-image.mjs";
import { PATHS } from "./texture-source.mjs";

const BUILD = fileURLToPath(PATHS.buildDir);
const SHOTS = `${BUILD}states/`;
mkdirSync(SHOTS, { recursive: true });

const env = readFileSync(
  fileURLToPath(new URL("../../../.env", import.meta.url)),
  "utf8",
);
const BASE =
  process.env.STATES_URL ??
  `http://127.0.0.1:${/^APP_PORT=(\d+)/m.exec(env)?.[1]}`;
const ORIGIN = new URL(BASE).origin;
const PASSWORD = process.env.OPERATOR_PASSWORD;
const USERNAME = process.env.OPERATOR_USERNAME ?? "operator";
if (!PASSWORD) {
  console.error("Set OPERATOR_PASSWORD to the worktree stack's operator.");
  process.exit(2);
}

// turn-mode-combat has the party and the turn order; free-mode-action has DM narration (serif).
const FIXTURES = ["turn-mode-combat", "free-mode-action"];
const MIN_GAP = 10;

const PAGES = [
  { slug: "design", path: "/design", full: true },
  ...FIXTURES.map((f) => ({
    slug: `fixture-${f}`,
    path: `/play/fixtures/${f}`,
    full: false,
  })),
  { slug: "ask", path: "/ask", full: true },
  { slug: "books", path: "/books", full: true },
];
const VIEWPORTS = [
  { w: 1280, h: 900 },
  { w: 390, h: 844 },
];
const THEMES = ["light", "dark"];

// Runs in the page: material elements, their grounds, the gaps, the stone check.
function inspect({ minGap }) {
  const probe = (token) => {
    const el = document.createElement("div");
    el.style.cssText = `background-color:var(${token});position:absolute;width:1px;height:1px`;
    document.body.append(el);
    const v = getComputedStyle(el).backgroundColor;
    el.remove();
    return v;
  };
  const tokens = { parchment: probe("--parchment"), stone: probe("--stone") };
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const els = [
    ...document.querySelectorAll(
      ".parchment-fibre, .parchment-mottle, .stone, .stone-chip",
    ),
  ].filter(visible);
  const kindOf = (el) =>
    el.classList.contains("stone-chip")
      ? "stone-chip"
      : el.classList.contains("stone")
        ? "stone"
        : el.classList.contains("parchment-mottle")
          ? "parchment-mottle"
          : "parchment-fibre";
  const blocks = els.map((el) => {
    const cs = getComputedStyle(el);
    const kind = kindOf(el);
    const chip = kind === "stone-chip";
    const ground = kind === "stone" ? tokens.stone : tokens.parchment;
    const r = el.getBoundingClientRect();
    return {
      kind,
      text: (el.textContent ?? "").trim().slice(0, 40),
      backgroundColor: cs.backgroundColor,
      groundToken: kind === "stone" ? "--stone" : "--parchment",
      groundColor: chip ? tokens.stone : ground,
      backgroundImage:
        cs.backgroundImage.length > 80
          ? `${cs.backgroundImage.slice(0, 77)}...`
          : cs.backgroundImage,
      textured: cs.backgroundImage !== "none",
      groundOk: cs.backgroundColor === (chip ? tokens.stone : ground),
      textureOk: chip ? true : cs.backgroundImage !== "none",
      rect: { x: r.x, y: r.y + scrollY, w: r.width, h: r.height },
    };
  });
  // Gaps: consecutive non-chip material elements in document order, not nested,
  // stacked vertically and overlapping horizontally, with at most 60px between.
  const solid = els.filter((e) => !e.classList.contains("stone-chip"));
  const gaps = [];
  for (let i = 0; i + 1 < solid.length; i++) {
    const a = solid[i];
    const b = solid[i + 1];
    if (a.contains(b) || b.contains(a)) continue;
    const ra = a.getBoundingClientRect();
    const rb = b.getBoundingClientRect();
    const overlap = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left);
    const gap = rb.top - ra.bottom;
    if (overlap <= 0 || gap < -1 || gap > 60) continue;
    gaps.push({
      a: `${kindOf(a)}: ${(a.textContent ?? "").trim().slice(0, 24)}`,
      b: `${kindOf(b)}: ${(b.textContent ?? "").trim().slice(0, 24)}`,
      gap: Math.round(gap * 100) / 100,
      ok: gap >= minGap,
    });
  }
  const stoneInView = [...document.querySelectorAll(".stone")].filter((el) => {
    const r = el.getBoundingClientRect();
    return (
      r.width > 0 &&
      r.height > 0 &&
      r.bottom > 0 &&
      r.top < innerHeight &&
      r.right > 0 &&
      r.left < innerWidth
    );
  }).length;
  const main = document.querySelector("main")?.getBoundingClientRect();
  return {
    tokens,
    blocks,
    gaps,
    stoneInView,
    bodyBackgroundImage: getComputedStyle(document.body).backgroundImage.slice(
      0,
      60,
    ),
    main: main ? { x: main.x, y: main.y, w: main.width, h: main.height } : null,
    literataFacesLoaded: [...document.fonts].filter(
      (f) => f.family.replace(/"/g, "") === "Literata" && f.status === "loaded",
    ).length,
    fontFamilySerif: getComputedStyle(document.documentElement)
      .getPropertyValue("--font-serif")
      .trim(),
    scrollHeight: document.documentElement.scrollHeight,
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  };
}

// Sample a 200x200 CSS px region of the main area that holds no block. Shoot with
// every descendant of body hidden so only the page texture paints, then measure.
async function pageRegion(page, info, vp, dpr) {
  const m = info.main ?? { x: 0, y: 0, w: vp.w, h: vp.h };
  const free = (x, y) =>
    !info.blocks.some(
      (b) =>
        b.kind !== "stone-chip" &&
        x < b.rect.x + b.rect.w &&
        x + 200 > b.rect.x &&
        y < b.rect.y + b.rect.h &&
        y + 200 > b.rect.y,
    );
  let spot = null;
  const maxY = Math.min(info.scrollHeight, vp.h * 3) - 200;
  for (let y = Math.max(0, m.y); y <= maxY && !spot; y += 40) {
    for (let x = m.x; x + 200 <= m.x + m.w + 0.5 && !spot; x += 40) {
      if (free(x, y)) spot = { x, y, freeOfBlocks: true };
    }
  }
  if (!spot) spot = { x: m.x, y: Math.max(0, m.y), freeOfBlocks: false };
  await page.addStyleTag({
    content: "body * { visibility: hidden !important }",
  });
  await page.evaluate(() => window.scrollTo(0, 0));
  const buf = await page.screenshot({
    clip: { x: spot.x, y: spot.y, width: 200, height: 200 },
  });
  const img = decodePng(buf);
  const stats = regionStats(img, 0, 0, img.w, img.h);
  return {
    x: spot.x,
    y: spot.y,
    w: 200,
    h: 200,
    freeOfBlocks: spot.freeOfBlocks,
    std: stats.std,
    p50: stats.p50,
    dpr,
  };
}

const browser = await chromium.launch();
const states = {
  generatedAt: new Date().toISOString(),
  origin: ORIGIN,
  engine: `chromium ${browser.version()}`,
  fixtures: FIXTURES,
  minGapRequired: MIN_GAP,
  shots: [],
};
const crossOrigin = [];
const fontRequests = [];

for (const theme of THEMES) {
  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext({
      viewport: { width: vp.w, height: vp.h },
      deviceScaleFactor: 1,
      colorScheme: theme,
    });
    const login = await ctx.request.post(`${BASE}/auth/sign-in`, {
      data: { username: USERNAME, password: PASSWORD },
    });
    if (!login.ok()) throw new Error(`sign-in failed: ${login.status()}`);
    await ctx.addCookies([{ name: "stacks-theme", value: theme, url: BASE }]);
    const jobs = [...PAGES];
    if (theme === "light" && vp.w === 1280) {
      jobs.push({
        slug: "design-wide",
        path: "/design",
        full: true,
        wide: true,
      });
    }
    for (const job of jobs) {
      const size = job.wide
        ? { width: 2560, height: 1440 }
        : { width: vp.w, height: vp.h };
      const page = await ctx.newPage();
      await page.setViewportSize(size);
      page.on("request", (req) => {
        const url = req.url();
        if (url.startsWith("data:") || url.startsWith("blob:")) return;
        if (/\.woff2?($|\?)/.test(url))
          fontRequests.push(new URL(url).pathname);
        if (new URL(url).origin !== ORIGIN)
          crossOrigin.push({ page: job.slug, url });
      });
      await page.goto(`${BASE}${job.path}`, { waitUntil: "networkidle" });
      if (job.slug === "design" || job.slug.startsWith("fixture")) {
        await page.waitForSelector(".parchment-fibre, .stone", {
          state: "attached",
          timeout: 20000,
        });
      }
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(500);
      const w = job.wide ? 2560 : vp.w;
      const name = `${job.slug}-${w}-${theme}.png`;
      await page.screenshot({ path: `${SHOTS}${name}`, fullPage: job.full });
      const info = await page.evaluate(inspect, { minGap: MIN_GAP });
      const entry = {
        shot: `states/${name}`,
        page: job.path,
        viewport: `${w}x${size.height}`,
        theme,
        literataFacesLoaded: info.literataFacesLoaded,
        fontFamilySerif: info.fontFamilySerif,
        horizontalOverflow: info.scrollWidth > info.clientWidth,
        bodyBackgroundImage: info.bodyBackgroundImage,
        blocks: info.blocks.map(({ rect, ...b }) => b),
        gaps: info.gaps,
        stoneInView: info.stoneInView,
      };
      if (!job.slug.startsWith("fixture") || vp.w === 1280) {
        entry.pageRegion = await pageRegion(page, info, size, 1);
      }
      states.shots.push(entry);
      await page.close();
    }
    await ctx.close();
  }
}
await browser.close();

const allBlocks = states.shots.flatMap((s) => s.blocks);
const allGaps = states.shots.flatMap((s) => s.gaps);
const fixture390 = states.shots.filter(
  (s) => s.page.startsWith("/play/fixtures/") && s.viewport.startsWith("390x"),
);
states.crossOrigin = { count: crossOrigin.length, requests: crossOrigin };
states.summary = {
  shots: states.shots.length,
  minGapPx: allGaps.length ? Math.min(...allGaps.map((g) => g.gap)) : null,
  gapCount: allGaps.length,
  gapsBelowMin: allGaps.filter((g) => !g.ok).length,
  materialBlocks: allBlocks.length,
  blocksMissingGround: allBlocks.filter((b) => !b.groundOk).length,
  blocksMissingTexture: allBlocks.filter((b) => !b.textureOk).length,
  pageRegionMinStd: Math.min(
    ...states.shots.filter((s) => s.pageRegion).map((s) => s.pageRegion.std),
  ),
  stoneInViewAt390OnFixture: fixture390.map((s) => ({
    theme: s.theme,
    count: s.stoneInView,
  })),
  // Pages that set serif text must have loaded a Literata face from the app's own origin.
  // /design and the narration fixture (free-mode-action) set serif text.
  literataLoadedOnSerifPages: states.shots
    .filter((s) => s.page === "/design" || s.page.endsWith("/free-mode-action"))
    .every((s) => s.literataFacesLoaded > 0),
  fontRequests: [...new Set(fontRequests)],
  horizontalOverflowShots: states.shots
    .filter((s) => s.horizontalOverflow)
    .map((s) => s.shot),
  crossOriginCount: crossOrigin.length,
};
const ok =
  states.summary.gapsBelowMin === 0 &&
  states.summary.blocksMissingGround === 0 &&
  states.summary.blocksMissingTexture === 0 &&
  states.summary.pageRegionMinStd > 0.5 &&
  states.summary.stoneInViewAt390OnFixture.every((s) => s.count >= 1) &&
  states.summary.crossOriginCount === 0 &&
  states.summary.literataLoadedOnSerifPages;
states.pass = ok;
writeFileSync(`${BUILD}states.json`, `${JSON.stringify(states, null, 2)}\n`);
console.log(JSON.stringify(states.summary, null, 2));
process.exit(ok ? 0 : 1);
