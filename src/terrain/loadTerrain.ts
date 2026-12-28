import type { World } from "./world";

let terrain: Promise<World> | undefined;

async function computeHere(): Promise<World> {
  const { computeWorld } = await import("./world");
  return computeWorld();
}

function computeInWorker(): Promise<World> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL("./terrain.worker.ts", import.meta.url));
    worker.onmessage = (event: MessageEvent<World>) => {
      worker.terminate();
      resolve(event.data);
    };
    worker.onerror = () => {
      worker.terminate();
      reject(new Error("The terrain worker failed"));
    };
  });
}

/** The terrain, computed once per visit, off the main thread where possible. */
export function loadTerrain(): Promise<World> {
  terrain ??= computeInWorker()
    .catch(computeHere)
    .catch((error) => {
      // the connection was lost: the next page that shows it asks again
      terrain = undefined;
      throw error;
    });
  return terrain;
}
