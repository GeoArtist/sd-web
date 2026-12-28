import { useTranslations } from "next-intl";
import { CompanyInfo } from "@/components/CompanyInfo/CompanyInfo";
import { ContactForm } from "@/components/ContactForm/ContactForm";
import { GlassCard } from "@/components/GlassCard/GlassCard";

import styles from "./ContactContent.module.scss";

export function ContactContent() {
  const t = useTranslations("contact");

  return (
    <div className={styles.contact}>
      <GlassCard className={styles.contact__card}>
        <h2 className={styles.contact__heading}>{t("heading")}</h2>
        <CompanyInfo />
      </GlassCard>
      <GlassCard className={styles.contact__card}>
        <hgroup className={styles.contact__title}>
          <h2 className={styles.contact__heading}>{t("form")}</h2>
          <p>{t("formHint")}</p>
        </hgroup>
        <ContactForm />
      </GlassCard>
    </div>
  );
}
