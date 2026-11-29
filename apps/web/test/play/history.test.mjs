import assert from "node:assert/strict";
import { test } from "node:test";
import { historyOf, historyState, step } from "../../app/play/history.ts";

const say = (id, seq, actor, text) => ({
  id,
  seq,
  actor,
  intent: { kind: "say", actor: { kind: "pc", id: actor }, text, targets: [] },
});

test("historyOf: own intents, legacy talk rows, others excluded, dupes dropped", () => {
  const p = {
    intents: [
      say("i1", 2, "u", "hello"),
      say("i2", 4, "other", "hi"),
      say("i3", 6, "u", "hello"),
    ],
    transcript: [
      { kind: "talk", seq: 1, actor: "u", text: "hello" },
      { kind: "talk", seq: 3, actor: "u", text: "old line" },
      { kind: "narration", seq: 5, actor: "ai:dm", text: "x" },
    ],
  };
  const h = historyOf(p, "u");
  assert.deepEqual(h, ["hello", "old line", "hello"]);
});

test("historyOf: caps at 50, keeps newest", () => {
  const intents = Array.from({ length: 60 }, (_, i) =>
    say(`i${i}`, i + 1, "u", `line ${i}`),
  );
  const h = historyOf({ intents, transcript: [] }, "u");
  assert.equal(h.length, 50);
  assert.ok(h[0].endsWith("line 10") || h[0].includes("line 10"));
  assert.ok(h.at(-1).includes("line 59"));
});

test("step: Up walks back, saves the unsent line, Down restores it", () => {
  let s = historyState(["a", "b"]);
  let r = step(s, "up", "draft");
  assert.equal(r.text, "b");
  r = step(r.state, "up", "b");
  assert.equal(r.text, "a");
  r = step(r.state, "up", "a");
  assert.equal(r.text, "a");
  r = step(r.state, "down", "a");
  assert.equal(r.text, "b");
  r = step(r.state, "down", "b");
  assert.equal(r.text, "draft");
  assert.equal(r.state.index, null);
  r = step(r.state, "down", "draft");
  assert.equal(r.text, null);
  s = historyState([]);
  assert.equal(step(s, "up", "x").text, null);
});
