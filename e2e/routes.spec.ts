import { expect, sitemapPaths, test } from "./fixtures";

test.describe("every page", () => {
  test("of the sitemap opens, with one h1, a title, a description and no overflow", async ({
    page,
  }) => {
    test.setTimeout(300_000);
    const paths = await sitemapPaths(page);
    // 4 static pages + offer + regulations + blog list + posts
    expect(paths.length).toBeGreaterThan(50);

    for (const path of paths) {
      await test.step(path, async () => {
        const response = await page.goto(path);
        expect.soft(response?.status(), `${path}: status`).toBe(200);
        await expect.soft(page.locator("h1"), `${path}: one h1`).toHaveCount(1);
        expect.soft(await page.title(), `${path}: title`).toMatch(/\S/);
        await expect
          .soft(
            page.locator('meta[name="description"]'),
            `${path}: description`,
          )
          .toHaveAttribute("content", /\S/);
        await expect
          .soft(page.locator('link[rel="canonical"]'), `${path}: canonical`)
          .toHaveAttribute(
            "href",
            new RegExp(`^https?://[^/]+${path === "/" ? "" : path}/?$`),
          );
        // nothing is wider than the window
        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        );
        expect
          .soft(overflow, `${path}: horizontal overflow`)
          .toBeLessThanOrEqual(1);
      });
    }
  });

  test("has every image of its first view loaded", async ({ page }) => {
    for (const path of ["/", "/o-nas", "/technologie", "/blog/strona/1"]) {
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      const broken = await page.evaluate(() =>
        [...document.images]
          .filter((image) => image.complete && image.naturalWidth === 0)
          .map((image) => image.currentSrc || image.src),
      );
      expect(broken, `${path}: broken images`).toEqual([]);
    }
  });
});

test.describe("addresses that are not pages", () => {
  test("an unknown address is a 404 with a way back home", async ({
    page,
    problems,
  }) => {
    problems.ignore(/404/);
    const response = await page.goto("/nie-ma-takiej-strony");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Strony nie znaleziono",
    );
    // nothing of the home page is left in the head
    await expect(page).toHaveTitle("Strony nie znaleziono | Soft-Data");
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    const robots = page.locator('meta[name="robots"]');
    await expect(robots).toHaveCount(1);
    await expect(robots).toHaveAttribute("content", "noindex");
    await page.getByRole("link", { name: "Powrót do strony głównej" }).click();
    await expect(page).toHaveURL("/");
  });

  test("an unknown post is a 404 with a way back to the blog", async ({
    page,
    problems,
  }) => {
    problems.ignore(/404/);
    const response = await page.goto("/blog/nie-ma-takiego-wpisu");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Strony nie znaleziono",
    );
    await page.getByRole("link", { name: "Wpisy na blogu" }).click();
    await expect(page).toHaveURL("/blog/strona/1");
  });

  for (const [from, to] of [
    ["/blog", "/blog/strona/1"],
    ["/blog?page=2", "/blog/strona/2"],
    ["/oferta", "/oferta/geodezja/mapa-do-celow-projektowych"],
    ["/oferta/gis", "/oferta/gis/opracowania-rastrowe"],
    ["/oferta/analiza-danych", "/oferta/analiza-danych/przetwarzanie-danych"],
    ["/oferta/programowanie", "/oferta/programowanie/strony-i-aplikacje"],
    ["/oferta/uslugi-ai", "/oferta/uslugi-ai/agenci-i-automatyzacja"],
  ]) {
    test(`${from} redirects to ${to}`, async ({ page }) => {
      await page.goto(from);
      await expect(page).toHaveURL(new RegExp(`${to}(\\?.*)?$`));
      await expect(page.locator("h1")).toHaveCount(1);
    });
  }

  test("the 404 page says so without JavaScript too", async ({ page }) => {
    for (const path of ["/nie-ma", "/blog/nie-ma", "/blog/strona/abc"]) {
      const response = await page.request.get(path);
      expect(response.status(), path).toBe(404);
      const html = await response.text();
      expect(html, path).toContain('lang="pl"');
      expect(html, path).toMatch(/<h1[^>]*>Strony nie znaleziono<\/h1>/);
      expect(html, path).toContain("Wpisy na blogu");
    }
  });

  test("a page past the last one of the blog leads to the last one", async ({
    page,
  }) => {
    const pages = (await sitemapPaths(page)).filter((path) =>
      path.startsWith("/blog/strona/"),
    );
    await page.goto("/blog/strona/99");
    await expect(page).toHaveURL(`/blog/strona/${pages.length}`);
  });

  for (const path of [
    "/blog/strona/abc",
    "/blog/strona/04",
    "/blog/strona/0",
    "/oferta/gis/nie-ma-takiej-uslugi",
    "/oferta/nie-ma/geoportale",
    "/blog/a/b",
    "/blog/strona/1/x",
  ]) {
    test(`${path} is a 404 with one heading`, async ({ page, problems }) => {
      problems.ignore(/404/);
      const response = await page.goto(path);
      expect(response?.status()).toBe(404);
      await page.waitForLoadState("networkidle");
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/nie znaleziono/);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    });
  }
});

