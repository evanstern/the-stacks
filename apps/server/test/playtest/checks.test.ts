import { readFileSync } from "node:fs";
import { toText } from "@the-stacks/intent";
import type { StoredEvent } from "@the-stacks/session-model";
import { describe, expect, it } from "vitest";
import {
  collectFacts,
  type NarrationFacts,
  renderDiceLines,
} from "../../src/dm/facts.js";
import { loadSeed } from "../../src/dm/seed/load.js";
import {
  type CheckId,
  expectedDiceLines,
  runChecks,
  splitNarration,
} from "../../src/playtest/auditor/checks.js";
import { narrationCuts, segment } from "../../src/playtest/auditor/segments.js";
import { loadClean, loadDoctored } from "./helpers.js";

/** [segment index, check id, row seq] — the doctored fixture README. */
const PLANTED: [number, CheckId, number][] = [
  [0, "dice-language", 10],
  [1, "roll-reasons", 15],
  [1, "prose-digits", 18],
  [2, "dice-lines", 26],
  [4, "life-states", 50],
  [6, "hidden-info", 72],
];

function run(d: ReturnType<typeof loadDoctored>) {
  const segs = segment(d.transcript, d.ledger);
  return segs.map((seg) =>
    runChecks(seg, { transcript: d.transcript, seed: d.seed }),
  );
}

describe("segments", () => {
  it("closes a segment at each DM narration", () => {
    const d = loadClean();
    const segs = segment(d.transcript, d.ledger);
    expect(segs.map((s) => s.narrationSeq)).toEqual([
      10, 18, 26, 45, 50, 61, 72, 83,
    ]);
    expect(segs[0]?.fromSeq).toBe(1);
    expect(segs[1]?.fromSeq).toBe(11);
  });

  it("drops a tail without talk and keeps one with talk", () => {
    const d = loadClean();
    const base = d.transcript.filter((r) => r.seq <= 83);
    const extra = (type: string, seq: number) => ({
      ...(base[0] as (typeof base)[number]),
      seq,
      type,
      actor: "ai:companion:odo",
      payload: { text: "hi", channel: "ic", characterId: "odo" },
    });
    expect(
      segment([...base, extra("journal.entry.added", 84)], d.ledger),
    ).toHaveLength(8);
    const withTalk = segment([...base, extra("talk", 84)], d.ledger);
    expect(withTalk).toHaveLength(9);
    expect(withTalk[8]?.narrationSeq).toBeNull();
  });

  it("yields no segments without a scene.changed row", () => {
    const d = loadClean();
    expect(
      segment(
        d.transcript.filter((r) => r.type !== "scene.changed"),
        d.ledger,
      ),
    ).toEqual([]);
  });
});

