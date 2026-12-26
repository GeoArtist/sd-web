import { expect, openPage, test } from "./fixtures";

const FIRST = "/oferta/geodezja/mapa-do-celow-projektowych";

test.describe("offer", () => {
  test("the side menu opens the category of the current page", async ({
    page,
  }) => {
    await openPage(page, FIRST);
    const menu = page.getByRole("navigation", { name: "Oferta" });
    await expect(
      menu.getByRole("button", { name: "Geodezja" }),
    ).toHaveAttribute("aria-expanded", "true");
    await expect(menu.getByRole("button", { name: "GIS" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    await expect(menu.locator('a[aria-current="page"]')).toHaveCount(1);
  });

  test("one category is open at a time, and a service opens its page", async ({
    page,
  }) => {
    await openPage(page, FIRST);
    const menu = page.getByRole("navigation", { name: "Oferta" });
    const gis = menu.getByRole("button", { name: "GIS" });

    await gis.click();
    await expect(gis).toHaveAttribute("aria-expanded", "true");
    await expect(
      menu.getByRole("button", { name: "Geodezja" }),
    ).toHaveAttribute("aria-expanded", "false");

    const service = menu.locator("#offer-menu-gis").getByRole("link").nth(1);
    const href = await service.getAttribute("href");
    await service.click();
    await expect(page).toHaveURL(href!);
    await expect(menu.locator('a[aria-current="page"]')).toHaveAttribute(
      "href",
      href!,
    );
    // the category of the new page stays open
    await expect(gis).toHaveAttribute("aria-expanded", "true");

    // a second click closes it
    await gis.click();
    await expect(gis).toHaveAttribute("aria-expanded", "false");
  });

  test("every service of every category is in the menu and opens", async ({
    page,
  }) => {
    await openPage(page, FIRST);
    const hrefs = await page
      .getByRole("navigation", { name: "Oferta" })
      .locator("a")
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")!));
    expect(hrefs.length).toBeGreaterThanOrEqual(20);
    for (const href of hrefs) {
      const response = await page.request.get(href);
      expect(response.status(), href).toBe(200);
    }
  });

  test("the picture of a service opens enlarged and closes with its button", async ({
    page,
  }) => {
    await openPage(page, FIRST);
    const dialog = page.locator("dialog");
    await expect(dialog).toBeHidden();

    await page.getByRole("button", { name: /^Powiększ obraz/ }).click();
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("img")).toBeVisible();

    await dialog.getByRole("button", { name: "Zamknij powiększenie" }).click();
    await expect(dialog).toBeHidden();
  });

  test("a service page names the service in its only h1", async ({ page }) => {
    await openPage(page, "/oferta/programowanie/strony-i-aplikacje");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).not.toBeEmpty();
    await expect(
      page.getByRole("heading", { name: "Opis usługi:" }),
    ).toBeVisible();
  });
});
