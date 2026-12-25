/**
 * JSON for a `<script type="application/ld+json">`. Every `<` is written as the
 * escape `\u003c`, so text from content files cannot close the script element;
 * parsed as JSON, the result gives back the same data.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
