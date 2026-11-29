import { z } from "zod";
import { ActorIdSchema, CombatantIdSchema, RefIdSchema } from "../ids.js";

/** What can be offered. Open-ended ids are allowed; opportunity_attack is the first. */
export const ReactionKindSchema = z.string().regex(/^[a-z][a-z0-9_]{0,63}$/);

export const ReactionAnswerSchema = z.enum(["take", "let_go"]);
export const ReactionAnsweredBySchema = z.enum(["owner", "policy", "timeout"]);

/**
 * decision-0044 (D32, spec 135). Written with `visibility` = the owning player's userId, so
 * `canSee` shows it to that player and the DM only.
 */
export const ReactionOfferedV1 = z.object({
  reactionId: RefIdSchema,
  combatantId: CombatantIdSchema,
  actorUserId: ActorIdSchema,
  reaction: ReactionKindSchema,
  trigger: z.string().min(1).max(500),
  /** ISO timestamp; the server clock decides timeout. */
  expiresAt: z.iso.datetime(),
});

export const ReactionAnsweredV1 = z.object({
  reactionId: RefIdSchema,
  answer: ReactionAnswerSchema,
  by: ReactionAnsweredBySchema,
});

export const ReactionExtendedV1 = z.object({
  reactionId: RefIdSchema,
  expiresAt: z.iso.datetime(),
});

export type ReactionOffered = z.infer<typeof ReactionOfferedV1>;
export type ReactionAnswered = z.infer<typeof ReactionAnsweredV1>;
export type ReactionExtended = z.infer<typeof ReactionExtendedV1>;
