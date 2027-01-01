import type { Page } from "@playwright/test";
import sharp from "sharp";
import { expect, isNarrow, openPage, test } from "./fixtures";

const technologyList = (page: Page) =>
  page.getByRole("region", { name: /^Narzędzia dobieramy/ });

test.describe("technologies", () => {
  test("every tile is a safe link to the page of the tool", async ({
    page,
  }) => {
    await openPage(page, "/technologie");
    // read all at once: a question to the browser for each of them takes too long
    const links = await technologyList(page)
      .getByRole("link")
      .evaluateAll((elements) =>
        (elements as HTMLAnchorElement[]).map((link) => ({
          name: link.textContent.trim(),
          href: link.getAttribute("href"),
          target: link.target,
          rel: link.rel,
        })),
      );
    expect(links.length).toBeGreaterThanOrEqual(40);
    for (const { name, href, target, rel } of links) {
      expect(name).not.toBe("");
      expect(href, name).toMatch(/^https:\/\//);
      expect(target, name).toBe("_blank");
      expect(rel, name).toContain("noopener");
    }
  });

  test("the tools of a group stand in alphabetical order, in the whole list and alone", async ({
    page,
  }) => {
    await openPage(page, "/technologie");
    const section = technologyList(page);
    const names = section.getByRole("listitem").getByRole("heading");
    const sorted = (list: string[]) =>
      list.toSorted((a, b) => a.localeCompare(b, "pl"));
    const all = await names.allInnerTexts();

    const inGroups: string[] = [];
    const filters = section.getByRole("button", { name: /\d$/ });
    for (const filter of (await filters.all()).slice(1)) {
      await filter.click();
      // not by the count alone: two groups may be equally long
      await expect(filter).toHaveAttribute("aria-pressed", "true");
      const count = Number((await filter.innerText()).match(/\d+$/)?.[0]);
      await expect(names).toHaveCount(count);
      const group = await names.allInnerTexts();
      expect(group).toEqual(sorted(group));
      inGroups.push(...group);
    }
    expect(all).toEqual(inGroups);
  });

  test("the chosen filter does not react to the pointer, the others do", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "needs a mouse");
    await openPage(page, "/technologie");
    const filter = (name: RegExp) =>
      technologyList(page).getByRole("button", { name });
    // the beam and the ring
    const look = (name: RegExp) =>
      filter(name).evaluate((button) => [
        getComputedStyle(button, "::before").getPropertyValue("--beam-on"),
        getComputedStyle(button).boxShadow,
        getComputedStyle(button).color,
      ]);
    const [chosen, other] = [/^Wszystkie/, /^Geodezja/];
    const [chosenAtRest, otherAtRest] = [await look(chosen), await look(other)];
    await filter(other).hover();
    await expect.poll(() => look(other)).not.toEqual(otherAtRest);
    await filter(chosen).hover();
    // the other one has calmed down: the pointer has arrived
    await expect.poll(() => look(other)).toEqual(otherAtRest);
    expect(await look(chosen)).toEqual(chosenAtRest);
  });

  test("a tile under the pointer changes its name and ring and shows an arrow, not another background", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "needs a mouse");
    await openPage(page, "/technologie");
    const tile = technologyList(page).getByRole("listitem").first();
    const look = () =>
      tile.evaluate((item) => ({
        background: getComputedStyle(item).backgroundColor,
        ring: getComputedStyle(item, "::after").boxShadow,
        name: getComputedStyle(item.querySelector("h3")!).color,
        arrow: getComputedStyle(item, "::before").opacity,
      }));
    const atRest = await look();
    await tile.hover();
    await expect.poll(async () => (await look()).ring).not.toBe(atRest.ring);
    // the arrow of a link to another tab
    expect(atRest.arrow).toBe("0");
    await expect.poll(async () => (await look()).arrow).toBe("1");
    const hovered = await look();
    expect(hovered.name).not.toBe(atRest.name);
    expect(hovered.background).toBe(atRest.background);
  });

  test("a filter leaves the tools of one group", async ({ page }) => {
    await openPage(page, "/technologie");
    const section = technologyList(page);
    const all = await section.getByRole("listitem").count();

    const filter = section.getByRole("button", { name: "Bazy danych" });
    await filter.click();
    await expect(filter).toHaveAttribute("aria-pressed", "true");
    // the button says how many tools the group has
    const inGroup = Number((await filter.innerText()).match(/\d+/)?.[0]);
    expect(inGroup).toBeGreaterThan(0);
    expect(inGroup).toBeLessThan(all);
    await expect(section.getByRole("listitem")).toHaveCount(inGroup);
    await expect(section.getByRole("link", { name: "PostGIS" })).toBeVisible();

    await section.getByRole("button", { name: "Wszystkie" }).click();
    await expect(section.getByRole("listitem")).toHaveCount(all);
  });
});

