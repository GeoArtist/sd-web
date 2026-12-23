import { ButtonLink } from "@/components/Button/Button";
import { ContactLinks } from "@/components/ContactLinks/ContactLinks";
import { PointerLight } from "@/components/PointerLight/PointerLight";

import styles from "./ContactCta.module.scss";

type ContactCtaProps = {
  /** Heading of the card; also names the section for assistive tech. */
  title: string;
  /** Label of the button that leads to the contact page. */
  actionLabel?: string;
};

/** Closing section of a page: how to reach the company, and a link to the contact form. */
export function ContactCta({
  title,
  actionLabel = "Napisz do nas",
}: ContactCtaProps) {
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
            {actionLabel}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
