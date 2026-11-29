import { useEffect, useRef, useState } from "react";
import {
  extendedExpiry,
  POLICY_LABELS,
  REACTION_POLICIES,
  type ReactionCommands,
  type ReactionPolicy,
  secondsLeft,
} from "../reactions.ts";
import type { StreamItem } from "../stream.ts";

type Reaction = Extract<StreamItem, { kind: "reaction" }>;

const REACTION_NAMES: Record<string, string> = {
  opportunity_attack: "Opportunity attack",
};
const reactionName = (id: string) =>
  REACTION_NAMES[id] ??
  id.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());

/** A ticking clock in ms; `fixed` pins it (tests, SSR). */
function useNow(active: boolean, fixed?: number): number {
  const [now, setNow] = useState(() => fixed ?? Date.now());
  useEffect(() => {
    if (fixed !== undefined) {
      setNow(fixed);
      return;
    }
    if (!active) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [active, fixed]);
  return fixed ?? now;
}

/**
 * A reaction offer (spec 135 FR-003). It exists only for the owning player (stream.ts).
 * Timeout is "let it go". Not colour alone: every state is a word.
 */
export function ReactionRow({
  reaction,
  commands,
  now: fixedNow,
}: {
  reaction: Reaction;
  commands?: ReactionCommands;
  /** Pins the clock; omitted in the app. */
  now?: number;
}) {
  const now = useNow(reaction.open, fixedNow);
  const left = secondsLeft(reaction.expiresAt, now);
  const next = extendedExpiry(reaction.offeredAt, reaction.expiresAt);
  const timedOut = useRef(false);
  useEffect(() => {
    if (reaction.open && left === 0 && !timedOut.current) {
      timedOut.current = true;
      commands?.answer({
        reactionId: reaction.reactionId,
        answer: "let_go",
        by: "timeout",
      });
    }
  }, [reaction.open, reaction.reactionId, left, commands]);

  return (
    <section
      aria-label={`${reactionName(reaction.reaction)} reaction`}
      data-kind="reaction"
      data-state={reaction.open ? "open" : "answered"}
      className="rounded-lg border border-border bg-card p-3 text-sm"
    >
      <h4 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {reactionName(reaction.reaction)}
      </h4>
      <p className="mt-1 break-words">{reaction.trigger}</p>
      {reaction.open ? (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              commands?.answer({
                reactionId: reaction.reactionId,
                answer: "take",
                by: "owner",
              })
            }
            className="rounded-md bg-primary px-3 py-1 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Take it
          </button>
          <button
            type="button"
            onClick={() =>
              commands?.answer({
                reactionId: reaction.reactionId,
                answer: "let_go",
                by: "owner",
              })
            }
            className="rounded-md border border-border px-3 py-1 text-sm hover:bg-accent"
          >
            Let it go
          </button>
          <button
            type="button"
            disabled={next === null}
            onClick={() =>
              next &&
              commands?.extend({
                reactionId: reaction.reactionId,
                expiresAt: next,
              })
            }
            className="rounded-md border border-border px-3 py-1 text-sm hover:bg-accent disabled:text-muted-foreground disabled:opacity-60"
          >
            Extend +15s
          </button>
          <span role="timer" className="ml-auto text-muted-foreground">
            {left}s left
          </span>
        </div>
      ) : (
        <p className="mt-2 text-muted-foreground">
          {reaction.answer === "take"
            ? "You took it."
            : reaction.by === "timeout"
              ? "Time ran out. You let it go."
              : "You let it go."}
        </p>
      )}
    </section>
  );
}

/**
 * Reaction policy (FR-004): a plain radio group, no modal. The value lives in session config
 * through the caller; this component stores nothing (server storage is a later task).
 */
export function ReactionPolicyControl({
  reaction,
  value,
  onChange,
}: {
  reaction: string;
  value: ReactionPolicy;
  onChange: (policy: ReactionPolicy) => void;
}) {
  const name = reactionName(reaction);
  return (
    <fieldset className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
      <legend className="sr-only">{name} policy</legend>
      <span className="text-muted-foreground" aria-hidden="true">
        {name}
      </span>
      {REACTION_POLICIES.map((policy) => (
        <label key={policy} className="flex items-center gap-1">
          <input
            type="radio"
            name={`policy-${reaction}`}
            value={policy}
            checked={value === policy}
            onChange={() => onChange(policy)}
          />
          {POLICY_LABELS[policy]}
        </label>
      ))}
    </fieldset>
  );
}