test.describe("home page: from a measurement to a map", () => {
  test("one step of the path is open at a time and says what happens in it", async ({
    page,
  }) => {
    await openPage(page, "/");
    const path = page.getByRole("region", { name: /^Od pomiaru/ });
    const step = (name: string) => path.getByRole("button", { name });
    await expect(step("Pozyskanie")).toHaveAttribute("aria-expanded", "true");
    await expect(path.getByText(/GNSS/)).toBeVisible();

    await step("Przetwarzanie").click();
    await expect(step("Pozyskanie")).toHaveAttribute("aria-expanded", "false");
    await expect(path.getByText(/Porządkujemy/)).toBeInViewport();

    // the controls of a closed step are out of reach: Playwright still finds them by
    // role, as it does not look at `inert`
    const layers = path.getByRole("checkbox");
    const closedLayers = path.locator("[inert]").getByRole("checkbox");
    await expect(layers).toHaveCount(4);
    await expect(closedLayers).toHaveCount(4);
    await step("Wizualizacja").press("Enter");
    await expect(closedLayers).toHaveCount(0);
    await expect(layers).toHaveCount(4);
  });

  test("draws every stage of the model, and each looks different", async ({
    page,
  }) => {
    await openPage(page, "/");
    const path = page.getByRole("region", { name: /^Od pomiaru/ });
    const model = path.locator("canvas").first();
    await path.scrollIntoViewIfNeeded();
    // the button works once the model is there; pictures replace the canvas without WebGL
    const draw = path.locator("button", { hasText: "Wylosuj punkt" });
    await expect
      .poll(async () => (await model.count()) === 0 || (await draw.isEnabled()))
      .toBe(true);
    test.skip((await model.count()) === 0, "this browser has no WebGL here");

    const look = async () =>
      sharp(await model.screenshot())
        .resize(160, 100, { fit: "fill" })
        .greyscale()
        .raw()
        .toBuffer();
    const difference = (a: Buffer, b: Buffer) =>
      a.reduce((sum, value, i) => sum + Math.abs(value - b[i]), 0) / a.length;

    await model.evaluate((canvas) => (canvas.style.opacity = "0"));
    const looks = [await look()];
    await model.evaluate((canvas) => (canvas.style.opacity = ""));
    for (const name of [
      "Pozyskanie",
      "Przetwarzanie",
      "Analiza",
      "Wizualizacja",
    ]) {
      await path.getByRole("button", { name }).click();
      // unlike the empty panel and unlike every stage before
      await expect
        .poll(async () => {
          const now = await look();
          return Math.min(...looks.map((other) => difference(now, other)));
        }, name)
        .toBeGreaterThan(1);
      looks.push(await look());
    }

    // a layer of the map can be taken away
    const map = looks.at(-1)!;
    await path.getByRole("checkbox", { name: "Warstwice" }).uncheck();
    await expect
      .poll(async () => difference(await look(), map))
      .toBeGreaterThan(1);
  });

  test("the water of a random point is traced, the first one at once", async ({
    page,
  }) => {
    await openPage(page, "/");
    const path = page.getByRole("region", { name: /^Od pomiaru/ });
    await path.getByRole("button", { name: "Analiza" }).click();
    test.skip(
      (await path.locator("canvas").count()) === 0,
      "this browser has no WebGL here",
    );
    const answer = path.locator("output");
    await expect(answer).toHaveText(/^Woda .* po \d+ komórkach siatki\.$/);
    const first = (await answer.textContent())!;
    await expect(async () => {
      await path.getByRole("button", { name: "Wylosuj punkt" }).click();
      await expect(answer).not.toHaveText(first, { timeout: 500 });
    }).toPass();
  });

  test("shows a picture of every stage where WebGL is missing", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (
        this: HTMLCanvasElement,
        ...args: Parameters<typeof original>
      ) {
        return args[0] === "webgl2" ? null : original.apply(this, args);
      } as typeof original;
    });
    await openPage(page, "/");
    for (const name of [
      "Przetwarzanie",
      "Analiza",
      "Wizualizacja",
      "Pozyskanie",
    ]) {
      await page.getByRole("button", { name }).click();
      const picture = page.locator('img[src^="/images/home/terrain-"]');
      await expect(picture).toHaveAttribute(
        "src",
        `/images/home/terrain-${name.toLowerCase()}.webp`,
      );
      await expect
        .poll(() =>
          picture.evaluate((image: HTMLImageElement) => image.naturalWidth),
        )
        .toBeGreaterThan(0);
    }
    // there is no model to point at
    await page.getByRole("button", { name: "Analiza" }).click();
    await expect(page.getByText(/którędy spłynie woda/)).toBeVisible();
    await expect(page.getByText(/Wskaż punkt/)).toHaveCount(0);
  });
});

