import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { type EntityKind, EntityLink } from "~/components/entity-link";

const GLYPHS: Record<EntityKind, string> = {
  spell: "✦",
  condition: "◐",
  action: "➤",
  rule: "§",
  item: "⚒",
  monster: "☠",
};

for (const [kind, glyph] of Object.entries(GLYPHS) as [EntityKind, string][]) {
  test(`${kind}: glyph, hue token and hidden kind word`, () => {
    const html = renderToStaticMarkup(<EntityLink kind={kind} name="Snag" />);
    expect(html).toContain(`<span aria-hidden="true">${glyph}</span>`);
    expect(html).toContain(`text-[var(--entity-${kind})]`);
    expect(html).toContain("decoration-dotted");
    expect(html).toContain(`<span class="sr-only"> ${kind}</span>`);
    expect(html.indexOf("Snag")).toBeLessThan(html.indexOf("sr-only"));
  });
}

test("passes button props through", () => {
  const html = renderToStaticMarkup(
    <EntityLink
      kind="monster"
      name="Snag"
      aria-expanded={true}
      aria-controls="x"
      onClick={() => {}}
    />,
  );
  expect(html).toContain('type="button"');
  expect(html).toContain('aria-expanded="true"');
  expect(html).toContain('aria-controls="x"');
});
