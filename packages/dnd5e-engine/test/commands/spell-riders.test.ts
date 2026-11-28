import { describe, expect, it } from "vitest";
import type { Combatant, EngineState } from "../../src/index.js";
import { SPELLS } from "../../src/index.js";
import { expectOk, makeCombatant, run, settle, stateWith } from "../helpers.js";

// Spec 126: roll riders on spell attacks (Guiding Bolt, Shocking Grasp).
const stats = {
  abilityMods: { wis: 3, dex: 1, con: 0 },
  proficiencyBonus: 2,
  saves: {},
  skills: {},
  attacks: [{ name: "Club", range: "melee" as const, toHit: 4, damage: [] }],
  spellcastingAbility: "wis" as const,
};
const slots = { standard: { "1": { max: 2, expended: 0 } }, pact: null };
const odo = (over: Partial<Combatant> = {}) =>
  makeCombatant({
    id: "pc-odo",
    name: "Odo",
    stats,
    spellSlots: slots as never,
    ...over,
  });
const ana = () => makeCombatant({ id: "pc-ana", name: "Ana", stats });
const foe = () =>
  makeCombatant({ id: "m-goblin", name: "Goblin", ac: 12, stats });
const enc = (order: string[], turnIndex = 0): EngineState => ({
  ...stateWith(odo(), ana(), foe()),
  encounter: {
    round: 1,
    turnIndex,
    order: order.map((combatantId, i) => ({
      combatantId,
      total: 20 - i,
      bonus: 0,
    })),
  },
});
const cast = (spellId: string, level: number | null) => ({
  type: "spell.cast",
  casterId: "pc-odo",
  spellId,
  targetId: "m-goblin",
  slotLevel: level,
  casterLevel: 1,
  reason: "casts",
});
const attack = (attackerId: string) => ({
  type: "attack.roll",
  attackerId,
  targetId: "m-goblin",
  attack: "Club",
  mode: "normal",
  reason: "swings",
  targetAc: null,
});

describe("Guiding Bolt rider", () => {
  it("is in the table with the SRD damage", () => {
    expect(SPELLS["guiding-bolt"]?.rider).toEqual({
      kind: "advantage-next-attack",
    });
    expect(SPELLS["guiding-bolt"]?.damage[0]?.dice).toBe("4d6");
  });

  it("a hit marks the target until the end of the caster's next turn", () => {
    const state = enc(["pc-odo", "pc-ana", "m-goblin"]);
    const events = expectOk(
      run(state, cast("guiding-bolt", 1), [15, 1, 1, 1, 1]).result,
    );
    expect(events.find((e) => e.type === "assist.granted")).toMatchObject({
      combatantId: "m-goblin",
      after: {
        kind: "spell-advantage",
        helperId: "pc-odo",
        spellId: "guiding-bolt",
        expiresAt: { round: 2, combatantId: "pc-odo", boundary: "turn-end" },
      },
    });
  });

  it("a miss leaves no rider", () => {
    const state = enc(["pc-odo", "pc-ana", "m-goblin"]);
    const events = expectOk(run(state, cast("guiding-bolt", 1), [2]).result);
    expect(events.some((e) => e.type === "assist.granted")).toBe(false);
  });

  it("the next attack against the target has advantage and consumes the rider", () => {
    const state = enc(["pc-odo", "pc-ana", "m-goblin"]);
    const after = settle(
      state,
      run(state, cast("guiding-bolt", 1), [15, 1, 1, 1, 1]).result,
    );
    const events = expectOk(run(after, attack("pc-ana"), [3, 17]).result);
    expect(events[0]).toMatchObject({ mode: "advantage" });
    expect(events.some((e) => e.type === "assist.ended")).toBe(true);
    const spent = settle(after, run(after, attack("pc-ana"), [3, 17]).result);
    const again = expectOk(run(spent, attack("pc-ana"), [10]).result);
    expect(again[0]).toMatchObject({ mode: "normal" });
  });

  it("the caster's own next attack gets the advantage too", () => {
    const state = enc(["pc-odo", "pc-ana", "m-goblin"]);
    const after = settle(
      state,
      run(state, cast("guiding-bolt", 1), [15, 1, 1, 1, 1]).result,
    );
    const events = expectOk(run(after, attack("pc-odo"), [3, 17]).result);
    expect(events[0]).toMatchObject({ mode: "advantage" });
  });

  it("a second bolt consumes the first marker and leaves one", () => {
    const state = enc(["pc-odo", "pc-ana", "m-goblin"]);
    const one = settle(
      state,
      run(state, cast("guiding-bolt", 1), [15, 1, 1, 1, 1]).result,
    );
    // The first marker gives the second bolt advantage: two d20s.
    const second = run(
      one,
      cast("guiding-bolt", 1),
      [15, 15, 1, 1, 1, 1],
    ).result;
    const events = expectOk(second);
    // The second bolt's own attack uses the first marker; it then leaves exactly one new one.
    const ended = events.filter((e) => e.type === "assist.ended");
    expect(ended).toHaveLength(1);
    expect(ended[0]).toMatchObject({ cause: "used" });
    const two = settle(one, second);
    expect(two.combatants["m-goblin"]?.assists).toHaveLength(1);
  });

  it("the marker expires at the end of the caster's next turn", () => {
    const state = enc(["pc-odo", "pc-ana", "m-goblin"]);
    const after = settle(
      state,
      run(state, cast("guiding-bolt", 1), [15, 1, 1, 1, 1]).result,
    );
    expect(after.combatants["m-goblin"]?.assists).toHaveLength(1);
    let s = after;
    // odo -> ana -> goblin -> round 2 odo -> end odo's turn.
    for (let i = 0; i < 4; i++) {
      s = settle(s, run(s, { type: "turn.advance", reason: "next" }).result);
    }
    expect(s.combatants["m-goblin"]?.assists ?? []).toHaveLength(0);
  });

  it("outside an encounter the damage lands and no rider is set", () => {
    const state = stateWith(odo(), ana(), foe());
    const events = expectOk(
      run(state, cast("guiding-bolt", 1), [15, 1, 1, 1, 1]).result,
    );
    expect(events.some((e) => e.type === "assist.granted")).toBe(false);
  });
});

