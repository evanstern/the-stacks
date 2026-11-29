import {
  type ActorRef,
  type Intent,
  type TargetRef,
  toText,
} from "@the-stacks/intent";
import {
  type Ref,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import { PLAYER_VERBS } from "../commands.ts";
import {
  type Completion,
  type CompletionTargets,
  completions,
  type GlossaryEntry,
  resolverOf,
} from "../glossary.ts";
import { type HistoryState, historyState, step } from "../history.ts";
import { type Pill, pillOf } from "../pill.ts";
import { routeSend } from "../send.ts";
import type { TableCommands } from "../source.ts";
import type { ComposerView } from "../view-model.ts";
import { IntentPill } from "./intent-pill.tsx";

export type ComposerCommands = Pick<
  TableCommands,
  "sendIntent" | "sendTalk" | "declareAction" | "commit"
>;

const NO_TARGETS: CompletionTargets = { zones: [], entities: [], ways: [] };

/**
 * Keyboard on one listbox option (FR-016, OQ-A12): Enter or Space picks, Escape dismisses, and
 * either way focus returns to the input. Shared by the Speaker and the shared listbox.
 */
export function optionKey(
  key: string,
  on: { pick: () => void; dismiss: () => void; focusInput: () => void },
  space = true,
): boolean {
  if (key === "Enter" || (space && key === " ")) {
    on.pick();
    on.focusInput();
    return true;
  }
  if (key === "Escape") {
    on.dismiss();
    on.focusInput();
    return true;
  }
  return false;
}

const lastWord = (before: string): string => /(\S*)$/.exec(before)?.[1] ?? "";

const HINT_ID = "composer-hint";
const OOC_LABEL = "You (out of character)";
const isOocLine = (t: string) => /^\s*(\(\(|\/ooc(\s|$))/i.test(t);
const isAskLine = (t: string) =>
  /^\s*(@dm(?![\p{L}\p{N}_-])|\/ask(\s|$))/iu.test(t);

/** The viewer's pending send clears once its own row reaches the projection (FR-032). */
/** The one draft path (FR-019a): TableView calls this; nothing is sent. */
export interface ComposerHandle {
  draft(seed: Intent | string): void;
}

export interface Pending {
  id: string;
  kind: "intent" | "action";
}
export const settled = (
  pending: Pending | null,
  echoedIds: readonly string[],
): boolean => pending !== null && echoedIds.includes(pending.id);

/** The words of the `/?` help block (FR-014a). */
const HELP_INTRO =
  "Type / for a command, @ for a person, # for a place, & for a thing. Tab completes. Up recalls your last line.";

/**
 * The one composer (spec 066 FR-001 to FR-003, FR-022, FR-026; spec 091 FR-013 to FR-016, FR-031,
 * FR-032). One Send. Every line goes through `routeSend`; a parse refusal shows here and sends
 * nothing. A sent line stays, read-only, until its own row echoes.
 */
export function Composer({
  composer,
  commands,
  disabled,
  notice,
  thinking = false,
  inputRef,
  handle,
  glossary = [],
  targets = NO_TARGETS,
  history = [],
  echoedIds = [],
}: {
  composer: ComposerView;
  commands: ComposerCommands;
  disabled: boolean;
  notice: string | null;
  /** "The DM is reading the table…" is showing (FR-025). */
  thinking?: boolean;
  inputRef?: Ref<HTMLInputElement>;
  handle?: Ref<ComposerHandle>;
  glossary?: readonly GlossaryEntry[];
  targets?: CompletionTargets;
  /** The viewer's own lines, oldest first (FR-012). */
  history?: readonly string[];
  /** Ids of the viewer's own rows in `p.intents` and `p.actions` (FR-032). */
  echoedIds?: readonly string[];
}) {
  const [text, setText] = useState("");
  const [chosen, setChosen] = useState<number>(0);
  const [speakerOpen, setSpeakerOpen] = useState(false);
  const [dismissed, setDismissed] = useState<string | null>(null);
  const [tabList, setTabList] = useState<Completion[] | null>(null);
  const [active, setActive] = useState(-1);
  const [helpOpen, setHelpOpen] = useState(false);
  const [refusal, setRefusal] = useState<string | null>(null);
  const [interrupting, setInterrupting] = useState(false);
  const [pending, setPending] = useState<Pending | null>(null);
  const local = useRef<HTMLInputElement | null>(null);
  const walk = useRef<HistoryState>(historyState(history));
  const setRefs = (el: HTMLInputElement | null) => {
    local.current = el;
    if (typeof inputRef === "function") inputRef(el);
    else if (inputRef) inputRef.current = el;
  };
  const focusInput = () => local.current?.focus();
  useImperativeHandle(handle, () => ({
    draft(seed) {
      const next = typeof seed === "string" ? seed : toText(seed);
      const real = composer.speakers.findIndex((s) => !s.ooc);
      if (real >= 0) setChosen(real);
      setText(next);
      setInterrupting(false);
      setTabList(null);
      setActive(-1);
      setDismissed(null);
      setRefusal(null);
      walk.current = historyState(history);
      const el = local.current;
      if (el) {
        el.focus();
        requestAnimationFrame(() =>
          el.setSelectionRange(next.length, next.length),
        );
      }
    },
  }));

  // Keep-until-echo (FR-032): the row landed, so the line is done.
  const done = settled(pending, echoedIds);
  useEffect(() => {
    if (done) {
      setPending(null);
      setText("");
      setRefusal(null);
    }
  }, [done]);
  // A refusal for the request: re-enable the input and keep the line.
  // biome-ignore lint/correctness/useExhaustiveDependencies: only a new notice releases the wait.
  useEffect(() => {
    if (notice !== null) setPending(null);
  }, [notice]);

  const speaker = composer.speakers[chosen] ?? composer.speakers[0];
  const lineOoc = isOocLine(text);
  const ooc = (speaker?.ooc ?? false) || lineOoc;
  // The character the line is for: the chosen one, else the first real speaker.
  const real =
    speaker && !speaker.ooc ? speaker : composer.speakers.find((s) => !s.ooc);
  const actor: ActorRef | null = real
    ? real.id === null
      ? { kind: "dm" }
      : { kind: "pc", id: real.id }
    : null;
  const shownLabel = lineOoc ? OOC_LABEL : (speaker?.label ?? OOC_LABEL);
  const empty = text.trim().length === 0;
  const resolve = useMemo(
    () => resolverOf(glossary, targets.zones),
    [glossary, targets.zones],
  );
  const pill: Pill | null = useMemo(
    () =>
      pillOf(text, {
        actor: actor ?? { kind: "dm" },
        resolve,
        nameOf: (t: TargetRef) => {
          const id = "id" in t ? t.id : "";
          return (
            glossary.find((g) => g.id === id)?.name ??
            targets.zones.find((z) => z.id === id)?.name ??
            targets.entities.find((e) => e.id === id)?.name ??
            id
          );
        },
      }),
    [text, actor, resolve, glossary, targets],
  );

  // The shared listbox (FR-016): verbs at the line start, @ # & targets anywhere, or a Tab list.
  const word = lastWord(text);
  const auto: Completion[] = useMemo(() => {
    if (word === "" || dismissed === text) return [];
    const head = word.charAt(0);
    if (head === "/" && word === text.trimStart() && !word.includes(" "))
      return completions(word, glossary, targets);
    if (head === "@" || head === "#" || head === "&") {
      const found = completions(word, glossary, targets);
      if (head !== "@") return found;
      const seen = new Set(found.map((c) => c.insert));
      const extra = composer.mentions
        .filter((m) => m.token.toLowerCase().startsWith(word.toLowerCase()))
        .filter((m) => !seen.has(m.token))
        .map((m) => ({ insert: m.token, label: m.label, detail: "" }));
      return [...found, ...extra];
    }
    return [];
  }, [word, text, dismissed, glossary, targets, composer.mentions]);
  const options = tabList ?? auto;
  const listId = "composer-listbox";

  const characterSpeaker = !!real && real.id !== null && !ooc;
  const wouldInterrupt =
    thinking &&
    composer.mode === "free" &&
    characterSpeaker &&
    !isAskLine(text);

  function edit(next: string) {
    setText(next);
    setInterrupting(false);
    setTabList(null);
    setActive(-1);
    setDismissed(null);
    walk.current = historyState(history);
  }

  function pick(c: Completion) {
    const caret = local.current?.selectionStart ?? text.length;
    const before = text.slice(0, caret);
    const w = lastWord(before);
    edit(
      `${before.slice(0, before.length - w.length)}${c.insert} ${text.slice(caret)}`,
    );
  }

  function dismissList() {
    setTabList(null);
    setActive(-1);
    setDismissed(text);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    const open = options.length > 0;
    if (e.key === "Escape" && open) {
      e.preventDefault();
      dismissList();
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (open) {
        const n = options.length;
        setActive((a) =>
          e.key === "ArrowDown" ? (a + 1) % n : (a <= 0 ? n : a) - 1,
        );
        return;
      }
      if (pending) return;
      const r = step(walk.current, e.key === "ArrowUp" ? "up" : "down", text);
      walk.current = r.state;
      if (r.text !== null) setText(r.text);
      return;
    }
    if (e.key === "Enter" && open && active >= 0) {
      e.preventDefault();
      const c = options[active];
      if (c) pick(c);
      return;
    }
    if (e.key === "Tab" && !e.shiftKey) {
      if (tabList && active >= 0 && tabList[active]) {
        e.preventDefault();
        pick(tabList[active] as Completion);
        return;
      }
      const caret = e.currentTarget.selectionStart ?? text.length;
      const before = text.slice(0, caret);
      const w = lastWord(before);
      // Empty line, after a space, or no match: Tab is not intercepted (WCAG 2.1.2).
      if (w === "") return;
      const found = completions(w, glossary, targets);
      if (found.length === 0) return;
      e.preventDefault();
      if (found.length === 1) pick(found[0] as Completion);
      else {
        setTabList(found);
        setActive(-1);
      }
    }
  }

  function submit() {
    if (empty || disabled || !composer.canSend || !actor || pending) return;
    setInterrupting(false);
    if (text.trim() === "/?") {
      setHelpOpen((o) => !o);
      edit("");
      return;
    }
    // The human DM's plain prose stays a `talk` line: no Intent kind carries a DM voice.
    if (composer.dm && !ooc && !/^\s*[/@*"(&$#]/.test(text)) {
      if (commands.sendTalk({ text, channel: "ic", characterId: null })) {
        setText("");
        setRefusal(null);
      }
      return;
    }
    const route = routeSend(text, {
      ooc: speaker?.ooc ?? false,
      actor,
      characterId: real?.id ?? null,
      mode: composer.mode,
      active: composer.active,
      dm: composer.dm,
      resolve,
    });
    if (route.kind === "refused") {
      setRefusal(pill && !pill.ok ? pill.words : route.message);
      return;
    }
    setRefusal(null);
    let sent: boolean;
    let next: Pending;
    if (route.kind === "declare-commit") {
      const actionId = `act-${crypto.randomUUID()}`;
      // OQ-3: back to back; the source keeps the first refusal.
      sent = commands.declareAction({ ...route.declare, actionId });
      if (sent) commands.commit({ actionId, authority: "active-player" });
      next = { id: actionId, kind: "action" };
    } else {
      sent = commands.sendIntent(route.intent);
      next = { id: route.intent.id, kind: "intent" };
    }
    // The line stays, read-only, until its row echoes (FR-032).
    if (sent) setPending(next);
  }

  return (
    <form
      aria-label="Composer"
      className="flex flex-col gap-2 border-t border-border bg-card p-3"
      onSubmit={(e) => {
        e.preventDefault();
        if (wouldInterrupt && !interrupting) {
          setInterrupting(true);
          return;
        }
        submit();
      }}
    >
      <IntentPill pill={pill} />
      <div className="relative flex gap-2">
        <div className="relative">
          <button
            type="button"
            aria-label="Speaker"
            aria-haspopup="listbox"
            aria-expanded={speakerOpen}
            disabled={composer.speakers.length < 2}
            onClick={() => setSpeakerOpen((o) => !o)}
            className="h-10 max-w-40 truncate rounded-md border border-border px-3 text-sm hover:bg-accent disabled:opacity-70"
          >
            {shownLabel}
          </button>
          {speakerOpen && (
            <div
              role="listbox"
              aria-label="Speaker"
              className="absolute bottom-11 left-0 z-10 min-w-48 rounded-md border border-border bg-card p-1 shadow"
            >
              {composer.speakers.map((s, i) => (
                <div
                  key={`${s.id ?? "none"}-${s.ooc}`}
                  role="option"
                  aria-selected={i === chosen}
                  tabIndex={0}
                  onClick={() => {
                    setChosen(i);
                    setSpeakerOpen(false);
                    focusInput();
                  }}
                  onKeyDown={(e) => {
                    const hit = optionKey(e.key, {
                      pick: () => {
                        setChosen(i);
                        setSpeakerOpen(false);
                      },
                      dismiss: () => setSpeakerOpen(false),
                      focusInput,
                    });
                    if (hit) e.preventDefault();
                  }}
                  className="cursor-pointer rounded px-2 py-1 text-sm hover:bg-accent aria-selected:font-medium"
                >
                  {s.label}
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="relative flex-1">
          <input
            ref={setRefs}
            aria-label="Message"
            aria-describedby={composer.active ? HINT_ID : undefined}
            aria-controls={options.length > 0 ? listId : undefined}
            aria-activedescendant={
              options.length > 0 && active >= 0
                ? `${listId}-${active}`
                : undefined
            }
            readOnly={pending !== null}
            value={text}
            onChange={(e) => {
              // `?` on an empty line toggles help and is not typed (FR-014a).
              if (text === "" && e.target.value === "?") {
                setHelpOpen((o) => !o);
                return;
              }
              edit(e.target.value);
            }}
            onKeyDown={onKeyDown}
            placeholder="Say something"
            className="h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring read-only:opacity-70"
          />
          {options.length > 0 && (
            <div
              id={listId}
              role="listbox"
              aria-label="Suggestions"
              className="absolute bottom-11 left-0 z-10 max-h-60 min-w-48 overflow-y-auto rounded-md border border-border bg-card p-1 shadow"
            >
              {options.map((c, i) => (
                <div
                  key={c.insert}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  tabIndex={0}
                  onClick={() => {
                    pick(c);
                    focusInput();
                  }}
                  onKeyDown={(e) => {
                    const hit = optionKey(
                      e.key,
                      { pick: () => pick(c), dismiss: dismissList, focusInput },
                      false,
                    );
                    if (hit) e.preventDefault();
                  }}
                  className="cursor-pointer rounded px-2 py-1 text-sm hover:bg-accent aria-selected:bg-accent"
                >
                  {c.label}{" "}
                  {c.detail !== "" && (
                    <span className="text-muted-foreground">{c.detail}</span>
                  )}
                  {c.note !== undefined && (
                    <span className="ml-1 text-xs text-muted-foreground">
                      ({c.note})
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
        <button
          type="submit"
          disabled={disabled || empty || !composer.canSend || pending !== null}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
        >
          {wouldInterrupt ? "Send — interrupts the DM" : "Send"}
        </button>
      </div>

      {helpOpen && (
        <section
          aria-label="Help"
          className="rounded-md border border-border bg-muted p-2 text-sm"
        >
          <p>{HELP_INTRO}</p>
          <ul className="mt-1 flex flex-wrap gap-x-3 text-xs text-muted-foreground">
            {PLAYER_VERBS.map((v) => (
              <li key={v.token}>
                {v.token} {v.hint}
              </li>
            ))}
          </ul>
        </section>
      )}

      {interrupting && (
        <fieldset className="flex flex-wrap items-center gap-2 rounded-md border border-border bg-muted p-2 text-sm">
          <legend className="sr-only">Interrupt the DM?</legend>
          <span aria-hidden="true">Interrupt the DM?</span>
          <button
            type="button"
            onClick={submit}
            className="rounded-md bg-primary px-3 py-1 font-medium text-primary-foreground hover:bg-primary/90"
          >
            I'm sure
          </button>
          <button
            type="button"
            onClick={() => setInterrupting(false)}
            className="rounded-md border border-border px-3 py-1 hover:bg-accent"
          >
            Wait
          </button>
        </fieldset>
      )}
      {composer.active && (
        <p id={HINT_ID} className="text-xs text-muted-foreground">
          Enter commits your turn
        </p>
      )}
      {!composer.canSend && composer.hint && (
        <p className="text-xs text-muted-foreground">{composer.hint}</p>
      )}
      {(refusal ?? notice) && (
        <p role="alert" className="text-sm text-destructive">
          {refusal ?? notice}
        </p>
      )}
    </form>
  );
}
