import { randomUUID } from "node:crypto";
import { sql } from "drizzle-orm";
import { afterAll, describe, expect, it } from "vitest";
import { createApp } from "../../src/app.js";
import { createSession } from "../../src/auth/session.js";
import { listDmJobs } from "../../src/dm/jobs.js";
import { users } from "../../src/schema/auth.js";
import { clearDmJobsBeforeEach } from "./worker-world.js";
import { db, loudSkip, reachable, requireDb } from "./world.js";

/** Spec 128 FR-004: the operator stop route cancels a runaway session's DM jobs, no DM seat needed. */
loudSkip("stop-route.integration.test.ts");
afterAll(async () => {
  await db?.$client.end();
});
clearDmJobsBeforeEach();

async function cookieFor(role: "operator" | "player") {
  const [row] = await requireDb()
    .insert(users)
    .values({
      username: `test-${randomUUID()}`,
      displayName: "Test User",
      role,
      passwordHash: "unused",
    })
    .returning({ id: users.id });
  const session = await createSession(requireDb(), (row as { id: string }).id);
  return `session=${session.token}`;
}

const app = () =>
  createApp({
    databaseProbe: { reachable: async () => true },
    db: requireDb(),
    dm: { nudge: () => {} },
  });

const post = (a: ReturnType<typeof app>, path: string, cookie: string | null) =>
  a.request(path, {
    method: "POST",
    headers: cookie ? { cookie } : {},
  });

describe.skipIf(!reachable)("POST /dm/sessions/:id/stop (database)", () => {
  it("an operator cancels every live DM job of the session and nothing else", async () => {
    const a = app();
    const cookie = await cookieFor("operator");
    const sessionId = randomUUID();
    const other = randomUUID();
    const res0 = await post(a, `/dm/sessions/${sessionId}/turn`, cookie);
    const { jobId } = (await res0.json()) as { jobId: string };
    await requireDb().execute(
      sql`UPDATE jobs SET status='running', claim_token=gen_random_uuid(), heartbeat_at=now() WHERE id=${jobId}`,
    );
    await post(a, `/dm/sessions/${other}/turn`, cookie);
    const res = await post(a, `/dm/sessions/${sessionId}/stop`, cookie);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ cancelled: 1 });
    const mine = await listDmJobs(requireDb(), sessionId, 10, "turn");
    expect(mine.map((j) => j.status)).toEqual(["failed"]);
    const theirs = await listDmJobs(requireDb(), other, 10, "turn");
    expect(theirs.map((j) => j.status)).toEqual(["queued"]);
  });

  it("401 with no session and 403 for a player", async () => {
    const a = app();
    const player = await cookieFor("player");
    const path = `/dm/sessions/${randomUUID()}/stop`;
    expect((await post(a, path, null)).status).toBe(401);
    expect((await post(a, path, player)).status).toBe(403);
  });
});
