import {
  type ActorRef,
  type ParseContext,
  parse,
  type TargetRef,
} from "@the-stacks/intent";
import { kindLabel, PARSE_WORDS } from "./labels.ts";

export interface PillContext {
  actor: ActorRef;
  resolve?: ParseContext["resolve"];
  /** A target's display name; default is its id. */
  nameOf?: (t: TargetRef) => string;
}

export type Pill =
  | { ok: true; label: string; targets: string[] }
  | { ok: false; code: string; words: string; detail: string };

/** A line the pill speaks for: a slash verb or a sigil (FR-031). */
const PILL_LINE = /^\s*(\/|@|&|\$|#|\*|"|\(\()/;

/** What the composer would send, live (FR-031). Null for plain prose. Never sent. */
export function pillOf(line: string, ctx: PillContext): Pill | null {
  if (!PILL_LINE.test(line)) return null;
  const parsed = parse(line.trim(), {
    id: "pill",
    actor: ctx.actor,
    source: "composer",
    commit: "draft",
    ...(ctx.resolve ? { resolve: ctx.resolve } : {}),
  });
  if (!parsed.ok) {
    const { code, message } = parsed.refusal;
    const verb = /^\s*\/(\S*)/.exec(line)?.[1] ?? "";
    const words = (PARSE_WORDS[code] ?? message).replace("<verb>", verb);
    return { ok: false, code, words, detail: message };
  }
  const nameOf =
    ctx.nameOf ?? ((t: TargetRef) => ("id" in t ? t.id : `${t.x},${t.y}`));
  return {
    ok: true,
    label: kindLabel(parsed.intent.kind),
    targets: parsed.intent.targets.map(nameOf),
  };
}
