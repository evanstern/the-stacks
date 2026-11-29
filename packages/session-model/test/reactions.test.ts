import { describe, expect, it } from "vitest";
import { fixtureIds, reactions } from "../src/fixtures/index.js";
import {
  canAnswerRollRequest,
  decodeEvent,
  emptyProjections,
  project,
  type SessionProjections,
  type Viewer,
} from "../src/index.js";
import { PLAYER_A, PLAYER_B } from "./helpers.js";

const owner: Viewer = { role: "player", userId: fixtureIds.playerUserId };
const other: Viewer = { role: "player", userId: fixtureIds.otherPlayerUserId };
const dm: Viewer = { role: "dm" };

describe("reaction events (decision-0044)", () => {
  it("every fixture row decodes as known", () => {
    for (const e of reactions.events) {
      expect(decodeEvent(e).status).toBe("known");
    }
  });

  it("rejects a malformed offer and a bad answer", () => {
    const [offer, answer] = reactions.events;
    expect(
      decodeEvent({
        ...offer,
        payload: { ...(offer?.payload as object), expiresAt: "soon" },
      } as never).status,
    ).toBe("invalid");
    expect(
      decodeEvent({
        ...answer,
        payload: { reactionId: "r-1", answer: "maybe", by: "owner" },
      } as never).status,
    ).toBe("invalid");
  });

  it("offer then answer: the owner folds a taken reaction", () => {
    const p = project(reactions.events.slice(0, 2), owner);
    expect(p.reactions).toHaveLength(1);
    expect(p.reactions[0]).toMatchObject({
      reactionId: "r-1",
      status: "answered",
      answer: "take",
      by: "owner",
      trigger: "The goblin leaves your reach.",
    });
  });

  it("offer then extend: the open offer moves expiresAt", () => {
    const p = project(
      reactions.events.slice(2, 4).map((e, i) => ({ ...e, seq: i + 1 })),
      owner,
    );
    expect(p.reactions[0]).toMatchObject({
      status: "open",
      expiresAt: "2026-10-26T18:00:45.000Z",
    });
  });

  it("offer, extend, timeout: let_go by timeout", () => {
    const p = project(reactions.events, owner);
    expect(p.reactions.map((r) => r.status)).toEqual(["answered", "answered"]);
    expect(p.reactions[1]).toMatchObject({ answer: "let_go", by: "timeout" });
    expect(p.diagnostics.ignoredTransitions).toBe(0);
  });

  it("the DM sees the same reactions as the owner", () => {
    expect(project(reactions.events, dm).reactions).toEqual(
      project(reactions.events, owner).reactions,
    );
  });

  it("a non-owner projection is empty and unmoved", () => {
    const p = project(reactions.events, other);
    expect(p.reactions).toEqual([]);
    expect(p.throughSeq).toBe(0);
    expect(JSON.stringify(p)).not.toContain("leaves your reach");
  });

  it("answering an unknown or already answered offer is ignored", () => {
    const rows = [
      ...reactions.events,
      { ...reactions.events[1], seq: 6 },
    ] as never[];
    expect(project(rows, owner).diagnostics.ignoredTransitions).toBe(1);
  });
});

describe("canAnswerRollRequest", () => {
  const base: SessionProjections = {
    ...emptyProjections({ role: "dm" }),
    party: [
      {
        characterId: "ana",
        combatantId: "pc-ana",
        controller: { kind: "player", userId: PLAYER_A },
      },
      {
        characterId: "bram",
        combatantId: "pc-bram",
        controller: { kind: "player", userId: PLAYER_B },
      },
    ] as never,
  };
  const request = {
    roll: {
      kind: "ability-check",
      combatantId: "pc-ana",
      ability: "dex",
      skill: null,
      mode: "normal",
    },
  } as never;

  it("allows the owning seat", () => {
    expect(canAnswerRollRequest(base, { actor: PLAYER_A }, request)).toEqual({
      ok: true,
    });
  });
  it("refuses another player and the DM", () => {
    expect(canAnswerRollRequest(base, { actor: PLAYER_B }, request)).toEqual({
      ok: false,
      code: "NOT_ROLL_OWNER",
    });
    expect(canAnswerRollRequest(base, { actor: "ai:dm" }, request)).toEqual({
      ok: false,
      code: "NOT_ROLL_OWNER",
    });
  });
  it("refuses a request without a roll", () => {
    expect(
      canAnswerRollRequest(base, { actor: PLAYER_A }, { roll: null }),
    ).toEqual({ ok: false, code: "NO_ROLL" });
  });
});
