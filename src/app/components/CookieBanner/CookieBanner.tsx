"use client";

import Link from "next/link";
import styles from "./CookieBanner.module.scss";
import { Button } from "@/components/Button/Button";
import { COOKIE_BANNER_ID } from "@/constants/mainMenu";
import { COOKIE_BANNER_TRANSITION } from "@/constants/transitions";
import { useCookieConsent } from "@/contexts/CookieConsentContext";

/** Asks for the consent to analytics cookies; hidden once the visitor has decided. */
export function CookieBanner() {
  const { consent, setConsent } = useCookieConsent();

  if (consent !== null) return null;
  return (
    <div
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
        <Button size="sm" tone="danger" onClick={() => setConsent(false)}>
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
