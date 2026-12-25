/** Absolute address of the site, without a trailing slash. */
export const BASE_URL = (
  process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"
).replace(/\/+$/, "");

/** Absolute URL of a path of the site (`/kontakt`); the home page for an empty path. */
export function absoluteUrl(path = ""): string {
  if (!path || path === "/") return BASE_URL;
  return `${BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
