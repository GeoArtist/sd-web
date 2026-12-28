"use client";

import { Link } from "@/i18n/Link";
import { useTranslations } from "next-intl";
import { useEffect, useLayoutEffect, useRef } from "react";
import styles from "./CookieBanner.module.scss";
import { Button } from "@/components/Button/Button";
import { COOKIE_BANNER_ID, COOKIE_SETTINGS_ID } from "@/constants/mainMenu";
import { COOKIE_BANNER_TRANSITION } from "@/constants/transitions";
import { useCookieConsent } from "@/contexts/CookieConsentContext";

/** Tells the styles how high the banner is: the footer keeps a strip for it. */
function measure(banner: HTMLDivElement) {
  const root = document.documentElement;
  const tell = () =>
    root.style.setProperty("--banner-height", `${banner.offsetHeight}px`);
  tell();
  // In the next frame: a new height of the page can bring or take the scrollbar, and with
  // it the width of the banner, which must not happen while sizes are being reported.
  let frame = 0;
  const observer = new ResizeObserver(() => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(tell);
  });
  observer.observe(banner);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    root.style.removeProperty("--banner-height");
  };
}

function Banner() {
  const t = useTranslations("cookies");
  const { setConsent, askedAgain } = useCookieConsent();
  const banner = useRef<HTMLDivElement>(null);
  /** The page on which the button of the footer was pressed. */
  const askedOn = useRef("");

  useLayoutEffect(() => measure(banner.current!), []);

  // Brought back by the button of the footer: the page moves to its end, where the banner
  // stands in its strip and not over the footer, and the focus moves to the banner.
  // Every press of the button counts, also while the banner is there.
  useEffect(() => {
    if (!askedAgain) return;
    askedOn.current = window.location.pathname;
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
    banner.current?.focus({ preventScroll: true });
  }, [askedAgain]);

  function answer(value: boolean) {
    // the banner goes: the focus returns to the button that brought it back, unless a
    // policy was opened from the banner: the reader is then at the top of that page
    if (askedAgain && askedOn.current === window.location.pathname) {
      document
        .getElementById(COOKIE_SETTINGS_ID)
        ?.focus({ preventScroll: true });
    }
    setConsent(value);
  }

  return (
    <div
      ref={banner}
      id={COOKIE_BANNER_ID}
      tabIndex={-1}
      data-asked={askedAgain > 0 || undefined}
      className={styles.cookieBanner}
      style={{ viewTransitionName: COOKIE_BANNER_TRANSITION }}
      role="region"
      aria-label={t("label")}
    >
      <p className={styles.cookieBanner__text}>
        {t.rich("text", {
          privacy: (text) => (
            <Link href="/regulaminy/polityka-prywatnosci">{text}</Link>
          ),
          cookies: (text) => (
            <Link href="/regulaminy/polityka-cookies">{text}</Link>
          ),
        })}
      </p>
      <div className={styles.cookieBanner__buttons}>
        <Button tone="danger" onClick={() => answer(false)}>
          {t("reject")}
        </Button>
        <Button variant="primary" tone="success" onClick={() => answer(true)}>
          {t("accept")}
        </Button>
      </div>
    </div>
  );
}

/** Asks for the consent to analytics cookies; hidden once the visitor has decided. */
export function CookieBanner() {
  const { consent } = useCookieConsent();
  return consent === null ? <Banner /> : null;
}
