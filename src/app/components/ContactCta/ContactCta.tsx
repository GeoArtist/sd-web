import { ButtonLink } from "@/components/Button/Button";
import { ContactLinks } from "@/components/ContactLinks/ContactLinks";
import { GlassCard } from "@/components/GlassCard/GlassCard";

import styles from "./ContactCta.module.scss";

type ContactCtaProps = {
  /** Heading of the card; also names the section for assistive tech. */
  title: string;
  /** Sentence under the heading. */
  text?: string;
  /** Label of the button that leads to the contact page. */
  actionLabel?: string;
};

/** Closing section of a page: how to reach the company, and a link to the contact form. */
export function ContactCta({
  title,
  text,
  actionLabel = "Napisz do nas",
}: ContactCtaProps) {
  return (
    <section className={styles.contact} aria-labelledby="contact-cta">
      <div className={styles.contact__inner}>
        <GlassCard className={styles.contact__card}>
          <h2 id="contact-cta" className={styles.contact__heading}>
            {title}
          </h2>
          {text && <p className={styles.contact__text}>{text}</p>}
          <ContactLinks />
          <ButtonLink href="/kontakt" variant="primary" size="lg">
            {actionLabel}
          </ButtonLink>
        </GlassCard>
      </div>
    </section>
  );
}
