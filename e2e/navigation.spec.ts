import type { Page } from "@playwright/test";
import { expect, isNarrow, openPage, test } from "./fixtures";

const MENU = [
  ["Strona główna", "/"],
  ["Oferta", "/oferta/geodezja/mapa-do-celow-projektowych"],
  ["O nas", "/o-nas"],
  ["Technologie", "/technologie"],
  ["Kontakt", "/kontakt"],
  ["Blog", "/blog/strona/1"],
] as const;

const CATEGORIES = [
  ["Geodezja", "/oferta/geodezja/mapa-do-celow-projektowych"],
  ["GIS", "/oferta/gis/opracowania-rastrowe"],
  ["Analiza danych", "/oferta/analiza-danych/przetwarzanie-danych"],
  ["Programowanie", "/oferta/programowanie/strony-i-aplikacje"],
  ["Usługi AI", "/oferta/uslugi-ai/agenci-i-automatyzacja"],
] as const;

/**
 * The page of a service is open, scrolled to its very top, and the menu of the
 * offer marks that service: in view, in the colour of the current item.
 */
async function expectOfferPageAtTop(page: Page, path: string) {
  await expect(page).toHaveURL(path);
  const menu = page.getByRole("navigation", { name: "Oferta" });
  const current = menu.locator('a[aria-current="page"]');
  await expect(current).toHaveAttribute("href", path);
  await expect(page.locator("h1")).toHaveCount(1);
  // a scroll made by the router comes after the new page is shown
  await page.waitForTimeout(700);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  if (isNarrow(page)) {
    // the menu is folded into a button that names the service
    await expect(menu.getByRole("button").first()).toContainText(
      (await current.textContent())!,
    );
    await expect(page.locator("h1")).toBeInViewport();
  } else {
    await expect(current).toBeInViewport();
  }
  await expect(current).toHaveCSS("color", "rgb(63, 225, 255)");
}

/** Whether the list under "Oferta" is open: closed it is transparent, not hidden. */
const offerListIsOpen = (page: Page) =>
  page
    .getByRole("banner")
    .getByRole("link", { name: "Geodezja", exact: true })
    .first()
    .evaluate(
      (link) => getComputedStyle(link.closest("ul")!).pointerEvents === "auto",
    );

