"use client";
import type { ReactNode } from "react";
import { Link } from "@/i18n/Link";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { COOKIE_SETTINGS_ID } from "@/constants/mainMenu";
import { regulations } from "@/constants/regulations";
import { socialLinks } from "@/constants/socialLinks";
import { useCookieConsent } from "@/contexts/CookieConsentContext";
import { useCurrentPath } from "@/contexts/CurrentPathContext";
import { CurrentYear } from "@/components/CurrentYear/CurrentYear";
import { Wordmark } from "@/components/Wordmark/Wordmark";

import styles from "./FooterLinks.module.scss";

type FooterLinksProps = {
  year: number;
  /** Stands in the right corner, on the line of the icons. */
  children: ReactNode;
};

export function FooterLinks({ year, children }: FooterLinksProps) {
  const t = useTranslations();
  const locale = useLocale();
  const currentPath = useCurrentPath();
  const { resetConsent } = useCookieConsent();

  const links = [
    { href: "/kontakt", label: t("nav.contact") },
    ...regulations.map(({ path }) => ({
      href: `/regulaminy/${path}`,
      label: t(`regulations.${path}`),
    })),
  ];

  return (
    <div className={styles.footer__wrapper}>
      <section className={styles.footer__card}>
        <Link href="/" prefetch={false} className={styles.footer__brand}>
          <Wordmark size="sm" />
        </Link>
        <p>
          © <CurrentYear built={year} />
        </p>
      </section>
      <section className={styles.footer__links}>
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={currentPath === href ? styles.active : ""}
            aria-current={currentPath === href ? "page" : undefined}
            prefetch={false}
          >
            {label}
          </Link>
        ))}
        {/* withdrawing a consent must be as easy as giving it: the banner asks again */}
        <button id={COOKIE_SETTINGS_ID} type="button" onClick={resetConsent}>
          {t("cookies.settings")}
        </button>
      </section>
      <div className={styles.footer__end}>
        <section className={styles.footer__socials}>
          {socialLinks.map((socialLink) => (
            <Link
              href={socialLink.url}
              target="_blank"
              rel="noopener noreferrer"
              key={socialLink.url}
              className={`${styles.social} ${styles[`social--${socialLink.shape}`]}`}
            >
              <Image src={socialLink.icon} alt={socialLink.alt[locale]} />
            </Link>
          ))}
        </section>
        {children}
      </div>
    </div>
  );
}
