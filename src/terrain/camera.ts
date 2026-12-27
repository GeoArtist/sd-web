// The few matrices the terrain needs, column by column as WebGL reads them.

export function multiply(a: Float32Array, b: Float32Array) {
  const result = new Float32Array(16);
  for (let column = 0; column < 4; column++) {
    for (let row = 0; row < 4; row++) {
      let sum = 0;
      for (let k = 0; k < 4; k++) sum += a[k * 4 + row] * b[column * 4 + k];
      result[column * 4 + row] = sum;
    }
  }
  return result;
}

export function perspective(
  angle: number,
  aspect: number,
  near: number,
  far: number,
) {
  const t = 1 / Math.tan(angle / 2);
  const depth = near - far;
  const matrix = new Float32Array(16);
  matrix[0] = t / aspect;
  matrix[5] = t;
  matrix[10] = (far + near) / depth;
  matrix[11] = -1;
  matrix[14] = (2 * far * near) / depth;
  return matrix;
}

type Vector = [number, number, number];

const dot = (a: Vector, b: Vector) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** A camera that circles the middle of the model. */
export function orbit(
  yaw: number,
  pitch: number,
  distance: number,
  targetHeight: number,
) {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const forward: Vector = [-sy * cp, -sp, -cy * cp];
  const right: Vector = [cy, 0, -sy];
  const up: Vector = [-sy * sp, cp, -cy * sp];
  const eye: Vector = [
    -forward[0] * distance,
    targetHeight - forward[1] * distance,
    -forward[2] * distance,
  ];
  // prettier-ignore
  return new Float32Array([
    right[0], up[0], -forward[0], 0,
    right[1], up[1], -forward[1], 0,
    right[2], up[2], -forward[2], 0,
    -dot(right, eye), -dot(up, eye), dot(forward, eye), 1,
  ]);
}
