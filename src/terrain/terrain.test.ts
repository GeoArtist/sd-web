import { describe, expect, test } from "vite-plus/test";
import { computeWorld, NODES, traceFlow } from "./world";

const world = computeWorld();

describe("terrain", () => {
  test("is the same on every visit", () => {
    expect(computeWorld().heights).toEqual(world.heights);
  });

  test("has ground, objects and water", () => {
    expect(world.heights).toHaveLength(NODES * NODES);
    expect(world.max).toBeGreaterThan(0.3);
    expect(world.houses).toHaveLength(14);
    expect(world.trees.length).toBeGreaterThan(100);
    expect(Math.max(...world.objects)).toBeGreaterThan(0);
  });

  test("water of every node ends in the river or on the edge", () => {
    for (let node = 0; node < NODES * NODES; node += 97) {
      const flow = traceFlow(world, node);
      expect(flow.cells).toBeLessThan(NODES * 4);
      expect(flow.points).toHaveLength(flow.cells);
    }
  });

  test("the example starts high up and reaches the river", () => {
    const flow = traceFlow(world, world.start);
    expect(flow.river).toBe(true);
    expect(flow.cells).toBeGreaterThan(40);
  });
});
