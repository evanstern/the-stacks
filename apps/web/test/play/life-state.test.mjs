import assert from "node:assert/strict";
import { test } from "node:test";
import { completions } from "../../app/play/glossary.ts";
import {
  bandsFrom,
  hpWord,
  lifeRows,
  zoneChips,
} from "../../app/play/life-state.ts";

test("hpWord: life state wins, then HP fraction", () => {
  assert.equal(hpWord({ current: 0, max: 9 }, "dead"), "dead");
  assert.equal(hpWord({ current: 0, max: 9 }, "unconscious"), "down");
  assert.equal(hpWord({ current: 1, max: 9 }, "stable"), "stable");
  assert.equal(hpWord({ current: 9, max: 9 }, "conscious"), "unhurt");
  assert.equal(hpWord({ current: 7, max: 9 }, "conscious"), "hurt");
  assert.equal(hpWord({ current: 4, max: 9 }, "conscious"), "bloodied");
});

const spatial = {
  space: null,
  map: {
    zones: [
      { id: "a", name: "Hall", kind: "room", tags: [], hidden: false },
      { id: "b", name: "Cellar", kind: "room", tags: [], hidden: false },
      { id: "c", name: "Vault", kind: "room", tags: [], hidden: true },
    ],
    edges: [
      { from: "a", to: "b", kind: "open", feet: 5 },
      { from: "b", to: "c", kind: "open", feet: 5 },
      { from: "c", to: "d", kind: "open", feet: 5 },
    ],
  },
  placements: { me: "a", x: "a", y: "b", z: "c", w: "d" },
};

test("bandsFrom: same zone engaged, one edge near, two far, else out", () => {
  const b = bandsFrom({ spatial }, "me");
  assert.deepEqual(
    ["x", "y", "z", "w"].map((k) => b.get(k)),
    ["engaged", "near", "far", "out"],
  );
  assert.equal(bandsFrom({ spatial }, null).size, 0);
});

test("zoneChips skips hidden zones", () => {
  assert.deepEqual(
    zoneChips({ spatial }).map((z) => z.id),
    ["a", "b"],
  );
});

test("lifeRows: words, tone and death saves; party first", () => {
  const c = (name, hp, lifeState, rule = "death-saves") => ({
    name,
    hp: { current: hp, max: 9, temp: 0 },
    lifeState,
    zeroHpRule: rule,
    deathSaves: { successes: 1, failures: 2 },
    conditions: [],
  });
  const rows = lifeRows({
    party: [{ combatantId: "p" }],
    engine: {
      combatants: {
        g: c("Goblin", 0, "dead", "dies"),
        p: c("Ana", 0, "unconscious"),
      },
    },
  });
  assert.deepEqual(
    rows.map((r) => [r.name, r.word, r.tone, r.saves]),
    [
      ["Ana", "down", "down", "saves 1/3, fails 2/3"],
      ["Goblin", "dead", "dead", null],
    ],
  );
});

test("completions: @ sorts by band, marks out of reach, keeps all", () => {
  const g = (id, band, hpWord) => ({
    id,
    name: id,
    kind: "monster",
    facts: [],
    band,
    hpWord,
  });
  const out = completions(
    "@",
    [
      g("zed", "engaged", "hurt"),
      g("amy", "out", "unhurt"),
      g("bob", undefined, undefined),
    ],
    { zones: [], entities: [], ways: [] },
  );
  assert.deepEqual(
    out.map((c) => c.label),
    ["zed", "amy", "bob"],
  );
  assert.equal(out[0].note, "hurt");
  assert.equal(out[1].note, "unhurt, out of reach");
  assert.equal(out[2].note, undefined);
});
