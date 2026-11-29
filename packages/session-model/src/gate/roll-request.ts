import type { RulingRequest } from "@the-stacks/planner";
import type { SessionProjections } from "../projections/types.js";
import { type ActorRef, actorString } from "./roles.js";

export type RollAnswerDecision =
  | { ok: true }
  | { ok: false; code: "NOT_ROLL_OWNER" | "NO_ROLL" };

/**
 * Spec 135 FR-005 / decision-0044 OQ-5. Only the seat that owns `request.roll.combatantId`
 * may answer a needs_ruling roll request. A request without a roll names no roller and has
 * no owner-gated answer (NO_ROLL). The gate refuses everyone else, the DM seat included.
 */
export function canAnswerRollRequest(
  p: SessionProjections,
  answerer: ActorRef,
  request: Pick<RulingRequest, "roll">,
): RollAnswerDecision {
  if (request.roll === null) return { ok: false, code: "NO_ROLL" };
  const { combatantId } = request.roll;
  const actor = actorString(answerer);
  const owns = p.party.some(
    (m) =>
      m.combatantId === combatantId &&
      (m.controller.kind === "player"
        ? m.controller.userId === actor
        : m.controller.actor === actor),
  );
  return owns ? { ok: true } : { ok: false, code: "NOT_ROLL_OWNER" };
}