describe("Shocking Grasp rider", () => {
  it("is in the table with the SRD damage", () => {
    expect(SPELLS["shocking-grasp"]?.rider).toEqual({ kind: "no-reactions" });
    expect(SPELLS["shocking-grasp"]?.damage[0]?.dice).toBe("1d8");
  });

  it("a hit spends the target's Reaction", () => {
    const state = enc(["pc-odo", "m-goblin", "pc-ana"]);
    const after = settle(
      state,
      run(state, cast("shocking-grasp", null), [15, 4]).result,
    );
    expect(after.encounter?.reactionsSpent).toContain("m-goblin");
  });

  it("the target then cannot make a reaction attack", () => {
    const state = enc(["pc-odo", "m-goblin", "pc-ana"]);
    const after = settle(
      state,
      run(state, cast("shocking-grasp", null), [15, 4]).result,
    );
    const refused = run(
      after,
      { ...attack("m-goblin"), reaction: true },
      [10],
    ).result;
    expect(refused).toMatchObject({
      ok: false,
      refusal: { code: "REACTION_SPENT" },
    });
  });

  it("the Reaction returns at the start of the target's turn", () => {
    const state = enc(["pc-odo", "m-goblin", "pc-ana"]);
    let s = settle(
      state,
      run(state, cast("shocking-grasp", null), [15, 4]).result,
    );
    s = settle(s, run(s, { type: "turn.advance", reason: "next" }).result);
    expect(s.encounter?.reactionsSpent ?? []).not.toContain("m-goblin");
  });

  it("a miss leaves the Reaction alone; outside an encounter there is no rider", () => {
    const state = enc(["pc-odo", "m-goblin", "pc-ana"]);
    const missed = settle(
      state,
      run(state, cast("shocking-grasp", null), [2]).result,
    );
    expect(missed.encounter?.reactionsSpent ?? []).toHaveLength(0);
    const bare = stateWith(odo(), ana(), foe());
    expectOk(run(bare, cast("shocking-grasp", null), [15, 4]).result);
  });
});
