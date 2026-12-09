import type { LibraryJob } from "@the-stacks/shared";
import { useRouteLoaderData } from "react-router";
import type { Citation, PassageKind } from "~/ask/types";
import { type EntityKind, EntityLink } from "~/components/entity-link";
import { jobDetail, pill, STAGES, stageIndex } from "~/library/books";
import type { loader as rootLoader } from "~/root";
import { OperatorOnly } from "~/shell/operator-only";
import { MiniStrip } from "../play/components/mini-strip.tsx";
import { NounText } from "../play/components/noun-text.tsx";
import { PartyPanel } from "../play/components/party-panel.tsx";
import { StatusStrip } from "../play/components/status-strip.tsx";
import { Transcript } from "../play/components/transcript.tsx";
import type { GlossaryEntry } from "../play/glossary.ts";
import type { PartyRow } from "../play/party.ts";
import type { StreamItem } from "../play/stream.ts";
import type { ModeView, OrderEntry } from "../play/view-model.ts";
import { CitationMarker, SourceCard } from "./ask.tsx";

/**
 * The /design specimen (spec 142 T032, Gate 4): the real components on fixture data, so
 * render-states.mjs can shoot and measure them. Copy comes from the greyhollow-ford-duo seed
 * and packages/srd. Operator only; it sends nothing.
 */

const SNAG: GlossaryEntry = {
  id: "snag",
  name: "Snag",
  kind: "monster",
  facts: [
    "Snag — Goblin Boss",
    "Small Fey (Goblinoid), Chaotic Neutral",
    "AC 17 · HP 21 (6d6) · Speed 30 ft.",
    "Carries a bell clapper on a thong.",
  ],
};
const GLOSSARY = [SNAG];

const NARRATION =
  "Wenna jerks her chin at the smoke rising from the reeds downriver. “That's Snag's lot. They took the clapper off my bell, by the old water.”";

const ORDER: OrderEntry[] = [
  ["kestrel", "Kestrel", true, false, true],
  ["snag", "Snag", false, true, false],
  ["tamsin", "Tamsin", false, false, false],
  ["lookout", "Goblin lookout", false, false, false],
  ["odo", "Brother Odo", false, false, false],
].map(([combatantId, label, isActive, isNext, isViewer]) => ({
  combatantId: combatantId as string,
  label: label as string,
  isActive: isActive as boolean,
  isNext: isNext as boolean,
  isViewer: isViewer as boolean,
}));

const MODE: ModeView = {
  mode: "turn",
  activeActor: "kestrel",
  activeLabel: "Kestrel",
  isViewersTurn: true,
  held: false,
  order: ORDER,
};

const PARTY: PartyRow[] = [
  {
    characterId: "kestrel",
    name: "Kestrel",
    controller: "You",
    isAi: false,
    isOwn: true,
    classLevel: "Rogue 1",
    hp: { current: 9, max: 9, temp: 0 },
    ac: 14,
  },
  {
    characterId: "tamsin",
    name: "Tamsin",
    controller: "Player",
    isAi: false,
    isOwn: false,
    classLevel: "Fighter 1",
    hp: { current: 13, max: 13, temp: 0 },
    ac: 16,
  },
  {
    characterId: "odo",
    name: "Brother Odo",
    controller: "AI companion",
    isAi: true,
    isOwn: false,
    classLevel: "Cleric 1",
    hp: { current: 10, max: 10, temp: 0 },
    ac: 15,
  },
];

