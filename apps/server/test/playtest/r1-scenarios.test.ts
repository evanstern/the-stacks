import { describe, expect, it } from "vitest";
import { loadScenario } from "../../src/playtest/scenario.js";

const dir = (n: string) =>
  new URL(`../../playtests/scenarios/${n}.json`, import.meta.url).pathname;

describe("R1 run-through harness scenarios (TASK-0378)", () => {
  it.each([
    ["r1-reed-camp", "greyhollow-ford-reed-camp-solo"],
    ["r1-last-stand", "greyhollow-ford-last-stand"],
  ])("%s loads for provider mode against %s", (name, seed) => {
    const s = loadScenario(dir(name));
    expect(s.seedId).toBe(seed);
    expect(s.ci).toBeNull();
    expect(s.moves.free.some((m) => m.actionId === "act-rush")).toBe(true);
    expect(s.limits.maxMoves).toBeGreaterThanOrEqual(10);
  });
});
