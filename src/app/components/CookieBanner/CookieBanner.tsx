"use client";

import Link from "next/link";
import styles from "./CookieBanner.module.scss";
import { Button } from "@/components/Button/Button";
import { useCookieConsent } from "@/contexts/CookieConsentContext";

/** Asks for the consent to analytics cookies; hidden once the visitor has decided. */
export function CookieBanner() {
  const { consent, setConsent } = useCookieConsent();

  if (consent !== null) return null;
  return (
    <div
      className={styles.cookieBanner}
      role="region"
      aria-label="Zgoda na pliki cookies"
    >
      <div className={styles.cookieBanner__wrapper}>
        <div className={styles.cookieBanner__text}>
          <p className={styles.cookieBanner__title}>Pliki cookies</p>
          <p>
            Za Twoją zgodą używamy plików cookies do analizy ruchu na stronie.
            <br />
            Możesz je zaakceptować lub odrzucić.
          </p>
          <p>
            Więcej informacji znajdziesz w naszej
            <br />
            <Link href="/regulaminy/polityka-prywatnosci">
              polityce prywatności
            </Link>{" "}
            i <Link href="/regulaminy/polityka-cookies">polityce cookies</Link>.
          </p>
        </div>

        <div className={styles.cookieBanner__buttons}>
          <Button size="sm" tone="danger" onClick={() => setConsent(false)}>
            Odrzuć
          </Button>
          <Button
            size="sm"
            variant="primary"
            tone="success"
            onClick={() => setConsent(true)}
          >
            Zaakceptuj
          </Button>
        </div>
      </div>
    </div>
  );
}