const base = { pinned: false } as const;
const STREAM: StreamItem[] = [
  {
    ...base,
    seq: 1,
    category: "ic",
    kind: "room",
    heading: "The reed-camp",
    description:
      "A mud island thirty feet across, ringed by reeds; the fire gives half cover to anyone behind it.",
    ways: [
      {
        label: "back along the causeway",
        draft: "I go back along the causeway",
      },
      { label: "into the reeds", draft: "I slip into the reeds" },
    ],
    party: "Kestrel, Tamsin, Brother Odo",
  },
  {
    ...base,
    seq: 2,
    category: "ic",
    kind: "transcript",
    item: { kind: "narration", seq: 2, text: NARRATION },
  },
  {
    ...base,
    seq: 3,
    category: "ic",
    kind: "transcript",
    item: {
      kind: "talk",
      seq: 3,
      actorLabel: "DM",
      text: "“Who's asking? …Three of you. Fine. Come up slow.”",
      channel: "ic",
      characterId: null,
      characterLabel: "Wenna Marsh",
      whisper: false,
      askDm: false,
      confirmable: false,
      npcSay: true,
    },
  },
  {
    ...base,
    seq: 4,
    category: "ic",
    kind: "transcript",
    item: {
      kind: "talk",
      seq: 4,
      actorLabel: "Tamsin",
      text: "Wenna? We heard the bell's gone quiet. We're here to help.",
      channel: "ic",
      characterId: "tamsin",
      characterLabel: "Tamsin",
      whisper: false,
      askDm: false,
      confirmable: false,
    },
  },
  {
    ...base,
    seq: 5,
    category: "table",
    kind: "transcript",
    item: {
      kind: "talk",
      seq: 5,
      actorLabel: "Kestrel",
      text: "brb, getting tea",
      channel: "ooc",
      characterId: "kestrel",
      characterLabel: "Kestrel",
      whisper: false,
      askDm: false,
      confirmable: false,
    },
  },
  {
    ...base,
    seq: 6,
    category: "ic",
    kind: "roll",
    summary: "Kestrel — Shortbow vs Goblin lookout · 19 · Hit",
    detail: [
      "Bonus: DEX +3, Proficiency +2",
      "Target: AC 15 (Goblin Warrior) · no cover",
      "Damage: 1d6 (4) + 3 = 7 Piercing",
    ],
    dice: [{ sides: 20, faces: [14], kept: [true] }],
    total: 19,
  },
  {
    ...base,
    seq: 7,
    category: "ic",
    kind: "transcript",
    item: {
      kind: "confirm",
      seq: 7,
      confirm: {
        suggestionId: "s1",
        readSeq: 5,
        lines: [
          {
            itemId: "i1",
            text: "Kestrel climbs the ladder to the loft, quietly — Stealth.",
            kindLabel: "Action",
            state: "live",
            canAccept: true,
            waitingOn: null,
          },
          {
            itemId: "i2",
            text: "Tamsin keeps watch at the door.",
            kindLabel: "Action",
            state: "confirmed",
            canAccept: false,
            waitingOn: null,
          },
        ],
      },
    },
  },
];

const noop = () => true;
const COMMANDS = {
  commit: noop,
  withdraw: noop,
  accept: noop,
  suggest: noop,
  sendIntent: noop,
} as never;

const ENTITIES: { kind: EntityKind; name: string }[] = [
  { kind: "spell", name: "Sleep" },
  { kind: "condition", name: "Prone" },
  { kind: "action", name: "Dash" },
  { kind: "rule", name: "half cover" },
  { kind: "item", name: "Shortbow" },
  { kind: "monster", name: "Goblin Boss" },
];

const COVER_TABLE =
  "Cover\nHalf Cover: +2 bonus to AC and Dexterity saving throws\nThree-Quarters Cover: +5 bonus to AC and Dexterity saving throws\nTotal Cover: can't be targeted directly";
const GOBLIN_BOSS =
  "Goblin Boss\nSmall Fey (Goblinoid), Chaotic Neutral\nAC 17 · HP 21 (6d6) · Speed 30 ft.\nSTR 10 (+0) DEX 15 (+2) CON 10 (+0) INT 10 (+0) WIS 8 (−1) CHA 10 (+0)";

function cite(
  n: number,
  kind: PassageKind,
  section: string[],
  text: string,
  quote: string,
): Citation {
  const start = Math.max(0, text.indexOf(quote));
  return {
    n,
    chunkId: `c${n}`,
    documentId: "srd-5-2-1",
    book: "SRD 5.2.1",
    section,
    quote,
    span: { start: 0, end: text.length },
    passage: { kind, text, span: { start: 0, end: text.length } },
    quoteInPassage: { start, end: start + quote.length },
  };
}

// Table directly above statBlock (T032): the two materials meet in one stack.
const CITATIONS: Citation[] = [
  cite(1, "heading", ["Playing the Game", "Combat"], "Cover", "Cover"),
  cite(
    2,
    "prose",
    ["Playing the Game", "Combat", "Cover"],
    "Walls, trees, creatures and other obstacles can provide cover during combat, making a target more difficult to harm.",
    "provide cover during combat",
  ),
  cite(
    3,
    "list",
    ["Playing the Game", "Combat", "Attack Rolls"],
    "1: Choose a target.\n2: Determine modifiers.\n3: Resolve the attack.",
    "Determine modifiers",
  ),
  cite(
    4,
    "sidebar",
    ["Playing the Game", "Combat", "Optional Rule"],
    "Flanking is not part of the SRD combat rules. Tables may add it by agreement.",
    "Flanking is not part of the SRD combat rules",
  ),
  cite(
    5,
    "table",
    ["Playing the Game", "Combat", "Cover"],
    COVER_TABLE,
    "Three-Quarters Cover: +5 bonus to AC",
  ),
  cite(
    6,
    "statBlock",
    ["Monsters A–Z", "Goblin Boss"],
    GOBLIN_BOSS,
    "AC 17 · HP 21 (6d6)",
  ),
];

