import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/Button/Button";
import { ContactLinks } from "@/components/ContactLinks/ContactLinks";
import { PointerLight } from "@/components/PointerLight/PointerLight";

import styles from "./ContactCta.module.scss";

type ContactCtaProps = {
  /** Heading of the card; also names the section for assistive tech. */
  title: string;
};

/** Closing section of a page: how to reach the company, and a link to the contact form. */
export function ContactCta({ title }: ContactCtaProps) {
  const t = useTranslations("home");

  return (
    <section className={styles.contact} aria-labelledby="contact-cta">
      <div className={styles.contact__inner}>
        <div className={styles.contact__card}>
          <PointerLight />
          <h2 id="contact-cta" className={styles.contact__heading}>
            {title}
          </h2>
          <ContactLinks />
          <ButtonLink href="/kontakt" variant="primary" size="lg">
            {t("write")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
