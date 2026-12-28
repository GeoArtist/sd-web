import { useLocale, useTranslations } from "next-intl";
import { ContactCta } from "@/components/ContactCta/ContactCta";
import { OfferMenu } from "@/components/OfferMenu/OfferMenu";
import { OfferCategories } from "@/constants/offerCategories";
import { OFFER_CONTENT_ID } from "@/constants/offerNav";
import { PageSection } from "@/components/PageSection/PageSection";

import styles from "./ServiceLayoutView.module.scss";

export function ServiceLayoutView({ children }: { children: React.ReactNode }) {
  const t = useTranslations();
  const locale = useLocale();
  const menuCategories = OfferCategories.map(
    ({ slug, path, subcategories }) => ({
      name: t(`offerCategories.${slug}`),
      path,
      subcategories: subcategories.map((service) => ({
        path: service.path,
        navName: service.navName[locale],
      })),
    }),
  );

  return (
    <>
      <PageSection className={styles.layout}>
        <aside className={styles.layout__menu}>
          <OfferMenu categories={menuCategories} />
        </aside>
        <div id={OFFER_CONTENT_ID} className={styles.layout__content}>
          {children}
        </div>
      </PageSection>
      <ContactCta title={t("service.question")} />
    </>
  );
}
