import type { ActionBarView } from "../view-model.ts";

/** Legal-now verbs on the viewer's own turn; a click drafts, never sends (spec 133 FR-002). */
export function ActionBar({
  bar,
  draft,
}: {
  bar: ActionBarView | null;
  draft?: (seed: string) => void;
}) {
  if (!bar) return null;
  return (
    <div
      role="toolbar"
      aria-label="Turn actions"
      className="flex flex-wrap gap-1.5 px-3 py-2"
    >
      {bar.verbs.map((v) => (
        <button
          key={v.token}
          type="button"
          data-verb={v.token}
          disabled={!draft}
          onClick={() => draft?.(v.seed)}
          className="rounded-md border border-border bg-secondary px-2.5 py-1 text-sm hover:bg-accent disabled:opacity-50"
        >
          {v.label}
        </button>
      ))}
    </div>
  );
}