test.describe("menu of the top bar (wide screen)", () => {
  test.beforeEach(({ page }) => {
    test.skip(isNarrow(page), "the narrow layout has the hamburger instead");
  });

  test("every link opens its page and is marked as the current one", async ({
    page,
  }) => {
    await openPage(page, "/regulaminy/polityka-cookies");
    const menu = page.getByRole("banner").getByRole("navigation", {
      name: "Menu główne",
    });
    for (const [label, path] of MENU) {
      await menu.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(path);
      await expect(
        menu.getByRole("link", { name: label, exact: true }),
      ).toHaveAttribute("aria-current", "page");
    }
  });

  test("the offer link opens a list of categories, each leads to its first service", async ({
    page,
  }) => {
    await openPage(page, "/");
    const menu = page.getByRole("banner").getByRole("navigation", {
      name: "Menu główne",
    });
    for (const [name, path] of CATEGORIES) {
      await menu.getByRole("link", { name: "Oferta", exact: true }).hover();
      await menu.getByRole("link", { name, exact: true }).click();
      await expect(page).toHaveURL(path);
      await expect(page.locator("h1")).toHaveCount(1);
      // the pointer leaves the bar, so the list closes before the next round
      await page.mouse.move(5, 500);
    }
  });

  test("the list of the offer stays open on the way down to it", async ({
    page,
  }) => {
    // some hundred moves of the pointer, each one checked
    test.slow();
    await openPage(page, "/");
    // the progress line of the bar is on the way only on a scrolled page
    await page.evaluate(() =>
      window.scrollTo({ top: 900, behavior: "instant" }),
    );
    const menu = page.getByRole("banner").getByRole("navigation", {
      name: "Menu główne",
    });
    const item = (await menu
      .getByRole("link", { name: "Oferta", exact: true })
      .boundingBox())!;
    const first = menu.getByRole("link", { name: "Geodezja", exact: true });
    for (const share of [0.05, 0.5, 0.95]) {
      await page.mouse.move(5, 500);
      const x = item.x + item.width * share;
      const start = item.y + item.height / 2;
      await page.mouse.move(x, start);
      await expect.poll(() => offerListIsOpen(page)).toBe(true);
      const end = (await first.boundingBox())!.y + 10;
      for (let y = start; y <= end; y += 2) {
        await page.mouse.move(x, y);
        expect(await offerListIsOpen(page), `closed at ${x}, ${y}`).toBe(true);
      }
    }
  });

  test("Escape closes the list of the offer until it is pointed at again", async ({
    page,
  }) => {
    await openPage(page, "/");
    const item = page
      .getByRole("banner")
      .getByRole("navigation", { name: "Menu główne" })
      .getByRole("link", { name: "Oferta", exact: true });
    await page.keyboard.press("Escape");
    await item.hover();
    await expect.poll(() => offerListIsOpen(page)).toBe(true);
    await page.keyboard.press("Escape");
    await expect.poll(() => offerListIsOpen(page)).toBe(false);
    await page.mouse.move(5, 500);
    await item.hover();
    await expect.poll(() => offerListIsOpen(page)).toBe(true);
  });

  test("Escape gives the focus back from the list, and Tab goes past it", async ({
    page,
    browserName,
  }) => {
    test.skip(
      browserName === "webkit",
      "Safari tabs to links only with a system setting",
    );
    await openPage(page, "/kontakt");
    const menu = page
      .getByRole("banner")
      .getByRole("navigation", { name: "Menu główne" });
    const offer = menu.getByRole("link", { name: "Oferta", exact: true });
    await offer.focus();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(
      menu.getByRole("link", { name: "GIS", exact: true }),
    ).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(offer).toBeFocused();
    await expect.poll(() => offerListIsOpen(page)).toBe(false);
    await page.keyboard.press("Tab");
    await expect(
      menu.getByRole("link", { name: "O nas", exact: true }),
    ).toBeFocused();
    // coming back opens it again
    await page.keyboard.press("Shift+Tab");
    await expect.poll(() => offerListIsOpen(page)).toBe(true);
  });

  test("with full motion a page opens at its top and without errors", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await openPage(page, "/");
    await page.evaluate(() =>
      window.scrollTo({ top: 900, behavior: "instant" }),
    );
    const menu = page
      .getByRole("banner")
      .getByRole("navigation", { name: "Menu główne" });
    for (const [name, path] of [
      ["O nas", "/o-nas"],
      ["Blog", "/blog/strona/1"],
    ]) {
      await menu.getByRole("link", { name, exact: true }).click();
      await expect(page).toHaveURL(path);
      await expect(page.locator("h1")).toHaveText(name);
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    }
    // a card of the list grows into the cover of its post
    const card = page.locator("main h2 a").first();
    const title = (await card.textContent())!;
    await card.click();
    await expect(page.locator("h1")).toHaveText(title);
    await expect(page.getByRole("banner")).toHaveCount(1);
  });

  test("the list of the offer can be reached with the keyboard", async ({
    page,
    browserName,
  }) => {
    test.skip(
      browserName === "webkit",
      "Safari tabs to links only with a system setting",
    );
    await openPage(page, "/kontakt");
    const menu = page.getByRole("banner").getByRole("navigation", {
      name: "Menu główne",
    });
    await menu.getByRole("link", { name: "Oferta", exact: true }).focus();
    for (const [name] of CATEGORIES) {
      await page.keyboard.press("Tab");
      await expect(menu.getByRole("link", { name, exact: true })).toBeFocused();
      expect(await offerListIsOpen(page)).toBe(true);
    }
    await page.keyboard.press("Tab");
    await expect(menu.getByRole("link", { name: "O nas" })).toBeFocused();
    expect(await offerListIsOpen(page)).toBe(false);
  });

  test("the hamburger is hidden", async ({ page }) => {
    await openPage(page, "/");
    await expect(page.locator("#menu-toggle")).toBeHidden();
  });
});