test.describe("home page: from a measurement to a map, under the pointer", () => {
  test("the panel lights up as a whole, also over the model, whose own frame stays calm", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "a touch screen has no hover");
    await openPage(page, "/");
    const step = page.getByRole("button", { name: /Wizualizacja/ });
    const list = page.getByRole("list").filter({ has: step }).last();
    const stage = list.locator("xpath=preceding-sibling::*[1]");
    const panel = list.locator("xpath=../..");
    const lit = /rgb\(63, 225, 255\)/;
    const ringOfStage = () =>
      stage.evaluate((box) => getComputedStyle(box, "::after").boxShadow);

    await expect(panel).not.toHaveCSS("box-shadow", lit);
    await stage.hover();
    await expect(panel).toHaveCSS("box-shadow", lit);
    expect(await ringOfStage()).not.toMatch(lit);
    // over a step or a layer that can be pressed only that one
    await step.hover();
    await expect(panel).not.toHaveCSS("box-shadow", lit);
    await step.click();
    await page.getByText("Budynki", { exact: true }).hover();
    await expect(panel).not.toHaveCSS("box-shadow", lit);
  });
});

test.describe("frames under the pointer", () => {
  // a tile that clips its picture, a glass card, a tile of a list, a picture that opens enlarged
  for (const [what, path, find] of [
    [
      "a tile of the blog on the home page",
      "/",
      (page: Page) =>
        page
          .getByRole("region", { name: "Ostatnio na blogu" })
          .getByRole("listitem")
          .first(),
    ],
    [
      "a card of the blog",
      "/blog/strona/1",
      (page: Page) =>
        page
          .getByRole("main")
          .getByRole("listitem")
          .filter({ has: page.getByRole("heading") })
          .first(),
    ],
    [
      "the picture of a service",
      "/oferta/geodezja/mapa-do-celow-projektowych",
      (page: Page) =>
        page.getByRole("button", { name: /^Powiększ obraz/ }).first(),
    ],
  ] as const) {
    test(`${what} gets a soft glow around its ring`, async ({
      page,
      isMobile,
    }) => {
      test.skip(isMobile, "a touch screen has no hover");
      await openPage(page, path);
      const frame = find(page);
      await frame.scrollIntoViewIfNeeded();
      await expect(frame).toHaveCSS("box-shadow", "none");
      await frame.hover();
      await expect(frame).toHaveCSS(
        "box-shadow",
        /0\.3\) 0px 0px \d[\d.]*px 0px$/,
      );
    });
  }
});

