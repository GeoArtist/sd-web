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
