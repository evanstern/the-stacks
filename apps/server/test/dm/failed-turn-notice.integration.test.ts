import { afterAll, describe, expect, it } from "vitest";
import { enqueueTurn } from "../../src/dm/jobs.js";
import { READ_FAILURE_TEXT } from "../../src/dm/nodes/resolve.js";
import {
  clearDmJobsBeforeEach,
  drainAll,
  script,
  workerFor,
} from "./worker-world.js";
import {
  commitAction,
  createWorld,
  db,
  loudSkip,
  payloadOf,
  reachable,
  readRows,
  requireDb,
  TAMSIN_USER,
} from "./world.js";

loudSkip("failed-turn-notice.integration.test.ts");
afterAll(async () => {
  await db?.$client.end();
});
clearDmJobsBeforeEach();

const KESTREL_USER = "00000000-0000-4000-8000-0000000000a2";

const bad = {
  purpose: "dm.narrate",
  respond: { type: "json", value: { outcome: "bogus" } },
};

describe.skipIf(!reachable)("failed turns tell the player (TASK-0345)", () => {
  for (const trigger of ["commit", "intent", "ruling"] as const) {
    it(`a failed ${trigger} turn appends one public notice`, async () => {
      const start = script("scene-start.json");
      const w = await createWorld({
        dice: [],
        calls: [...start.calls, bad, bad, bad, bad],
      });
      const { worker } = workerFor(w, { listen: false });
      await enqueueTurn(requireDb(), w.sessionId, "scene-start", null, {
        start: {
          seedId: "greyhollow-ford-duo",
          seats: { tamsin: TAMSIN_USER, kestrel: KESTREL_USER },
        },
      });
      await drainAll(worker);
      await commitAction(w, "I search the ferry-house.", "act-fail");
      const before = (await readRows(w)).length;
      await enqueueTurn(requireDb(), w.sessionId, trigger, null);
      await drainAll(worker);
      const talks = (await readRows(w))
        .slice(before)
        .filter((r) => r.type === "talk" && r.actor === "ai:dm");
      const pub = talks.filter(
        (r) => payloadOf<{ text: string }>(r).text === READ_FAILURE_TEXT,
      );
      expect(pub).toHaveLength(1);
      expect(pub[0]?.visibility).toBe("public");
    });
  }
});
