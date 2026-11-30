import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "@the-stacks/intent";
import { afterAll, describe, expect, it } from "vitest";
import { enqueueTurn, listDmJobs } from "../../src/dm/jobs.js";
import {
  clearDmJobsBeforeEach,
  drainAll,
  tick,
  workerFor,
} from "./worker-world.js";
import {
  commitAction,
  createWorld,
  db,
  loudSkip,
  player,
  reachable,
  readRows,
  requireDb,
  TAMSIN_USER,
} from "./world.js";

/**
 * INF-109 (TASK-0377): the shipped `r1-last-stand` script plays Scenario B on the
 * `greyhollow-ford-last-stand` seed: Guiding Bolt advantage, Hold Person and its repeat save,
 * Shocking Grasp, then a party wipe that ends the encounter with "The party is down.".
 */
loudSkip("r1-last-stand.integration.test.ts");
afterAll(async () => {
  await db?.$client.end();
});
clearDmJobsBeforeEach();

const SCRIPT = JSON.parse(
  readFileSync(
    join(
      dirname(fileURLToPath(import.meta.url)),
      "..",
      "..",
      "dm-scripts",
      "r1-last-stand.json",
    ),
    "utf8",
  ),
) as { dice: number[]; calls: unknown[] };

describe.skipIf(!reachable)("r1-last-stand script (database)", () => {
  it("plays the last stand to a party wipe that ends the encounter and sets free mode", async () => {
    const w = await createWorld({ dice: SCRIPT.dice, calls: SCRIPT.calls });
    const { worker } = workerFor(w);
    await enqueueTurn(requireDb(), w.sessionId, "scene-start", null, {
      start: {
        seedId: "greyhollow-ford-last-stand",
        seats: { tamsin: TAMSIN_USER },
      },
    });
    await drainAll(worker);
    await commitAction(w, "Tamsin rushes the camp.", "act-rush");
    await tick();
    await drainAll(worker);

    let n = 0;
    const typed = async (text: string) => {
      const parsed = parse(text, {
        id: `typed-${++n}`,
        actor: { kind: "pc", id: "tamsin" },
        source: "composer",
        commit: "confirmed",
      });
      if (!parsed.ok) throw new Error(`${text}: ${parsed.refusal.message}`);
      const res = await w.as(player, {
        kind: "intent",
        intent: parsed.intent,
      } as never);
      expect(res.ok, `${text}: ${JSON.stringify(res)}`).toBe(true);
      await tick();
      await drainAll(worker);
    };
    await typed("/attack @bugbear with Longsword");
    await typed("/end");

    const rows = await readRows(w);
    const types = rows.map((r) => r.type);
    // Guiding Bolt advantage is granted, then used by the next attack.
    expect(types).toContain("assist.granted");
    expect(types).toContain("assist.ended");
    // Hold Person: paralyzed, then the end-of-turn repeat save removes it.
    expect(
      rows.some(
        (r) =>
          r.type === "check.resolved" &&
          JSON.stringify(r.payload).includes('"spellId":"hold-person"'),
      ),
    ).toBe(true);
    expect(types).toContain("condition.removed");
    // The wipe ends the encounter once, in free mode, with no NPC turn after it.
    const ended = rows.filter((r) => r.type === "encounter.ended");
    expect(ended).toHaveLength(1);
    const endedAt = rows.indexOf(ended[0] as (typeof rows)[number]);
    expect(JSON.stringify(ended[0]?.payload)).toContain("The party is down.");
    const mode = rows.filter((r) => r.type === "table-mode.changed").at(-1);
    expect(mode?.payload).toMatchObject({ after: { mode: "free" } });
    expect(rows.slice(endedAt).some((r) => r.type === "attack.resolved")).toBe(
      false,
    );

    const jobs = await listDmJobs(requireDb(), w.sessionId, 80);
    expect(jobs.filter((j) => j.status === "failed")).toEqual([]);
    expect(w.scripted.remaining().calls["dm.narrate"]).toBe(0);
  }, 90_000);
});
