import { ContactCta } from "@/components/ContactCta/ContactCta";
import { OfferMenu } from "@/components/OfferMenu/OfferMenu";
import { PageSection } from "@/components/PageSection/PageSection";

import { OfferHeader } from "./OfferHeader";
import styles from "./ServiceLayoutView.module.scss";

export function ServiceLayoutView({ children }: { children: React.ReactNode }) {
  return (
    <>
      <OfferHeader />
      <PageSection pattern="dots" className={styles.layout}>
        <aside className={styles.layout__menu}>
          <OfferMenu />
        </aside>
        <div className={styles.layout__content}>{children}</div>
      </PageSection>
      <ContactCta
        title="Jesteś zainteresowany naszą ofertą? Masz pytania?"
        actionLabel="Skontaktuj się z nami!"
      />
    </>
  );
}
