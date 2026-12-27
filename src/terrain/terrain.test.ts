import { describe, expect, test } from "vite-plus/test";
import { multiply, orbit, perspective, terrainCamera } from "./camera";
import { randomFlowStart, traceFlow } from "./flow";
import {
  houseGeometry,
  meshGeometry,
  pointGeometry,
  surfaceGeometry,
  type Geometry,
} from "./geometry";
import { nodePosition, NODES } from "./grid";
import { advanceMove, startMove } from "./stageMove";
import { computeWorld } from "./world";

const world = computeWorld();

describe("terrain", () => {
  test("is the same on every visit", () => {
    expect(computeWorld().heights).toEqual(world.heights);
  });

  test("has ground, houses, trees and water", () => {
    expect(world.heights).toHaveLength(NODES * NODES);
    expect(world.max).toBeGreaterThan(0.3);
    expect(world.houses).toHaveLength(14);
    expect(world.trees.length).toBeGreaterThan(100);
    expect(Math.max(...world.water)).toBe(1);
  });

  test("water of every node ends in the river or on the edge", () => {
    for (let node = 0; node < NODES * NODES; node += 97) {
      const flow = traceFlow(world, node);
      expect(flow.points).toHaveLength(flow.cells);
      const [x, , z] = flow.points.at(-1)!;
      const onEdge = Math.max(Math.abs(x), Math.abs(z)) === 1;
      expect(flow.river || onEdge, `node ${node}`).toBe(true);
    }
  });

  test("the example starts high up and reaches the river", () => {
    const flow = traceFlow(world, world.start);
    expect(flow.river).toBe(true);
    expect(flow.cells).toBeGreaterThan(40);
  });

  test("a random start is dry and its water runs far enough to be seen", () => {
    // the first two draws may be anywhere; the search goes on until one fits
    const draws = [0, 0.5, ...Array.from({ length: 200 }, (_, i) => i / 200)];
    const node = randomFlowStart(world, () => draws.shift() ?? 0.3);
    expect(world.water[node]).toBeLessThanOrEqual(0.3);
    expect(traceFlow(world, node).cells).toBeGreaterThanOrEqual(25);
  });
});

describe("change of stages", () => {
  test("goes from one stage to the other and ends exactly there", () => {
    const half = advanceMove(startMove(0, 1), 0.55, false);
    expect(half.stage).toBeCloseTo(0.5);
    expect(half.done).toBe(false);
    const end = advanceMove(half.move, 5, false);
    expect(end).toMatchObject({ stage: 1, done: true });
  });

  test("without movement it is over at once", () => {
    expect(advanceMove(startMove(0, 3), 0, true)).toMatchObject({
      stage: 3,
      done: true,
    });
  });

  test.each([true, false])(
    "a change taken back before it was drawn stays a number (still: %s)",
    (still) => {
      expect(advanceMove(startMove(2, 2), 0, still)).toMatchObject({
        stage: 2,
        done: true,
      });
    },
  );
});

describe("geometry", () => {
  const cases: [string, Geometry, number][] = [
    ["surface", surfaceGeometry(world), 6],
    ["mesh", meshGeometry(world), 3],
    ["points", pointGeometry(world), 8],
    ["houses", houseGeometry(world), 7],
  ];

  test.each(cases)("%s: whole vertices of real numbers", (_, shape, stride) => {
    expect(shape.vertices.length).toBeGreaterThan(0);
    expect(shape.vertices.length % stride).toBe(0);
    expect(shape.vertices.every(Number.isFinite)).toBe(true);
  });

  test.each(cases)("%s: no index beyond the vertices", (_, shape, stride) => {
    const count = shape.vertices.length / stride;
    const highest = (shape.indices ?? new Uint32Array()).reduce(
      (high: number, index: number) => Math.max(high, index),
      0,
    );
    expect(highest).toBeLessThan(count);
  });
});

describe("camera", () => {
  const view = multiply(perspective(0.6, 1.5, 0.2, 40), orbit(0, 0.6, 4, 0));
  const project = (x: number, y: number, z: number) => {
    const row = (r: number) =>
      view[r] * x + view[4 + r] * y + view[8 + r] * z + view[12 + r];
    return { x: row(0) / row(3), y: row(1) / row(3), distance: row(3) };
  };

  test("looks at the middle of the model from the given distance", () => {
    const middle = project(0, 0, 0);
    expect(middle.x).toBeCloseTo(0);
    expect(middle.y).toBeCloseTo(0);
    expect(middle.distance).toBeCloseTo(4);
  });

  test.each([1.26, 1.52, 1.72])(
    "the whole model is in the frame however it is turned (aspect %s)",
    (aspect) => {
      for (const stage of [0, 1, 2]) {
        for (const turn of [-0.9, -0.4, 0, 0.4, 0.9]) {
          const m = terrainCamera(stage, 0, turn, aspect);
          const place = (x: number, y: number, z: number) => {
            const row = (r: number) =>
              m[r] * x + m[4 + r] * y + m[8 + r] * z + m[12 + r];
            return Math.max(Math.abs(row(0)), Math.abs(row(1))) / row(3);
          };
          const corners = [-1, 1].flatMap((x) =>
            // the foot of the walls (see the shader of the surface)
            [-1, 1].map((z) => place(x, -0.09, z)),
          );
          const top = place(-0.42, world.max + 0.08, -0.48);
          expect(Math.max(...corners, top), `${stage}, ${turn}`).toBeLessThan(
            1,
          );
        }
      }
    },
  );

  test("shows east on the right, high ground up and the front nearer", () => {
    expect(project(nodePosition(NODES - 1), 0, 0).x).toBeGreaterThan(0);
    expect(project(0, 0.4, 0).y).toBeGreaterThan(0);
    expect(project(0, 0, 1).distance).toBeLessThan(project(0, 0, -1).distance);
  });
});
