// The example terrain of the site: one synthetic model (hills, a river, a small town,
// trees) shown on the home page as a point cloud, a surface and a map. The map behind
// the page headers (terrain-map.svg) was drawn from it once. Plain numbers only: no DOM, so it can be computed in a worker.

/** Nodes along each side of the model. */
export const NODES = 161;
const LAST = NODES - 1;

type House = { x: number; z: number; w: number; d: number; h: number };
type Tree = { x: number; z: number; r: number; h: number };

export type World = {
  /** Height of the ground at every node, row by row. */
  heights: Float32Array;
  /** Height of the objects above the ground. */
  objects: Float32Array;
  /** Share of water at the node (0..1). */
  water: Float32Array;
  /** The node the water of a node runs to; -1 on the edge of the model. */
  outlets: Int32Array;
  houses: House[];
  trees: Tree[];
  /** The highest ground of the model. */
  max: number;
  /** A node high up whose water has the longest way to the river. */
  start: number;
};

export type FlowPath = {
  /** Points of the path in the space of the model. */
  points: [number, number, number][];
  cells: number;
  /** Whether the water reaches the river or leaves the model over its edge. */
  river: boolean;
};

export const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

export const smoothstep = (from: number, to: number, value: number) => {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};

/** Position of a node, -1..1, from its index along a side. */
export const nodePosition = (index: number) => (index / LAST) * 2 - 1;

/** Repeatable random numbers 0..1: the terrain is the same on every visit. */
export function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

/** Bilinear value of a grid at a position of the model. */
export function sample(grid: Float32Array, x: number, z: number) {
  const u = clamp(((x + 1) / 2) * LAST, 0, LAST - 0.001);
  const v = clamp(((z + 1) / 2) * LAST, 0, LAST - 0.001);
  const i = Math.floor(u);
  const j = Math.floor(v);
  const f = u - i;
  const g = v - j;
  const k = j * NODES + i;
  return (
    (grid[k] * (1 - f) + grid[k + 1] * f) * (1 - g) +
    (grid[k + NODES] * (1 - f) + grid[k + NODES + 1] * f) * g
  );
}

const riverZ = (x: number) =>
  0.22 * Math.sin(x * 2.4 + 0.5) + 0.06 * Math.sin(x * 6) + 0.2;

const TOWN = { x: 0.47, z: -0.02 };

const hill = (x: number, z: number, cx: number, cz: number, r: number) =>
  Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / (r * r));

type Noise = (x: number, y: number) => number;

function createNoise(random: () => number): Noise {
  const lattice = Array.from({ length: 1024 }, random);
  const at = (i: number, j: number) =>
    lattice[(((i * 73 + j * 179) % 1024) + 1024) % 1024];
  const value: Noise = (x, y) => {
    const i = Math.floor(x);
    const j = Math.floor(y);
    const f = smoothstep(0, 1, x - i);
    const g = smoothstep(0, 1, y - j);
    return (
      (at(i, j) * (1 - f) + at(i + 1, j) * f) * (1 - g) +
      (at(i, j + 1) * (1 - f) + at(i + 1, j + 1) * f) * g
    );
  };
  return (x, y) =>
    value(x, y) * 0.55 +
    value(x * 2.1 + 9, y * 2.1) * 0.28 +
    value(x * 4.3, y * 4.3 + 5) * 0.17;
}

function groundHeight(noise: Noise, x: number, z: number) {
  let height =
    0.1 +
    0.36 * hill(x, z, -0.42, -0.48, 0.42) +
    0.27 * hill(x, z, 0.5, -0.78, 0.34) +
    0.2 * hill(x, z, -0.8, 0.85, 0.36) +
    0.15 * hill(x, z, 0.62, 0.92, 0.34) +
    (noise(x * 2.6 + 4, z * 2.6 + 8) - 0.5) * 0.17;
  // the town stands on flat ground
  height +=
    (0.125 - height) *
    smoothstep(0.36, 0.16, Math.hypot(x - TOWN.x, (z - TOWN.z) * 1.15));
  // and the river cuts into the rest
  const bed = 0.045 - 0.025 * x;
  return bed + (height - bed) * smoothstep(0.015, 0.3, Math.abs(z - riverZ(x)));
}

function placeHouses(random: () => number) {
  const houses: House[] = [];
  for (let row = 0; row < 3; row++) {
    for (let column = 0; column < 5; column++) {
      if (row === 1 && column === 2) continue;
      houses.push({
        x: TOWN.x - 0.24 + column * 0.12 + (random() - 0.5) * 0.02,
        z: TOWN.z - 0.13 + row * 0.125 + (random() - 0.5) * 0.015,
        w: 0.026 + random() * 0.016,
        d: 0.022 + random() * 0.014,
        h: 0.035 + random() * 0.05,
      });
    }
  }
  return houses;
}

