"use client";

import Link from "next/link";
import styles from "./CookieBanner.module.scss";
import { Button } from "@/components/Button/Button";
import { COOKIE_BANNER_ID } from "@/constants/mainMenu";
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

/** Asks for the consent to analytics cookies; hidden once the visitor has decided. */
export function CookieBanner() {
  const { consent, setConsent } = useCookieConsent();

  if (consent !== null) return null;
  return (
    <div
      ref={measure}
      id={COOKIE_BANNER_ID}
      className={styles.cookieBanner}
      style={{ viewTransitionName: COOKIE_BANNER_TRANSITION }}
      role="region"
      aria-label="Zgoda na pliki cookies"
    >
      <p className={styles.cookieBanner__text}>
        Za Twoją zgodą używamy cookies do analizy ruchu. Więcej w{" "}
        <Link href="/regulaminy/polityka-prywatnosci">
          polityce prywatności
        </Link>{" "}
        i <Link href="/regulaminy/polityka-cookies">polityce cookies</Link>.
      </p>
      <div className={styles.cookieBanner__buttons}>
        <Button tone="danger" onClick={() => setConsent(false)}>
          Odrzuć
        </Button>
        <Button
          variant="primary"
          tone="success"
          onClick={() => setConsent(true)}
        >
          Zaakceptuj
        </Button>
      </div>
    </div>
  );
}
