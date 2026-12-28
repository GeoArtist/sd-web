import { afterEach, beforeEach, expect, test, vi } from "vite-plus/test";

const world = { start: 1 };
const computeWorld = vi.fn();
vi.mock("./world", () => ({ computeWorld }));

/** A worker that answers, or one whose script does not load. */
function workerThat(answers: boolean) {
  return class {
    onmessage?: (event: { data: unknown }) => void;
    onerror?: () => void;
    terminate() {}
    constructor() {
      queueMicrotask(() =>
        answers ? this.onmessage?.({ data: world }) : this.onerror?.(),
      );
    }
  };
}

beforeEach(() => {
  vi.resetModules();
  computeWorld.mockReset();
});
afterEach(() => vi.unstubAllGlobals());

test("the terrain is computed once, in the worker", async () => {
  vi.stubGlobal("Worker", workerThat(true));
  const { loadTerrain } = await import("./loadTerrain");
  expect(await loadTerrain()).toBe(world);
  expect(loadTerrain()).toBe(loadTerrain());
  expect(computeWorld).not.toHaveBeenCalled();
});

test("without the worker the page computes it itself", async () => {
  vi.stubGlobal("Worker", workerThat(false));
  computeWorld.mockReturnValue(world);
  const { loadTerrain } = await import("./loadTerrain");
  expect(await loadTerrain()).toBe(world);
});

test("a failure is not remembered: the next page tries again", async () => {
  vi.stubGlobal("Worker", workerThat(false));
  computeWorld.mockImplementationOnce(() => {
    throw new Error("no connection");
  });
  const { loadTerrain } = await import("./loadTerrain");
  await expect(loadTerrain()).rejects.toThrow("no connection");
  computeWorld.mockReturnValue(world);
  expect(await loadTerrain()).toBe(world);
});
