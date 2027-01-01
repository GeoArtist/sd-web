import type { Page } from "@playwright/test";
import { expect, openPage, test } from "./fixtures";

/**
 * Each test sends from an address of its own, so the limit of messages per sender
 * of one test does not reach another. (Outside Vercel the server reads the address
 * from this header.)
 */
async function openForm(page: Page) {
  const octet = () => 1 + Math.floor(Math.random() * 250);
  await page.setExtraHTTPHeaders({
    "x-forwarded-for": `10.${octet()}.${octet()}.${octet()}`,
  });
  await openPage(page, "/kontakt");
  await expect(page.getByLabel("Imię:")).toBeVisible();
}

async function fillForm(page: Page, message = "Wiadomość z testu end-to-end.") {
  await page.getByLabel("Imię:").fill("Test E2E");
  await page.getByLabel("E-mail:").fill("e2e@example.com");
  await page.getByLabel("Telefon:").fill("+48 123 456 789");
  await page.getByLabel("Wiadomość:").fill(message);
}

const send = (page: Page) => page.getByRole("button", { name: "Wyślij" });

test.describe("contact form", () => {
  test("sent empty, it says what is missing", async ({ page }) => {
    await openForm(page);
    await send(page).click();
    await expect(page.locator("#name-error")).toHaveText("Podaj swoje imię");
    await expect(page.getByLabel("Imię:")).toBeFocused();
    await expect(page.getByText("Wiadomość została wysłana")).toBeHidden();
  });

  test("says what is wrong with each field when it is left", async ({
    page,
  }) => {
    await openForm(page);

    await page.getByLabel("Imię:").fill("x");
    await page.getByLabel("Imię:").fill("");
    await page.getByLabel("E-mail:").fill("to-nie-adres");
    await page.getByLabel("Telefon:").fill("12");
    await page.getByLabel("Wiadomość:").focus();
    await page.getByLabel("Imię:").focus();

    await expect(page.locator("#name-error")).toHaveText("Podaj swoje imię");
    await expect(page.locator("#email-error")).toHaveText(
      "Nieprawidłowy format adresu e-mail",
    );
    await expect(page.locator("#telephone-error")).toContainText(
      "co najmniej 9 cyfr",
    );
    await expect(page.locator("#message-error")).toHaveText(
      "Wprowadź treść wiadomości",
    );
    await expect(page.getByLabel("E-mail:")).toHaveAttribute(
      "aria-invalid",
      "true",
    );

    await page.getByLabel("Telefon:").fill("abc");
    await page.getByLabel("Imię:").focus();
    await expect(page.locator("#telephone-error")).toContainText(
      "może zawierać cyfry",
    );
  });

  test("needs an e-mail address or a phone number", async ({ page }) => {
    await openForm(page);
    await page.getByLabel("Imię:").fill("Test E2E");
    await page.getByLabel("Wiadomość:").fill("Bez kontaktu.");
    await send(page).click();

    await expect(page.locator("#telephone-error")).toContainText(
      "Podaj adres e-mail lub numer telefonu",
    );
    await expect(page.getByText("Wiadomość została wysłana")).toBeHidden();
    await expect(page.getByLabel("E-mail:")).toBeFocused();

    // one of the two is enough
    await page.getByLabel("E-mail:").fill("e2e@example.com");
    await expect(page.locator("#telephone-error")).toBeEmpty();
  });

  test("sends a message, confirms it and empties the form", async ({
    page,
  }) => {
    await openForm(page);
    await fillForm(page);
    await send(page).click();

    await expect(page.getByText("Wiadomość została wysłana")).toBeVisible();
    await expect(page.getByLabel("Imię:")).toHaveValue("");
    await expect(page.getByLabel("Wiadomość:")).toHaveValue("");
    // an emptied form shows no errors
    await expect(page.locator("#name-error")).toBeEmpty();
  });

  test("keeps what was typed before the page came alive", async ({ page }) => {
    // a slow connection: the page is shown long before its scripts are there
    let release = () => {};
    const held = new Promise<void>((resolve) => (release = resolve));
    await page.route(/\/_next\/static\/.*\.js/, async (route) => {
      await held;
      await route.fallback();
    });
    await page.goto("/kontakt", { waitUntil: "commit" });
    await page.getByLabel("Imię:").fill("Test E2E");
    await page.getByLabel("Wiadomość:").fill("Napisane wcześniej.");
    await expect(send(page)).toBeDisabled();
    release();
    await expect(send(page)).toBeEnabled();
    await expect(page.getByLabel("Wiadomość:")).toHaveValue(
      "Napisane wcześniej.",
    );
    // the form knows both values: only the way to answer is missing
    await send(page).click();
    await expect(page.locator("#telephone-error")).toContainText(
      "Podaj adres e-mail lub numer telefonu",
    );
    await expect(page.locator("#name-error")).toBeEmpty();
    await expect(page.locator("#message-error")).toBeEmpty();
  });

  test("sends with a phone number alone", async ({ page }) => {
    await openForm(page);
    await fillForm(page);
    await page.getByLabel("E-mail:").fill("");
    await send(page).click();
    await expect(page.getByText("Wiadomość została wysłana")).toBeVisible();
  });

  test("a failed request names the e-mail address and keeps the text", async ({
    page,
    problems,
  }) => {
    problems.ignore(/Contact form|Failed to|Load failed|NetworkError|network/i);
    await openForm(page);
    await fillForm(page);
    await page.route("**/kontakt", (route) =>
      route.request().method() === "POST" ? route.abort() : route.fallback(),
    );
    await send(page).click();
    await expect(
      page.getByText(/Nie udało się wysłać .* kontakt@soft-data\.pl/),
    ).toBeVisible();
    await expect(page.getByLabel("Wiadomość:")).not.toHaveValue("");
    await expect(send(page)).toBeEnabled();
  });

  test("the answer reaches a visitor who has moved on, and only once", async ({
    page,
    problems,
  }) => {
    problems.ignore(/Contact form|Failed to|Load failed|NetworkError|network/i);
    await openForm(page);
    await fillForm(page);
    let fail = () => {};
    const held = new Promise<void>((resolve) => (fail = resolve));
    await page.route("**/kontakt", async (route) => {
      if (route.request().method() !== "POST") return route.fallback();
      await held;
      await route.abort();
    });
    await send(page).click();
    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "Polityka cookies" })
      .click();
    await expect(page).toHaveURL("/regulaminy/polityka-cookies");
    fail();
    const answer = page.getByText(/Nie udało się wysłać/);
    await expect(answer).toBeVisible();
    await page.getByRole("button", { name: "Zamknij powiadomienie" }).click();
    await expect(answer).toHaveCount(0);
    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "Kontakt" })
      .click();
    await expect(page.getByLabel("Imię:")).toBeVisible();
    await expect(answer).toHaveCount(0);
  });

  test("the hidden field is out of sight and out of the tab order", async ({
    page,
  }) => {
    await openForm(page);
    const trap = page.locator("#sd-confirm");
    await expect(trap).toHaveAttribute("tabindex", "-1");
    // squeezed to a point, not `display: none`, which bots look for
    const box = (await page.locator("[class*=form__trap]").boundingBox())!;
    expect(Math.max(box.width, box.height)).toBeLessThanOrEqual(1);
    // a bot that fills it in gets the answer of a sent message
    await fillForm(page);
    await trap.evaluate((input: HTMLInputElement) => {
      const setValue = Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value",
      )!.set!;
      setValue.call(input, "https://spam.example");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await send(page).click();
    await expect(page.getByText("Wiadomość została wysłana")).toBeVisible();
  });

  test("refuses the sixth message of one sender", async ({
    page,
    browserName,
    isMobile,
  }) => {
    // The limit is counted by the server, whatever the browser. One run is enough,
    // and it keeps the whole suite well under the limit of the site (40 an hour).
    test.skip(
      browserName !== "chromium" || isMobile,
      "checked once, in Chromium",
    );
    test.slow();
    await openForm(page);
    for (let number = 1; number <= 5; number++) {
      await fillForm(page, `Wiadomość numer ${number}.`);
      await send(page).click();
      await expect(
        page.getByText("Wiadomość została wysłana").last(),
      ).toBeVisible();
      await expect(page.getByLabel("Wiadomość:")).toHaveValue("");
    }
    await fillForm(page, "Wiadomość numer 6.");
    await send(page).click();
    await expect(page.getByText(/Zbyt wiele wiadomości/)).toBeVisible();
    // the text stays, so it can be sent later
    await expect(page.getByLabel("Wiadomość:")).toHaveValue(
      "Wiadomość numer 6.",
    );
  });
});

