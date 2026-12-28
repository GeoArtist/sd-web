import { Footer } from "@/components/Footer/Footer";
import { Lightbox } from "@/components/ImageZoom/Lightbox";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import { PageTransition } from "@/components/PageTransition/PageTransition";
import { CONTENT_ID, SkipLink } from "@/components/SkipLink/SkipLink";
import { TopBar } from "@/components/TopBar/TopBar";
import { CurrentPathProvider } from "@/contexts/CurrentPathContext";
import { CookieBanner } from "@/components/CookieBanner/CookieBanner";
import { CookieConsentProvider } from "@/contexts/CookieConsentContext";

import styles from "./Layout.module.scss";

type LayoutProps = {
  children: React.ReactNode;
  /** The address has no page: nothing to head. */
  missing?: boolean;
};

export function Layout({ children, missing = false }: LayoutProps) {
  return (
    <CurrentPathProvider>
      <CookieConsentProvider>
        <SkipLink />
        <TopBar />
        {/* focusable: the skip link moves the focus here */}
        <main id={CONTENT_ID} tabIndex={-1} className={styles.main}>
          {!missing && <PageHeader />}
          <PageTransition>{children}</PageTransition>
        </main>
        <Lightbox />
        <CookieBanner />
        <Footer />
      </CookieConsentProvider>
    </CurrentPathProvider>
  );
}