test.describe("the light under the pointer", () => {
  test("stays under a mouse that stands still while the page is scrolled", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "only for a mouse");
    await openPage(page, "/blog/strona/1");
    const card = page.locator("main li:has(h2)").first();
    await card.hover();
    const light = card.locator("> span[aria-hidden] > span");
    const mouse = (await card.boundingBox())!;
    const [x, y] = [mouse.x + mouse.width / 2, mouse.y + 60];
    await page.mouse.move(x, y);
    await page.evaluate(() =>
      window.scrollBy({ top: 40, behavior: "instant" }),
    );
    await expect
      .poll(() =>
        light.evaluate(
          (disc, [x, y]) => {
            const box = disc.getBoundingClientRect();
            return Math.hypot(
              box.x + box.width / 2 - x,
              box.y + box.height / 2 - y,
            );
          },
          [x, y],
        ),
      )
      // the browsers round the place of the mouse
      .toBeLessThan(2);
  });

  test("is not on a card to read, which lights up like every other", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "a touch screen has no hover");
    for (const [path, words] of [
      ["/regulaminy/polityka-cookies", /określa zasady przechowywania/],
      ["/o-nas", /^Mamy bogate doświadczenie/],
    ] as const) {
      await openPage(page, path);
      const text = page.getByRole("main").getByText(words);
      const card = text.locator(
        "xpath=ancestor::*[contains(@class,'card')][1]",
      );
      await text.hover();
      await expect(card).toHaveCSS(
        "box-shadow",
        /0\.3\) 0px 0px \d[\d.]*px 0px$/,
      );
      await expect(card.locator("> span[aria-hidden]")).toHaveCount(0);
    }
  });
});

test.describe("a button in a card", () => {
  test("lights up alone: the card around it is then calm", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "a touch screen has no hover");
    await openPage(page, "/");
    const button = page
      .getByRole("region", { name: /^Zadzwoń do nas/ })
      .getByRole("link", { name: "Napisz do nas" });
    const card = button.locator("xpath=..");
    const ring = () =>
      card.evaluate((box) => getComputedStyle(box, "::after").boxShadow);
    const lit = /^rgb\(63, 225, 255\)/;

    await card.getByRole("heading").hover();
    await expect.poll(ring).toMatch(lit);
    await button.hover();
    await expect.poll(ring).not.toMatch(lit);
  });
});

test.describe("home page: offer", () => {
  test("the picture beside the list opens the service of the unfolded row", async ({
    page,
  }) => {
    test.skip(isNarrow(page), "the pictures are in the rows");
    await openPage(page, "/");
    const offer = page.getByRole("region", { name: "Czym się zajmujemy" });
    const row = offer.getByRole("link", { name: /^GIS/ });
    await row.hover();
    const href = (await row.getAttribute("href"))!;
    const picture = offer.locator('div[aria-hidden="true"] a');
    await expect(picture).toHaveAttribute("href", href);
    // the rows have the link already: this one is not met twice with the keyboard
    await expect(picture).toHaveAttribute("tabindex", "-1");
    await picture.click();
    await expect(page).toHaveURL(href);
  });

  test("the row that is pointed at shows its own picture", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "the wide layout only");
    await openPage(page, "/");
    const offer = page.getByRole("region", { name: "Czym się zajmujemy" });
    const top = offer.locator('div[aria-hidden="true"] img').last();
    await offer.scrollIntoViewIfNeeded();
    const first = await top.getAttribute("src");
    await offer.getByRole("link", { name: /^GIS/ }).hover();
    await expect(top).not.toHaveAttribute("src", first!);
    await expect
      .poll(() => top.evaluate((image: HTMLImageElement) => image.naturalWidth))
      .toBeGreaterThan(0);
  });
});

test.describe("home page: blog", () => {
  test("a tile opens its post", async ({ page }) => {
    await openPage(page, "/");
    const tile = page
      .getByRole("region", { name: "Ostatnio na blogu" })
      .getByRole("listitem")
      .first();
    const title = (await tile.getByRole("heading").textContent())!;
    await tile.getByRole("link").click();
    await expect(page).toHaveURL(/\/blog\/\d+-/);
    await expect(page.locator("h1")).toHaveText(title);
  });
});

