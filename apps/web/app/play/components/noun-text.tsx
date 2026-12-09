import { useId, useState } from "react";
import { type GlossaryEntry, matchNouns } from "../glossary.ts";

/**
 * Text with glossary names as buttons (FR-018). A click opens an inline expansion of the
 * entry's facts (FR-019a); NPCs and monsters add "Talk to" and "Attack" stubs that draft a
 * line and send nothing (FR-020). No modal.
 */
export function NounText({
  text,
  glossary,
  draft,
}: {
  text: string;
  glossary: readonly GlossaryEntry[];
  draft?: (seed: string) => void;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();
  const spans = matchNouns(text, glossary);
  if (spans.length === 0) return <>{text}</>;
  const parts: React.ReactNode[] = [];
  let at = 0;
  spans.forEach((span, i) => {
    if (span.start > at) parts.push(text.slice(at, span.start));
    const id = `${base}-${i}`;
    const { entry } = span;
    parts.push(
      <span key={`${span.start}`}>
        <button
          type="button"
          className="underline decoration-dotted underline-offset-2"
          aria-expanded={open === i}
          aria-controls={id}
          onClick={() => setOpen(open === i ? null : i)}
        >
          {text.slice(span.start, span.end)}
        </button>
        {open === i && (
          <span
            id={id}
            className="stone end-caps my-2 block max-w-[520px] font-sans text-sm"
          >
            {entry.facts.map((fact) => (
              <span key={fact} className="block">
                {fact}
              </span>
            ))}
            {draft && entry.kind !== "character" && (
              <span className="mt-1 block">
                <button
                  type="button"
                  className="underline"
                  onClick={() => draft(`/to @${entry.id} `)}
                >
                  Talk to
                </button>
                {entry.kind === "monster" && (
                  <>
                    {" "}
                    <button
                      type="button"
                      className="underline"
                      onClick={() => draft(`/attack @${entry.id} with `)}
                    >
                      Attack
                    </button>
                  </>
                )}
              </span>
            )}
          </span>
        )}
      </span>,
    );
    at = span.end;
  });
  if (at < text.length) parts.push(text.slice(at));
  return <>{parts}</>;
}
