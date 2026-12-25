import Link from "next/link";
import { BiMailSend } from "react-icons/bi";
import { FaPhoneAlt } from "react-icons/fa";
import { company } from "@/constants/company";

import styles from "./ContactLinks.module.scss";

type ContactLinksProps = {
  /** row = side by side, centred; column = one under the other, from the start. */
  layout?: "row" | "column";
};

/** Phone number and e-mail address of the company, as links. */
export function ContactLinks({ layout = "row" }: ContactLinksProps) {
  return (
    <ul className={`${styles.links} ${styles[layout]}`}>
      <li>
        <Link href={`tel:${company.phone}`} className={styles.link}>
          <FaPhoneAlt aria-hidden="true" />
          {company.phoneLabel}
        </Link>
      </li>
      <li>
        <Link href={`mailto:${company.email}`} className={styles.link}>
          <BiMailSend aria-hidden="true" />
          {company.email}
        </Link>
      </li>
    </ul>
  );
}