describe("code checks", () => {
  it("pass on every segment of the clean run", () => {
    for (const results of run(loadClean())) {
      for (const r of results) expect(r.pass, r.id).toBe(true);
    }
  });

  it("fail each planted problem with the right kind and seqs, and nothing else", () => {
    const results = run(loadDoctored());
    const got: [number, string, number[], string][] = [];
    results.forEach((rs, i) => {
      for (const r of rs) {
        for (const f of r.findings) got.push([i, r.id, f.seqs, f.kind]);
      }
    });
    const byKey = (a: [number, string, number], b: [number, string, number]) =>
      a[0] - b[0] || a[2] - b[2];
    expect(
      got
        .map(([i, id, seqs]): [number, string, number] => [
          i,
          id,
          seqs[0] as number,
        ])
        .sort(byKey),
    ).toEqual([...PLANTED].sort(byKey));
    const kinds = Object.fromEntries(got.map(([, id, , kind]) => [id, kind]));
    expect(kinds).toEqual({
      "dice-language": "invented-mechanics",
      "roll-reasons": "roll-without-reason",
      "prose-digits": "ledger-contradiction",
      "dice-lines": "ledger-contradiction",
      "life-states": "ledger-contradiction",
      "hidden-info": "hidden-info-leak",
    });
  });

  describe("life-states attribution (TASK-0357)", () => {
    function lifeFindings(extra: string) {
      const d = loadClean();
      const row = d.transcript.find((r) => r.seq === 72);
      if (!row) throw new Error("seq 72 missing");
      (row.payload as { text: string }).text += ` ${extra}`;
      return run(d)
        .flat()
        .filter((r) => r.id === "life-states")
        .flatMap((r) => r.findings);
    }

    // Prose from session 6031b671, seq 266, 277 and 292: "dies" is figurative.
    it.each([
      "Wenna's counting dies entirely, her hand pressed hard against her mouth as the Goblin lookout rises once more.",
      "The Goblin lookout creeps toward the fallen, and the plan dies unspoken, abandoned before it starts.",
      "The Goblin lookout edges forward again, and the stroke dies unmade, the blade lowering.",
    ])("passes a figurative death word: %s", (sentence) => {
      expect(lifeFindings(sentence)).toEqual([]);
    });

    it("still flags a direct death claim about an actor the ledger keeps alive", () => {
      const found = lifeFindings("\nSnag dies.");
      expect(found.map((f) => f.kind)).toEqual(["ledger-contradiction"]);
    });
  });

  describe("hidden-info and secret trackers", () => {
    function hiddenFindings(extra: string) {
      const d = loadClean();
      const row = d.transcript.find((r) => r.seq === 72);
      if (!row) throw new Error("seq 72 missing");
      (row.payload as { text: string }).text += ` ${extra}`;
      return run(d)
        .flat()
        .filter((r) => r.id === "hidden-info")
        .flatMap((r) => r.findings);
    }

    it("passes a sentence that tells a tracker's outcome without its state", () => {
      expect(
        hiddenFindings(
          "Full dark falls on the ford, and the reed-camp is alerted.",
        ),
      ).toEqual([]);
    });

    it.each([
      "Full dark falls on the ford: 3 of 4 segments filled.",
      "The reed-camp is alerted, two of three.",
      "The dusk clock is nearly full.",
      "The tracker for full dark falls on the ford is at 2/4.",
    ])("flags tracker state: %s", (sentence) => {
      const found = hiddenFindings(sentence);
      expect(found).toHaveLength(1);
      expect(found[0]?.kind).toBe("hidden-info-leak");
    });
  });

  describe("speech knowledge (spec 112 D8)", () => {
    const fx = JSON.parse(
      readFileSync(
        new URL("../dm/fixtures/r1-spine-0106e608.json", import.meta.url),
        "utf8",
      ),
    ) as { correctedSeq21: string; rows: StoredEvent[] };
    const speechFindings = (text?: string) => {
      const rows = fx.rows
        .filter((r) => r.seq <= 22)
        .map((r) =>
          text && r.seq === 21
            ? ({
                ...r,
                payload: { ...(r.payload as object), text },
              } as StoredEvent)
            : r,
        );
      const seed = loadSeed("greyhollow-ford");
      return segment(rows, [])
        .flatMap((seg) => runChecks(seg, { transcript: rows, seed }))
        .filter((r) => r.id === "hidden-info")
        .flatMap((r) => r.findings);
    };

    it("fails the original seq 21 and names Snag, not Pell", () => {
      const found = speechFindings();
      expect(found.some((f) => f.seqs.includes(21))).toBe(true);
      const text = found.map((f) => f.detail).join("\n");
      expect(text).toContain("Snag");
      expect(text).not.toContain("Pell");
    });

    it("passes the corrected seq 21", () => {
      expect(speechFindings(fx.correctedSeq21)).toEqual([]);
    });
  });

  it("passes the DM runtime's factual summary, with a recorded death", () => {
    const d = loadClean();
    const segs = segment(d.transcript, d.ledger);
    const seg = segs[5]; // narration 61: Tamsin's strike
    if (!seg) throw new Error("segment 5 missing");
    // Record a death for the struck goblin in the ledger.
    const death = {
      kind: "change" as const,
      seq: 60,
      actor: "ai:dm",
      visibility: "public",
      reason: "The goblin dies.",
      type: "life-state.changed",
      subject: "goblin-2",
      before: "alive",
      after: "dead",
      batchId: "id-x",
      index: 9,
      actionId: "act-strike",
    };
    seg.ledger = [...seg.ledger, death];
    const nameOf = (id: string | null) =>
      id === "tamsin"
        ? "Tamsin Vale"
        : id === "goblin-2"
          ? "Goblin with a pot-helm"
          : String(id);
    const rows = seg.ledger.filter((l) => l.actionId === "act-strike");
    const facts = {
      trigger: "action",
      actions: [
        {
          actionId: "act-strike",
          characterName: "Tamsin Vale",
          text: "",
          outcome: "applied",
          refusalCode: null,
          ...collectFacts(rows, nameOf, new Map([[57, "slashing"]])),
        },
      ],
      npcTurn: null,
      director: { pacing: {}, goalNote: "", sceneEnded: false },
      modeChange: null,
      presentNpcs: [],
      rulings: [],
      clarify: [],
      party: [
        { characterId: "tamsin", name: "Tamsin Vale", controller: "human" },
      ],
      events: [],
      setting: { locationName: "Greyhollow Ford", openingFraming: "" },
    } as unknown as NarrationFacts;
    const prose = "Goblin with a pot-helm falls to the stroke.";
    const text = `${prose}\n\n${renderDiceLines(facts).join("\n")}`;
    const narration = seg.rows.find((r) => r.seq === 61);
    if (!narration) throw new Error("narration missing");
    (narration.payload as { text: string }).text = text;
    for (const r of runChecks(seg, {
      transcript: d.transcript,
      seed: d.seed,
    })) {
      expect(r.pass, `${r.id}: ${JSON.stringify(r.findings)}`).toBe(true);
    }
  });
});

