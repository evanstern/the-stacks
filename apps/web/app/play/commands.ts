import { type IntentKind, KIND_RULES } from "@the-stacks/intent";
import { kindLabel } from "./labels.ts";

export interface VerbOption {
  /** The token as typed, with its slash: "/attack". */
  token: string;
  /** Display words beside the token. */
  hint: string;
}

/**
 * The slash verbs the parser accepts, with the kind each one builds (contract §8.3). A verb is
 * offered to a player only when its kind's `KIND_RULES` seats include the player seat.
 */
const VERB_KIND: ReadonlyArray<readonly [string, IntentKind]> = [
  ["say", "say"],
  ["to", "say_to"],
  ["me", "emote"],
  ["ask", "ask_dm"],
  ["ooc", "ooc"],
  ["p", "party"],
  ["w", "whisper"],
  ["do", "attempt"],
  ["check", "check"],
  ["save", "save"],
  ["contest", "contest"],
  ["attack", "attack"],
  ["cast", "cast"],
  ["dash", "dash"],
  ["dodge", "dodge"],
  ["disengage", "disengage"],
  ["hide", "hide"],
  ["delay", "delay"],
  ["stand", "stand"],
  ["prone", "drop_prone"],
  ["end", "end_turn"],
  ["recap", "recap"],
  ["drop-concentration", "concentration_drop"],
  ["help", "help"],
  ["ready", "ready"],
  ["predeclare", "predeclare"],
  ["search", "search"],
  ["utilize", "use_object"],
  ["grapple", "grapple"],
  ["shove", "shove"],
  ["move", "move"],
  ["react", "react"],
  ["use", "use_item"],
  ["give", "give"],
  ["equip", "equip"],
  ["drop", "drop"],
  ["rest", "rest_short"],
  ["roll", "roll"],
  ["r", "roll_free"],
  ["level", "level_choice"],
  ["bookmark", "bookmark"],
];

/** The verbs a player seat may send (FR-014a), then `/?` for help. Built once. */
export const PLAYER_VERBS: readonly VerbOption[] = [
  ...VERB_KIND.filter(([, kind]) =>
    KIND_RULES[kind].seats.includes("player"),
  ).map(([verb, kind]) => ({ token: `/${verb}`, hint: kindLabel(kind) })),
  { token: "/?", hint: "help" },
];

/** The verbs whose token starts with the typed `/word`, case-insensitively, in list order. */
export function verbsMatching(prefix: string): VerbOption[] {
  const p = prefix.toLowerCase();
  return PLAYER_VERBS.filter((v) => v.token.startsWith(p));
}