test.describe("menu of the top bar (narrow screen)", () => {
  test.beforeEach(({ page }) => {
    test.skip(!isNarrow(page), "the wide layout has the row of links instead");
  });

  const toggle = (page: Page) => page.locator("#menu-toggle");
  const panel = (page: Page) => page.locator("#mobile-menu");

  test("opens and closes with the button", async ({ page }) => {
    await openPage(page, "/");
    await expect(toggle(page)).toHaveAccessibleName("Otwórz menu");
    await expect(toggle(page)).toHaveAttribute("aria-expanded", "false");

    await toggle(page).click();
    await expect(toggle(page)).toHaveAccessibleName("Zamknij menu");
    await expect(toggle(page)).toHaveAttribute("aria-expanded", "true");
    await expect(
      panel(page).getByRole("link", { name: "Kontakt" }),
    ).toBeVisible();
    // the page under the menu is out of reach
    await expect(page.locator("main")).toHaveAttribute("inert", "");
    await expect(page.locator("#skip-link")).toHaveAttribute("inert", "");

    await toggle(page).click();
    await expect(toggle(page)).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("main")).not.toHaveAttribute("inert", "");
  });

  test("every link opens its page and closes the menu", async ({ page }) => {
    await openPage(page, "/regulaminy/polityka-cookies");
    for (const [label, path] of MENU) {
      await toggle(page).click();
      await panel(page).getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(path);
      await expect(toggle(page)).toHaveAttribute("aria-expanded", "false");
    }
  });

  test("lists the categories of the offer", async ({ page }) => {
    await openPage(page, "/");
    for (const [name, path] of CATEGORIES) {
      await toggle(page).click();
      await panel(page).getByRole("link", { name, exact: true }).click();
      await expect(page).toHaveURL(path);
      await expect(toggle(page)).toHaveAttribute("aria-expanded", "false");
    }
  });

  test("one line at a time lights up under the pointer, both as wide as the frames", async ({
    page,
  }) => {
    await openPage(page, "/");
    await toggle(page).click();
    const list = panel(page).locator("ul ul");
    const edge = panel(page).locator("> ul");
    const lit = "rgb(63, 225, 255)";

    await panel(page).getByRole("link", { name: "Kontakt" }).hover();
    await expect(edge).toHaveCSS("box-shadow", `${lit} 2px 0px 0px 0px inset`);
    await expect(list).not.toHaveCSS("border-left-color", lit);

    await panel(page).getByRole("link", { name: "GIS", exact: true }).hover();
    await expect(list).toHaveCSS("border-left-color", lit);
    await expect(list).toHaveCSS("border-left-width", "2px");
    await expect(edge).not.toHaveCSS(
      "box-shadow",
      `${lit} 2px 0px 0px 0px inset`,
    );
  });

  test("closes when the category of the current page is chosen", async ({
    page,
  }) => {
    await openPage(page, CATEGORIES[0][1]);
    await toggle(page).click();
    await panel(page)
      .getByRole("link", { name: "Geodezja", exact: true })
      .click();
    await expect(toggle(page)).toHaveAttribute("aria-expanded", "false");
    await expect(page).toHaveURL(CATEGORIES[0][1]);
  });

  // On a phone the text of a service lies below the header of the offer and its
  // menu. The page must open at its top, not scrolled down to that text, and the
  // menu of the offer must show which service is open.
  for (const [from, scrolled] of [
    ["/", 700],
    ["/oferta/gis/opracowania-rastrowe", 900],
    ["/blog/strona/1", 600],
  ] as const) {
    test(`a category chosen on ${from} opens at the top of its page, its first service marked`, async ({
      page,
    }) => {
      await openPage(page, from);
      await page.evaluate(
        (top) => window.scrollTo({ top, behavior: "instant" }),
        scrolled,
      );
      await toggle(page).click();
      await panel(page)
        .getByRole("link", { name: "Programowanie", exact: true })
        .click();
      await expectOfferPageAtTop(page, CATEGORIES[3][1]);

      // the menu of the top bar marks the category as well
      await toggle(page).click();
      await expect(
        panel(page).getByRole("link", { name: "Programowanie", exact: true }),
      ).toHaveAttribute("aria-current", "page");
      await expect(
        panel(page).getByRole("link", { name: "Oferta", exact: true }),
      ).toHaveAttribute("aria-current", "true");
    });
  }

  test("a tile of the home page opens its page at the top", async ({
    page,
  }) => {
    await openPage(page, "/");
    await page.locator("#oferta").getByRole("link", { name: /^GIS/ }).click();
    await expectOfferPageAtTop(page, CATEGORIES[1][1]);
  });

  test("its button stays on the screen with text twice as large", async ({
    page,
  }) => {
    await openPage(page, "/");
    for (const [width, size] of [
      [320, 16],
      [320, 32],
      [390, 24],
      [390, 32],
    ]) {
      await page.setViewportSize({ width, height: 800 });
      await page.evaluate((px) => {
        document.documentElement.style.fontSize = `${px}px`;
      }, size);
      const box = (await toggle(page).boundingBox())!;
      const right = box.x + box.width;
      expect(right, `${width}px wide, text ${size}px`).toBeLessThanOrEqual(
        width,
      );
      // nor does anything else widen the page
      const overflow = await page.evaluate(() =>
        Math.max(
          ...[...document.querySelectorAll("footer a, footer button")].map(
            (element) => element.getBoundingClientRect().right,
          ),
        ),
      );
      expect(overflow, `footer at ${width}px`).toBeLessThanOrEqual(width);
      // the name in the hero is not cut off either
      const name = (await page.locator("h1").boundingBox())!;
      expect(name.x + name.width, `h1 at ${width}px`).toBeLessThanOrEqual(
        width,
      );
    }
  });

  test("Escape closes it and gives the focus back to the button", async ({
    page,
  }) => {
    await openPage(page, "/");
    await toggle(page).click();
    await page.keyboard.press("Escape");
    await expect(toggle(page)).toHaveAttribute("aria-expanded", "false");
    await expect(toggle(page)).toBeFocused();
  });

  test("a tap beside the panel closes it", async ({ page }) => {
    await openPage(page, "/");
    await toggle(page).click();
    await expect(toggle(page)).toHaveAttribute("aria-expanded", "true");
    await page.mouse.click(20, 400);
    await expect(toggle(page)).toHaveAttribute("aria-expanded", "false");
  });
});

