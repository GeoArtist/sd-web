import { Footer } from "@/components/Footer/Footer";
import { Lightbox } from "@/components/ImageZoom/Lightbox";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import { PageTransition } from "@/components/PageTransition/PageTransition";
import { TopBar } from "@/components/TopBar/TopBar";
import { CurrentPathProvider } from "@/contexts/CurrentPathContext";
import { offerServices } from "@/constants/offerCategories";
import { serviceHref } from "@/constants/offerNav";
import { CookieBanner } from "@/components/CookieBanner/CookieBanner";
import { CookieConsentProvider } from "@/contexts/CookieConsentContext";

import styles from "./Layout.module.scss";

const servicePages = offerServices.map(({ category, path }) =>
  serviceHref(category, path),
);

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <CurrentPathProvider>
      <CookieConsentProvider>
        <TopBar />
        <main className={styles.main}>
          <PageHeader servicePages={servicePages} />
          <PageTransition>{children}</PageTransition>
        </main>
        <Lightbox />
        <CookieBanner />
        <Footer />
      </CookieConsentProvider>
    </CurrentPathProvider>
  );
}
