"use client";
import { useSyncExternalStore } from "react";

const never = () => () => {};

/**
 * The current year on a page that was built once. The server and the hydration show the
 * year of the build, so the markup matches; right after that the browser shows its own.
 */
export function CurrentYear({ built }: { built: number }) {
  return useSyncExternalStore(
    never,
    () => Math.max(built, new Date().getFullYear()),
    () => built,
  );
}
