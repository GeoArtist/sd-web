import { multiply, orbit, perspective } from "./camera";
import {
  houseGeometry,
  meshGeometry,
  pointGeometry,
  surfaceGeometry,
  type Geometry,
} from "./geometry";
import * as shaders from "./shaders";
import { traceFlow, type FlowPath } from "./flow";
import { clamp, nodePosition, NODES, smoothstep } from "./grid";
import { advanceMove, startMove, type StageMove } from "./stageMove";
import type { World } from "./world";

export type MapLayer = "lines" | "houses" | "trees" | "water";

type Program = {
  program: WebGLProgram;
  uniforms: Record<string, WebGLUniformLocation | null>;
};
type Mesh = { array: WebGLVertexArrayObject; count: number };
type Uniforms = Record<string, number | number[]>;

const FIELD_OF_VIEW = 0.6;
const CONTOUR_LEVELS = 46;
const MAX_TURN = 0.9;
/** The flow of water can be shown and picked in this stage. */
const FLOW_STAGE = 2;

const mix = (a: number, b: number, share: number) => a + (b - a) * share;

/**
 * Draws the terrain in four stages: point cloud (0), classified points and mesh (1),
 * surface (2), map (3). Every value in between is a frame of the change from one to
 * the next. A frame is drawn only when something has changed.
 */
export class TerrainView {
  private readonly gl: WebGL2RenderingContext;
  private programs!: Record<
    "surface" | "points" | "mesh" | "houses" | "flow",
    Program
  >;
  private ribbon!: { array: WebGLVertexArrayObject; buffer: WebGLBuffer };
  private meshes!: Record<"surface" | "points" | "mesh" | "houses", Mesh>;

  private stage = 0;
  private move: StageMove | null = null;
  private turn = { now: 0, target: 0 };
  private readonly layers = { lines: 1, houses: 1, trees: 1, water: 1 };
  private readonly layerTargets = { ...this.layers };
  /** Front of the scan that uncovers the points, from -1 to beyond 1. */
  private scan: number;

  private flow: { path: FlowPath; time: number; span: number } | null = null;

  private matrix = new Float32Array(16);
  private width = 1;
  private height = 1;
  private ratio = 1;
  private frame = 0;
  private lastTime = 0;
  private visible = false;
  private lost = false;
  private readonly cleanUp: (() => void)[] = [];

