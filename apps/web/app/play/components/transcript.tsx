import { useState } from "react";
import type { GlossaryEntry } from "../glossary.ts";
import { narrationRows } from "../narration-rows.ts";
import type { ReactionCommands, ReactionPolicy } from "../reactions.ts";
import type { TableCommands } from "../source.ts";
import type { StreamItem } from "../stream.ts";
import { ActionCard } from "./action-card.tsx";
import { ConfirmEditor } from "./confirm-editor.tsx";
import { ConfirmRow } from "./confirm-row.tsx";
import { ReactionPolicyControl, ReactionRow } from "./reaction-row.tsx";
import { RollRequestRow } from "./roll-request-row.tsx";
import { RollRow } from "./roll-row.tsx";
import { RoomBlock } from "./room-block.tsx";

function Narration({
  text,
  showRules = true,
}: {
  text: string;
  showRules?: boolean;
}) {
  const { prose, rules } = narrationRows(text);
  return (
    <div className="flex flex-col gap-1 break-words font-serif">
      {prose.map((seg) =>
        seg.kind === "dialogue" ? (
          <p
            key={seg.text}
            data-kind="dialogue"
            className="whitespace-pre-line text-foreground"
          >
            {seg.text}
          </p>
        ) : (
          <p
            key={seg.text}
            className="whitespace-pre-line italic text-muted-foreground"
          >
            {seg.text}
          </p>
        ),
      )}
      {(showRules ? rules : []).map((line) => (
        <p
          key={line}
          data-kind="rules"
          className="font-sans text-sm text-muted-foreground"
        >
          {line}
        </p>
      ))}
    </div>
  );
}

export type TranscriptCommands = Pick<
  TableCommands,
  "commit" | "withdraw" | "accept" | "suggest" | "sendIntent"
>;