test("the first press of Tab offers a way past the menu", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "needs a keyboard");
  await openPage(page, "/kontakt");
  const skip = page.getByRole("link", { name: "Przejdź do treści" });
  await expect(skip).not.toBeInViewport();
  // the link itself takes the focus: Safari leaves links out of Tab by default
  await skip.focus();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.locator("main > :first-child")).toBeFocused();
});

test("a press on the text does not move Tab back to the top of the page", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "needs a keyboard");
  await openPage(page, "/o-nas");
  await page.locator("main p").last().click();
  expect(
    await page.evaluate(() => document.activeElement?.closest("main") ?? null),
  ).toBeNull();
});

test.describe("logo and footer", () => {
  test("the logo of the top bar leads home", async ({ page }) => {
    await openPage(page, "/kontakt");
    await page
      .getByRole("banner")
      .getByRole("link", { name: "Soft-Data" })
      .click();
    await expect(page).toHaveURL("/");
  });

  test("the name in the logo is a gradient of the brand colours that travels on hover", async ({
    page,
    isMobile,
  }) => {
    // the suite runs with reduced motion, which keeps the colours still
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await openPage(page, "/");
    const logo = page
      .getByRole("banner")
      .getByRole("link", { name: "Soft-Data" });
    const name = logo.getByText("SOFT-DATA", { exact: true });
    const style = (property: "backgroundImage" | "animationName") =>
      name.evaluate((el, key) => getComputedStyle(el)[key], property);

    expect(await style("backgroundImage")).toContain("linear-gradient");
    expect(await style("backgroundImage")).toContain("rgb(63, 225, 255)");
    expect(await style("backgroundImage")).toContain("rgb(254, 171, 253)");
    expect(await style("animationName")).toBe("none");

    test.skip(isMobile, "a touch screen has no hover");
    await logo.hover();
    expect(await style("animationName")).not.toBe("none");
  });

  test("footer links open their pages", async ({ page }) => {
    const footer = page.getByRole("contentinfo");
    for (const [name, path] of [
      ["Kontakt", "/kontakt"],
      ["Polityka prywatności", "/regulaminy/polityka-prywatnosci"],
      ["Polityka cookies", "/regulaminy/polityka-cookies"],
    ]) {
      await openPage(page, "/o-nas");
      await footer.getByRole("link", { name, exact: true }).click();
      await expect(page).toHaveURL(path);
      await expect(
        footer.getByRole("link", { name, exact: true }),
      ).toHaveAttribute("aria-current", "page");
    }
  });

  test("the footer shows the year of the visit, not of the build", async ({
    page,
  }) => {
    await page.clock.setFixedTime(new Date("2031-01-02T12:00:00"));
    await page.goto("/o-nas");
    await expect(page.getByRole("contentinfo")).toContainText("© 2031");
  });

  test("the icons of the footer have a border only when pointed at", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "a touch screen has no hover");
    await openPage(page, "/o-nas");
    const icons = page.getByRole("contentinfo").locator('a[target="_blank"]');
    for (const icon of await icons.all()) {
      await expect(icon).toHaveCSS("box-shadow", "none");
      await icon.hover();
      await expect(icon).not.toHaveCSS("box-shadow", "none");
    }
  });

  test("the version stands in the right corner of the footer, level with the icons", async ({
    page,
  }) => {
    for (const path of ["/o-nas", "/en/about"]) {
      await openPage(page, path);
      const footer = page.getByRole("contentinfo");
      for (const width of [360, 600, 850, 1024, 1280, 1920]) {
        await page.setViewportSize({ width, height: 800 });
        const logo = (await footer
          .getByRole("link", { name: "SOFT-DATA", exact: true })
          .boundingBox())!;
        const icon = (await footer
          .getByRole("link", { name: /LinkedIn/ })
          .boundingBox())!;
        const version = (await footer.getByText(/^v\d/).boundingBox())!;
        const middle = (box: typeof icon) => box.y + box.height / 2;
        const at = `${path} at ${width}px`;
        expect(Math.abs(middle(version) - middle(icon)), at).toBeLessThan(2);
        // as far from the right edge as the logo is from the left one, whose link has
        // 12px of padding outside the column
        const inner = await page.evaluate(
          () => document.documentElement.clientWidth,
        );
        const right = inner - version.x - version.width;
        expect(Math.abs(right - logo.x - 12), at).toBeLessThan(4);
      }
    }
  });

  test("the links of the footer stand in the middle of a wide page", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "the links have lines of their own");
    for (const path of ["/", "/en"]) {
      await openPage(page, path);
      for (const width of [1280, 1440, 1920]) {
        await page.setViewportSize({ width, height: 900 });
        const at = `${path} at ${width}px`;
        const footer = page.getByRole("contentinfo");
        // measured at one moment: after the resize the page above still changes its height
        const { offCentre, linksTop, logoBottom } = await footer.evaluate(
          (element) => {
            const whole = element.getBoundingClientRect();
            const links = element
              .querySelectorAll("section")[1]
              .getBoundingClientRect();
            const logo = element.querySelector("a")!.getBoundingClientRect();
            return {
              offCentre:
                links.x + links.width / 2 - (whole.x + whole.width / 2),
              linksTop: links.top,
              logoBottom: logo.bottom,
            };
          },
        );
        expect(Math.abs(offCentre), at).toBeLessThan(2);
        // one line
        expect(linksTop, at).toBeLessThan(logoBottom);
      }
    }
  });

  test("the logo of the footer leads home", async ({ page }) => {
    await openPage(page, "/o-nas");
    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "SOFT-DATA", exact: true })
      .click();
    await expect(page).toHaveURL("/");
  });

  test("a finger hits the icons of the footer in 44px", async ({ page }) => {
    await openPage(page, "/o-nas");
    const footer = page.getByRole("contentinfo");
    for (const name of [/Facebook/, /LinkedIn/]) {
      const link = footer.getByRole("link", { name });
      await link.scrollIntoViewIfNeeded();
      const missed = await link.evaluate((icon) => {
        const box = icon.getBoundingClientRect();
        const x = box.x + box.width / 2;
        const y = box.y + box.height / 2;
        return [
          [-21.5, 0],
          [21.5, 0],
          [0, -21.5],
          [0, 21.5],
        ].filter(
          ([dx, dy]) =>
            !icon.contains(document.elementFromPoint(x + dx, y + dy)),
        );
      });
      expect(missed, String(name)).toEqual([]);
    }
  });

  test("links to social media open in a new tab, without access to this one", async ({
    page,
  }) => {
    await openPage(page, "/");
    const links = page.getByRole("contentinfo").locator('a[target="_blank"]');
    expect(await links.count()).toBeGreaterThan(0);
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute("href", /^https:\/\//);
      await expect(link).toHaveAttribute("rel", /noopener/);
    }
  });
});

