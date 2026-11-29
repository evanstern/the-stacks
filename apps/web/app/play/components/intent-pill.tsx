import type { Pill } from "../pill.ts";

/**
 * The live Intent preview (FR-031). A polite status region that stays mounted so a screen
 * reader hears each change; empty for plain prose.
 */
export function IntentPill({ pill }: { pill: Pill | null }) {
  return (
    <div role="status" aria-live="polite" aria-label="Intent preview">
      {pill?.ok === true && (
        <p className="rounded-md border border-border bg-card px-2 py-1 text-xs text-foreground">
          <span className="font-medium">{pill.label}</span>
          {pill.targets.length > 0 && <span> → {pill.targets.join(", ")}</span>}
        </p>
      )}
      {pill?.ok === false && (
        <p className="rounded-md border border-border bg-card px-2 py-1 text-xs text-destructive">
          {pill.words}
          {pill.detail !== pill.words && (
            <span className="ml-1 text-muted-foreground">{pill.detail}</span>
          )}
        </p>
      )}
    </div>
  );
}
