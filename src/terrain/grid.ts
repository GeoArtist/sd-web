// The grid of the terrain model and the small functions everything on it uses.

/** Nodes along each side of the model. */
export const NODES = 161;
/** Index of the last node of a side. */
export const LAST = NODES - 1;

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
