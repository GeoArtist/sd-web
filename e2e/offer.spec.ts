import type { Page } from "@playwright/test";
import { expect, isNarrow, openPage, test } from "./fixtures";

const FIRST = "/oferta/geodezja/mapa-do-celow-projektowych";

const offerMenu = (page: Page) =>
  page.getByRole("navigation", { name: "Oferta" });

/** On a narrow screen the menu is folded into one button that names the service. */
async function unfoldMenu(page: Page) {
  const button = offerMenu(page).locator('[aria-controls="offer-menu"]');
  if (isNarrow(page)) await button.click();
}

test.describe("offer", () => {
  test("the side menu opens the category of the current page", async ({
    page,
  }) => {
    await openPage(page, FIRST);
    await unfoldMenu(page);
    const menu = offerMenu(page);
    await expect(
      menu.getByRole("button", { name: "Geodezja", exact: true }),
    ).toHaveAttribute("aria-expanded", "true");
    await expect(
      menu.getByRole("button", { name: "GIS", exact: true }),
    ).toHaveAttribute("aria-expanded", "false");
    await expect(menu.locator('a[aria-current="page"]')).toHaveCount(1);
  });

  test("one category is open at a time, and a service opens its page", async ({
    page,
  }) => {
    await openPage(page, FIRST);
    await unfoldMenu(page);
    const menu = offerMenu(page);
    const gis = menu.getByRole("button", { name: "GIS", exact: true });

    await gis.click();
    await expect(gis).toHaveAttribute("aria-expanded", "true");
    await expect(
      menu.getByRole("button", { name: "Geodezja", exact: true }),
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
    await unfoldMenu(page);
    await expect(gis).toHaveAttribute("aria-expanded", "true");

    // a second click closes it
    await gis.click();
    await expect(gis).toHaveAttribute("aria-expanded", "false");
  });

  // On a phone the menu folds again when a service is chosen, and its title is in
  // view, just under the button of the menu. Beside the menu
  // (wide screen) the text is in view already and the page stays where it is.
  test("a service chosen in the menu is marked and its text is brought into view", async ({
    page,
  }) => {
    await openPage(page, FIRST);
    await unfoldMenu(page);
    const menu = offerMenu(page);
    const services = menu.locator("#offer-menu-geodezja a");
    const count = await services.count();
    expect(count).toBeGreaterThanOrEqual(5);
    const barBottom = async () =>
      (await page.getByRole("banner").boundingBox())!.height;

    for (let index = count - 1; index >= 0; index--) {
      const service = services.nth(index);
      const href = await service.getAttribute("href");
      const name = (await service.textContent())!.trim();
      await page.evaluate(() =>
        window.scrollTo({ top: 0, behavior: "instant" }),
      );
      if (!(await service.isVisible())) await unfoldMenu(page);
      await service.scrollIntoViewIfNeeded();
      const before = await page.evaluate(() => window.scrollY);

      await service.click();
      await expect(page).toHaveURL(href!);
      await expect(service).toHaveAttribute("aria-current", "page");
      await expect(menu.locator('a[aria-current="page"]')).toHaveCount(1);
      await expect(service).toHaveCSS("color", "rgb(63, 225, 255)");
      // the scroll comes after the new page is shown
      await page.waitForTimeout(500);

      const title = page.locator("h1");
      await expect(title, name).toBeInViewport({ ratio: 1 });
      const top = (await title.boundingBox())!.y;
      expect(
        top,
        `${name}: the title is not under the top bar`,
      ).toBeGreaterThan(await barBottom());
      if (isNarrow(page)) {
        expect(top, `${name}: the title is near the top`).toBeLessThan(
          page.viewportSize()!.height / 2,
        );
      } else if (before === 0) {
        // the text was in view beside the menu: nothing moved
        expect(await page.evaluate(() => window.scrollY), name).toBe(0);
      }
    }
  });

  test("a service chosen deep in the text of another opens at its title", async ({
    page,
  }) => {
    test.skip(isNarrow(page), "below the text the menu is out of reach");
    await openPage(page, FIRST);
    const service = page
      .getByRole("navigation", { name: "Oferta" })
      .locator("#offer-menu-geodezja")
      .getByRole("link")
      .nth(2);
    // the link sits just under the top bar: the title of the service is above it
    await service.evaluate((link) => {
      const bar = document.querySelector("header")!.getBoundingClientRect();
      window.scrollBy({
        top: link.getBoundingClientRect().top - bar.bottom - 20,
        behavior: "instant",
      });
    });
    await expect(page.locator("h1")).not.toBeInViewport({ ratio: 1 });

    await service.click();
    await expect(page).toHaveURL((await service.getAttribute("href"))!);
    await page.waitForTimeout(500);
    await expect(page.locator("h1")).toBeInViewport({ ratio: 1 });
    expect((await page.locator("h1").boundingBox())!.y).toBeGreaterThan(
      (await page.getByRole("banner").boundingBox())!.height,
    );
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

  test("on a narrow screen a press beside the open menu folds it", async ({
    page,
  }) => {
    test.skip(!isNarrow(page), "the menu always stands beside the text");
    await openPage(page, "/oferta/gis/ai-w-gis");
    const button = page
      .getByRole("navigation", { name: "Oferta" })
      .getByRole("button")
      .first();
    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    // the empty edge of the panel belongs to the menu
    await page.locator("#offer-menu").click({ position: { x: 5, y: 5 } });
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await page.getByRole("banner").click({ position: { x: 4, y: 4 } });
    await expect(button).toHaveAttribute("aria-expanded", "false");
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
