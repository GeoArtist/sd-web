import { expect, openPage, test } from "./fixtures";

const GROUPS = [
  ["AI", "ai"],
  ["Narzędzia", "narzedzia"],
  ["Strony, aplikacje i mapy", "strony-aplikacje-mapy"],
  ["Analiza i przetwarzanie danych", "analiza-danych"],
  ["Bazy danych", "bazy-danych"],
  ["Geodezja", "geodezja"],
] as const;

test.describe("technologies", () => {
  test("the links under the introduction jump to each group", async ({
    page,
  }) => {
    await openPage(page, "/technologie");
    const jumps = page.getByRole("navigation", { name: "Grupy technologii" });
    for (const [name, id] of GROUPS) {
      await jumps.getByRole("link", { name, exact: true }).click();
      await expect(page).toHaveURL(`/technologie#${id}`);
      await expect(
        page.getByRole("heading", { level: 2, name, exact: true }),
      ).toBeInViewport();
    }
  });

  test("every group shows its logos, each a safe link to the home page of the tool", async ({
    page,
  }) => {
    await openPage(page, "/technologie");
    for (const [, id] of GROUPS) {
      // the copies that make the strip endless are hidden from assistive tech
      const logos = page.locator(`#${id} li:not([aria-hidden]) a`);
      expect(await logos.count(), id).toBeGreaterThanOrEqual(5);
      for (const logo of await logos.all()) {
        await expect(logo).toHaveAttribute("href", /^https:\/\//);
        await expect(logo).toHaveAttribute("target", "_blank");
        await expect(logo).toHaveAttribute("rel", /noopener/);
        await expect(logo.locator("img")).toHaveAttribute("alt", /\S/);
      }
    }
  });

  test("logos keep their own colours", async ({ page }) => {
    await openPage(page, "/technologie");
    const filter = await page
      .locator("#ai li:not([aria-hidden]) img")
      .first()
      .evaluate((image) => getComputedStyle(image).filter);
    expect(filter).toBe("none");
  });
});

test.describe("home page sections", () => {
  test("names the company in its only h1 and shows every section", async ({
    page,
  }) => {
    await openPage(page, "/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "SOFT-DATA",
    );
    for (const name of ["Czym się zajmujemy"]) {
      await expect(page.getByRole("heading", { name })).toBeVisible();
    }
    expect(
      await page.getByRole("heading", { level: 2 }).count(),
    ).toBeGreaterThanOrEqual(3);
  });

  test("the strip of technologies links to the tools", async ({ page }) => {
    await openPage(page, "/");
    const logos = page.locator('main a[target="_blank"]:has(img)');
    expect(await logos.count()).toBeGreaterThanOrEqual(10);
  });
});

test.describe("about us", () => {
  test("a picture opens enlarged and closes with Escape", async ({ page }) => {
    await openPage(page, "/o-nas");
    const zoom = page.getByRole("button", { name: /^Powiększ obraz/ }).first();
    await zoom.scrollIntoViewIfNeeded();
    await zoom.click();
    await expect(page.locator("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog")).toBeHidden();
  });
});

test.describe("regulations", () => {
  for (const path of [
    "/regulaminy/polityka-prywatnosci",
    "/regulaminy/polityka-cookies",
  ]) {
    test(`${path} has text and working links`, async ({ page }) => {
      await openPage(page, path);
      await expect(page.locator("h1")).toHaveCount(1);
      expect((await page.locator("main").innerText()).length).toBeGreaterThan(
        1000,
      );
      const hrefs = await page
        .locator('main a[href^="/"]')
        .evaluateAll((links) => [
          ...new Set(
            links.map((link) => link.getAttribute("href")!.split("#")[0]),
          ),
        ]);
      for (const href of hrefs.filter(Boolean)) {
        expect((await page.request.get(href)).status(), href).toBe(200);
      }
    });
  }
});

test.describe("keyboard", () => {
  test("Tab reaches the menu first and shows where the focus is", async ({
    page,
    browserName,
  }) => {
    test.skip(
      browserName === "webkit",
      "Safari tabs to links only with a system setting",
    );
    await openPage(page, "/o-nas");
    await page.keyboard.press("Tab");
    const focused = page.locator(":focus-visible");
    await expect(focused).toHaveCount(1);
    expect(
      await focused.evaluate((element) => Boolean(element.closest("header"))),
    ).toBe(true);
  });
});