test.describe("home page", () => {
  test('"Zobacz ofertę" scrolls to the offer', async ({ page }) => {
    await openPage(page, "/");
    await page.getByRole("link", { name: "Zobacz ofertę" }).click();
    await expect(page).toHaveURL("/#oferta");
    await expect(
      page.getByRole("heading", { name: "Czym się zajmujemy" }),
    ).toBeInViewport();
  });

  test('"Napisz do nas" opens the contact page', async ({ page }) => {
    await openPage(page, "/");
    await page.getByRole("link", { name: "Napisz do nas" }).first().click();
    await expect(page).toHaveURL("/kontakt");
  });

  test("every tile of the offer leads to a page of a service", async ({
    page,
  }) => {
    await openPage(page, "/");
    const tiles = page.locator("#oferta").getByRole("link");
    const hrefs = await tiles.evaluateAll((links) =>
      links.map((link) => link.getAttribute("href")!),
    );
    expect(hrefs.length).toBeGreaterThanOrEqual(5);
    for (const href of hrefs) {
      const response = await page.request.get(href);
      expect(response.status(), href).toBe(200);
    }
    await tiles.first().click();
    await expect(page).toHaveURL(new RegExp(`${hrefs[0]}$`));
  });

  test("every link of the page leads somewhere", async ({ page }) => {
    await openPage(page, "/");
    const hrefs = await page
      .locator('a[href^="/"]')
      .evaluateAll((links) => [
        ...new Set(
          links.map((link) => link.getAttribute("href")!.split("#")[0]),
        ),
      ]);
    for (const href of hrefs.filter(Boolean)) {
      const response = await page.request.get(href);
      expect(response.status(), href).toBe(200);
    }
  });
});

test("only the current language has no hand: a link to the open page still scrolls it up", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "needs a mouse");
  const cursors = (selector: string) =>
    page
      .locator(selector)
      .evaluateAll((links) => [
        ...new Set(links.map((link) => getComputedStyle(link).cursor)),
      ]);
  await openPage(page, "/oferta/gis/ai-w-gis");
  expect(await cursors("nav a[hreflang][aria-current]")).toEqual(["default"]);
  // "pointer", or "auto" in WebKit, which gives a link the hand by itself
  expect(await cursors('a[aria-current="page"]')).not.toContain("default");

  await openPage(page, "/technologie");
  await page.evaluate(() => window.scrollTo({ top: 900, behavior: "instant" }));
  await page.locator('header a[aria-current="page"]').first().click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});
