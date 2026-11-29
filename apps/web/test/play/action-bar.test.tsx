import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { ActionBar } from "~/play/components/action-bar";

const bar = {
  verbs: [
    { token: "/attack", label: "Attack", seed: "/attack @" },
    { token: "/end", label: "End turn", seed: "/end" },
  ],
};

test("one labelled button per verb", () => {
  const html = renderToStaticMarkup(<ActionBar bar={bar} draft={() => {}} />);
  expect(html).toContain('aria-label="Turn actions"');
  expect(html).toContain("Attack");
  expect(html).toContain("End turn");
});

test("no bar renders nothing", () => {
  expect(renderToStaticMarkup(<ActionBar bar={null} />)).toBe("");
});
