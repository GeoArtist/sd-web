import type { Page } from "@playwright/test";
import { expect, isNarrow, openPage, test } from "./fixtures";

// these tests start as a visitor who has not decided yet
test.use({ consent: null });

const banner = (page: Page) =>
  page.getByRole("region", { name: "Zgoda na pliki cookies" });
const analyticsScript = (page: Page) => page.locator("#gtm-script");
const stored = (page: Page) =>
  page.evaluate(() => localStorage.getItem("cookie_consent"));

test.describe("consent to cookies", () => {
  test("is asked for on the first visit, and nothing is loaded before the answer", async ({
    page,
    analyticsRequests,
  }) => {
    await page.goto("/");
    await expect(banner(page)).toBeVisible();
    await page.goto("/o-nas");
    await expect(banner(page)).toBeVisible();
    await expect(analyticsScript(page)).toHaveCount(0);
    expect(analyticsRequests).toEqual([]);
    expect(await page.evaluate(() => document.cookie)).toBe("");
  });

  test("refused: the banner goes, analytics never load, the answer is remembered", async ({
    page,
    analyticsRequests,
  }) => {
    await page.goto("/");
    await banner(page).getByRole("button", { name: "Odrzuć" }).click();
    await expect(banner(page)).toBeHidden();
    expect(await stored(page)).toBe("false");

    await page.reload();
    await page.goto("/technologie");
    await expect(page.locator("h1")).toBeVisible();
    await expect(banner(page)).toBeHidden();
    await expect(analyticsScript(page)).toHaveCount(0);
    expect(analyticsRequests).toEqual([]);
  });

  test("accepted: the banner goes, analytics load now and on the next visit", async ({
    page,
    analyticsRequests,
  }) => {
    await page.goto("/");
    await banner(page).getByRole("button", { name: "Zaakceptuj" }).click();
    await expect(banner(page)).toBeHidden();
    await expect(analyticsScript(page)).toHaveCount(1);
    await expect.poll(() => analyticsRequests.length).toBe(1);
    expect(analyticsRequests[0]).toContain("gtm.js?id=GTM-");
    expect(await stored(page)).toBe("true");

    await page.reload();
    await expect(banner(page)).toBeHidden();
    await expect(analyticsScript(page)).toHaveCount(1);
    await expect.poll(() => analyticsRequests.length).toBe(2);
  });

  test("withdrawn in the footer: cookies of analytics go and the banner asks again", async ({
    page,
  }) => {
    await page.goto("/");
    await banner(page).getByRole("button", { name: "Zaakceptuj" }).click();
    await expect(analyticsScript(page)).toHaveCount(1);
    await page.evaluate(() => {
      document.cookie = "_ga=GA1.1.test; path=/";
      document.cookie = "_ga_ABC=GS1.1.test; path=/";
      document.cookie = "other=stays; path=/";
    });

    await page
      .getByRole("contentinfo")
      .getByRole("button", { name: "Ustawienia cookies" })
      .click();

    // the page starts anew, without the script
    await expect(banner(page)).toBeVisible();
    await expect(analyticsScript(page)).toHaveCount(0);
    expect(await stored(page)).toBeNull();
    expect(await page.evaluate(() => document.cookie)).toBe("other=stays");
  });

  test("a refusal can be changed in the footer too", async ({ page }) => {
    await page.goto("/kontakt");
    await banner(page).getByRole("button", { name: "Odrzuć" }).click();
    await expect(banner(page)).toBeHidden();
    await page
      .getByRole("contentinfo")
      .getByRole("button", { name: "Ustawienia cookies" })
      .click();
    await expect(banner(page)).toBeVisible();
    await banner(page).getByRole("button", { name: "Zaakceptuj" }).click();
    await expect(analyticsScript(page)).toHaveCount(1);
  });

  test("the banner links to both policies", async ({ page }) => {
    await page.goto("/");
    await banner(page)
      .getByRole("link", { name: "polityce prywatności" })
      .click();
    await expect(page).toHaveURL("/regulaminy/polityka-prywatnosci");
    await banner(page).getByRole("link", { name: "polityce cookies" }).click();
    await expect(page).toHaveURL("/regulaminy/polityka-cookies");
    // reading the policies is not an answer
    await expect(banner(page)).toBeVisible();
  });

  test("the end of the page is not under the banner", async ({ page }) => {
    await openPage(page, "/kontakt");
    await page.evaluate(() =>
      window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
    );
    const top = (await banner(page).boundingBox())!.y;
    for (const link of await page
      .getByRole("contentinfo")
      .getByRole("link")
      .all()) {
      const box = (await link.boundingBox())!;
      expect(box.y + box.height).toBeLessThanOrEqual(top);
    }
  });

  test("both answers can be given with text twice as large", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await openPage(page, "/kontakt");
    await page.evaluate(() => {
      document.documentElement.style.fontSize = "32px";
    });
    for (const name of ["Odrzuć", "Zaakceptuj"]) {
      const box = (await banner(page)
        .getByRole("button", { name })
        .boundingBox())!;
      expect(box.x, name).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width, name).toBeLessThanOrEqual(320);
    }
  });

  test("the open menu covers the banner", async ({ page }) => {
    test.skip(!isNarrow(page), "the wide layout has no menu panel");
    await openPage(page, "/");
    await expect(banner(page)).toBeVisible();
    const accept = page.getByRole("button", { name: "Zaakceptuj" });
    await page.getByRole("button", { name: "Otwórz menu" }).click();
    await expect(page.locator("#cookie-banner")).toHaveAttribute("inert", "");
    const covered = await accept.evaluate((button) => {
      const { x, y, width, height } = button.getBoundingClientRect();
      const top = document.elementFromPoint(x + width / 2, y + height / 2);
      return !button.contains(top);
    });
    expect(covered).toBe(true);
    await page.keyboard.press("Escape");
    await accept.click();
    await expect(banner(page)).toBeHidden();
  });

  test("a decision made in one tab reaches the other open tabs", async ({
    page,
    context,
  }) => {
    const other = await context.newPage();
    await page.goto("/");
    await other.goto("/o-nas");

    await banner(page).getByRole("button", { name: "Zaakceptuj" }).click();
    await expect(banner(other)).toBeHidden();
    await expect(analyticsScript(other)).toHaveCount(1);

    await other
      .getByRole("contentinfo")
      .getByRole("button", { name: "Ustawienia cookies" })
      .click();
    await expect(banner(other)).toBeVisible();
    // the first tab loaded the script: it starts anew without it
    await expect(banner(page)).toBeVisible();
    await expect(analyticsScript(page)).toHaveCount(0);
  });
});