test.describe("what the server sends", () => {
  test("security headers on a page", async ({ page }) => {
    // asked for outside the page: exactly what the server sent
    const headers = (await page.request.get("/")).headers();
    expect(headers["content-security-policy"]).toContain("default-src 'self'");
    expect(headers["content-security-policy"]).toContain(
      "upgrade-insecure-requests",
    );
    expect(headers["content-security-policy"]).toContain(
      "frame-ancestors 'none'",
    );
    expect(headers["content-security-policy"]).not.toContain("unsafe-eval");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["strict-transport-security"]).toContain("max-age=");
    expect(headers["x-powered-by"]).toBeUndefined();
  });

  test("robots.txt names the sitemap", async ({ page }) => {
    const robots = await (await page.request.get("/robots.txt")).text();
    expect(robots).toMatch(/Allow: \//);
    expect(robots).toMatch(/Sitemap: https?:\/\/\S+\/sitemap\.xml/);
  });

  test("structured data of the home page is valid JSON", async ({ page }) => {
    await page.goto("/");
    const blocks = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    expect(blocks.length).toBeGreaterThan(0);
    for (const block of blocks) {
      expect(JSON.parse(block)["@context"]).toBe("https://schema.org");
    }
  });

  test("the icons of the tab and of the phone exist", async ({ page }) => {
    await page.goto("/");
    const icons = await page
      .locator('link[rel="icon"], link[rel="apple-touch-icon"]')
      .evaluateAll((links) =>
        (links as HTMLLinkElement[]).map(({ rel, href }) => ({ rel, href })),
      );
    const names = icons.map(({ href }) => new URL(href).pathname);
    expect(names.some((name) => name.endsWith(".svg"))).toBe(true);
    expect(names).toContain("/favicon.ico");
    expect(icons.some(({ rel }) => rel === "apple-touch-icon")).toBe(true);
    for (const { href } of icons) {
      const response = await page.request.get(href);
      expect(response.status(), href).toBe(200);
      expect(response.headers()["content-type"], href).toMatch(/^image\//);
    }
  });

  test("the picture of link previews exists", async ({ page }) => {
    await page.goto("/");
    const image = await page
      .locator('meta[property="og:image"]')
      .first()
      .getAttribute("content");
    expect(image).toBeTruthy();
    const response = await page.request.get(new URL(image!).pathname);
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toContain("image/");
  });

  test("the image optimizer refuses pictures from other sites", async ({
    page,
  }) => {
    const response = await page.request.get(
      "/_next/image?url=https%3A%2F%2Fexample.com%2Fx.png&w=640&q=75",
    );
    expect(response.status()).toBe(400);
  });
});
