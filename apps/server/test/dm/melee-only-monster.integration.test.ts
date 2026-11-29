import { afterAll, describe, expect, it } from "vitest";
import { enqueueTurn } from "../../src/dm/jobs.js";
import { loadSeed } from "../../src/dm/seed/load.js";
import {
  cmd,
  fresh,
  initDice,
  nextJob,
  run,
  turnInto,
} from "./encounter-lifecycle.js";
import { clearDmJobsBeforeEach, workerFor } from "./worker-world.js";
import {
  createWorld,
  db,
  loudSkip,
  reachable,
  readRows,
  requireDb,
  startScene,
} from "./world.js";

/**
 * Spec 137 (TASK-0322): a melee-only monster (SRD zombie, Slam only) one zone from the party
 * plans move then attack, and both stages settle through the real gate (spec 107 D3).
 */
loudSkip("melee-only-monster.integration.test.ts");
afterAll(async () => {
  await db?.$client.end();
});
clearDmJobsBeforeEach();

describe.skipIf(!reachable)("melee-only monster (database)", () => {
  it("moves into the party's zone, then attacks; both settle", async () => {
    const seed = structuredClone(loadSeed("greyhollow-ford"));
    const snag = seed.encounters
      .flatMap((e) => e.monsters)
      .find((m) => m.combatantId === "snag");
    if (!snag) throw new Error("no snag in seed");
    snag.srdMonsterId = "zombie";
    const w = await createWorld({
      dice: [...initDice(3), 15, 4, 4, 4],
      calls: [
        {
          purpose: "dm.narrate",
          respond: { type: "text", value: "It lurches." },
        },
        ...[1, 2, 3].map(() => ({
          purpose: "dm.chronicle",
          respond: { type: "json", value: { entries: [] } },
        })),
      ],
      seed,
    });
    await startScene(w);
    await run(w, { director: turnInto(), job: nextJob() });
    fresh(w);
    await cmd(w, {
      type: "combatant.place",
      combatantId: "snag",
      zoneId: "camp-post",
    });
    const { worker } = workerFor(w, { loadSeed: () => seed });
    await enqueueTurn(requireDb(), w.sessionId, "npc-turn", null);
    await worker.processOne();
    const carriers = (await readRows(w))
      .filter((r) => r.type === "intent.recorded")
      .map(
        (r) =>
          r.payload as {
            intent: { kind: string; actor: { kind: string } };
            outcome: string;
          },
      );
    expect(carriers.map((c) => [c.intent.kind, c.outcome])).toEqual([
      ["move", "settled"],
      ["attack", "settled"],
    ]);
    expect(carriers.every((c) => c.intent.actor.kind === "npc")).toBe(true);
    expect(
      w.scripted.provider.chatCalls.map((c) => c.request.purpose),
    ).not.toContain("dm.interpret");
  });
});
