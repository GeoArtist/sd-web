// next.config.ts reads this file: no aliases of the project here
import { defaultLocale, type Locale, pathnames } from "./routing";

const PAGE = "[page]";

const toEnglish = new Map<string, string>();
const toPolish = new Map<string, string>();
for (const [polish, { en }] of Object.entries(pathnames)) {
  toEnglish.set(polish, en);
  toPolish.set(en, polish);
}

/** The path in the other language, by the map of `pathnames`; unknown ones do not change. */
function translate(path: string, map: Map<string, string>): string {
  const exact = map.get(path);
  if (exact) return exact;
  const numbered = /^(.+\/)(\d+)$/.exec(path);
  const template = numbered && map.get(numbered[1] + PAGE);
  return template ? template.replace(PAGE, numbered[2]) : path;
}

/**
 * Address of a page in a language: `/kontakt` -> `/kontakt` or `/en/contact`. Keeps the
 * query and the hash; anything but a path of the site (`#x`, `mailto:`) is left alone.
 */
export function localizePath(href: string, locale: Locale): string {
  if (locale === defaultLocale || !/^\/(?!\/)/.test(href)) return href;
  const [, path, rest] = /^([^?#]*)(.*)$/.exec(href)!;
  const translated = translate(path, toEnglish);
  return `/${locale}${translated === "/" ? "" : translated}${rest}`;
}

/**
 * The Polish path, by which the code knows a page, of an address in any language. While a
 * page is prerendered its address is the inner one (`/pl/kontakt`, `/en/kontakt`), in the
 * browser the public one (`/kontakt`, `/en/contact`): all give `/kontakt`.
 */
export function internalPath(address: string): string {
  const [, locale, rest] = /^(?:\/(pl|en)(?=\/|$))?(.*)$/.exec(address)!;
  const path = rest || "/";
  return locale === "en" ? translate(path, toPolish) : path;
}
