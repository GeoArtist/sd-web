/** A date of the frontmatter as shown to people. The dates are UTC midnight; UTC keeps the day the same everywhere. */
export function formatDate(date: Date): string {
  return date.toLocaleDateString("pl-PL", { timeZone: "UTC" });
}
