import { toText } from "@the-stacks/intent";
import type { SessionProjections } from "@the-stacks/session-model";

export const HISTORY_CAP = 50;

/**
 * The viewer's own lines, oldest first (FR-012): `toText` of each of their `p.intents`, plus
 * their `talk` rows that no Intent carries (legacy rows). Consecutive duplicates are dropped and
 * the newest 50 kept. A refused line never reached the log, so it is not here.
 */
export function historyOf(
  p: Pick<SessionProjections, "intents" | "transcript">,
  actor: string,
): string[] {
  const lines: { seq: number; text: string }[] = [];
  for (const v of p.intents) {
    if (v.actor === actor) lines.push({ seq: v.seq, text: toText(v.intent) });
  }
  for (const e of p.transcript) {
    if (e.kind !== "talk" || e.actor !== actor) continue;
    const carried = p.intents.some(
      (v) => v.seq === e.seq + 1 && v.actor === e.actor,
    );
    if (!carried) lines.push({ seq: e.seq, text: e.text });
  }
  lines.sort((a, b) => a.seq - b.seq);
  const out: string[] = [];
  for (const { text } of lines) {
    if (text !== "" && out.at(-1) !== text) out.push(text);
  }
  return out.slice(-HISTORY_CAP);
}

export interface HistoryState {
  entries: readonly string[];
  /** The entry shown now; null while the composer holds the live line. */
  index: number | null;
  /** The unsent line saved at the first Up. */
  saved: string;
}

export const historyState = (entries: readonly string[]): HistoryState => ({
  entries,
  index: null,
  saved: "",
});

/**
 * The Up/Down walk (FR-013). `text` is what the composer shows next; null means leave it alone.
 * Down past the newest entry restores the saved unsent line.
 */
export function step(
  state: HistoryState,
  dir: "up" | "down",
  current: string,
): { state: HistoryState; text: string | null } {
  const last = state.entries.length - 1;
  if (dir === "up") {
    if (last < 0) return { state, text: null };
    const index = state.index === null ? last : Math.max(0, state.index - 1);
    const saved = state.index === null ? current : state.saved;
    return {
      state: { ...state, index, saved },
      text: state.entries[index] as string,
    };
  }
  if (state.index === null) return { state, text: null };
  if (state.index < last) {
    const index = state.index + 1;
    return {
      state: { ...state, index },
      text: state.entries[index] as string,
    };
  }
  return { state: { ...state, index: null, saved: "" }, text: state.saved };
}
