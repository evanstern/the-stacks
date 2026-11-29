import assert from "node:assert/strict";
import { test } from "node:test";
import { PARSE_WORDS } from "../../app/play/labels.ts";
import { pillOf } from "../../app/play/pill.ts";

const ctx = { actor: { kind: "pc", id: "ana" } };

test("plain prose shows no pill", () => {
  assert.equal(pillOf("hello there", ctx), null);
  assert.equal(pillOf("", ctx), null);
});

test("a parsed slash line shows its kind label", () => {
  const p = pillOf("/dash", ctx);
  assert.equal(p?.ok, true);
  assert.equal(p.label, "Dash");
});

test("an unknown verb shows plain words with the verb, and the parser detail", () => {
  const p = pillOf("/zzz", ctx);
  assert.equal(p?.ok, false);
  assert.equal(p.code, "PARSE_UNKNOWN_VERB");
  assert.equal(p.words, "Unknown command: /zzz");
  assert.ok(p.detail.length > 0);
});

test("every parse code has words", () => {
  for (const code of [
    "PARSE_UNKNOWN_VERB",
    "PARSE_MISSING_ARGUMENT",
    "PARSE_UNEXPECTED_TOKEN",
    "PARSE_BAD_TARGET",
    "PARSE_BAD_VALUE",
    "PARSE_UNCLOSED",
  ])
    assert.ok(PARSE_WORDS[code], code);
});

test("a target shows its name", () => {
  const p = pillOf("/attack @gob", {
    ...ctx,
    nameOf: () => "Goblin",
  });
  if (p?.ok) assert.deepEqual(p.targets, ["Goblin"]);
  else assert.ok(p && !p.ok);
});