test.describe("home page: AI in GIS", () => {
  const box = (page: Page) =>
    page.getByRole("region", { name: /^AI w GIS/ }).locator("[data-mode]");

  test("the slider moves the border between the pictures", async ({ page }) => {
    await openPage(page, "/");
    const slider = page.getByRole("slider", { name: /Podział/ });
    await expect(slider).toHaveValue("50");
    await slider.focus();
    await page.keyboard.press("ArrowRight");
    await expect(slider).toHaveValue("51");
    await page.getByRole("button", { name: "Więcej wyniku" }).click();
    await expect(slider).toHaveValue("88");
  });

  test("one button at a time is on: the place of the border or the magnifier", async ({
    page,
  }) => {
    await openPage(page, "/");
    const names = ["Więcej zdjęcia", "Pół na pół", "Więcej wyniku", "Lupa"];
    const button = (name: string) => page.getByRole("button", { name });
    const expectOn = async (on?: string) => {
      for (const name of names) {
        await expect(button(name)).toHaveAttribute(
          "aria-pressed",
          String(name === on),
        );
      }
    };
    await expectOn("Pół na pół");
    for (const name of ["Więcej zdjęcia", "Lupa", "Więcej wyniku"]) {
      await button(name).click();
      await expectOn(name);
    }
    // moved by hand to a place no button sets
    await box(page).getByRole("slider").press("ArrowLeft");
    await expectOn();
  });

  test("the centre of the magnifier is the pointer, also after a scroll", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "needs a mouse");
    await openPage(page, "/");
    await page.getByRole("button", { name: "Lupa" }).click();
    for (const scroll of [0, 160]) {
      await page.evaluate(
        (top) => window.scrollBy({ top, behavior: "instant" }),
        scroll,
      );
      const area = (await box(page).boundingBox())!;
      // whole pixels: some browsers report no others
      const x = Math.round(area.x + area.width * 0.4);
      const y = Math.round(Math.max(area.y, 100) + 60);
      await page.mouse.move(x - 10, y - 10);
      await page.mouse.move(x, y);
      const ring = (await box(page)
        .locator('span[aria-hidden="true"]')
        .boundingBox())!;
      expect(ring.x + ring.width / 2).toBeCloseTo(x, 0);
      expect(ring.y + ring.height / 2).toBeCloseTo(y, 0);
    }
  });

  test("the magnifier stays at the edge the pointer left by", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "needs a mouse");
    await openPage(page, "/");
    await page.getByRole("button", { name: "Lupa" }).click();
    await box(page).evaluate((element) =>
      element.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    const area = (await box(page).boundingBox())!;
    const y = Math.round(area.y + area.height * 0.3);
    await page.mouse.move(area.x + area.width / 2, y);
    // one jump, as with a fast hand: no move is reported at the edge itself
    await page.mouse.move(area.x - 15, y);
    const ring = box(page).locator('span[aria-hidden="true"]');
    await expect
      .poll(async () => {
        const place = (await ring.boundingBox())!;
        return Math.abs(place.x + place.width / 2 - area.x);
      })
      .toBeLessThan(1.5);
    const place = (await ring.boundingBox())!;
    expect(Math.abs(place.y + place.height / 2 - y)).toBeLessThan(1.5);
  });

  test("the arrow keys move the magnifier", async ({ page }) => {
    await openPage(page, "/");
    await page.getByRole("button", { name: "Lupa" }).click();
    const area = page.getByRole("group", { name: /^Lupa na zdjęciu/ });
    const ring = area.locator('span[aria-hidden="true"]');
    await area.focus();
    const before = (await ring.boundingBox())!;
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowUp");
    const after = (await ring.boundingBox())!;
    expect(after.x).toBeGreaterThan(before.x + 5);
    expect(after.y).toBeLessThan(before.y - 5);
    // with a modifier it is a shortcut of the browser
    const left = await area.evaluate((element) =>
      element.dispatchEvent(
        new KeyboardEvent("keydown", {
          key: "ArrowLeft",
          altKey: true,
          bubbles: true,
          cancelable: true,
        }),
      ),
    );
    expect(left).toBe(true);
  });

  test("the size of the magnifier can be changed", async ({ page }) => {
    await openPage(page, "/");
    const size = page.getByRole("slider", { name: "Wielkość lupy" });
    await expect(size).toHaveCount(0);
    await page.getByRole("button", { name: "Lupa" }).click();
    const width = async () =>
      (await box(page).locator('span[aria-hidden="true"]').boundingBox())!
        .width;
    const before = await width();
    await size.focus();
    await page.keyboard.press("End");
    expect(await width()).toBeGreaterThan(before * 1.8);
  });

  test("leads to the service in the offer", async ({ page }) => {
    await openPage(page, "/");
    await page.getByRole("link", { name: "Zobacz usługę AI w GIS" }).click();
    await expect(page).toHaveURL("/oferta/gis/ai-w-gis");
  });
});

