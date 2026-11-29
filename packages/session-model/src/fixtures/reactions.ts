import { fixtureIds as ids, numberRows, type SessionFixture } from "./build.js";

const sessionId = "00000000-0000-4000-8000-000000000109";

/**
 * Spec 135 / decision-0044. Two reaction offers written with the owning player's userId as
 * visibility: r-1 is offered then taken; r-2 is offered, extended, then times out as let_go.
 * Exported beside `fixtures`, not inside it, like presenceMarker.
 */
export const reactions: SessionFixture = {
  name: "reactions",
  description:
    "Opportunity-attack offers to the first player. One is offered and taken by its owner; one is offered, extended once and let go by timeout. Rows carry the owner's userId as visibility: the owner and the DM fold them into the reactions projection, the other player's projection stays empty.",
  sessionId,
  viewers: {
    dm: { role: "dm" },
    players: [
      { role: "player", userId: ids.playerUserId },
      { role: "player", userId: ids.otherPlayerUserId },
    ],
  },
  events: numberRows(sessionId, [
    {
      actor: "system",
      type: "reaction.offered",
      visibility: ids.playerUserId,
      payload: {
        reactionId: "r-1",
        combatantId: "pc-ana",
        actorUserId: ids.playerUserId,
        reaction: "opportunity_attack",
        trigger: "The goblin leaves your reach.",
        expiresAt: "2026-10-26T18:00:16.000Z",
      },
    },
    {
      actor: ids.playerUserId,
      type: "reaction.answered",
      visibility: ids.playerUserId,
      payload: { reactionId: "r-1", answer: "take", by: "owner" },
    },
    {
      actor: "system",
      type: "reaction.offered",
      visibility: ids.playerUserId,
      payload: {
        reactionId: "r-2",
        combatantId: "pc-ana",
        actorUserId: ids.playerUserId,
        reaction: "opportunity_attack",
        trigger: "The hobgoblin leaves your reach.",
        expiresAt: "2026-10-26T18:00:30.000Z",
      },
    },
    {
      actor: ids.playerUserId,
      type: "reaction.extended",
      visibility: ids.playerUserId,
      payload: { reactionId: "r-2", expiresAt: "2026-10-26T18:00:45.000Z" },
    },
    {
      actor: "system",
      type: "reaction.answered",
      visibility: ids.playerUserId,
      payload: { reactionId: "r-2", answer: "let_go", by: "timeout" },
    },
  ]),
};
