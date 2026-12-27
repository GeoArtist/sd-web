import {
  clamp,
  createRandom,
  nodePosition,
  NODES,
  sample,
  type World,
} from "./world";

const LAST = NODES - 1;
/** The mesh and the points stand on every second node. */
const COARSE = LAST / 2 + 1;

export type Geometry = { vertices: Float32Array; indices?: Uint32Array };

function slopeAt(heights: Float32Array, i: number, j: number) {
  const east = Math.min(LAST, i + 1);
  const west = Math.max(0, i - 1);
  const south = Math.min(LAST, j + 1);
  const north = Math.max(0, j - 1);
  const at = (x: number, y: number) => heights[y * NODES + x];
  return [
    ((at(east, j) - at(west, j)) / (east - west)) * (LAST / 2),
    ((at(i, south) - at(i, north)) / (south - north)) * (LAST / 2),
  ];
}

/** position (x, z, height), slope, 1 on the lower edge of the skirt. */
export function surfaceGeometry({ heights }: World): Geometry {
  const vertices: number[] = [];
  const indices: number[] = [];
  const push = (i: number, j: number, skirt: number) => {
    const node = j * NODES + i;
    vertices.push(
      nodePosition(i),
      nodePosition(j),
      heights[node],
      ...slopeAt(heights, i, j),
      skirt,
    );
  };

  for (let j = 0; j < NODES; j++) {
    for (let i = 0; i < NODES; i++) push(i, j, 0);
  }
  for (let j = 0; j < LAST; j++) {
    for (let i = 0; i < LAST; i++) {
      const k = j * NODES + i;
      indices.push(k, k + NODES, k + 1, k + 1, k + NODES, k + NODES + 1);
    }
  }

  // the skirt: walls that close the model on its four sides
  const side = Array.from({ length: NODES }, (_, index) => index);
  const sides = [
    side.map((i) => [i, LAST]),
    side.map((i) => [i, 0]),
    side.map((j) => [LAST, j]),
    side.map((j) => [0, j]),
  ];
  for (const nodes of sides) {
    let base = vertices.length / 6;
    for (const [i, j] of nodes) {
      push(i, j, 0);
      push(i, j, 1);
    }
    for (let n = 0; n < nodes.length - 1; n++, base += 2) {
      indices.push(base, base + 1, base + 2, base + 2, base + 1, base + 3);
    }
  }
  return {
    vertices: new Float32Array(vertices),
    indices: new Uint32Array(indices),
  };
}

export function meshGeometry({ heights }: World): Geometry {
  const vertices: number[] = [];
  const indices: number[] = [];
  for (let j = 0; j < COARSE; j++) {
    for (let i = 0; i < COARSE; i++) {
      vertices.push(
        nodePosition(i * 2),
        heights[j * 2 * NODES + i * 2],
        nodePosition(j * 2),
      );
      const k = j * COARSE + i;
      if (i < COARSE - 1) indices.push(k, k + 1);
      if (j < COARSE - 1) indices.push(k, k + COARSE);
    }
  }
  return {
    vertices: new Float32Array(vertices),
    indices: new Uint32Array(indices),
  };
}

const POINT = { node: 0, spare: 1, tree: 2, house: 3 };

/**
 * position, position once settled on the mesh, class, brightness. Classes: ground
 * on a node, spare ground (thinned out), trees, houses.
 */
export function pointGeometry({ heights, trees, houses }: World): Geometry {
  const random = createRandom(11);
  const vertices: number[] = [];
  const spread = () => (random() - 0.5) * 0.06;

  for (let j = 0; j < COARSE; j++) {
    for (let i = 0; i < COARSE; i++) {
      const nodeX = nodePosition(i * 2);
      const nodeZ = nodePosition(j * 2);
      for (let copy = 0; copy < 4; copy++) {
        const x = clamp(nodeX + spread(), -1, 1);
        const z = clamp(nodeZ + spread(), -1, 1);
        const y = sample(heights, x, z) + (random() - 0.5) * 0.012;
        vertices.push(
          ...[x, y, z],
          ...[nodeX, heights[j * 2 * NODES + i * 2], nodeZ],
          copy === 0 ? POINT.node : POINT.spare,
          random(),
        );
      }
    }
  }

  const still = (x: number, y: number, z: number, kind: number) =>
    vertices.push(x, y, z, x, y, z, kind, random());

  for (const tree of trees) {
    const ground = sample(heights, tree.x, tree.z);
    for (let n = 0; n < 26; n++) {
      const angle = random() * 2 * Math.PI;
      const reach = Math.sqrt(random());
      const crown = 0.35 + 0.65 * Math.sqrt(1 - reach * reach);
      still(
        tree.x + Math.cos(angle) * reach * tree.r,
        ground + tree.h * crown * (0.8 + random() * 0.2),
        tree.z + Math.sin(angle) * reach * tree.r,
        POINT.tree,
      );
    }
  }

  for (const house of houses) {
    const ground = sample(heights, house.x, house.z);
    for (let n = 0; n < 110; n++) {
      let x = (random() * 2 - 1) * house.w;
      let z = (random() * 2 - 1) * house.d;
      let y = house.h;
      // every third point lies on a wall, the others on the roof
      if (n % 3 === 0) {
        y *= random();
        if (random() < 0.5) x = Math.sign(x) * house.w;
        else z = Math.sign(z) * house.d;
      }
      still(house.x + x, ground + y, house.z + z, POINT.house);
    }
  }
  return { vertices: new Float32Array(vertices) };
}

/** position, height of the ground under the house, normal. */
export function houseGeometry({ heights, houses }: World): Geometry {
  const vertices: number[] = [];
  for (const { x, z, w, d, h } of houses) {
    const low = sample(heights, x, z) - 0.006;
    const high = low + h;
    const [x0, x1, z0, z1] = [x - w, x + w, z - d, z + d];
    const face = (corners: number[][], normal: number[]) => {
      for (const corner of [0, 1, 2, 0, 2, 3]) {
        vertices.push(...corners[corner], low, ...normal);
      }
    };
    // prettier-ignore
    {
      face([[x0, high, z0], [x0, high, z1], [x1, high, z1], [x1, high, z0]], [0, 1, 0]);
      face([[x0, low, z1], [x1, low, z1], [x1, high, z1], [x0, high, z1]], [0, 0, 1]);
      face([[x1, low, z0], [x0, low, z0], [x0, high, z0], [x1, high, z0]], [0, 0, -1]);
      face([[x1, low, z1], [x1, low, z0], [x1, high, z0], [x1, high, z1]], [1, 0, 0]);
      face([[x0, low, z0], [x0, low, z1], [x0, high, z1], [x0, high, z0]], [-1, 0, 0]);
    }
  }
  return { vertices: new Float32Array(vertices) };
}
