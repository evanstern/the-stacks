import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import type { Citation, PassageKind } from "~/ask/types";
import { CitationMarker, SourceCard } from "~/routes/ask";

function cite(kind: PassageKind, section: string[]): Citation {
  const text = "A goblin has 7 hit points and 15 AC.";
  return {
    n: 1,
    chunkId: "c1",
    documentId: "d1",
    book: "Monster Manual",
    section,
    quote: "7 hit points",
    span: { start: 0, end: 12 },
    passage: { kind, text, span: { start: 0, end: text.length } },
    quoteInPassage: { start: 13, end: 25 },
  };
}

const KINDS: PassageKind[] = [
  "heading",
  "prose",
  "list",
  "table",
  "statBlock",
  "sidebar",
];

test.each(KINDS)("source card material for kind %s", (kind) => {
  const html = renderToStaticMarkup(
    <SourceCard citation={cite(kind, ["Monsters (G)", "Goblin 15"])} />,
  );
  if (kind === "statBlock") {
    expect(html).toContain("stone end-caps");
    expect(html).not.toContain("parchment-fibre");
    expect(html).toContain("--stone-cell");
  } else {
    expect(html).toContain("parchment-fibre");
    expect(html).not.toContain("stone end-caps");
    expect(html).toContain("--cell)");
  }
  expect(
    kind === "table" ? html.includes("font-mono") : html.includes("font-serif"),
  ).toBe(true);
});

test("breadcrumb is book and section joined by a separator", () => {
  const html = renderToStaticMarkup(
    <SourceCard citation={cite("prose", ["Chapter 3", "Goblin 15"])} />,
  );
  expect(html).toContain("Monster Manual › Chapter 3 › Goblin 15");
});

test("the quote stays in a mark", () => {
  const html = renderToStaticMarkup(
    <SourceCard citation={cite("prose", ["A"])} />,
  );
  expect(html).toMatch(/<mark[^>]*>7 hit points<\/mark>/);
});

test.each(KINDS)("no page number in a %s card", (kind) => {
  const html = renderToStaticMarkup(
    <SourceCard citation={cite(kind, ["Part 12", "Page 91", "Rule 290"])} />,
  );
  const text = html.replace(/<[^>]+>/g, " ");
  expect(text).not.toMatch(/\bp(g)?\.\s?\d+/);
});

test("citation marker is a stone chip with a mono rubric numeral", () => {
  const html = renderToStaticMarkup(
    <CitationMarker
      n={2}
      citation={cite("prose", ["A"])}
      pressed={false}
      onClick={() => {}}
    />,
  );
  expect(html).toContain("stone-chip");
  expect(html).toContain("font-mono");
  expect(html).toContain("--rubric");
  expect(html).toContain("[2]");
});
