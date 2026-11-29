import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { NounText } from "~/play/components/noun-text";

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
