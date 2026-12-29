import type { Page } from "@playwright/test";
import { expect, openPage, test } from "./fixtures";

// The change of pages is animated only for visitors who did not ask for less motion.
test.use({ reducedMotion: "no-preference" });

type Change = {
  effect?: string;
  back: boolean;
  /** Names of the elements that stand on both pages and turn into one another. */
  pairs: string[];
  /** The default animation of a page ran too, before or after the effect. */
  replayed: boolean;
};

declare global {
  interface Window {
    changes: Change[];
    /** Scroll of the page when the post was clicked. */
    clickedAt: number;
    /** The header and the footer of both pages, as the last change started. */
    frame: { part: string; shown: boolean; cut: boolean; top: number }[];
  }
}

const LIST = "/blog/strona/1";

test.beforeEach(async ({ page }) => {
  // writes down every view transition when its animation starts
  await page.addInitScript(() => {
    window.changes = [];
    const start = document.startViewTransition?.bind(document);
    if (!start) return;
    document.startViewTransition = (options) => {
      const transition = start(options);
      void transition.ready.then(() => {
        const { pageChange, pageBack } = document.documentElement.dataset;
        const pseudos = document
          .getAnimations()
          .map(({ effect }) => (effect as KeyframeEffect).pseudoElement ?? "");
        const named = (part: string) =>
          pseudos.flatMap(
            (pseudo) =>
              new RegExp(`^::view-transition-${part}\\((.+)\\)$`).exec(
                pseudo,
              )?.[1] ?? [],
          );
        const change: Change = {
          effect: pageChange,
          back: pageBack !== undefined,
          pairs: [],
          replayed: false,
        };
        const added = new Set(named("new"));
        change.pairs = [...new Set(named("old"))].filter((name) =>
          added.has(name),
        );
        window.changes.push(change);

        let over = false;
        void transition.finished.then(() => (over = true));
        const watch = () => {
          if (over) return;
          change.replayed ||= document
            .getAnimations()
            .some(
              (animation) =>
                (animation as CSSAnimation).animationName === "page-rise",
            );
          requestAnimationFrame(watch);
        };
        watch();
      });
      return transition;
    };
  });
});

/** Follows a link of the page, also one that is folded into a menu. */
const follow = (page: Page, href: string) =>
  page
    .locator(`a[href="${href}"]`)
    .first()
    .evaluate((link: HTMLElement) => link.click());

/** The only change of pages since the last call, once its animation is over. */
async function change(page: Page): Promise<Change> {
  await expect.poll(() => page.evaluate(() => window.changes.length)).toBe(1);
  await expect(page.locator("html")).not.toHaveAttribute("data-page-change");
  return page.evaluate(() => window.changes.splice(0)[0]);
}

const scrollTop = (page: Page) =>
  page.evaluate(() => Math.round(window.scrollY));

for (const [href, effect] of [
  ["/oferta/geodezja/mapa-do-celow-projektowych", "scan"],
  ["/technologie", "scan"],
  ["/kontakt", "ping"],
  ["/o-nas", "scan"],
  [LIST, "scan"],
  ["/regulaminy/polityka-cookies", "scan"],
]) {
  test(`${href} opens with "${effect}", and Back plays it in reverse`, async ({
    page,
  }) => {
    await openPage(page, "/");
    await follow(page, href);
    await expect(page).toHaveURL(href);
    expect(await change(page)).toMatchObject({
      effect,
      back: false,
      replayed: false,
    });

    await page.goBack();
    await expect(page).toHaveURL("/");
    expect(await change(page)).toMatchObject({
      effect,
      back: true,
      replayed: false,
    });

    await page.goForward();
    await expect(page).toHaveURL(href);
    expect(await change(page)).toMatchObject({
      effect,
      back: false,
      replayed: false,
    });
  });
}

