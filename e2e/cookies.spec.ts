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

  test("the frame lights up under the pointer, but not over an answer", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "a touch screen has no hover");
    await page.goto("/");
    const lit = "rgb(63, 225, 255)";
    await banner(page).getByText("Za Twoją zgodą").hover();
    await expect(banner(page)).toHaveCSS("border-top-color", lit);
    await banner(page).getByRole("button", { name: "Odrzuć" }).hover();
    await expect(banner(page)).not.toHaveCSS("border-top-color", lit);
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

  // after "Zaakceptuj" the page is loaded anew, without the analytics script
  for (const first of ["Odrzuć", "Zaakceptuj"]) {
    test(`brought back after "${first}" it leaves the footer in sight and takes the focus`, async ({
      page,
    }) => {
      for (const path of ["/o-nas", "/kontakt"]) {
        await openPage(page, path);
        await banner(page).getByRole("button", { name: first }).click();
        await expect(banner(page)).toBeHidden();
        if (first === "Zaakceptuj") {
          await expect(analyticsScript(page)).toHaveCount(1);
        }
        const settings = page.getByRole("button", {
          name: "Ustawienia cookies",
        });
        await settings.focus();
        await page.keyboard.press("Enter");
        await expect(analyticsScript(page)).toHaveCount(0);
        await expect(banner(page)).toBeFocused();
        const covered = () =>
          settings.evaluate((button) => {
            const box = button.getBoundingClientRect();
            const strip = document
              .querySelector("#cookie-banner")!
              .getBoundingClientRect();
            return box.bottom > strip.top;
          });
        await expect.poll(covered).toBe(false);

        // pressed once more it takes the focus again
        await settings.focus();
        await page.keyboard.press("Enter");
        await expect(banner(page)).toBeFocused();

        // the answer gives the focus back
        await banner(page).getByRole("button", { name: "Odrzuć" }).focus();
        await page.keyboard.press("Enter");
        await expect(banner(page)).toBeHidden();
        await expect(settings).toBeFocused();
        await page.evaluate(() => localStorage.clear());
      }
    });
  }

  test("answered on another page than it was asked for, it leaves that page alone", async ({
    page,
  }) => {
    await openPage(page, "/o-nas");
    await banner(page).getByRole("button", { name: "Odrzuć" }).click();
    await page.getByRole("button", { name: "Ustawienia cookies" }).click();
    await banner(page).getByRole("link", { name: "polityce cookies" }).click();
    await expect(page).toHaveURL("/regulaminy/polityka-cookies");
    await banner(page).getByRole("button", { name: "Odrzuć" }).click();
    await expect(banner(page)).toBeHidden();
    await expect(
      page.getByRole("button", { name: "Ustawienia cookies" }),
    ).not.toBeFocused();
    // still at its top (Safari reports a pixel or two)
    expect(await page.evaluate(() => window.scrollY)).toBeLessThan(10);
  });

  test("on a first visit it does not take the focus", async ({ page }) => {
    await openPage(page, "/o-nas");
    await expect(banner(page)).toBeVisible();
    await expect(page.locator("body")).toBeFocused();
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  });

  test("works for the visit where the browser blocks its storage", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, "localStorage", {
        get() {
          throw new DOMException("blocked", "SecurityError");
        },
      });
    });
    await openPage(page, "/o-nas");
    await banner(page).getByRole("button", { name: "Odrzuć" }).click();
    await expect(banner(page)).toBeHidden();
    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "Kontakt" })
      .click();
    await expect(page).toHaveURL("/kontakt");
    await expect(banner(page)).toBeHidden();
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

  test("at the end of the page the banner stands in the middle of its strip", async ({
    page,
  }) => {
    await openPage(page, "/o-nas");
    await expect(banner(page)).toBeVisible();
    for (const [width, text] of [
      [320, 16],
      [360, 16],
      [375, 16],
      [390, 32],
      [585, 16],
      [896, 16],
      [1440, 16],
    ]) {
      await page.setViewportSize({ width, height: 900 });
      const space = () =>
        page.evaluate((size) => {
          document.documentElement.style.fontSize = `${size}px`;
          window.scrollTo({ top: 1e6, behavior: "instant" });
          const box = document
            .querySelector("#cookie-banner")!
            .getBoundingClientRect();
          const lowest = Math.max(
            ...[...document.querySelectorAll("footer :is(a, button, p)")].map(
              (element) => element.getBoundingClientRect().bottom,
            ),
          );
          const below = document.documentElement.clientHeight - box.bottom;
          return Math.abs(box.top - lowest - below);
        }, text);
      await expect
        .poll(space, `${width}px wide, text ${text}px`)
        // the lines of the footer are a little higher than their text
        .toBeLessThanOrEqual(6);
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

  test("the message field reached with Tab is not under the banner", async ({
    page,
  }) => {
    const message = page.getByLabel("Wiadomość:");
    for (const [width, height] of [
      [390, 844],
      [360, 640],
      [1440, 900],
    ]) {
      await page.setViewportSize({ width, height });
      await openPage(page, "/kontakt");
      await expect(banner(page)).toBeVisible();
      // from the top of the page, as a visitor goes: a field focused by a script
      // is scrolled to the middle of the window
      await expect(async () => {
        await page.keyboard.press("Tab");
        await expect(message).toBeFocused({ timeout: 50 });
      }).toPass({ intervals: [0] });
      const space = () =>
        message.evaluate(
          (field) =>
            document.querySelector("#cookie-banner")!.getBoundingClientRect()
              .top - field.getBoundingClientRect().bottom,
        );
      await expect.poll(space, `${width}x${height}`).toBeGreaterThanOrEqual(0);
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
