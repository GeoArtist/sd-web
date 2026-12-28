import type { Locale } from "@/i18n/routing";

/** A value for each language of the site. */
export type Localized<T = string> = Record<Locale, T>;

/** A value that may be the same in every language (the name of a tool). */
export type MaybeLocalized = string | Localized;

export const inLocale = (value: MaybeLocalized, locale: Locale): string =>
  typeof value === "string" ? value : value[locale];