const NOW = "2026-12-09T10:00:00.000Z";
function job(
  id: string,
  book: string,
  status: LibraryJob["status"],
  stage: LibraryJob["stage"],
  result: LibraryJob["result"],
  error: string | null = null,
): LibraryJob {
  return {
    id,
    book,
    status,
    stage,
    format: "zip",
    filename: `${book}.zip`,
    bytes: 4_200_000,
    attempts: error ? 2 : 1,
    createdAt: NOW,
    startedAt: NOW,
    finishedAt: status === "running" || status === "queued" ? null : NOW,
    heartbeatAt: null,
    result,
    error,
  };
}
const embedded = {
  documentId: "d1",
  chunkCount: 1210,
  pages: 364,
  embedding: { status: "embedded", model: "bge-small", count: 1210 },
} as const;
const JOBS: LibraryJob[] = [
  job("j1", "Basic Rules", "succeeded", null, embedded),
  job("j2", "Monster Manual", "succeeded", null, {
    ...embedded,
    embedding: { status: "skipped", reason: "embedding off" },
  }),
  job("j3", "Player's Handbook", "running", "parse", null),
  job("j4", "Adventure Notes", "queued", null, null),
  job("j5", "Corrupt Export", "failed", null, null, "Not a D&D Beyond export"),
];

// Copied from routes/books.tsx (their classes are not exported from the route module).
function pillClass(j: LibraryJob): string {
  const b = "shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold";
  if (j.status === "failed")
    return `${b} bg-destructive-surface text-destructive`;
  if (j.status === "succeeded") {
    return j.result?.embedding.status === "embedded"
      ? `${b} bg-ok-surface text-ok`
      : `${b} border border-border bg-muted text-muted-foreground`;
  }
  return `${b} bg-proc-surface text-proc`;
}
function stageClass(current: number, index: number): string {
  const b = "rounded-full px-2 py-0.5 capitalize";
  if (current === STAGES.length || index < current)
    return `${b} bg-ok-surface text-ok`;
  if (index === current)
    return `${b} bg-primary font-semibold text-primary-foreground`;
  return `${b} bg-queued-surface text-muted-foreground`;
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section data-specimen={id} className="flex flex-col gap-3">
      <h2 className="section-heading text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export default function DesignSpecimen() {
  const root = useRouteLoaderData<typeof rootLoader>("root");
  if (root?.user?.role !== "operator") {
    return (
      <OperatorOnly message="The design specimen is available to the operator only." />
    );
  }
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8 p-4 sm:p-6">
      <h1 className="text-xl font-semibold">Design specimen</h1>

      <Section id="stream" title="The stream">
        <Transcript
          items={STREAM}
          commands={COMMANDS}
          onNotQuite={() => {}}
          draft={() => {}}
          glossary={GLOSSARY}
        />
      </Section>

      <Section id="noun" title="A monster noun with its expansion open">
        <div className="parchment-fibre max-w-[68ch] font-serif">
          <NounText text={NARRATION} glossary={GLOSSARY} defaultOpen />
        </div>
      </Section>

      <Section id="party" title="Party, turn order and strips">
        <PartyPanel rows={PARTY} order={ORDER} />
        <StatusStrip own={PARTY[0]} conditions={[]} mode={MODE} />
        <MiniStrip party={PARTY} mode={MODE} />
      </Section>

      <Section id="ask" title="An Ask answer and its sources">
        <div className="rounded-2xl bg-card px-3 py-2 font-serif text-sm">
          <p className="whitespace-pre-wrap">
            Half cover gives +2 to AC and Dexterity saves
            <CitationMarker
              n={5}
              citation={CITATIONS[4]}
              pressed
              onClick={() => {}}
            />
            ; a Goblin Boss has AC 17
            <CitationMarker
              n={6}
              citation={CITATIONS[5]}
              pressed={false}
              onClick={() => {}}
            />
            .
          </p>
        </div>
        <div className="flex flex-col gap-3">
          {CITATIONS.map((c) => (
            <SourceCard key={c.n} citation={c} />
          ))}
        </div>
      </Section>

      <Section id="entities" title="Entity links">
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          {ENTITIES.map((e) => (
            <EntityLink key={e.kind} kind={e.kind} name={e.name} />
          ))}
        </p>
      </Section>

      <Section id="library" title="Library rows">
        <ul className="flex flex-col gap-2">
          {JOBS.map((j) => (
            <li
              key={j.id}
              className="rounded-lg border border-border bg-card p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium">{j.book}</span>
                <span className={pillClass(j)}>{pill(j)}</span>
              </div>
              <ol
                aria-label="Ingestion stage"
                className="mt-2 flex gap-1 text-xs"
              >
                {STAGES.map((stage, index) => (
                  <li key={stage} className={stageClass(stageIndex(j), index)}>
                    {stage}
                  </li>
                ))}
              </ol>
              {jobDetail(j) && (
                <p className="mt-1 text-xs text-muted-foreground">
                  {jobDetail(j)}
                </p>
              )}
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
