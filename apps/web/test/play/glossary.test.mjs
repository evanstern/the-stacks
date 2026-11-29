import assert from "node:assert/strict";
import { test } from "node:test";
import {
  completions,
  glossaryOf,
  matchNouns,
  resolverOf,
} from "../../app/play/glossary.ts";

const entry = (name, kind = "monster", id = name.toLowerCase()) => ({
  id,
  name,
  kind,
  facts: [],
});
const targets = {
  zones: [
    { id: "z-hall", name: "Hall" },
    { id: "z-cellar", name: "Cellar" },
  ],
  entities: [{ id: "door", name: "Iron door" }],
  ways: ["Climb the wall"],
};

const proj = (over = {}) => ({
  party: [
    {
      characterId: "ana",
      name: "Ana",
      class: "Cleric",
      level: 1,
      controller: { kind: "player", userId: "u" },
      combatantId: "c-ana",
      combatant: {
        hp: { current: 9, max: 9, temp: 0 },
        lifeState: "conscious",
        deathSaves: { successes: 0, failures: 0 },
        conditions: [],
        ac: 14,
      },
    },
  ],
  engine: {
    combatants: {
      "c-ana": { name: "Ana", conditions: [], lifeState: "conscious" },
      gob: {
        name: "Goblin",
        hp: { current: 3, max: 7, temp: 0 },
        ac: 15,
        conditions: [{ condition: "prone" }],
        lifeState: "unconscious",
      },
    },
  },
  scene: {
    cast: [{ id: "mara", name: "Mara", role: "Innkeeper", appearance: "Tall" }],
  },
  transcript: [],
  scenePresence: {},
  ...over,
});

test("glossaryOf: party facts, monster has no HP or AC", () => {
  const g = glossaryOf(proj());
  const ana = g.find((e) => e.name === "Ana");
  assert.deepEqual(ana.facts, [
    "Cleric 1",
    "HP 9/9",
    "AC 14",
    "Conditions: none",
  ]);
  assert.equal(g.filter((e) => e.name === "Ana").length, 1);
  const gob = g.find((e) => e.name === "Goblin");
  assert.equal(gob.kind, "monster");
  assert.deepEqual(gob.facts, ["Conditions: prone", "down"]);
  assert.ok(!JSON.stringify(gob).match(/HP|AC/));
});

test("glossaryOf: NPC appears only once mentioned or arrived", () => {
  assert.ok(!glossaryOf(proj()).some((e) => e.name === "Mara"));
  const said = proj({
    transcript: [{ kind: "narration", seq: 1, text: "You see Mara." }],
  });
  assert.deepEqual(glossaryOf(said).find((e) => e.name === "Mara").facts, [
    "Innkeeper",
    "Tall",
  ]);
  const arrived = proj({
    scenePresence: { mara: { presence: "present", reason: "arrived", seq: 2 } },
  });
  assert.ok(glossaryOf(arrived).some((e) => e.name === "Mara"));
  const left = proj({
    scenePresence: { mara: { presence: "absent", reason: "left", seq: 2 } },
  });
  assert.ok(!glossaryOf(left).some((e) => e.name === "Mara"));
});

test("matchNouns: case rule for one-word names", () => {
  const g = [entry("Snag")];
  assert.equal(matchNouns("you snag the rope", g).length, 0);
  assert.equal(matchNouns("Snag waves", g).length, 1);
});

test("matchNouns: multi-word names match case-insensitively, whole words, longest first", () => {
  const g = [entry("Goblin"), entry("Goblin lookout")];
  const spans = matchNouns("the goblin lookout and a Goblin", g);
  assert.deepEqual(
    spans.map((s) => [s.entry.name, s.start]),
    [
      ["Goblin lookout", 4],
      ["Goblin", 25],
    ],
  );
  assert.equal(matchNouns("Goblins", [entry("Goblin")]).length, 0);
});

test("completions: verb, target and bare-word lists", () => {
  const g = [
    entry("Ana", "character", "ana"),
    entry("Goblin", "monster", "gob"),
  ];
  const verbs = completions("/att", g, targets).map((c) => c.insert);
  assert.deepEqual(verbs, ["/attack"]);
  assert.ok(completions("/", g, targets).some((c) => c.insert === "/?"));
  assert.deepEqual(
    completions("@g", g, targets).map((c) => [c.insert, c.label]),
    [["@gob", "Goblin"]],
  );
  assert.deepEqual(
    completions("#", g, targets).map((c) => c.insert),
    ["#z-cellar", "#z-hall"],
  );
  assert.deepEqual(
    completions("&ir", g, targets).map((c) => c.insert),
    ["&door"],
  );
  assert.deepEqual(
    completions("go", g, targets).map((c) => c.insert),
    ["Goblin"],
  );
  assert.deepEqual(
    completions("cl", g, targets).map((c) => c.insert),
    ["Climb the wall"],
  );
  assert.deepEqual(completions("", g, targets), []);
});

test("resolverOf: case-insensitive name to actor or zone", () => {
  const r = resolverOf([entry("Goblin", "monster", "gob")], targets.zones);
  assert.deepEqual(r("goblin"), { kind: "actor", id: "gob" });
  assert.deepEqual(r("HALL"), { kind: "zone", id: "z-hall" });
  assert.equal(r("nobody"), null);
});