test.describe("home page: strip of technologies", () => {
  test("stops under the pointer, can be dragged, and a drag opens nothing", async ({
    page,
    context,
    isMobile,
  }) => {
    test.skip(isMobile, "needs a mouse");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await openPage(page, "/");
    const strip = page
      .getByRole("region", { name: /^Technologie/ })
      .locator("ul");
    await strip.scrollIntoViewIfNeeded();
    const offset = () =>
      strip.evaluate((list) => parseFloat(getComputedStyle(list).translate));

    const start = await offset();
    await expect.poll(offset).not.toBe(start);

    const area = (await strip.locator("..").boundingBox())!;
    const y = area.y + area.height / 2;
    await page.mouse.move(area.x + area.width / 2, y);
    await expect
      .poll(async () => {
        const before = await offset();
        await page.waitForTimeout(150);
        return Math.abs((await offset()) - before);
      })
      .toBeLessThan(0.5);

    const before = await offset();
    await page.mouse.down();
    await page.mouse.move(area.x + area.width / 2 - 150, y, { steps: 6 });
    await page.mouse.up();
    // the strip takes its new place with the next frame
    await expect
      .poll(async () => Math.abs((await offset()) - before))
      .toBeGreaterThan(120);
    expect(context.pages()).toHaveLength(1);
  });

  test("its button stops it, asks for no more frames, and starts it again", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await openPage(page, "/");
    const section = page.getByRole("region", { name: /^Technologie/ });
    // to the middle of the window: no logo under the pointer on the button
    await section.getByRole("button", { name: "Zatrzymaj pasek" }).click();
    // frames asked for by the whole page: nothing else on it moves by itself
    const frames = () =>
      page.evaluate(
        () =>
          new Promise<number>((resolve) => {
            const original = window.requestAnimationFrame;
            let count = 0;
            window.requestAnimationFrame = (callback) => {
              count++;
              return original.call(window, callback);
            };
            setTimeout(() => {
              window.requestAnimationFrame = original;
              resolve(count);
            }, 400);
          }),
      );
    await expect.poll(frames).toBe(0);
    await section.getByRole("button", { name: "Wznów pasek" }).click();
    await page.mouse.move(0, 0);
    // a slow browser draws only a few in this time; a strip at rest draws none
    await expect.poll(frames).toBeGreaterThan(0);
  });

  test("a focused logo is in the window, also the first ones", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await openPage(page, "/");
    const logos = page
      .getByRole("region", { name: /^Technologie/ })
      .locator("li:not([aria-hidden]) a");
    const width = page.viewportSize()!.width;
    const count = await logos.count();
    // the keyboard is in use, so the focus is a visible one
    await page.keyboard.press("Shift");
    for (const index of [0, 1, 2, 6, count - 1]) {
      await logos.nth(index).focus();
      await expect
        .poll(async () => {
          const { x, width: size } = (await logos.nth(index).boundingBox())!;
          return x >= 0 && x + size <= width;
        }, `logo ${index}`)
        .toBe(true);
    }
  });

  test("the pictures take over when the browser takes WebGL away", async ({
    page,
  }) => {
    await openPage(page, "/");
    const path = page.getByRole("region", { name: /^Od pomiaru/ });
    await path.getByRole("button", { name: "Analiza" }).click();
    const model = path.locator("canvas").first();
    test.skip((await model.count()) === 0, "this browser has no WebGL here");
    await expect(path.locator("output")).toHaveText(/^Woda/);
    const lose = (back: boolean) =>
      model.evaluate((canvas: HTMLCanvasElement, restore) => {
        const lost = canvas
          .getContext("webgl2")!
          .getExtension("WEBGL_lose_context")!;
        lost.loseContext();
        if (restore) setTimeout(() => lost.restoreContext(), 300);
      }, back);

    // given back in time: the model stays
    await lose(true);
    await page.waitForTimeout(2500);
    await expect(model).toBeVisible();
    // gone for good
    await lose(false);
    await expect(
      path.locator('img[src="/images/home/terrain-analiza.webp"]'),
    ).toBeVisible();
  });

  test("a press that ends outside the strip does not hold on to it", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "needs a mouse");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await openPage(page, "/");
    const strip = page
      .getByRole("region", { name: /^Technologie/ })
      .locator("ul");
    await strip.scrollIntoViewIfNeeded();
    const area = (await strip.locator("..").boundingBox())!;
    const x = area.x + area.width / 2;
    await page.mouse.move(x, area.y + area.height - 4);
    await page.mouse.down();
    await page.mouse.move(x, area.y + area.height + 40, { steps: 4 });
    await page.mouse.up();
    // it runs again by itself
    const offset = () =>
      strip.evaluate((list) => parseFloat(getComputedStyle(list).translate));
    const start = await offset();
    await expect.poll(offset).not.toBe(start);
    // and the pointer without a pressed button does not drag it
    await page.mouse.move(x, area.y + area.height / 2);
    await page.waitForTimeout(1500);
    const before = await offset();
    await page.mouse.move(x - 300, area.y + area.height / 2, { steps: 5 });
    expect(Math.abs((await offset()) - before)).toBeLessThan(60);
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
    for (const name of [
      "Od pomiaru do gotowych odpowiedzi",
      "Czym się zajmujemy",
      /^AI w GIS/,
      "Ostatnio na blogu",
      "Technologie, z którymi pracujemy",
    ]) {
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
  test("a logo under the pointer gets a cyan ring outside its light tile, and a glow", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "needs a mouse");
    await openPage(page, "/o-nas");
    const logo = page.getByRole("link", { name: "GUGiK" });
    const ring = () =>
      logo.evaluate((tile) => getComputedStyle(tile).boxShadow);
    expect(await ring()).toBe("none");
    await logo.hover();
    // --clr-cyan, outside the light tile
    await expect
      .poll(ring)
      .toMatch(
        /^rgb\(63, 225, 255\) 0px 0px 0px 2px, \S.* 0px 0px \d[\d.]*px 0px$/,
      );
  });

  test("one frame at a time lights up: a tile or the card around it", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "a touch screen has no hover");
    await openPage(page, "/o-nas");
    const tile = page.getByRole("listitem").filter({ hasText: /^Prostota/ });
    const card = tile.locator(
      "xpath=ancestor::div[contains(@class,'card')][1]",
    );
    const glow = /0\.3\) 0px 0px \d[\d.]*px 0px$/;

    await tile.hover();
    await expect(tile).toHaveCSS("box-shadow", glow);
    await expect(card).toHaveCSS("box-shadow", "none");

    await card.getByRole("heading").first().hover();
    await expect(card).toHaveCSS("box-shadow", glow);
    await expect(tile).toHaveCSS("box-shadow", "none");
  });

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
    test(`${path} has its text under one heading`, async ({ page }) => {
      await openPage(page, path);
      await expect(page.locator("h1")).toHaveCount(1);
      expect((await page.locator("main").innerText()).length).toBeGreaterThan(
        1000,
      );
    });
  }
});

