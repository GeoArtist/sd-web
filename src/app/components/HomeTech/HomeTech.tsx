import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { inLocale } from "@/types/localized";
import { technologiesMixed } from "@/constants/technologies";
import { ButtonLink } from "@/components/Button/Button";
import { LogoStrip } from "@/components/LogoStrip/LogoStrip";

import styles from "./HomeTech.module.scss";

// without the blurred previews: the strip shows none, and they would double its data
const logosIn = (locale: Locale) =>
  technologiesMixed.map(({ name, href, logo }) => ({
    name: inLocale(name, locale),
    href: inLocale(href, locale),
    logo: logo.src,
  }));

export function HomeTech() {
  const t = useTranslations("home");
  const logos = logosIn(useLocale());

  return (
    <section className={styles.tech} aria-labelledby="home-tech">
      <div className={styles.tech__inner}>
        <div className={styles.tech__header}>
          <h2 id="home-tech" className={styles.tech__heading}>
            {t("tech")}
          </h2>
          <p className={styles.tech__lead}>{t("techLead")}</p>
        </div>
        <LogoStrip items={logos}>
          <ButtonLink href="/technologie">{t("allTech")}</ButtonLink>
        </LogoStrip>
      </div>
    </section>
  );
}
