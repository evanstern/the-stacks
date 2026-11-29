import type { StreamItem } from "../stream.ts";

type RollRequest = Extract<StreamItem, { kind: "rollRequest" }>;

/**
 * A roll request (spec 135 FR-005): a rules line for every viewer; the answer control only
 * for the seat that owns the rolling combatant. The server refuses anyone else.
 */
export function RollRequestRow({
  request,
  onAnswer,
}: {
  request: RollRequest;
  onAnswer?: (request: RollRequest) => boolean;
}) {
  return (
    <div
      data-kind="roll-request"
      className="flex flex-wrap items-center gap-2 rounded-md border border-border px-2 py-1 text-sm"
    >
      <p className="break-words">{request.text}</p>
      {request.canAnswer ? (
        <button
          type="button"
          onClick={() => onAnswer?.(request)}
          className="ml-auto rounded-md bg-primary px-3 py-1 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Roll it
        </button>
      ) : (
        <span className="ml-auto text-muted-foreground">
          Waiting on the roll
        </span>
      )}
    </div>
  );
}
