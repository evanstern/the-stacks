import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { RoomBlock } from "~/play/components/room-block";

const room = (ways: { label: string; draft: string }[]) =>
  ({
    seq: 1,
    category: "ic",
    pinned: false,
    kind: "room",
    heading: "Undercroft",
    description: "Damp stone.",
    ways,
    party: "Party: Ana HP 9/9 AC 14",
  }) as never;

test("a room block shows heading, description, ways as plain text and the party", () => {
  const html = renderToStaticMarkup(
    <RoomBlock
      room={room([
        { label: "North door", draft: "/move" },
        { label: "Stairs", draft: "x" },
      ])}
    />,
  );
  expect(html).toContain("<h3");
  expect(html).toContain("Undercroft");
  expect(html).toContain("Damp stone.");
  expect(html).toContain("Ways on: North door, Stairs");
  expect(html).not.toContain("<button");
  expect(html).toContain("Party: Ana HP 9/9 AC 14");
});

test("no Ways on line when ways is empty", () => {
  expect(renderToStaticMarkup(<RoomBlock room={room([])} />)).not.toContain(
    "Ways on",
  );
});

// biome-ignore lint/suspicious/noExplicitAny: walks the element tree of a pure component.
const buttons = (node: any, out: any[] = []): any[] => {
  if (!node || typeof node !== "object") return out;
  if (Array.isArray(node)) {
    for (const n of node) buttons(n, out);
    return out;
  }
  if (node.type === "button") out.push(node);
  buttons(node.props?.children, out);
  return out;
};

test("a way is a button that drafts its text and sends nothing; text without a draft path", () => {
  const calls: string[] = [];
  const r = room([{ label: "North door", draft: "/move north" }]);
  const found = buttons(RoomBlock({ room: r, draft: (s) => calls.push(s) }));
  expect(found).toHaveLength(1);
  found[0].props.onClick();
  expect(calls).toEqual(["/move north"]);
  expect(renderToStaticMarkup(<RoomBlock room={r} />)).not.toContain("<button");
});

test("the room is parchment-fibre with end caps, a section heading, serif prose and sans lines", () => {
  const html = renderToStaticMarkup(
    <RoomBlock room={room([{ label: "Stairs", draft: "x" }])} />,
  );
  expect(html).toMatch(/<section[^>]*class="parchment-fibre end-caps/);
  expect(html).not.toMatch(/bg-card|rounded-md|border-border|\bp-3\b/);
  expect(html).toMatch(/<h3 class="section-heading/);
  expect(html).toMatch(/<p class="mt-1 font-serif">Damp stone\./);
  expect(html).toMatch(/<p class="mt-1 font-sans">Ways on/);
  expect(html).toMatch(/font-sans text-muted-foreground">Party:/);
});
