import { Link } from "@/i18n/Link";
import { company } from "@/constants/company";

import styles from "./ContactLinks.module.scss";

/** Handset: "phone-alt" of Font Awesome Free (CC BY 4.0, https://fontawesome.com). */
function PhoneIcon() {
  return (
    <svg viewBox="0 0 512 512" aria-hidden="true">
      <path d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z" />
    </svg>
  );
}

/** Envelope on its way: "mail-send" of Boxicons (https://boxicons.com). */
function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 4H6c-1.103 0-2 .897-2 2v5h2V8l6.4 4.8a1.001 1.001 0 0 0 1.2 0L20 8v9h-8v2h8c1.103 0 2-.897 2-2V6c0-1.103-.897-2-2-2zm-7 6.75L6.666 6h12.668L13 10.75z" />
      <path d="M2 12h7v2H2zm2 3h6v2H4zm3 3h4v2H7z" />
    </svg>
  );
}

/** Phone number and e-mail address of the company, as links. */
export function ContactLinks() {
  return (
    <ul className={styles.links}>
      <li>
        <Link href={`tel:${company.phone}`} className={styles.link}>
          <PhoneIcon />
          {company.phoneLabel}
        </Link>
      </li>
      <li>
        <Link href={`mailto:${company.email}`} className={styles.link}>
          <MailIcon />
          {company.email}
        </Link>
      </li>
    </ul>
  );
}
