import { ContactCta } from "@/components/ContactCta/ContactCta";
import { OfferMenu } from "@/components/OfferMenu/OfferMenu";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import { PageSection } from "@/components/PageSection/PageSection";

import styles from "./ServiceLayoutView.module.scss";

export function ServiceLayoutView({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageHeader title="OFERTA" />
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
