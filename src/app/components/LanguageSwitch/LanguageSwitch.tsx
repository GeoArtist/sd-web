"use client";
import { useLocale, useTranslations } from "next-intl";
import { useCurrentPath } from "@/contexts/CurrentPathContext";
import { Link } from "@/i18n/Link";
import { LOCALE_COOKIE, locales, type Locale } from "@/i18n/routing";

import styles from "./LanguageSwitch.module.scss";

// each language is named in itself: whoever looks for it can read it
const NAMES: Record<Locale, string> = { pl: "Polski", en: "English" };
const YEAR = 365 * 24 * 60 * 60;

/** The home page opens in the picked language from now on (see src/proxy.ts). */
function remember(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${YEAR}; samesite=lax`;
}

/** Links to the open page in each language of the site. */
export function LanguageSwitch() {
  const t = useTranslations("nav");
  const current = useLocale();
  const path = useCurrentPath();

  return (
    <nav className={styles.switch} aria-label={t("language")}>
      <ul>
        {locales.map((locale) => (
          <li key={locale}>
            <Link
              href={path}
              locale={locale}
              hrefLang={locale}
              lang={locale}
              prefetch={false}
              // the same place of the page, in the other language
              scroll={false}
              aria-label={`${locale.toUpperCase()} – ${NAMES[locale]}`}
              aria-current={locale === current ? "true" : undefined}
              onClick={() => remember(locale)}
            >
              {locale.toUpperCase()}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
