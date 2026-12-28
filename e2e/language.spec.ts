import { expect, isNarrow, openPage, test } from "./fixtures";

const languages = (page: import("@playwright/test").Page) =>
  page.getByRole("navigation", { name: /Język strony|Site language/ });

test.describe("the language switch", () => {
  test("opens the same page in the other language and back", async ({
    page,
  }) => {
    for (const [polish, english] of [
      ["/kontakt", "/en/contact"],
      ["/oferta/gis/ai-w-gis", "/en/services/gis/ai-in-gis"],
      ["/blog/strona/2", "/en/blog/page/2"],
      ["/regulaminy/polityka-cookies", "/en/legal/cookie-policy"],
    ]) {
      await openPage(page, polish);
      await languages(page).getByRole("link", { name: "English" }).click();
      await expect(page).toHaveURL(english);
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
      await expect(
        languages(page).getByRole("link", { name: "English" }),
      ).toHaveAttribute("aria-current", "true");
      await languages(page).getByRole("link", { name: "Polski" }).click();
      await expect(page).toHaveURL(polish);
      await expect(page.locator("html")).toHaveAttribute("lang", "pl");
    }
  });

  test("is in view beside the logo on a narrow phone", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    for (const path of ["/kontakt", "/en/contact"]) {
      await openPage(page, path);
      await expect(languages(page)).toBeInViewport({ ratio: 1 });
      const boxes = await page
        .locator(
          "header a[aria-label='Soft-Data'], header nav a[hreflang], #menu-toggle",
        )
        .evaluateAll((items) =>
          items.map((item) => {
            const { left, right, height, width } = item.getBoundingClientRect();
            return { left, right, height, width };
          }),
        );
      expect(boxes).toHaveLength(4);
      boxes.slice(1).forEach((box, index) => {
        expect(box.left, path).toBeGreaterThanOrEqual(boxes[index].right - 1);
        expect(box.height).toBeGreaterThanOrEqual(24);
        expect(box.width).toBeGreaterThanOrEqual(24);
      });
      expect(boxes[3].right).toBeLessThanOrEqual(320);
    }
  });
});

test.describe("a visitor whose browser has no Polish", () => {
  test.use({ locale: "de-DE" });

  test("gets the English home page, until Polish is picked", async ({
    page,
  }) => {
    await openPage(page, "/");
    await expect(page).toHaveURL("/en");
    await languages(page).getByRole("link", { name: "Polski" }).click();
    await expect(page).toHaveURL("/");
    await openPage(page, "/");
    await expect(page).toHaveURL("/");
  });

  test("opens any other page as it was linked; its logo keeps the language", async ({
    page,
  }) => {
    await openPage(page, "/kontakt");
    await expect(page).toHaveURL("/kontakt");
    await page.getByRole("link", { name: "Soft-Data" }).first().click();
    await expect(page).toHaveURL("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "pl");
  });
});

test("links of an English page lead to English pages", async ({ page }) => {
  await openPage(page, "/en/contact");
  const foreign = await page
    .locator("a[href^='/']:not([hreflang='pl'])")
    .evaluateAll((links) =>
      links
        .map((link) => link.getAttribute("href")!)
        .filter((href) => !/^\/en(\/|$)/.test(href)),
    );
  expect(foreign).toEqual([]);
  if (!isNarrow(page)) {
    await page
      .getByRole("navigation", { name: "Main menu" })
      .getByRole("link", { name: "About us" })
      .click();
    await expect(page).toHaveURL("/en/about");
  }
});

test("an unknown English address is a 404 in English", async ({
  page,
  problems,
}) => {
  problems.ignore(/404/);
  for (const path of ["/en/nope", "/en/blog/nope"]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Page not found",
    );
    await expect(page).toHaveTitle("Page not found | Soft-Data");
  }
  await page.getByRole("link", { name: "Back to the home page" }).click();
  await expect(page).toHaveURL("/en");
});

test("an unknown English address is shown also when its scripts do not come", async ({
  page,
  problems,
}) => {
  problems.ignore(/404|Failed to|Load failed|ERR_/i);
  await page.route(/\/_next\/static\/.*\.js/, (route) => route.abort());
  await page.goto("/en/nope");
  await expect(page.locator("h1")).toBeVisible();
});

test("a page that does not exist follows the switch of the language", async ({
  page,
  problems,
}) => {
  problems.ignore(/404/);
  await page.goto("/nie-ma-takiej-strony");
  await expect(page.locator("html")).toHaveAttribute("lang", "pl");
  await page
    .getByRole("banner")
    .getByRole("link", { name: "English" })
    .first()
    .click();
  await expect(page).toHaveURL("/en/nie-ma-takiej-strony");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("h1")).toHaveText("Page not found");
});

test("legal acts have their Polish title under the English one", async ({
  page,
}) => {
  const polish =
    "Ustawa z dnia 17 maja 1989 r. – Prawo geodezyjne i kartograficzne";
  await openPage(page, "/en/services/surveying/boundary-restoration");
  const act = page.getByRole("listitem").filter({ hasText: polish });
  await expect(
    act.getByRole("link", {
      name: "Act of 17 May 1989 – Geodetic and Cartographic Law",
    }),
  ).toHaveAttribute("href", /isap\.sejm\.gov\.pl/);
  await expect(act.locator("[lang=pl]")).toHaveText(polish);
  // on the Polish page the title stands once
  await openPage(page, "/oferta/geodezja/wznowienia-granic");
  await expect(page.locator("main").getByText(polish)).toHaveCount(1);
});
