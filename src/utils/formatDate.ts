import type { Locale } from "@/i18n/routing";

/** A date of the frontmatter as shown to people. The dates are UTC midnight; UTC keeps the day the same everywhere. */
export function formatDate(date: Date, locale: Locale): string {
  return locale === "pl"
    ? date.toLocaleDateString("pl-PL", { timeZone: "UTC" })
    : // the month as a word: 3/4/2026 is another day in Britain than in America
      date.toLocaleDateString("en-GB", {
        timeZone: "UTC",
        dateStyle: "medium",
      });
}