export function Transcript({
  items,
  commands,
  onNotQuite,
  draft,
  glossary,
  reactionCommands,
  onRollRequestAnswer,
  reactionPolicy,
  onReactionPolicyChange,
}: {
  items: readonly StreamItem[];
  commands: TranscriptCommands;
  /** Not quite: move focus to the composer (FR-017). */
  onNotQuite: () => void;
  /** The one draft path (FR-019a); absent for a viewer who controls no character. */
  draft?: (seed: string) => void;
  glossary?: readonly GlossaryEntry[];
  /** Spec 135: answer and extend a reaction offer. */
  reactionCommands?: ReactionCommands;
  /** Spec 135: answer a roll request addressed to this viewer. */
  onRollRequestAnswer?: (
    request: Extract<StreamItem, { kind: "rollRequest" }>,
  ) => boolean;
  /** Spec 135 FR-004: policy per reaction, held by the caller in session config. */
  reactionPolicy?: Partial<Record<string, ReactionPolicy>>;
  onReactionPolicyChange?: (reaction: string, policy: ReactionPolicy) => void;
}) {
  // The seq of the `say` line whose inline editor is open (one at a time).
  const [editing, setEditing] = useState<number | null>(null);
  if (items.length === 0) {
    return <p className="text-sm text-muted-foreground">Nothing said yet.</p>;
  }
  return (
    <>
      {onReactionPolicyChange && (
        <ReactionPolicyControl
          reaction="opportunity_attack"
          value={reactionPolicy?.opportunity_attack ?? "ask"}
          onChange={(policy) =>
            onReactionPolicyChange("opportunity_attack", policy)
          }
        />
      )}
      <ol
        role="log"
        aria-live="polite"
        aria-label="Table stream"
        className="flex flex-col gap-3"
      >
        {items.map((entry) => {
          const item = entry.kind === "transcript" ? entry.item : null;
          return (
            <li key={`${entry.kind}-${entry.seq}`}>
              {entry.kind === "roll" ? (
                <RollRow roll={entry} />
              ) : entry.kind === "reaction" ? (
                <ReactionRow reaction={entry} commands={reactionCommands} />
              ) : entry.kind === "rollRequest" ? (
                <RollRequestRow
                  request={entry}
                  onAnswer={onRollRequestAnswer}
                />
              ) : entry.kind === "room" ? (
                <RoomBlock room={entry} draft={draft} glossary={glossary} />
              ) : entry.kind === "rules" ? (
                <p data-kind="rules" className="text-sm text-muted-foreground">
                  {entry.text}
                </p>
              ) : !item ? null : item.kind === "talk" ? (
                <div
                  className={
                    item.npcSay && !item.askDm
                      ? "parchment-fibre max-w-[68ch]"
                      : undefined
                  }
                >
                  <p
                    data-kind={
                      item.channel === "ic" && !item.askDm
                        ? "dialogue"
                        : undefined
                    }
                    data-ask-dm={item.askDm ? "true" : undefined}
                    className={
                      item.askDm
                        ? "rounded-md bg-accent px-2 py-1"
                        : item.channel === "ic"
                          ? item.npcSay
                            ? "font-serif"
                            : "font-serif italic"
                          : undefined
                    }
                  >
                    <strong className="font-sans">
                      {item.characterLabel ?? item.actorLabel}
                    </strong>{" "}
                    <span className="rounded-full bg-secondary px-2 py-0.5 text-xs">
                      {item.askDm
                        ? "Asks the DM"
                        : item.channel === "ic"
                          ? "IC"
                          : "Table talk"}
                    </span>
                    {item.whisper && (
                      <span className="ml-1 rounded-full bg-proc-surface px-2 py-0.5 text-xs text-proc">
                        Whisper
                      </span>
                    )}{" "}
                    {item.text}
                  </p>
                  {item.confirmable && item.characterId && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setEditing(editing === item.seq ? null : item.seq)
                        }
                        className="mt-1 rounded-md border border-border px-3 py-1 text-sm hover:bg-accent"
                      >
                        Confirm as action…
                      </button>
                      {editing === item.seq && (
                        <ConfirmEditor
                          characterId={item.characterId}
                          readSeq={item.seq}
                          initialText={item.text}
                          onSuggest={commands.suggest}
                          onClose={() => setEditing(null)}
                        />
                      )}
                    </>
                  )}
                </div>
              ) : item.kind === "aside" ? (
                <p
                  data-kind="aside"
                  className="rounded-md border-l-2 border-border pl-3 text-sm text-muted-foreground"
                >
                  <strong>DM aside</strong> {item.text}
                </p>
              ) : item.kind === "confirm" ? (
                <ConfirmRow
                  confirm={item.confirm}
                  onAccept={commands.accept}
                  onNotQuite={onNotQuite}
                />
              ) : item.kind === "intent" ? (
                <p className="text-sm">
                  <strong>{item.actorLabel}</strong> {item.text}
                  {item.declaredIntent && (
                    <button
                      type="button"
                      onClick={() =>
                        item.declaredIntent &&
                        commands.sendIntent({
                          ...item.declaredIntent,
                          commit: "confirmed",
                        })
                      }
                      className="ml-2 rounded-md border border-border px-3 py-1 text-sm hover:bg-accent"
                    >
                      Confirm
                    </button>
                  )}
                </p>
              ) : item.kind === "floor" ? (
                <p
                  data-kind="floor"
                  className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground"
                >
                  {item.text}
                </p>
              ) : item.kind === "narration-stream" ? (
                <div
                  data-kind="narration-stream"
                  aria-busy="true"
                  className="parchment-fibre max-w-[68ch] break-words font-serif italic text-muted-foreground"
                >
                  <p className="font-sans text-xs font-medium uppercase not-italic tracking-wide">
                    The DM is narrating
                  </p>
                  {item.rows && (
                    <div className="not-italic">
                      <Narration text={item.rows} />
                    </div>
                  )}
                  {item.prose && (
                    <p className="whitespace-pre-line">{item.prose}</p>
                  )}
                </div>
              ) : item.kind === "narration" ? (
                <div
                  data-kind="narration"
                  className="parchment-fibre max-w-[68ch]"
                >
                  <Narration text={item.text} showRules={false} />
                </div>
              ) : (
                <ActionCard
                  card={item.card}
                  onCommit={commands.commit}
                  onWithdraw={commands.withdraw}
                />
              )}
            </li>
          );
        })}
      </ol>
    </>
  );
}
