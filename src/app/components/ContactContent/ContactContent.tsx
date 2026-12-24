import { CompanyInfo } from "@/components/CompanyInfo/CompanyInfo";
import { ContactForm } from "@/components/ContactForm/ContactForm";
import { GlassCard } from "@/components/GlassCard/GlassCard";

import styles from "./ContactContent.module.scss";

export function ContactContent() {
  return (
    <div className={styles.contact}>
      <GlassCard className={styles.contact__card}>
        <h2 className={styles.contact__heading}>Skontaktuj się z nami!</h2>
        <CompanyInfo />
      </GlassCard>
      <GlassCard className={`${styles.contact__card} ${styles.contact__form}`}>
        <h2 className={styles.contact__heading}>Formularz kontaktowy</h2>
        <ContactForm />
      </GlassCard>
    </div>
  );
}
