import type { TargetRef } from "@the-stacks/intent";
import type { SessionProjections } from "@the-stacks/session-model";
import { verbsMatching } from "./commands.ts";
import { conditionText } from "./conditions.ts";
import {
  type Band,
  bandRank,
  bandsFrom,
  hpWord,
  viewerCombatantId,
} from "./life-state.ts";

export interface GlossaryEntry {
  /** The actor id a `@` token and `resolverOf` give back. */
  id: string;
  name: string;
  kind: "character" | "monster" | "npc";
  facts: string[];
  /** Distance band from the viewer's own combatant; absent without spatial data (spec 134). */
  band?: Band;
  /** The HP word for a combatant (spec 134 FR-002). */
  hpWord?: string;
}

export interface NounSpan {
  start: number;
  end: number;
  entry: GlossaryEntry;
}

/** Targets beyond the glossary: revealed zones and the current scene's ways on (FR-015, FR-017). */
export interface CompletionTargets {
  zones: ReadonlyArray<{ id: string; name: string }>;
  entities: ReadonlyArray<{ id: string; name: string }>;
  /** Way labels join the bare-word list only. */
  ways: readonly string[];
}

export interface Completion {
  /** What replaces the word: "/attack", "@ana", "Goblin lookout". */
  insert: string;
  /** The name shown in the listbox. */
  label: string;
  /** The id (target completions) or the hint (verbs). */
  detail: string;
  /** A short listbox note: the HP word and "out of reach" (spec 134). */
  note?: string;
}

const isWordChar = (c: string | undefined): boolean =>
  c !== undefined && /[\p{L}\p{N}_]/u.test(c);

/** A one-word name matches by case; a name of two or more words matches either way (FR-018). */
const singleWord = (name: string): boolean => !/\s/.test(name.trim());

/** Whole-word spans of every glossary name in `text`, longest name first, no overlaps. */
export function matchNouns(
  text: string,
  glossary: readonly GlossaryEntry[],
): NounSpan[] {
  const lower = text.toLowerCase();
  const byLength = [...glossary].sort((a, b) => b.name.length - a.name.length);
  const taken: NounSpan[] = [];
  for (const entry of byLength) {
    const exact = singleWord(entry.name);
    const hay = exact ? text : lower;
    const needle = exact ? entry.name : entry.name.toLowerCase();
    for (
      let at = hay.indexOf(needle);
      at !== -1;
      at = hay.indexOf(needle, at + needle.length)
    ) {
      const end = at + needle.length;
      if (isWordChar(text[at - 1]) || isWordChar(text[end])) continue;
      if (taken.some((s) => at < s.end && end > s.start)) continue;
      taken.push({ start: at, end, entry });
    }
  }
  return taken.sort((a, b) => a.start - b.start);
}

const DOWN = new Set(["unconscious", "stable"]);

/**
 * The client glossary (FR-017, D7): party characters, engine combatants that are not party
 * members (no HP or AC), and `cast` NPCs once a visible narration or talk line names them or a
 * visible `arrived` presence row does. Every entry is an actor target.
 */
