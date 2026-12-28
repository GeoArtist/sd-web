import { test as base, expect, type Page } from "@playwright/test";

// 1x1 transparent PNG, served in place of every map tile
const BLANK_PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
  "base64",
);

const ANALYTICS =
  /googletagmanager\.com|google-analytics\.com|analytics\.google\.com/;

type Problems = {
  /** Problems that match are expected in this test (a 404 page logs one). */
  ignore: (pattern: RegExp) => void;
};

type Fixtures = {
  /**
   * The decision about cookies stored before the page loads: "false" (the default)
   * keeps the banner out of the way, null leaves the visitor undecided.
   */
  consent: "true" | "false" | null;
  /** Requests for the analytics script made by any page of the test. */
  analyticsRequests: string[];
  problems: Problems;
};

/**
 * `test` of this suite. Every test:
 * - never reaches Google (the analytics script is answered with an empty file) nor
 *   the map tile servers;
 * - fails when the page logs an error, throws, or gets a 4xx/5xx answer from the site.
 */
export const test = base.extend<Fixtures>({
  consent: ["false", { option: true }],

  analyticsRequests: async ({ context }, provide) => {
    const requests: string[] = [];
    await context.route(ANALYTICS, (route) => {
      requests.push(route.request().url());
      return route.fulfill({
        status: 200,
        contentType: "application/javascript",
        body: "",
      });
    });
    await provide(requests);
  },

  problems: [
    async (
      {
        page,
        context,
        consent,
        analyticsRequests,
        baseURL,
        browserName,
        locale,
      },
      provide,
    ) => {
      // The site tells browsers to use https only (HSTS, upgrade-insecure-requests).
      // Chromium and Firefox make an exception for localhost; WebKit does not, and
      // against the plain http server of the tests nothing would load. For WebKit
      // these two instructions are taken out of every page; the headers themselves
      // are checked in routes.spec.ts on what the server really sent.
      if (browserName === "webkit") {
        await context.route(
          (url) => url.href.startsWith(baseURL!),
          async (route) => {
            if (route.request().resourceType() !== "document") {
              return route.fallback();
            }
            const response = await route.fetch({
              maxRedirects: 0,
              // WebKit adds it after this point; the home page depends on it
              headers: {
                ...route.request().headers(),
                "accept-language": locale ?? "pl-PL",
              },
            });
            const headers = { ...response.headers() };
            // a redirect cannot be answered by hand: send the browser on with a page
            if (response.status() >= 300 && response.status() < 400) {
              return route.fulfill({
                status: 200,
                contentType: "text/html",
                body: `<script>location.replace(${JSON.stringify(headers.location)})</script>`,
              });
            }
            delete headers["strict-transport-security"];
            if (headers["content-security-policy"]) {
              headers["content-security-policy"] = headers[
                "content-security-policy"
              ].replace(/upgrade-insecure-requests;?/, "");
            }
            return route.fulfill({ response, headers });
          },
        );
      }
      await context.route(/tile\.openstreetmap\.org/, (route) =>
        route.fulfill({
          status: 200,
          contentType: "image/png",
          body: BLANK_PNG,
        }),
      );
      if (consent !== null) {
        await context.addInitScript((value) => {
          localStorage.setItem("cookie_consent", value);
        }, consent);
      }

      // asked for only so that the stub of the analytics script is in place
      void analyticsRequests;

      const found: string[] = [];
      const ignored: RegExp[] = [];
      // Next.js loads the pages behind the links in advance. When a test moves on, the
      // browser drops these requests, and WebKit reports each one as a page error.
      if (browserName === "webkit") ignored.push(/^page error: Load failed$/);
      // The same for the worker that computes the terrain of the home page, in Firefox.
      // For a font it writes the number of the same state.
      if (browserName === "firefox") {
        ignored.push(
          /NS_BINDING_ABORTED/,
          /download failed.*status=2152398850/,
        );
      }
      page.on("pageerror", (error) =>
        found.push(`page error: ${error.message}`),
      );
      page.on("console", (message) => {
        if (message.type() === "error")
          found.push(`console: ${message.text()}`);
      });
      page.on("response", (response) => {
        if (response.status() >= 400 && response.url().startsWith(baseURL!)) {
          found.push(`HTTP ${response.status()}: ${response.url()}`);
        }
      });

      await provide({ ignore: (pattern) => ignored.push(pattern) });

      const unexpected = found.filter(
        (problem) => !ignored.some((pattern) => pattern.test(problem)),
      );
      expect(unexpected, "errors logged by the page").toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

/**
 * Opens a page and waits until it has settled. Buttons that work through React
 * (the hamburger, the enlarged picture, the form) do nothing before the page is
 * hydrated; a test that clicks at once would click too early.
 */
export async function openPage(page: Page, path: string) {
  await page.goto(path);
  await page.waitForLoadState("networkidle");
}

/** Whether the project runs with the narrow layout (hamburger instead of the menu row). */
export function isNarrow(page: Page): boolean {
  return (page.viewportSize()?.width ?? 1280) < 1100;
}

/** Paths of every page listed in /sitemap.xml. */
export async function sitemapPaths(page: Page): Promise<string[]> {
  const response = await page.request.get("/sitemap.xml");
  expect(response.ok()).toBe(true);
  const xml = await response.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => new URL(match[1]).pathname,
  );
}
