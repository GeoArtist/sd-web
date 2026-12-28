import type { Locale } from "@/i18n/routing";

/**
 * Language of the home page for a visitor who comes to `/`: the one picked in the
 * switcher, else Polish when the browser lists Polish at any place. Without the header
 * (search engine crawlers) it is Polish.
 */
export function visitorLocale(
  picked: string | undefined,
  acceptLanguage: string | null,
): Locale {
  if (picked === "pl" || picked === "en") return picked;
  const languages = (acceptLanguage ?? "")
    .split(",")
    .map((entry) => entry.trim().toLowerCase())
    // q=0 means "not this one"
    .filter((entry) => entry && !/;\s*q=0(\.0*)?$/.test(entry))
    .map((entry) => entry.split(";")[0].trim());
  const undecided = languages.every((language) => language === "*");
  return undecided || languages.some((language) => /^pl(-|$)/.test(language))
    ? "pl"
    : "en";
}

/**
 * Whether the visitor has just come to the site. Not when a link of the site is followed:
 * the logo on a Polish page leads to the Polish home page. Browsers say so in the
 * `Sec-Fetch` headers; older ones only name the page the link stands on.
 */
export function isArrival(headers: Headers): boolean {
  const site = headers.get("sec-fetch-site");
  if (site) {
    return (
      site !== "same-origin" &&
      (headers.get("sec-fetch-dest") ?? "document") === "document"
    );
  }
  const referer = headers.get("referer") ?? "";
  return (
    !URL.canParse(referer) || new URL(referer).host !== headers.get("host")
  );
}