  /** Throws where WebGL2 is missing. */
  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly overlay: HTMLCanvasElement,
    private readonly world: World,
    /** No movement: every change shows its result at once. */
    private still: boolean,
  ) {
    const gl = canvas.getContext("webgl2", {
      antialias: true,
      alpha: true,
      powerPreference: "low-power",
    });
    if (!gl) throw new Error("WebGL2 is not available");
    this.gl = gl;
    this.scan = still ? 1.4 : -1.2;
    this.build();

    const resize = new ResizeObserver(() => {
      this.measure();
      this.wake();
    });
    resize.observe(canvas);
    const sight = new IntersectionObserver(
      ([entry]) => {
        this.visible = entry.isIntersecting;
        this.wake();
      },
      { rootMargin: "120px" },
    );
    sight.observe(canvas);

    const onLost = (event: Event) => {
      event.preventDefault();
      this.lost = true;
    };
    const onRestored = () => {
      this.lost = false;
      this.build();
      this.wake();
    };
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    this.cleanUp.push(
      () => resize.disconnect(),
      () => sight.disconnect(),
      () => canvas.removeEventListener("webglcontextlost", onLost),
      () => canvas.removeEventListener("webglcontextrestored", onRestored),
      () => cancelAnimationFrame(this.frame),
    );
    this.measure();
  }

  destroy() {
    this.cleanUp.forEach((run) => run());
    // A browser keeps only so many contexts: this one is given back at once, not when
    // the canvas is collected. Not while the canvas stays on the page (an effect that
    // runs again in development): it would get the lost context back.
    setTimeout(() => {
      if (this.canvas.isConnected) return;
      this.gl.getExtension("WEBGL_lose_context")?.loseContext();
    });
  }

  setStill(still: boolean) {
    this.still = still;
    this.wake();
  }

  setStage(stage: number) {
    const from = this.stage;
    if ((this.move?.to ?? from) === stage) return;
    this.move = startMove(from, stage);
    this.wake();
  }

  setLayer(layer: MapLayer, shown: boolean) {
    this.layerTargets[layer] = Number(shown);
    this.wake();
  }

  get angle() {
    return this.turn.target;
  }

  setAngle(angle: number) {
    this.turn.target = clamp(angle, -MAX_TURN, MAX_TURN);
    this.wake();
  }

  /** Lets the water run from a node; returns its way. */
  showFlow(node: number): FlowPath {
    const path = traceFlow(this.world, node);
    this.flow = { path, time: 0, span: clamp(path.cells / 60, 0.7, 2.2) };
    this.wake();
    return path;
  }

  /** The node of the ground under a point of the canvas, or null beside the model. */
  pick(x: number, y: number): number | null {
    let best: number | null = null;
    let nearest = Infinity;
    for (let node = 0; node < NODES * NODES; node++) {
      const [px, py, depth] = this.project([
        nodePosition(node % NODES),
        this.world.heights[node],
        nodePosition(Math.floor(node / NODES)),
      ]);
      const hit = Math.abs(px - x) < 9 && Math.abs(py - y) < 9;
      if (hit && depth < nearest - 0.02) {
        nearest = depth;
        best = node;
      }
    }
    return best;
  }

  // --- set-up ---------------------------------------------------------------

  private compile({ vertex, fragment }: { vertex: string; fragment: string }) {
    const { gl } = this;
    const program = gl.createProgram();
    const sources = [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const;
    for (const [type, source] of sources) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      // freed together with the program
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(`Terrain shader: ${gl.getProgramInfoLog(program)}`);
    }
    const uniforms: Program["uniforms"] = {};
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number;
    for (let i = 0; i < count; i++) {
      const { name } = gl.getActiveUniform(program, i)!;
      uniforms[name] = gl.getUniformLocation(program, name);
    }
    return { program, uniforms };
  }

  private upload(
    { program }: Program,
    { vertices, indices }: Geometry,
    layout: [name: string, size: number][],
  ): Mesh {
    const { gl } = this;
    const array = gl.createVertexArray();
    gl.bindVertexArray(array);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
    const stride = layout.reduce((sum, [, size]) => sum + size, 0);
    let offset = 0;
    for (const [name, size] of layout) {
      const location = gl.getAttribLocation(program, name);
      if (location >= 0) {
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(
          location,
          size,
          gl.FLOAT,
          false,
          stride * 4,
          offset * 4,
        );
      }
      offset += size;
    }
    if (indices) {
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
    }
    gl.bindVertexArray(null);
    return { array, count: indices?.length ?? vertices.length / stride };
  }

  /** An empty mesh, filled anew for every frame in which the water is seen. */
  private createRibbon({ program }: Program) {
    const { gl } = this;
    const array = gl.createVertexArray();
    const buffer = gl.createBuffer();
    gl.bindVertexArray(array);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    const location = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 4, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    return { array, buffer };
  }

  private build() {
    const programs = {
      surface: this.compile(shaders.surface),
      points: this.compile(shaders.points),
      mesh: this.compile(shaders.mesh),
      houses: this.compile(shaders.houses),
      flow: this.compile(shaders.flow),
    };
    this.programs = programs;
    this.ribbon = this.createRibbon(programs.flow);
    this.meshes = {
      surface: this.upload(programs.surface, surfaceGeometry(this.world), [
        ["position", 3],
        ["slope", 2],
        ["edge", 1],
      ]),
      points: this.upload(programs.points, pointGeometry(this.world), [
        ["position", 3],
        ["settled", 3],
        ["traits", 2],
      ]),
      mesh: this.upload(programs.mesh, meshGeometry(this.world), [
        ["position", 3],
      ]),
      houses: this.upload(programs.houses, houseGeometry(this.world), [
        ["position", 4],
        ["normal", 3],
      ]),
    };
  }

  private measure() {
    const box = this.canvas.getBoundingClientRect();
    this.ratio = Math.min(devicePixelRatio || 1, 2);
    this.width = Math.max(1, box.width);
    this.height = Math.max(1, box.height);
    for (const canvas of [this.canvas, this.overlay]) {
      canvas.width = this.width * this.ratio;
      canvas.height = this.height * this.ratio;
    }
  }

  // --- time -----------------------------------------------------------------

  private wake() {
    if (this.frame || this.lost || !this.visible) return;
    this.lastTime = 0;
    this.frame = requestAnimationFrame(this.tick);
  }

  private readonly tick = (now: number) => {
    this.frame = 0;
    if (this.lost || !this.visible) return;
    const seconds = this.lastTime
      ? Math.min(0.05, (now - this.lastTime) / 1000)
      : 0.016;
    this.lastTime = now;
    const moving = this.advance(seconds);
    this.draw();
    if (moving) this.frame = requestAnimationFrame(this.tick);
  };

  /** Moves every value towards its target; false once all have arrived. */
  private advance(seconds: number): boolean {
    let moving = false;
    const approach = (value: number, target: number, speed: number) => {
      if (this.still || Math.abs(target - value) < 0.0008) return target;
      moving = true;
      return value + (target - value) * (1 - Math.exp(-seconds * speed));
    };

    if (this.move) {
      const { move, stage, done } = advanceMove(this.move, seconds, this.still);
      this.stage = stage;
      this.move = done ? null : move;
      if (!done) moving = true;
    }
    this.turn.now = approach(this.turn.now, this.turn.target, 7);
    for (const layer of Object.keys(this.layers) as MapLayer[]) {
      this.layers[layer] = approach(
        this.layers[layer],
        this.layerTargets[layer],
        7,
      );
    }
    if (this.scan < 1.4) {
      this.scan = this.still ? 1.4 : Math.min(1.4, this.scan + seconds * 1.15);
      moving = true;
    }
    // the water waits until the surface it runs on is there
    if (
      this.flow &&
      this.flow.time < this.flow.span &&
      this.stage > FLOW_STAGE - 0.1
    ) {
      this.flow.time = this.still
        ? this.flow.span
        : Math.min(this.flow.span, this.flow.time + seconds);
      moving = true;
    }
    return moving;
  }

  // --- drawing --------------------------------------------------------------

  private use({ program, uniforms }: Program, values: Uniforms) {
    const { gl } = this;
    gl.useProgram(program);
    gl.uniformMatrix4fv(uniforms.matrix, false, this.matrix);
    for (const [name, value] of Object.entries(values)) {
      const location = uniforms[name] ?? null;
      if (typeof value === "number") gl.uniform1f(location, value);
      else gl.uniform4fv(location, value);
    }
  }

  private placeCamera(stage: number, map: number) {
    const aspect = this.width / this.height;
    const early = smoothstep(0, 2, stage);
    const pitch = mix(mix(0.5, 0.68, early), 1.5533, map);
    const yaw = mix(mix(-0.62, -0.38, early) + this.turn.now, 0, map);
    const halfWidth = mix(1.42, 1.08, map);
    const halfHeight = mix(1.1, 1.08, map);
    const tan = Math.tan(FIELD_OF_VIEW / 2);
    const distance =
      Math.max(halfWidth / (tan * aspect), halfHeight / tan) +
      mix(0.35, 0, map);
    this.matrix = multiply(
      perspective(FIELD_OF_VIEW, aspect, 0.2, 40),
      orbit(yaw, pitch, distance, mix(0.08, 0, map)),
    );
  }

  private draw() {
    const { gl, stage, layers, programs, meshes } = this;
    const top = this.world.max;
    const map = smoothstep(2.1, 2.92, stage);
    const flatten = mix(1, 0.12, map);
    this.placeCamera(stage, map);

    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(
      gl.SRC_ALPHA,
      gl.ONE_MINUS_SRC_ALPHA,
      gl.ONE,
      gl.ONE_MINUS_SRC_ALPHA,
    );

    // the surface sweeps over the mesh from left to right
    const sweep = mix(-1.06, 1.06, smoothstep(1.08, 1.92, stage));
    if (sweep > -1) {
      gl.enable(gl.POLYGON_OFFSET_FILL);
      gl.polygonOffset(1, 1);
      this.use(programs.surface, {
        flatten,
        top,
        map,
        sweep,
        lines: layers.lines,
        water: layers.water,
        levels: CONTOUR_LEVELS,
      });
      gl.bindVertexArray(meshes.surface.array);
      gl.drawElements(gl.TRIANGLES, meshes.surface.count, gl.UNSIGNED_INT, 0);
      gl.disable(gl.POLYGON_OFFSET_FILL);
    }

    const meshOpacity = smoothstep(0.35, 1, stage) * 0.5;
    if (meshOpacity > 0.01 && sweep < 1.05) {
      this.use(programs.mesh, { opacity: meshOpacity, sweep, top, flatten });
      gl.bindVertexArray(meshes.mesh.array);
      gl.drawElements(gl.LINES, meshes.mesh.count, gl.UNSIGNED_INT, 0);
    }

    // on the ground, before what stands on it: houses and trees cover the water
    this.drawFlow(
      smoothstep(1.75, 1.98, stage) * (1 - smoothstep(2.05, 2.4, stage)),
    );

    const grow = smoothstep(1.5, 2, stage);
    if (grow > 0.01 && layers.houses > 0.01) {
      this.use(programs.houses, { grow, flatten, opacity: layers.houses, map });
      gl.bindVertexArray(meshes.houses.array);
      gl.drawArrays(gl.TRIANGLES, 0, meshes.houses.count);
    }

    gl.depthMask(false);
    this.use(programs.points, {
      settle: smoothstep(0.08, 0.95, stage),
      classes: smoothstep(0.2, 0.75, stage),
      size: this.ratio * Math.max(1.6, this.height / 310),
      scan: this.scan,
      flatten,
      top,
      // ground on a node, spare ground, trees, houses
      opacity: [
        1 - smoothstep(1.1, 1.8, stage),
        1 - smoothstep(0.3, 0.9, stage),
        mix(0.95, 0.75, map) * layers.trees,
        1 - smoothstep(1.4, 1.8, stage),
      ],
    });
    gl.bindVertexArray(meshes.points.array);
    gl.drawArrays(gl.POINTS, 0, meshes.points.count);
    gl.depthMask(true);
    gl.bindVertexArray(null);
  }

  /** Position on the canvas and depth of a point of the model. */
  private project([x, y, z]: [number, number, number]) {
    const m = this.matrix;
    const w = m[3] * x + m[7] * y + m[11] * z + m[15];
    const px = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w;
    const py = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w;
    return [
      (px * 0.5 + 0.5) * this.width,
      (0.5 - py * 0.5) * this.height,
      w,
    ] as const;
  }

  /** The part of the way the water has run so far, with its moving end. */
  private flowSoFar(): [number, number, number][] {
    if (!this.flow) return [];
    const { path, time, span } = this.flow;
    const last = path.points.length - 1;
    const reached = Math.max(1, last) * (time / span);
    const whole = Math.min(Math.floor(reached), last);
    const from = path.points[whole];
    const to = path.points[Math.min(whole + 1, last)];
    const part = reached - whole;
    return [
      ...path.points.slice(0, whole + 1),
      [
        mix(from[0], to[0], part),
        mix(from[1], to[1], part),
        mix(from[2], to[2], part),
      ],
    ];
  }

  /**
   * A line as a ribbon of the given width in pixels. It keeps the depth of the ground,
   * raised a little towards the camera so the ground itself does not cut into it.
   */
  private ribbonVertices(line: [number, number, number][], width: number) {
    const m = this.matrix;
    const clip = line.map(([x, y, z]) => [
      m[0] * x + m[4] * y + m[8] * z + m[12],
      m[1] * x + m[5] * y + m[9] * z + m[13],
      m[2] * x + m[6] * y + m[10] * z + m[14],
      m[3] * x + m[7] * y + m[11] * z + m[15],
    ]);
    const vertices: number[] = [];
    clip.forEach(([x, y, z, w], i) => {
      const before = clip[Math.max(0, i - 1)];
      const after = clip[Math.min(clip.length - 1, i + 1)];
      const dx = (after[0] / after[3] - before[0] / before[3]) * this.width;
      const dy = (after[1] / after[3] - before[1] / before[3]) * this.height;
      const length = Math.hypot(dx, dy) || 1;
      const ox = ((-dy / length) * width * w) / this.width;
      const oy = ((dx / length) * width * w) / this.height;
      const depth = z - 0.004 * w;
      vertices.push(x + ox, y + oy, depth, w, x - ox, y - oy, depth, w);
    });
    return new Float32Array(vertices);
  }

  private drawFlow(opacity: number) {
    const pen = this.overlay.getContext("2d")!;
    pen.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
    pen.clearRect(0, 0, this.width, this.height);
    if (!this.flow || opacity < 0.01) return;

    const { gl } = this;
    const line = this.flowSoFar();
    gl.bindVertexArray(this.ribbon.array);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.ribbon.buffer);
    gl.depthFunc(gl.LEQUAL);
    gl.depthMask(false);
    // a dark edge under the white line
    for (const [width, tint] of [
      [7, [0.02, 0.043, 0.094, 0.75 * opacity]],
      [3.2, [1, 1, 1, opacity]],
    ] as [number, number[]][]) {
      const vertices = this.ribbonVertices(line, width);
      this.use(this.programs.flow, { tint });
      gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, vertices.length / 4);
    }
    gl.depthMask(true);
    gl.depthFunc(gl.LESS);

    // both ends stay in sight: they are drawn over the model
    pen.globalAlpha = opacity;
    const dot = (
      point: [number, number, number],
      radius: number,
      colour: string,
    ) => {
      const [x, y] = this.project(point);
      pen.beginPath();
      pen.arc(x, y, radius, 0, 2 * Math.PI);
      pen.fillStyle = colour;
      pen.fill();
      pen.lineWidth = 2.5;
      pen.strokeStyle = "#050b18";
      pen.stroke();
    };
    dot(line[0], 6, "#fff");
    dot(line.at(-1)!, 6.5, "#3fe1ff");
    pen.globalAlpha = 1;
  }
}
