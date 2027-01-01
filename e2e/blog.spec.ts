import type { Page } from "@playwright/test";
import { expect, isNarrow, openPage, sitemapPaths, test } from "./fixtures";

const LIST = "/blog/strona/1";

const blogPageCount = async (page: Page) =>
  (await sitemapPaths(page)).filter((path) => path.startsWith("/blog/strona/"))
    .length;

test.describe("list of posts", () => {
  test("shows nine posts, in three columns on a wide screen", async ({
    page,
  }) => {
    await openPage(page, LIST);
    const cards = page.locator("main").getByRole("heading", { level: 2 });
    await expect(cards).toHaveCount(9);

    const columns = await page
      .locator("main ul")
      .first()
      .evaluate(
        (list) => getComputedStyle(list).gridTemplateColumns.split(" ").length,
      );
    expect(columns).toBe(isNarrow(page) ? 1 : 3);
  });

  test("the title of a card opens the post", async ({ page }) => {
    await openPage(page, LIST);
    const link = page.locator("main h2 a").first();
    const title = (await link.textContent())!.trim();
    await link.click();
    await expect(page).toHaveURL(/\/blog\/\d+-/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
  });

  test('"Czytaj więcej" opens the same post as the title', async ({ page }) => {
    await openPage(page, LIST);
    const href = await page.locator("main h2 a").nth(1).getAttribute("href");
    await page.getByRole("link", { name: "Czytaj więcej" }).nth(1).click();
    await expect(page).toHaveURL(href!);
  });

  test("the whole card opens the post: its picture and its summary too", async ({
    page,
  }) => {
    for (const part of ["img", "p:last-of-type"]) {
      await openPage(page, LIST);
      const card = page.locator("main li:has(h2)").nth(2);
      const href = await card.locator("h2 a").getAttribute("href");
      // forced: the link of the title lies over them
      await card.locator(part).click({ force: true });
      await expect(page).toHaveURL(href!);
    }
  });

  test("pages of the list: next, previous and by number", async ({ page }) => {
    await openPage(page, LIST);
    const pages = page.getByRole("navigation", { name: "Strony bloga" });
    await expect(
      pages.getByRole("link", { name: "Poprzednia strona" }),
    ).toHaveAttribute("aria-disabled", "true");
    await expect(pages.getByRole("link", { name: "Strona 1" })).toHaveAttribute(
      "aria-current",
      "page",
    );

    await pages.getByRole("link", { name: "Następna strona" }).click();
    await expect(page).toHaveURL("/blog/strona/2");
    await expect(pages.getByRole("link", { name: "Strona 2" })).toHaveAttribute(
      "aria-current",
      "page",
    );

    const last = await blogPageCount(page);
    await openPage(page, `/blog/strona/${last}`);
    await expect(
      pages.getByRole("link", { name: "Następna strona" }),
    ).toHaveAttribute("aria-disabled", "true");

    await pages.getByRole("link", { name: "Poprzednia strona" }).click();
    await expect(page).toHaveURL(`/blog/strona/${last - 1}`);
  });

  test("no post is listed twice across the pages", async ({ page }) => {
    const seen: string[] = [];
    const last = await blogPageCount(page);
    for (let number = 1; number <= last; number++) {
      await openPage(page, `/blog/strona/${number}`);
      seen.push(
        ...(await page
          .locator("main h2 a")
          .evaluateAll((links) =>
            links.map((link) => link.getAttribute("href")!),
          )),
      );
    }
    expect(seen.length).toBeGreaterThanOrEqual(21);
    expect(new Set(seen).size).toBe(seen.length);
  });
});

test.describe("post", () => {
  const POST = "/blog/19-ai-basics-llm-agents";

  test('"Powrót" of a post opened directly leads to the first page of the list', async ({
    page,
  }) => {
    await openPage(page, POST);
    await page.getByRole("button", { name: "Powrót" }).first().click();
    await expect(page).toHaveURL(LIST);
  });

  test('"Powrót" of a post opened from the list returns to that page of the list', async ({
    page,
  }) => {
    await openPage(page, "/blog/strona/2");
    await page.locator("main h2 a").first().click();
    await expect(page).toHaveURL(/\/blog\/\d+-/);
    // browsers without the Navigation API cannot tell where the visitor came from
    const knowsHistory = await page.evaluate(() => "navigation" in window);
    await page.getByRole("button", { name: "Powrót" }).first().click();
    await expect(page).toHaveURL(knowsHistory ? "/blog/strona/2" : LIST);
  });

  test("the contents list the sections and lead to them", async ({ page }) => {
    await openPage(page, POST);
    if (isNarrow(page)) await page.locator("summary").click();
    const contents = page.getByRole("navigation", { name: "W tym wpisie" });
    const links = contents.getByRole("link");
    const count = await links.count();
    expect(count).toBe(await page.locator("article h2[id]").count());

    const link = links.nth(3);
    const href = (await link.getAttribute("href"))!;
    await link.click();
    const heading = page.locator(href);
    await expect(heading).toBeInViewport();
    await expect(heading).toBeFocused();
    await expect(page).toHaveURL(`${POST}${href}`);
    // the section being read is marked (the folded list of a phone is closed by now)
    await expect(
      page
        .locator(
          `nav[aria-label="W tym wpisie"] a[href="${href}"], nav a[href="${href}"]`,
        )
        .first(),
    ).toHaveAttribute("aria-current", "true");
  });

  test("the short last sections are marked too: chosen in the list and scrolled to", async ({
    page,
  }) => {
    test.skip(isNarrow(page), "the list is folded on a narrow screen");
    // both last sections are in view at once: neither rises to the reading line
    await page.setViewportSize({ width: 1440, height: 1100 });
    await openPage(page, "/blog/21-ai-context-memory");
    const links = page
      .getByRole("navigation", { name: "W tym wpisie" })
      .getByRole("link");
    const count = await links.count();
    for (const index of [count - 1, count - 2, count - 1]) {
      await links.nth(index).click();
      await expect(links.nth(index)).toHaveAttribute("aria-current", "true");
      // still so when the page has stopped moving
      await page.waitForTimeout(700);
      await expect(links.nth(index)).toHaveAttribute("aria-current", "true");
    }
    // without a choice the last section is the current one at the end of the page
    await links.first().click();
    await page.mouse.move(700, 500);
    await expect(async () => {
      await page.mouse.wheel(0, 4000);
      await expect(links.nth(count - 1)).toHaveAttribute(
        "aria-current",
        "true",
        { timeout: 200 },
      );
    }).toPass();
  });

  test("the cover is not repeated in the text", async ({ page }) => {
    await openPage(page, "/blog/21-ai-context-memory");
    await expect(
      page.locator('article img[alt*="robot przy laptopie"]'),
    ).toHaveCount(1);
  });

  test("shows the date, the time of reading and the picture of the post", async ({
    page,
  }) => {
    await openPage(page, POST);
    const article = page.locator("article");
    await expect(article.locator("time")).toHaveAttribute(
      "datetime",
      /^\d{4}-\d{2}-\d{2}$/,
    );
    await expect(article.getByText(/^\d+ min czytania$/)).toBeVisible();
    await expect(article.locator("img").first()).toBeVisible();
  });

  test("a picture opens enlarged; Escape, a click and Back close it", async ({
    page,
  }) => {
    await openPage(page, LIST);
    await page.locator("main h2 a").first().click();
    await expect(page).toHaveURL(/\/blog\/\d+-/);
    const dialog = page.locator("dialog");
    const zoom = page.getByRole("button", { name: /^Powiększ obraz/ }).first();

    await zoom.click();
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    await zoom.click();
    await expect(dialog).toBeVisible();
    await dialog.click({ position: { x: 5, y: 5 } });
    await expect(dialog).toBeHidden();

    await zoom.click();
    await expect(dialog).toBeVisible();
    await page.goBack();
    await expect(page).toHaveURL(LIST);
    await expect(dialog).toBeHidden();
  });

  test("light diagrams are shown inverted, in the page and enlarged", async ({
    page,
  }) => {
    await openPage(page, POST);
    const inverted = page.locator("button[data-invert]");
    expect(await inverted.count()).toBeGreaterThan(0);
    const filterOf = (image: import("@playwright/test").Locator) =>
      image.evaluate((el) => getComputedStyle(el).filter);
    expect(await filterOf(inverted.first().locator("img"))).toContain("invert");

    await inverted.first().click();
    const enlarged = page.locator("dialog img");
    await expect(enlarged).toBeVisible();
    expect(await filterOf(enlarged)).toContain("invert");

    // a picture that is not marked stays as it is
    await page.keyboard.press("Escape");
    const plain = page
      .locator('button[aria-label^="Powiększ obraz"]:not([data-invert]) img')
      .first();
    expect(await filterOf(plain)).toBe("none");
  });

  test("a long title is short for search engines and whole on social cards", async ({
    page,
  }) => {
    await page.goto("/blog/16-opengeos-python-packages");
    const heading = (await page.locator("h1").textContent())!;
    const title = await page.title();
    expect(title.length).toBeLessThanOrEqual(65);
    expect(title).not.toContain(heading);
    const full = `${heading} | Blog Soft-Data`;
    for (const card of [
      'meta[property="og:title"]',
      'meta[name="twitter:title"]',
    ]) {
      await expect(page.locator(card)).toHaveAttribute("content", full);
    }
  });

  test("links to other pages of the site work", async ({ page }) => {
    await openPage(page, POST);
    const internal = await page
      .locator('main a[href^="/"]')
      .evaluateAll((links) => [
        ...new Set(
          links.map((link) => link.getAttribute("href")!.split("#")[0]),
        ),
      ]);
    expect(internal.filter(Boolean).length).toBeGreaterThan(0);
    for (const href of internal.filter(Boolean)) {
      const response = await page.request.get(href);
      expect(response.status(), href).toBe(200);
    }
  });
});
