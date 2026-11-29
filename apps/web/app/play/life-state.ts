import type { SessionProjections } from "@the-stacks/session-model";
import { conditionText } from "./conditions.ts";

export type Band = "engaged" | "near" | "far" | "out";

const RANK: Record<Band | "unknown", number> = {
  engaged: 0,
  near: 1,
  far: 2,
  out: 3,
  unknown: 4,
};

/** Sort key for a band; unknown sorts last. */
export const bandRank = (b: Band | undefined): number => RANK[b ?? "unknown"];

type LifeState = "conscious" | "unconscious" | "stable" | "dead";

/**
 * The HP word (spec 134 FR-002): never a raw monster number. Dead, down and stable come from
 * the life state; a conscious combatant is unhurt, hurt, or bloodied (half HP or less).
 */
export function hpWord(
  hp: { current: number; max: number },
  lifeState: LifeState,
): string {
  if (lifeState === "dead") return "dead";
  if (lifeState === "unconscious") return "down";
  if (lifeState === "stable") return "stable";
  if (hp.current >= hp.max) return "unhurt";
  return hp.current * 2 <= hp.max ? "bloodied" : "hurt";
}

/** Bands from `fromZone` by fewest passable edges: same zone engaged, 1 near, 2 far, else out. */
export function bandsFrom(
  p: Pick<SessionProjections, "spatial">,
  fromCombatantId: string | null,
): Map<string, Band> {
  const out = new Map<string, Band>();
  const { placements, map, space } = p.spatial;
  const edges = (space ?? map)?.edges ?? [];
  const start = fromCombatantId ? placements[fromCombatantId] : undefined;
  if (start === undefined) return out;
  const adj = new Map<string, string[]>();
  for (const e of edges) {
    if (e.kind === "blocked") continue;
    adj.set(e.from, [...(adj.get(e.from) ?? []), e.to]);
    adj.set(e.to, [...(adj.get(e.to) ?? []), e.from]);
  }
  const depth = new Map<string, number>([[start, 0]]);
  let frontier = [start];
  for (let d = 1; d <= 2; d++) {
    const next: string[] = [];
    for (const u of frontier)
      for (const v of adj.get(u) ?? []) {
        if (depth.has(v)) continue;
        depth.set(v, d);
        next.push(v);
      }
    frontier = next;
  }
  const names: Band[] = ["engaged", "near", "far"];
  for (const [id, zone] of Object.entries(placements)) {
    out.set(id, names[depth.get(zone) ?? 3] ?? "out");
  }
  return out;
}

/** The viewing player's own combatant id, or null (DM, spectator, no sheet). */
export function viewerCombatantId(
  p: Pick<SessionProjections, "party" | "viewer">,
): string | null {
  if (p.viewer.role !== "player") return null;
  const uid = p.viewer.userId;
  return (
    p.party.find(
      (m) => m.controller.kind === "player" && m.controller.userId === uid,
    )?.combatantId ?? null
  );
}

export interface LifeRow {
  id: string;
  name: string;
  /** The word shown: dead, down, stable, or an HP word. */
  word: string;
  /** Dead, down, stable carry a colour class beside the word. */
  tone: "dead" | "down" | "stable" | "ok";
  conditions: string;
  /** "1/3 saves, 0/3 failures" for a downed combatant with death saves; else null. */
  saves: string | null;
}

/** Margin life-state rows: every engine combatant, party first (spec 134 FR-004). */
export function lifeRows(
  p: Pick<SessionProjections, "engine" | "party">,
): LifeRow[] {
  const partyIds = new Set(p.party.map((m) => m.combatantId));
  const rows = Object.entries(p.engine.combatants).map(([id, c]) => {
    const word = hpWord(c.hp, c.lifeState);
    const tone: LifeRow["tone"] =
      c.lifeState === "dead"
        ? "dead"
        : c.lifeState === "unconscious"
          ? "down"
          : c.lifeState === "stable"
            ? "stable"
            : "ok";
    const saves =
      c.lifeState === "unconscious" && c.zeroHpRule === "death-saves"
        ? `saves ${c.deathSaves.successes}/3, fails ${c.deathSaves.failures}/3`
        : null;
    return {
      row: {
        id,
        name: c.name,
        word,
        tone,
        conditions: conditionText(c.conditions),
        saves,
      } satisfies LifeRow,
      party: partyIds.has(id),
    };
  });
  return [...rows.filter((r) => r.party), ...rows.filter((r) => !r.party)].map(
    (r) => r.row,
  );
}

/** Revealed zones for the chips, in map order; hidden zones never listed. */
export function zoneChips(
  p: Pick<SessionProjections, "spatial">,
): { id: string; name: string }[] {
  return (p.spatial.map?.zones ?? [])
    .filter((z) => !z.hidden)
    .map((z) => ({ id: z.id, name: z.name }));
}
