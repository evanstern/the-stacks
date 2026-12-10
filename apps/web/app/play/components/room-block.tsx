import type { GlossaryEntry } from "../glossary.ts";
import type { StreamItem } from "../stream.ts";
import { NounText } from "./noun-text.tsx";

type Room = Extract<StreamItem, { kind: "room" }>;

/** A scene start (FR-008): heading, description, ways on as plain text, and the party. */
export function RoomBlock({
  room,
  draft,
  glossary = [],
}: {
  room: Room;
  glossary?: readonly GlossaryEntry[];
  /** Present for a viewer who controls a character (FR-020). */
  draft?: (seed: string) => void;
}) {
  return (
    <section data-kind="room" className="parchment-fibre end-caps text-sm">
      <h3 className="section-heading font-semibold">{room.heading}</h3>
      {room.description && (
        <p className="mt-1 font-serif">
          <NounText text={room.description} glossary={glossary} draft={draft} />
        </p>
      )}
      {room.ways.length > 0 && (
        <p className="mt-1 font-sans">
          Ways on:{" "}
          {draft
            ? room.ways.map((w, i) => (
                <span key={w.label}>
                  {i > 0 && ", "}
                  <button
                    type="button"
                    className="underline underline-offset-2"
                    onClick={() => draft(w.draft)}
                  >
                    {w.label}
                  </button>
                </span>
              ))
            : room.ways.map((w) => w.label).join(", ")}
        </p>
      )}
      <p className="mt-1 font-sans text-muted-foreground">{room.party}</p>
    </section>
  );
}
