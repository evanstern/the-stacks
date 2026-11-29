/** Spec 135 / decision-0044 OQ-3 and OQ-4: the client's advisory view of a reaction window. */
export const EXTEND_STEP_MS = 15_000;
export const WINDOW_CAP_MS = 60_000;

export type ReactionPolicy = "ask" | "auto" | "off";
export const REACTION_POLICIES: readonly ReactionPolicy[] = [
  "ask",
  "auto",
  "off",
];
export const POLICY_LABELS: Record<ReactionPolicy, string> = {
  ask: "Ask me",
  auto: "Always take it",
  off: "Never take it",
};

/** Whole seconds left, never negative. */
export function secondsLeft(expiresAt: string, nowMs: number): number {
  return Math.max(0, Math.ceil((Date.parse(expiresAt) - nowMs) / 1000));
}

/**
 * The expiry an Extend press asks for: +15 s, capped at 60 s from the offer. Null when the
 * window is already at the cap. The server clamps again; this value is advisory.
 */
export function extendedExpiry(
  offeredAt: string,
  expiresAt: string,
): string | null {
  const cap = Date.parse(offeredAt) + WINDOW_CAP_MS;
  const next = Math.min(Date.parse(expiresAt) + EXTEND_STEP_MS, cap);
  return next > Date.parse(expiresAt) ? new Date(next).toISOString() : null;
}

export interface ReactionCommands {
  /** `by: "timeout"` is sent by the client only as a hint; the server clock decides. */
  answer(input: {
    reactionId: string;
    answer: "take" | "let_go";
    by: "owner" | "timeout";
  }): boolean;
  extend(input: { reactionId: string; expiresAt: string }): boolean;
}