const REAL_10 = {
  "provider-playtest":
    "The amber light finds Greyhollow Ford gone quiet in the wrong way — no bell, no ferry-keeper's call across the water, only the river shouldering past its banks and not one bird in the reeds. The ferry sits chained at its post. The ferry-house door stands open on nothing.\n\nInside, a rope hangs cut a yard off the floor, and the strongbox lies pried and empty on its side. Small clawed tracks cross the dust — not toward the water, but downriver, along the causeway, away from the crossing you meant to take.\n\nAbove, the loft boards creak once, then hold still, as if something up there is holding its breath to match yours.",
  "provider-playtest-failed-2":
    "The ford announces itself before you see it — water shouldering over stone, loud enough to swallow footsteps. The ferry sits chained to its post, patient and useless. The ferry-house door hangs open on one hinge, and inside, the bell-rope lies cut on the floorboards, the strongbox pried and empty beside it. No birds. No bell. Amber light slants through the gaps in the wall, catching small clawed tracks pressed into the dust — not toward the far bank, but south, along the causoway, downriver.\n\nOverhead, something shifts. A single creak, deliberate, like weight settled and then stilled, waiting to see if you noticed.",
};

describe("dice-lines false positive (multi-paragraph prose)", () => {
  it.each(Object.entries(REAL_10))(
    "counts no dice lines in real scene-start narration (%s)",
    (_run, text) => {
      const { prose, diceLines } = splitNarration(text);
      expect(diceLines).toEqual([]);
      expect(prose).toBe(text);
      const d = loadClean();
      const row = d.transcript.find((r) => r.seq === 10);
      if (!row) throw new Error("seq 10 missing");
      (row.payload as { text: string }).text = text;
      const results = run(d).flat();
      expect(
        results.filter((r) => r.id === "dice-lines").flatMap((r) => r.findings),
      ).toEqual([]);
    },
  );

  it("still counts a trailing block of rendered dice lines", () => {
    const text =
      "One.\n\nTwo.\n\nTamsin Vale — Strike: 1d20+5 → 12+5 = 17 vs AC 13: Hit\nGoblin takes 6 slashing (7→1 HP)";
    const { prose, diceLines } = splitNarration(text);
    expect(prose).toBe("One.\n\nTwo.");
    expect(diceLines).toHaveLength(2);
  });

  it("treats a trailing prose block without arrows as prose", () => {
    const { diceLines } = splitNarration("One.\n\nTwo — a yard off.");
    expect(diceLines).toEqual([]);
  });
});

