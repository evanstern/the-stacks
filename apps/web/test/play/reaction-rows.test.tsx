import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  ReactionPolicyControl,
  ReactionRow,
} from "~/play/components/reaction-row";
import { RollRequestRow } from "~/play/components/roll-request-row";
import { Transcript } from "~/play/components/transcript";
import { extendedExpiry, secondsLeft } from "~/play/reactions";

const OFFER = "2026-10-26T19:00:00.000Z";
const at = (s: number) => Date.parse(OFFER) + s * 1000;
const reaction = (over = {}) =>
  ({
    seq: 5,
    category: "rules",
    pinned: true,
    kind: "reaction",
    reactionId: "r-1",
    reaction: "opportunity_attack",
    trigger: "The goblin leaves your reach.",
    offeredAt: OFFER,
    expiresAt: "2026-10-26T19:00:15.000Z",
    open: true,
    answer: null,
    by: null,
    ...over,
  }) as never;

test("an open reaction row names the trigger, offers Take it, Let it go, Extend and a countdown", () => {
  const html = renderToStaticMarkup(
    <ReactionRow reaction={reaction()} now={at(5)} />,
  );
  expect(html).toContain("Opportunity attack");
  expect(html).toContain("The goblin leaves your reach.");
  expect(html).toContain(">Take it<");
  expect(html).toContain(">Let it go<");
  expect(html).toContain("Extend +15s");
  expect(html).toContain('role="timer"');
  expect(html).toContain("10s left");
  expect(html).toContain('aria-label="Opportunity attack reaction"');
  expect(html.match(/<button type="button"/g)).toHaveLength(3);
});

test("a timed-out answered row reads as let go; no buttons", () => {
  const html = renderToStaticMarkup(
    <ReactionRow
      reaction={reaction({ open: false, answer: "let_go", by: "timeout" })}
      now={at(20)}
    />,
  );
  expect(html).toContain("Time ran out. You let it go.");
  expect(html).not.toContain("<button");
});

test("extend adds 15 s and caps at 60 s from the offer", () => {
  expect(extendedExpiry(OFFER, "2026-10-26T19:00:15.000Z")).toBe(
    "2026-10-26T19:00:30.000Z",
  );
  expect(extendedExpiry(OFFER, "2026-10-26T19:00:50.000Z")).toBe(
    "2026-10-26T19:01:00.000Z",
  );
  expect(extendedExpiry(OFFER, "2026-10-26T19:01:00.000Z")).toBeNull();
  const html = renderToStaticMarkup(
    <ReactionRow
      reaction={reaction({ expiresAt: "2026-10-26T19:01:00.000Z" })}
      now={at(1)}
    />,
  );
  expect(html).toMatch(/<button[^>]*disabled[^>]*>Extend/);
});

test("secondsLeft rounds up and never goes negative", () => {
  expect(secondsLeft("2026-10-26T19:00:15.000Z", at(14.2))).toBe(1);
  expect(secondsLeft("2026-10-26T19:00:15.000Z", at(40))).toBe(0);
});

const request = (canAnswer: boolean) =>
  ({
    seq: 7,
    category: "rules",
    pinned: canAnswer,
    kind: "rollRequest",
    requestId: "i-9",
    intentId: "i-9",
    text: "Ana: roll Dexterity.",
    combatantId: "ana",
    canAnswer,
    open: true,
  }) as never;

test("the addressee gets the answer control; everyone else a waiting line", () => {
  const mine = renderToStaticMarkup(<RollRequestRow request={request(true)} />);
  expect(mine).toContain("Ana: roll Dexterity.");
  expect(mine).toContain(">Roll it<");
  const theirs = renderToStaticMarkup(
    <RollRequestRow request={request(false)} />,
  );
  expect(theirs).toContain("Ana: roll Dexterity.");
  expect(theirs).not.toContain("<button");
});

test("the policy control is a plain named radio group with a checked value", () => {
  const html = renderToStaticMarkup(
    <ReactionPolicyControl
      reaction="opportunity_attack"
      value="auto"
      onChange={() => {}}
    />,
  );
  expect(html).toContain("<fieldset");
  expect(html).toContain("Opportunity attack policy");
  expect(html.match(/type="radio"/g)).toHaveLength(3);
  expect(html).toMatch(/value="auto"[^>]*checked|checked[^>]*value="auto"/);
  expect(html).not.toMatch(/<dialog|role="dialog"|aria-modal/);
});

test("the transcript renders reaction and roll-request items and the policy control", () => {
  const html = renderToStaticMarkup(
    <Transcript
      items={[reaction(), request(true)]}
      commands={{} as never}
      onNotQuite={() => {}}
      onReactionPolicyChange={() => {}}
    />,
  );
  expect(html).toContain('data-kind="reaction"');
  expect(html).toContain('data-kind="roll-request"');
  expect(html).toContain("Always take it");
});
