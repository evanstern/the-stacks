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
 * Spec 139 (TASK-0349): the shipped `r1-intent-reed-camp` script plays a reed-camp fight through
 * typed `/move`, `/attack` and `/end` Intents. The strict gateway proves the Intent path makes
 * no `dm.interpret` call, and that the script is consumed exactly (no leftover call).
 */
loudSkip("r1-intent-reed-camp.integration.test.ts");
afterAll(async () => {
  await db?.$client.end();
});
clearDmJobsBeforeEach();

const KESTREL_USER = "00000000-0000-4000-8000-0000000000a2";
const SCRIPT = JSON.parse(
  readFileSync(
    join(
      dirname(fileURLToPath(import.meta.url)),
      "..",
      "..",
      "dm-scripts",
      "r1-intent-reed-camp.json",
    ),
    "utf8",
  ),
) as { dice: number[]; calls: unknown[] };

describe.skipIf(!reachable)("r1-intent-reed-camp script (database)", () => {
  it("plays /move, /attack and /end from typed text, with no interpret call", async () => {
    const w = await createWorld({ dice: SCRIPT.dice, calls: SCRIPT.calls });
    const { worker } = workerFor(w);
    await enqueueTurn(requireDb(), w.sessionId, "scene-start", null, {
      start: {
        seedId: "greyhollow-ford-reed-camp",
        seats: { tamsin: TAMSIN_USER, kestrel: KESTREL_USER },
      },
    });
    await drainAll(worker);
    await commitAction(w, "Tamsin rushes the camp.", "act-rush");
    await tick();
    await drainAll(worker);

    let n = 0;
    const typed = async (actor: string, text: string) => {
      const parsed = parse(text, {
        id: `typed-${++n}`,
        actor: { kind: "pc", id: actor },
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
    await typed("tamsin", "/attack @goblin-2 with Longsword");
    await typed("tamsin", "/move #camp-post");
    await typed("tamsin", "/end");

    const rows = await readRows(w);
    const carriers = rows.filter((r) => r.type === "intent.recorded");
    expect(carriers.length).toBeGreaterThanOrEqual(3);
    expect(rows.some((r) => r.type === "attack.resolved")).toBe(true);
    expect(rows.some((r) => r.type === "turn.advanced")).toBe(true);

    const jobs = await listDmJobs(requireDb(), w.sessionId, 50);
    expect(jobs.filter((j) => j.status === "failed")).toEqual([]);
    const purposes = w.scripted.provider.chatCalls.map(
      (c) => c.request.purpose,
    );
    // The rush is the only interpreted action; every typed Intent settles in code.
    expect(purposes.filter((p) => p === "dm.interpret")).toHaveLength(1);
    expect(w.scripted.remaining().calls["dm.narrate"]).toBe(0);
  }, 60_000);
});
