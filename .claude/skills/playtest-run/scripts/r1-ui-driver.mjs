#!/usr/bin/env node
// Playwright driver for the browser-only rows of the R1 run-through (INF-111 / TASK-0378).
// Local stack only, DM_FAKE_SCRIPT=r1-intent-reed-camp, fresh session after the rush (act-rush) committed.
//   STACK_HOST=<host> node r1-ui-driver.mjs <creds-file> <port> <sessionId> <outDir> [browser-path]
// Plain-HTTP non-localhost origins lack crypto.randomUUID (secure context only), so the driver marks the origin secure.
// Writes <outDir>/results.json ({row: {status, note}}) and <outDir>/*.png. Never prints a password.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const [credsPath, port, sid, out, exe = "/usr/bin/brave-browser"] = process.argv.slice(2);
if (!sid || !out) { console.error("usage: r1-ui-driver.mjs <creds> <port> <session> <outDir> [browser]"); process.exit(64); }
mkdirSync(out, { recursive: true });
const require = createRequire(process.env.PLAYWRIGHT_CORE ?? "/opt/playwright/");
const { chromium } = require("playwright-core");
const creds = JSON.parse(readFileSync(credsPath, "utf8"));
const base = `http://${process.env.STACK_HOST ?? "localhost"}:${port}`;
const results = {};
const rec = (row, ok, note) => { results[row] = { status: ok === null ? "not-reached" : ok ? "pass" : "fail", note }; console.log(`${results[row].status.toUpperCase()} ${row}: ${note}`); };

const b = await chromium.launch({ executablePath: exe, headless: true, args: ["--no-sandbox", `--unsafely-treat-insecure-origin-as-secure=${base}`] });
const p = await (await b.newContext({ viewport: { width: 1280, height: 1000 } })).newPage();
await p.goto(`${base}/`);
await p.fill("#username", creds.operator.username);
await p.fill("#password", creds.operator.password);
await p.locator('form button[type="submit"]').first().click();
await p.locator("#username").waitFor({ state: "detached", timeout: 15000 });
await p.goto(`${base}/play/${sid}`);
await p.getByLabel("Turn banner").waitFor({ timeout: 20000 });
const msg = p.getByRole("textbox", { name: "Message" });
const shot = (n) => p.screenshot({ path: `${out}/${n}.png` });
const pill = async () => (await p.getByLabel("Intent preview").innerText()).replace(/\s+/g, " ").trim();
const pips = async () => (await p.getByLabel("Turn banner").getByRole("img").evaluateAll((e) => e.map((x) => x.getAttribute("aria-label")))).join(", ");
const send = async (t) => { await msg.fill(t); await p.waitForTimeout(300); await p.getByRole("button", { name: "Send", exact: true }).click(); await p.waitForTimeout(3500); };
const ledgerText = async () => await p.locator("body").innerText();

if (process.env.R1_SCENARIO === "b") {
// Scenario B (R1_SCENARIO=b, DM_FAKE_SCRIPT=r1-last-stand, seed greyhollow-ford-last-stand, rush committed):
// Tamsin attacks and ends her turn; the scripted companions and the bugbear drop her. Life state must show as a word with a tone.
await send("/attack @bugbear with Longsword");
await send("/end");
let life = [];
for (let i = 0; i < 20 && !life.some((l) => /Tamsin Vale: (unconscious|dying|dead|stable)/i.test(l)); i++) {
  await p.waitForTimeout(1500);
  life = (await p.locator("body").innerText()).split("\n").filter((l) => /: (unhurt|bloodied|wounded|unconscious|dying|stable|dead)/i.test(l));
}
const toneOf = await p.locator("[data-tone]").evaluateAll((e) => e.map((x) => `${x.textContent.trim()}=>${x.getAttribute("data-tone")}`));
await shot("life-state-b");
const down = life.find((l) => /Tamsin Vale: (unconscious|dying|dead|stable)/i.test(l));
rec("R1A-life-state", !!down && toneOf.some((t) => /Tamsin/.test(t) && !/=>ok$/.test(t)), `roster: ${life.join("; ")}; tones: ${toneOf.join("; ")}`);
} else {
// R1A-pills: each verb renders a pill.
const pillStates = {};
for (const t of ["/attack @goblin-2 with Longsword", "/move #camp-post", "/cast guiding-bolt @goblin-2", "/end"]) {
  await msg.fill(t); await p.waitForTimeout(400);
  pillStates[t] = await pill();
  await shot(`pill-${t.split(" ")[0].slice(1)}`);
}
console.log(pillStates);
const okPill = Object.values(pillStates).every((s) => s !== "" && !/needs more|not recognised/i.test(s));
rec("R1A-pills", okPill, JSON.stringify(pillStates));

// R1A-at-targets
await msg.fill("@"); await p.waitForTimeout(500);
const list = (await p.getByRole("listbox", { name: "Suggestions" }).innerText().catch(() => "")).split("\n").filter(Boolean);
await shot("at-list");
rec("R1A-at-targets", list.length > 0 && list.some((l) => /unhurt|bloodied|wounded|hurt/i.test(l)), `entries: ${list.join(" / ")}`);
await msg.fill("");

// R1A-zone-chip: draft only, ledger unchanged
const seqBefore = (await ledgerText()).length;
const chip = p.locator("[data-zone]").first();
const nChips = await p.locator("[data-zone]").count();
if (nChips > 0) {
  const zid = await chip.getAttribute("data-zone");
  await chip.click(); await p.waitForTimeout(600);
  const drafted = await msg.inputValue();
  await shot("zone-chip");
  const after = (await ledgerText()).length;
  rec("R1A-zone-chip", drafted.startsWith("/move") && Math.abs(after - seqBefore) < 40, `chip ${zid} drafted "${drafted}", pill "${await pill()}", page text delta ${after - seqBefore} chars`);
} else rec("R1A-zone-chip", false, "no zone chips rendered");
await msg.fill("");

// R1A-pips-bar: attack drains Action; move drains Bonus? (move uses movement, so only action pip)
const pre = await pips(); await shot("pips-before");
await send("/attack @goblin-2 with Longsword");
const post = await pips(); await shot("pips-after-attack");
rec("R1A-pips-bar", /Action used/.test(post) && /Action available/.test(pre), `before: ${pre}; after attack: ${post}`);

// R1A-offturn-refusal: end turn, then try an attack off turn; speech still posts
await send("/end");
await send("/attack @goblin-2 with Longsword");
const txt = await ledgerText(); await shot("offturn-refusal");
const refused = txt.includes("It is not your turn.");
await send("Hold the line!");
const spoke = (await ledgerText()).includes("Hold the line!");
await shot("offturn-speech");
rec("R1A-offturn-refusal", refused && spoke, `refusal text shown: ${refused}; speech posted: ${spoke}`);

rec("R1A-roll-request", null, "no scripted roll request to Tamsin in r1-intent-reed-camp; needs real model or a script that asks (solo-only non-owner refusal is SOLO-NA)");
const lt = await p.locator("body").innerText();
const life = lt.split("\n").filter((l) => /: (unhurt|bloodied|unconscious|dying|stable|dead)/i.test(l));
const tones = await p.locator("[data-tone]").evaluateAll((e) => e.map((x) => x.getAttribute("data-tone")));
await shot("life-state");
rec("R1A-life-state", life.length > 0 ? null : false, `words shown: ${life.join("; ")}; tones: ${tones.join(",")}. Only 'unhurt' reachable here; drop state is Scenario B (last-stand script)`);

}
writeFileSync(`${out}/results.json`, JSON.stringify(results, null, 2));
await b.close();