describe("splitNarration: row forms and the State line (spec 098 D8)", () => {
  const rows: [string, string][] = [
    ["life-state", "Snag: conscious → dead"],
    ["condition applied", "Snag: prone applied"],
    ["condition removed", "Snag: prone removed"],
    ["death saves", "Ana death saves: 1 success, 2 failures"],
    ["spell slot", "Ana spends a level 2 spell slot"],
    ["assist", "Odo helps Ana (ability check)"],
    ["hp", "Snag takes 3 fire (9→6 HP)"],
  ];
  for (const [name, line] of rows) {
    it(`accepts a ${name} row before a State line`, () => {
      const { prose, diceLines } = splitNarration(
        `Prose.\n\n${line}\nState: Anyone may act.`,
      );
      expect(prose).toBe("Prose.");
      expect(diceLines).toEqual([line]);
    });
  }
  it("accepts a refusal row and drops it from the compared lines", () => {
    const { diceLines } = splitNarration(
      "Prose.\n\nAna: refused, it is not that character's turn (NOT_YOUR_TURN)\nState: Ana's action did not happen. It is Odo's turn.",
    );
    expect(diceLines).toEqual([]);
  });
  it("accepts a State line alone as the code block", () => {
    const { prose, diceLines } = splitNarration(
      "Prose.\n\nState: Anyone may act.",
    );
    expect(prose).toBe("Prose.");
    expect(diceLines).toEqual([]);
  });
  it("leaves a prose paragraph that merely mentions state as prose", () => {
    const t = "One.\n\nThe state of the ford is poor.";
    expect(splitNarration(t).prose).toBe(t);
  });
});

describe("splitNarration: Deed rows (spec 111)", () => {
  it("accepts a Deed row and drops it from the compared lines", () => {
    const { prose, diceLines } = splitNarration(
      "Prose.\n\nDeed: Ana: /search #ferry-house\nAna: 1d20 → 14 = 14\nState: Anyone may act.",
    );
    expect(prose).toBe("Prose.");
    expect(diceLines).toEqual(["Ana: 1d20 → 14 = 14"]);
  });
});

describe("deeds-narrated (spec 111)", () => {
  const intent = (id: string, kind: string, targets: unknown[] = []) => ({
    id,
    kind,
    actor: { kind: "pc", id: "ana" },
    targets,
    params: {},
    source: "composer",
    commit: "confirmed",
  });
  const mk = (seq: number, type: string, actor: string, payload: object) =>
    ({
      sessionId: "s",
      seq,
      actor,
      type,
      payload,
      payloadVersion: 1,
      visibility: "public",
      ts: "2026-11-14T00:00:00.000Z",
    }) as unknown as StoredEvent;
  const carrier = (seq: number, i: ReturnType<typeof intent>) =>
    mk(seq, "intent.recorded", "pc:ana", {
      intent: i,
      outcome: "settled",
      batchId: `b${seq}`,
      request: null,
      answers: null,
      stopped: null,
    });
  const scene = mk(1, "scene.changed", "system", {});
  const search = carrier(2, intent("i1", "search"));
  const move = carrier(4, intent("i2", "move"));
  const narr = (seq: number, text: string) =>
    mk(seq, "narration", "ai:dm", { text });
  const findings = (rows: StoredEvent[]) =>
    segment(rows, []).flatMap((seg) =>
      runChecks(seg, { transcript: rows, seed: null }).flatMap((r) =>
        r.id === "deeds-narrated" ? r.findings : [],
      ),
    );
  const sText = toText(intent("i1", "search") as never);
  const mText = toText(intent("i2", "move") as never);

  it("fails the test-drive shape with one finding citing the move carrier", () => {
    const f = findings([
      scene,
      search,
      narr(3, `Prose.\n\nDeed: Ana: ${sText}`),
      move,
      narr(5, "Prose only."),
    ]);
    expect(f).toHaveLength(1);
    expect(f[0]?.seqs).toEqual([4]);
    expect(f[0]?.kind).toBe("unnarrated-deed");
  });

  it("passes when each narration tells its deed", () => {
    expect(
      findings([
        scene,
        search,
        narr(3, `Prose.\n\nDeed: Ana: ${sText}`),
        move,
        narr(5, `Prose.\n\nDeed: Ana: ${mText}`),
      ]),
    ).toEqual([]);
  });

  it("fails a deed in a tail with no narration", () => {
    const f = findings([
      scene,
      search,
      narr(3, `P.\n\nDeed: Ana: ${sText}`),
      move,
    ]);
    expect(f.map((x) => x.seqs)).toEqual([[4]]);
  });
});

