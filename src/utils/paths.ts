import path from "path";
import { defaultLocale, type Locale } from "@/i18n/routing";

/** Directory of the content: Polish in `src/content`, English under the same names in `src/content/en`. */
export function getContentPath(
  subfolder?: string,
  locale: Locale = defaultLocale,
): string {
  const contentDir = path.join(
    process.cwd(),
    "src",
    "content",
    ...(locale === defaultLocale ? [] : [locale]),
  );
  if (subfolder) {
    return path.join(contentDir, subfolder);
  } else {
    return contentDir;
  }
}
