import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import { NounText } from "~/play/components/noun-text";

// renderToStaticMarkup cannot click: let a test choose the open index.
const state = vi.hoisted(() => ({ open: null as number | null }));
vi.mock("react", async (orig) => ({
  ...(await orig<typeof import("react")>()),
  useState: () => [state.open, () => {}],
}));

const glossary = [
  { id: "g1", name: "Goblin", kind: "monster" as const, facts: ["HP 7/7"] },
];

test("a glossary name is a collapsed button; other text stays text", () => {
  const html = renderToStaticMarkup(
    <NounText text="A Goblin lurks." glossary={glossary} />,
  );
  expect(html).toContain('aria-expanded="false"');
  expect(html).toContain("aria-controls=");
  expect(html).toContain(">Goblin</button>");
  expect(html).not.toContain("HP 7/7");
  expect(html).toContain("lurks.");
});

test("no glossary match leaves plain text", () => {
  expect(
    renderToStaticMarkup(<NounText text="Nothing here." glossary={glossary} />),
  ).toBe("Nothing here.");
});

test("the expansion is a block-level stone with end caps, 520px wide, sans, facts unchanged", () => {
  state.open = 0;
  const html = renderToStaticMarkup(
    <NounText text="A Goblin lurks." glossary={glossary} draft={() => {}} />,
  );
  state.open = null;
  expect(html).toMatch(
    /<span id="[^"]*" class="stone end-caps my-2 block max-w-\[520px\] font-sans/,
  );
  expect(html).not.toMatch(/bg-muted|border-border|rounded/);
  expect(html).toContain("HP 7/7");
  expect(html).toContain(">Talk to</button>");
  expect(html).toContain(">Attack</button>");
  expect(html.indexOf(">Goblin</button>")).toBeLessThan(html.indexOf("HP 7/7"));
});