function plantTrees(random: () => number, noise: Noise) {
  const trees: Tree[] = [];
  for (let attempt = 0; attempt < 6000 && trees.length < 260; attempt++) {
    const x = random() * 1.92 - 0.96;
    const z = random() * 1.92 - 0.96;
    const inForest = noise(x * 2.2 + 30, z * 2.2) >= 0.53;
    const onLand = Math.abs(z - riverZ(x)) >= 0.07;
    const outOfTown = Math.hypot(x - TOWN.x, z - TOWN.z) >= 0.34;
    if (!inForest || !onLand || !outOfTown) continue;
    trees.push({
      x,
      z,
      r: 0.014 + random() * 0.014,
      h: 0.045 + random() * 0.04,
    });
  }
  return trees;
}

function objectHeights(houses: House[], trees: Tree[]) {
  const objects = new Float32Array(NODES * NODES);
  for (let j = 0; j < NODES; j++) {
    for (let i = 0; i < NODES; i++) {
      const x = nodePosition(i);
      const z = nodePosition(j);
      let height = 0;
      for (const house of houses) {
        const inside =
          Math.abs(x - house.x) < house.w + 0.004 &&
          Math.abs(z - house.z) < house.d + 0.004;
        if (inside) height = Math.max(height, house.h);
      }
      for (const tree of trees) {
        const crown =
          1 - ((x - tree.x) ** 2 + (z - tree.z) ** 2) / (tree.r * tree.r * 1.9);
        if (crown > 0) height = Math.max(height, tree.h * Math.sqrt(crown));
      }
      objects[j * NODES + i] = height;
    }
  }
  return objects;
}

/** A queue that gives back the entry with the lowest level first. */
class LevelQueue {
  private readonly items: [level: number, node: number][] = [];

  get size() {
    return this.items.length;
  }

  push(level: number, node: number) {
    const { items } = this;
    items.push([level, node]);
    let i = items.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (items[parent][0] <= items[i][0]) break;
      [items[parent], items[i]] = [items[i], items[parent]];
      i = parent;
    }
  }

  pop() {
    const { items } = this;
    const first = items[0];
    const last = items.pop()!;
    if (items.length === 0) return first;
    items[0] = last;
    let i = 0;
    for (;;) {
      let child = 2 * i + 1;
      if (child >= items.length) break;
      if (child + 1 < items.length && items[child + 1][0] < items[child][0]) {
        child++;
      }
      if (items[i][0] <= items[child][0]) break;
      [items[child], items[i]] = [items[i], items[child]];
      i = child;
    }
    return first;
  }
}

/**
 * Where the water of every node goes: the model is flooded from its edge, lowest
 * ground first, and every node remembers the one it was flooded from.
 */
function findOutlets(heights: Float32Array) {
  const outlets = new Int32Array(NODES * NODES).fill(-2);
  const queue = new LevelQueue();
  for (let i = 0; i < NODES; i++) {
    for (const node of [i, LAST * NODES + i, i * NODES, i * NODES + LAST]) {
      if (outlets[node] !== -2) continue;
      outlets[node] = -1;
      queue.push(heights[node], node);
    }
  }
  while (queue.size > 0) {
    const [level, node] = queue.pop();
    const i = node % NODES;
    const j = Math.floor(node / NODES);
    for (let y = Math.max(0, j - 1); y <= Math.min(LAST, j + 1); y++) {
      for (let x = Math.max(0, i - 1); x <= Math.min(LAST, i + 1); x++) {
        const next = y * NODES + x;
        if (outlets[next] !== -2) continue;
        outlets[next] = node;
        queue.push(Math.max(level, heights[next]), next);
      }
    }
  }
  return outlets;
}

type FlowWorld = Pick<World, "heights" | "water" | "outlets">;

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

function findStart(world: FlowWorld, max: number) {
  let start = 0;
  let longest = 0;
  for (let node = 0; node < NODES * NODES; node += 3) {
    const highEnough = world.heights[node] >= max * 0.72;
    if (!highEnough || nodePosition(node % NODES) < -0.5) continue;
    const flow = traceFlow(world, node);
    const inView = flow.points.every((point) => point[2] > -0.75);
    if (flow.river && flow.cells > longest && inView) {
      longest = flow.cells;
      start = node;
    }
  }
  return start;
}

export function computeWorld(): World {
  const random = createRandom(7);
  const noise = createNoise(random);

  const heights = new Float32Array(NODES * NODES);
  const water = new Float32Array(NODES * NODES);
  let max = 0;
  for (let j = 0; j < NODES; j++) {
    for (let i = 0; i < NODES; i++) {
      const x = nodePosition(i);
      const z = nodePosition(j);
      const node = j * NODES + i;
      heights[node] = groundHeight(noise, x, z);
      water[node] = smoothstep(0.036, 0.02, Math.abs(z - riverZ(x)));
      max = Math.max(max, heights[node]);
    }
  }

  const houses = placeHouses(random);
  const trees = plantTrees(random, noise);
  const outlets = findOutlets(heights);
  return {
    heights,
    objects: objectHeights(houses, trees),
    water,
    outlets,
    houses,
    trees,
    max,
    start: findStart({ heights, water, outlets }, max),
  };
}