test("the picture and the title of a post travel there and back, to the same scroll", async ({
  page,
}) => {
  await openPage(page, LIST);
  const card = page.locator("main li").filter({ has: page.locator("h2") });
  const picture = card.nth(4).locator("img");
  await picture.evaluate((image) =>
    image.scrollIntoView({ block: "center", behavior: "instant" }),
  );
  const href = (await card.nth(4).locator("h2 a").getAttribute("href"))!;
  const slug = href.split("/").pop()!;

  // at the click itself: Playwright may scroll the page a little before it
  await page.evaluate(() =>
    window.addEventListener(
      "click",
      () => (window.clickedAt = Math.round(window.scrollY)),
      { capture: true, once: true },
    ),
  );
  await picture.click();
  await expect(page).toHaveURL(href);
  const before = await page.evaluate(() => window.clickedAt);
  expect(before).toBeGreaterThan(0);
  expect((await change(page)).pairs).toContain(`post-pl-${slug}`);

  await page.goBack();
  await expect(page).toHaveURL(LIST);
  const back = await change(page);
  expect(back).toMatchObject({ effect: "post", back: true });
  expect(back.pairs).toContain(`post-pl-${slug}`);
  expect(Math.abs((await scrollTop(page)) - before)).toBeLessThan(12);

  await page.goForward();
  await expect(page).toHaveURL(href);
  expect((await change(page)).pairs).toContain(`post-pl-${slug}`);
  expect(await scrollTop(page)).toBe(0);
});

test("logos of the strip fly to the list of tools", async ({ page }) => {
  // only what is in the window flies: tall enough for the first tools of the list
  const { width } = page.viewportSize()!;
  await page.setViewportSize({ width, height: 1400 });
  await openPage(page, "/");
  const link = page.locator('main a[href="/technologie"]');
  await link.evaluate((element) =>
    element.scrollIntoView({ block: "end", behavior: "instant" }),
  );
  // The strip moves on its own, and on a phone only a few tools of the list are in the
  // window on the next page: stopped by its button, for the click on the link takes the
  // focus away, and then brought to its start by the focus. With the keyboard: after a
  // mouse the focus would not count as visible, and the strip would stay where it was.
  const strip = page.locator("main [data-wide-row]");
  await page.getByRole("button", { name: "Zatrzymaj pasek" }).press("Enter");
  await strip.locator("a").first().focus();
  await expect(strip).toHaveCSS("translate", "0px");
  await link.click();
  await expect(page).toHaveURL("/technologie");
  const { pairs } = await change(page);
  expect(pairs.some((name) => name.startsWith("tool-"))).toBe(true);
});

test("a post left far below its picture closes with the scan", async ({
  page,
}) => {
  await openPage(page, LIST);
  await page.locator("main h2 a").first().click();
  await expect(page.getByRole("button", { name: "Powrót" })).toBeAttached();
  await change(page);
  await page.evaluate(() =>
    window.scrollTo({ top: 3000, behavior: "instant" }),
  );
  await page.goBack();
  await expect(page).toHaveURL(LIST);
  expect(await change(page)).toMatchObject({ effect: "scan", back: true });
});

test("header and footer are cut with the page, from the bottom of one that is scrolled", async ({
  page,
}) => {
  await openPage(page, "/technologie");
  await page.evaluate(() => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (options) => {
      const transition = start(options);
      void transition.ready.then(() => {
        const root = document.documentElement;
        window.frame = ["page-header", "page-footer"].flatMap((name) =>
          ["old", "new"].map((side) => {
            const style = getComputedStyle(
              root,
              `::view-transition-${side}(${name})`,
            );
            const top = new DOMMatrix(
              getComputedStyle(root, `::view-transition-group(${name})`)
                .transform,
            ).f;
            const shift = parseFloat(style.translate.split(" ")[1] ?? "0");
            return {
              part: `${side} ${name}`,
              shown: style.display !== "none",
              cut: style.animationName === "page-scan",
              top: Math.round(top + shift),
            };
          }),
        );
      });
      return transition;
    };
  });
  const tops = () =>
    page.evaluate(() =>
      ["header", "footer"].map((part) =>
        Math.round(
          document.querySelector(`[data-page-${part}]`)!.getBoundingClientRect()
            .top,
        ),
      ),
    );
  /** Both stand where they were on the old page and where they are on the new one. */
  const expectFrame = async (before: number[], cut: "old" | "new") => {
    const after = await tops();
    const frame = await page.evaluate(() => window.frame);
    expect(frame.map(({ part }) => part)).toEqual([
      "old page-header",
      "new page-header",
      "old page-footer",
      "new page-footer",
    ]);
    [before[0], after[0], before[1], after[1]].forEach((top, index) => {
      expect(Math.abs(frame[index].top - top)).toBeLessThan(3);
      expect(frame[index].shown).toBe(true);
      expect(frame[index].cut).toBe(frame[index].part.startsWith(cut));
    });
  };

  const bottom = await tops();
  expect(bottom[0]).toBeLessThan(0);
  await follow(page, "/o-nas");
  await expect(page).toHaveURL("/o-nas");
  await change(page);
  await expectFrame(bottom, "new");

  const top = await tops();
  await page.goBack();
  await expect(page).toHaveURL("/technologie");
  await change(page);
  await expectFrame(top, "old");
});

