// The way of the water over the terrain. Apart from the making of the terrain
// (world.ts), so the page can use it without loading that.
import { nodePosition, NODES, sample } from "./grid";
import type { World } from "./world";

export type FlowPath = {
  /** Points of the path in the space of the model. */
  points: [number, number, number][];
  cells: number;
  /** Whether the water reaches the river or leaves the model over its edge. */
  river: boolean;
};

export type FlowWorld = Pick<World, "heights" | "water" | "outlets">;

/** The way of the water from a node to the river or to the edge of the model. */
export function traceFlow(world: FlowWorld, from: number): FlowPath {
  const { heights, water, outlets } = world;
  const cells = [from];
  let node = from;
  while (water[node] <= 0.5 && outlets[node] >= 0) {
    node = outlets[node];
    cells.push(node);
  }

  let line = cells.map((cell): [number, number] => [
    nodePosition(cell % NODES),
    nodePosition(Math.floor(cell / NODES)),
  ]);
  // the steps between the nodes are smoothed into a line
  for (let pass = 0; pass < 3; pass++) {
    line = line.map((point, i): [number, number] => {
      if (i === 0 || i === line.length - 1) return point;
      const before = line[i - 1];
      const after = line[i + 1];
      return [
        (before[0] + 2 * point[0] + after[0]) / 4,
        (before[1] + 2 * point[1] + after[1]) / 4,
      ];
    });
  }
  return {
    points: line.map(([x, z]) => [x, sample(heights, x, z) + 0.006, z]),
    cells: cells.length,
    river: water[node] > 0.5,
  };
}

/** A dry node whose water runs far enough to be seen. */
export function randomFlowStart(
  world: FlowWorld,
  random: () => number = Math.random,
): number {
  for (;;) {
    const node = Math.floor(random() * world.heights.length);
    if (world.water[node] <= 0.3 && traceFlow(world, node).cells >= 25) {
      return node;
    }
  }
}
