const configuredUrl = process.env.NEXT_PUBLIC_BASE_URL;

// A production build without the address would publish canonical links, the sitemap
// and structured data pointing at localhost, without any warning.
if (!configuredUrl && process.env.NODE_ENV === "production") {
  throw new Error(
    "NEXT_PUBLIC_BASE_URL is not set: give the public address of the site, e.g. https://example.pl",
  );
}

/** Absolute address of the site, without a trailing slash. */
export const BASE_URL = (configuredUrl ?? "http://localhost:3000").replace(
  /\/+$/,
  "",
);

/** Absolute URL of a path of the site (`/kontakt`); the home page for an empty path. */
export function absoluteUrl(path = ""): string {
  if (!path || path === "/") return BASE_URL;
  return `${BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