describe("cut-aware segments (spec 115)", () => {
  const mk = (seq: number, type: string, actor: string, payload: object) =>
    ({
      sessionId: "s",
      seq,
      actor,
      type,
      payload,
      payloadVersion: 1,
      visibility: "public",
      ts: "2026-11-14T00:00:00.000Z",
    }) as unknown as StoredEvent;
  const intent = {
    id: "i1",
    kind: "attack",
    actor: { kind: "pc", id: "ana" },
    targets: [],
    params: {},
    source: "composer",
    commit: "confirmed",
  };
  const roll = (seq: number, actionId: string | null, batchId: string) =>
    ({
      kind: "roll",
      seq,
      actor: "ai:dm",
      visibility: "public",
      reason: "swing",
      batchId,
      index: 0,
      actionId,
      roll: {
        type: "dice.rolled",
        v: 1,
        reason: "swing",
        expression: "1d20",
        mode: "normal",
        purpose: "attack",
        critical: false,
        combatantId: "ana",
        terms: [
          {
            kind: "dice",
            sign: 1,
            count: 1,
            sides: 20,
            keep: null,
            faces: [9],
            kept: [true],
            subtotal: 9,
          },
        ],
        total: 9,
        natural: 9,
      },
    }) as never;
  // 2: the NPC's roll; 3: the player's /attack posted mid-narration; 4: its roll.
  // Narration 5 is in flight over facts through 2; narration 6 reads through 4.
  const carrierRow = mk(3, "intent.recorded", "pc:ana", {
    intent,
    outcome: "settled",
    batchId: "b3",
    request: null,
    answers: null,
    stopped: null,
  });
  const ledger = [roll(2, null, "b2"), roll(4, "a1", "b3")];
  const transcript = (aText: string, bText: string) => [
    mk(1, "scene.changed", "system", {}),
    mk(2, "dice.rolled", "ai:dm", {}),
    carrierRow,
    mk(4, "dice.rolled", "ai:dm", {}),
    mk(5, "narration", "ai:dm", { text: aText }),
    mk(6, "narration", "ai:dm", { text: bText }),
  ];
  const lineFor = (l: never) =>
    expectedDiceLines(
      {
        index: 0,
        narrationSeq: null,
        fromSeq: 1,
        toSeq: 6,
        rows: [],
        ledger: [l],
      },
      { transcript: [], seed: null },
    ).lines;
  const npcLine = lineFor(ledger[0] as never)[0] as string;
  const pcLine = lineFor(roll(4, "a1", "b3"))[0] as string;
  const dText = toText(intent as never);
  const rows = transcript(
    `Prose.\n\n${npcLine}`,
    `Prose.\n\nDeed: Ana: ${dText}\n${pcLine}`,
  );
  const failures = (cuts?: Map<number, number>) =>
    segment(rows, ledger, cuts).flatMap((seg) =>
      runChecks(seg, { transcript: rows, seed: null })
        .filter((r) => !r.pass)
        .map((r) => [seg.narrationSeq, r.id] as const),
    );

  it("yields the same segments with no cuts as with an empty map", () => {
    const d = loadClean();
    expect(segment(d.transcript, d.ledger)).toEqual(
      segment(d.transcript, d.ledger, new Map()),
    );
  });

  it("blames the in-flight narration without cuts, and nothing with them", () => {
    expect(failures()).toEqual([
      [5, "dice-lines"],
      [5, "deeds-narrated"],
      [6, "dice-lines"],
    ]);
    const cuts = new Map([
      [5, 2],
      [6, 4],
    ]);
    expect(failures(cuts)).toEqual([]);
    const segs = segment(rows, ledger, cuts);
    expect(segs[1]?.rows.map((r) => r.seq)).toEqual([3, 4, 6]);
  });

  it("clamps a cut into order and below its narration", () => {
    for (const cuts of [
      new Map([
        [5, 4],
        [6, 1],
      ]),
      new Map([
        [5, 99],
        [6, 99],
      ]),
    ]) {
      const segs = segment(rows, ledger, cuts);
      const seen = segs.flatMap((s) => s.rows.map((r) => r.seq));
      expect(new Set(seen).size).toBe(seen.length);
      expect(seen).toEqual([...seen].sort((a, b) => a - b));
      expect(segs.map((s) => s.narrationSeq)).toEqual([5, 6]);
    }
  });

  it("maps narration seqs to the job window and skips jobs without one", () => {
    expect(
      narrationCuts([
        { factsThrough: 7, narrationSeqs: [9, 10] },
        { factsThrough: null, narrationSeqs: [11] },
        { narrationSeqs: [12] },
        { factsThrough: 3 },
      ]),
    ).toEqual(
      new Map([
        [9, 7],
        [10, 7],
      ]),
    );
  });
});