test("nothing of a page stays hidden after the change", async ({ page }) => {
  await openPage(page, "/");
  await follow(page, "/kontakt");
  await change(page);
  await page.goBack();
  await expect(page).toHaveURL("/");
  await change(page);
  await expect(page.locator("[data-beyond]")).toHaveCount(0);
});

for (const [from, to] of [
  ["/o-nas", "/en/about"],
  [LIST, "/en/blog/page/1"],
  ["/", "/en"],
]) {
  test(`the other language of ${from} comes at once`, async ({ page }) => {
    await openPage(page, from);
    await follow(page, to);
    await expect(page).toHaveURL(to);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    expect(await page.evaluate(() => window.changes)).toEqual([]);
  });
}

test("the button under a post, far below its picture, closes it with the scan", async ({
  page,
}) => {
  await openPage(page, LIST);
  await page.locator("main h2 a").first().click();
  await change(page);
  await page.getByRole("button", { name: "Powrót" }).click();
  await expect(page).toHaveURL(LIST);
  expect(await change(page)).toMatchObject({ effect: "scan", back: true });
});

test("pages of the blog turn by their number, services by the menu", async ({
  page,
}) => {
  await openPage(page, LIST);
  await follow(page, "/blog/strona/2");
  expect(await change(page)).toMatchObject({ effect: "turn", back: false });
  await follow(page, LIST);
  expect(await change(page)).toMatchObject({ effect: "turn", back: true });
  // back in the history, but on to the next page of the list
  await page.goBack();
  await expect(page).toHaveURL("/blog/strona/2");
  expect(await change(page)).toMatchObject({ effect: "turn", back: false });

  await openPage(page, "/oferta/gis/opracowania-rastrowe");
  await follow(page, "/oferta/gis/ai-w-gis");
  expect(await change(page)).toMatchObject({ effect: "service", back: false });
  await follow(page, "/oferta/geodezja/mapa-do-celow-projektowych");
  expect(await change(page)).toMatchObject({ effect: "service", back: true });
});

test("Back twice in a row ends on the right page", async ({ page }) => {
  await openPage(page, "/");
  await follow(page, "/o-nas");
  await change(page);
  await follow(page, "/kontakt");
  await change(page);
  await page.evaluate(() => {
    history.back();
    setTimeout(() => history.back(), 60);
  });
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    /soft-data/i,
  );
  await expect(page.locator("html")).not.toHaveAttribute("data-page-change");
  // and the site goes on working
  await follow(page, "/technologie");
  await expect(page).toHaveURL("/technologie");
});

test("Back to the other language of the same page works", async ({ page }) => {
  await openPage(page, "/kontakt");
  await follow(page, "/en/contact");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.goBack();
  await expect(page).toHaveURL("/kontakt");
  await expect(page.locator("html")).toHaveAttribute("lang", "pl");
});

test.describe("with less motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("Back changes the page at once and restores its scroll", async ({
    page,
  }) => {
    await openPage(page, LIST);
    const link = page.locator("main h2 a").nth(4);
    await link.scrollIntoViewIfNeeded();
    await page.evaluate(() =>
      window.scrollBy({ top: 200, behavior: "instant" }),
    );
    const before = await scrollTop(page);
    const href = (await link.getAttribute("href"))!;
    await follow(page, href);
    await expect(page).toHaveURL(href);
    await change(page);
    await page.goBack();
    await expect(page).toHaveURL(LIST);
    await expect
      .poll(async () => Math.abs((await scrollTop(page)) - before))
      .toBeLessThan(12);
    expect(await page.evaluate(() => window.changes)).toEqual([]);
  });
});
