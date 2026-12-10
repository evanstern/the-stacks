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
  expect(html).toMatch(
    /Goblin<span class="sr-only"> monster<\/span><\/button>/,
  );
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
  expect(html.indexOf('Goblin<span class="sr-only"')).toBeLessThan(
    html.indexOf("HP 7/7"),
  );
});

const people = [
  { id: "n1", name: "Snag", kind: "npc" as const, facts: [] },
  { id: "n2", name: "Bors", kind: "character" as const, facts: [] },
];

test.each([
  ["Snag's", "Snag", "'s"],
  ["Snag\u2019s", "Snag", "\u2019s"],
  ["Bors'", "Bors", "'"],
])(
  "%s sits in one no-wrap unit with the suffix outside the button",
  (text, noun, suffix) => {
    const html = renderToStaticMarkup(
      <NounText text={`See ${text} bow.`} glossary={people} />,
    );
    const esc = suffix.replace("'", "&#x27;");
    expect(html).toContain(
      `<span class="whitespace-nowrap"><button type="button" class="underline decoration-dotted underline-offset-2" aria-expanded="false"`,
    );
    expect(html).toMatch(
      new RegExp(`>${noun}</button>${esc}</span></span> bow\\.`),
    );
  },
);

test("a person noun has no glyph and no hue", () => {
  const html = renderToStaticMarkup(
    <NounText text="Snag waits." glossary={people} />,
  );
  expect(html).not.toMatch(/aria-hidden|sr-only|--entity-|☠/);
});

test("a monster gets the glyph and hue; its name excludes the suffix", () => {
  const html = renderToStaticMarkup(
    <NounText text="The Goblin's axe." glossary={glossary} />,
  );
  expect(html).toContain("☠");
  expect(html).toContain("--entity-monster");
  expect(html).toMatch(
    /<span class="whitespace-nowrap"><button[^>]*>.*<\/button>&#x27;s<\/span><\/span> axe/,
  );
});