export function glossaryOf(
  p: Pick<
    SessionProjections,
    | "party"
    | "engine"
    | "scene"
    | "transcript"
    | "scenePresence"
    | "spatial"
    | "viewer"
  >,
): GlossaryEntry[] {
  const out: GlossaryEntry[] = [];
  const bands = p.spatial
    ? bandsFrom(p, viewerCombatantId(p))
    : new Map<string, Band>();
  for (const m of p.party) {
    const facts: string[] = [];
    if (m.class !== undefined && m.level !== undefined)
      facts.push(`${m.class} ${m.level}`);
    if (m.combatant) {
      const { hp, ac, conditions } = m.combatant;
      facts.push(`HP ${hp.current}/${hp.max}`);
      if (ac !== null) facts.push(`AC ${ac}`);
      facts.push(`Conditions: ${conditionText(conditions)}`);
    }
    out.push({
      id: m.characterId,
      name: m.name,
      kind: "character",
      facts,
      band: m.combatantId ? bands.get(m.combatantId) : undefined,
      hpWord: m.combatant
        ? hpWord(m.combatant.hp, m.combatant.lifeState)
        : undefined,
    });
  }
  const partyCombatants = new Set(
    p.party.map((m) => m.combatantId).filter((id) => id !== null),
  );
  for (const [id, c] of Object.entries(p.engine.combatants)) {
    if (partyCombatants.has(id)) continue;
    const facts = [`Conditions: ${conditionText(c.conditions)}`];
    if (c.lifeState === "dead") facts.push("dead");
    else if (DOWN.has(c.lifeState)) facts.push("down");
    out.push({
      id,
      name: c.name,
      kind: "monster",
      facts,
      band: bands.get(id),
      hpWord: hpWord(c.hp, c.lifeState),
    });
  }
  const spoken = p.transcript.flatMap((e) =>
    e.kind === "talk" || e.kind === "narration" ? [e.text] : [],
  );
  for (const npc of p.scene?.cast ?? []) {
    const named = spoken.some(
      (t) =>
        matchNouns(t, [{ id: npc.id, name: npc.name, kind: "npc", facts: [] }])
          .length > 0,
    );
    if (named || p.scenePresence[npc.id]?.reason === "arrived") {
      out.push({
        id: npc.id,
        name: npc.name,
        kind: "npc",
        facts: [npc.role, npc.appearance].filter((f) => f !== ""),
      });
    }
  }
  return out;
}

/** The `ctx.resolve` for `parse`: a name, case-insensitive, to its target (FR-015). */
export function resolverOf(
  glossary: readonly GlossaryEntry[],
  zones: CompletionTargets["zones"] = [],
): (name: string) => TargetRef | null {
  return (name) => {
    const n = name.trim().toLowerCase();
    const hit = glossary.find((g) => g.name.toLowerCase() === n);
    if (hit) return { kind: "actor", id: hit.id };
    const zone = zones.find((z) => z.name.toLowerCase() === n);
    return zone ? { kind: "zone", id: zone.id } : null;
  };
}

const byLabel = (a: Completion, b: Completion): number =>
  a.label.localeCompare(b.label);

/**
 * What Tab offers for the word before the caret (FR-015). The first character picks the list:
 * `/` a verb; `@`, `#`, `&` a target by id, shown with its name; a bare word a glossary name or
 * way label. Matching is by case-insensitive prefix; targets sort alphabetically (OQ-A10).
 */
export function completions(
  word: string,
  glossary: readonly GlossaryEntry[],
  targets: CompletionTargets,
): Completion[] {
  if (word === "") return [];
  const head = word.charAt(0);
  if (head === "/")
    return verbsMatching(word).map((v) => ({
      insert: v.token,
      label: v.token,
      detail: v.hint,
    }));
  const p = word.toLowerCase();
  if (head === "@" || head === "#" || head === "&") {
    const rest = p.slice(1);
    const pool: ReadonlyArray<{ id: string; name: string }> =
      head === "@"
        ? glossary.map((g) => ({ id: g.id, name: g.name }))
        : head === "#"
          ? targets.zones
          : targets.entities;
    const info = new Map(glossary.map((g) => [g.id, g]));
    return pool
      .filter(
        (t) =>
          t.id.toLowerCase().startsWith(rest) ||
          t.name.toLowerCase().startsWith(rest),
      )
      .map((t) => {
        const g = head === "@" ? info.get(t.id) : undefined;
        const note = [g?.hpWord, g?.band === "out" ? "out of reach" : undefined]
          .filter((x) => x !== undefined)
          .join(", ");
        return {
          insert: `${head}${t.id}`,
          label: t.name,
          detail: t.id,
          note: note === "" ? undefined : note,
          rank: bandRank(g?.band),
        };
      })
      .sort((a, b) => a.rank - b.rank || byLabel(a, b))
      .map(({ rank: _rank, ...c }) => c);
  }
  const names = [...glossary.map((g) => g.name), ...targets.ways];
  return names
    .filter((n) => n.toLowerCase().startsWith(p))
    .map((n) => ({ insert: n, label: n, detail: "" }))
    .sort(byLabel);
}
