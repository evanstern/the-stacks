import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { TurnBanner } from "~/play/components/turn-banner";

test("shows round, active name and pip states", () => {
  const html = renderToStaticMarkup(
    <TurnBanner
      banner={{
        round: 2,
        activeLabel: "Ana",
        pips: { action: false, bonus: true },
      }}
    />,
  );
  expect(html).toContain("Round 2");
  expect(html).toContain("Ana");
  expect(html).toContain("Action used");
  expect(html).toContain("Bonus available");
});

test("renders nothing without a banner", () => {
  expect(renderToStaticMarkup(<TurnBanner banner={null} />)).toBe("");
});