test.describe("contact page", () => {
  test("asks for no consent and says what the data is for", async ({
    page,
  }) => {
    await openForm(page);
    await expect(page.locator('form input[type="checkbox"]')).toHaveCount(0);
    await expect(
      page.locator("form").getByRole("link", { name: "Polityka prywatności" }),
    ).toHaveAttribute("href", "/regulaminy/polityka-prywatnosci");
  });

  test("phone and e-mail are links that call and write", async ({ page }) => {
    await openPage(page, "/kontakt");
    await expect(page.locator('main a[href^="tel:+48"]').first()).toBeVisible();
    await expect(
      page.locator('main a[href="mailto:kontakt@soft-data.pl"]').first(),
    ).toBeVisible();
  });

  test("the popup of the map stays on a narrow screen with large text", async ({
    page,
  }) => {
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 800 });
      await openPage(page, "/kontakt");
      await page.evaluate(() => {
        document.documentElement.style.fontSize = "32px";
      });
      const map = page.locator(".leaflet-container");
      await map.locator(".leaflet-marker-icon").click();
      const close = map.getByRole("button", { name: "Zamknij dymek" });
      // the map moves until the popup is inside
      await expect
        .poll(async () => {
          const popup = (await map.locator(".leaflet-popup").boundingBox())!;
          const cross = (await close.boundingBox())!;
          return (
            popup.x >= 0 &&
            popup.x + popup.width <= width &&
            cross.x + cross.width <= width
          );
        }, `${width}px`)
        .toBe(true);
    }
  });

  test("the beam of the buttons runs around the marker, which stays in its place", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "a touch screen has no hover");
    await openPage(page, "/kontakt");
    const marker = page.locator(".leaflet-marker-icon");
    await marker.scrollIntoViewIfNeeded();
    const beam = () =>
      marker.evaluate((icon) =>
        getComputedStyle(icon).getPropertyValue("--beam-on"),
      );
    const place = () =>
      marker.evaluate((icon) => getComputedStyle(icon).transform);
    const atRest = await place();
    expect(await beam()).toBe("0");
    await marker.hover();
    await expect.poll(beam).toBe("1");
    expect(await place()).toBe(atRest);
  });

  test("the map shows the office, named after the company", async ({
    page,
  }) => {
    await openPage(page, "/kontakt");
    const map = page.locator(".leaflet-container");
    await expect(map).toBeVisible();
    await expect(map.locator(".leaflet-marker-icon")).toBeVisible();
    await expect(map.locator(".leaflet-tooltip")).toHaveText("SOFT-DATA");

    await map.locator(".leaflet-marker-icon").click();
    await expect(map.locator(".leaflet-popup-content")).toBeVisible();
    await expect(map.locator(".leaflet-popup-content")).not.toBeEmpty();
    await expect(
      map.getByRole("button", { name: "Zamknij dymek" }),
    ).toBeVisible();

    // the styles of the site win over those of leaflet, which load with the map
    const surface = "rgb(10, 20, 40)";
    await expect(map).toHaveCSS("background-color", surface);
    await expect(map.locator(".leaflet-control-attribution")).not.toHaveCSS(
      "background-color",
      /255, 255, 255/,
    );

    await map.getByRole("button", { name: "Przybliż mapę" }).click();
    await map.getByRole("button", { name: "Oddal mapę" }).click();
  });
});