test.describe("keyboard", () => {
  test("Tab reaches the menu right after the way past it and shows where the focus is", async ({
    page,
    browserName,
  }) => {
    test.skip(
      browserName === "webkit",
      "Safari tabs to links only with a system setting",
    );
    await openPage(page, "/o-nas");
    const focused = page.locator(":focus-visible");
    await page.keyboard.press("Tab");
    await expect(focused).toHaveText("Przejdź do treści");
    await page.keyboard.press("Tab");
    await expect(focused).toHaveCount(1);
    expect(
      await focused.evaluate((element) => Boolean(element.closest("header"))),
    ).toBe(true);
  });
});

test.describe("the scene of the home page", () => {
  test.use({ reducedMotion: "no-preference" });

  test("keeps the satellite above the terrain under the text of a narrow screen", async ({
    page,
  }) => {
    for (const [width, height] of [
      [360, 640],
      [390, 844],
      [768, 1024],
    ]) {
      await page.setViewportSize({ width, height });
      await openPage(page, "/");
      for (const top of [0, 300, 520]) {
        await page.evaluate(
          (y) => window.scrollTo({ top: y, behavior: "instant" }),
          top,
        );
        const above = () =>
          page.evaluate(() => {
            const topOf = (name: string) =>
              document
                .querySelector(`img[src*="${name}"]`)!
                .parentElement!.getBoundingClientRect().top;
            return topOf("hero-terrain") - topOf("hero-satellite");
          });
        await expect
          .poll(above, `${width}px wide, scrolled ${top}px`)
          .toBeGreaterThan(width * 0.1);
      }
    }
  });
});
