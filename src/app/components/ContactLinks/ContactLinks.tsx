import Link from "next/link";
import { BiMailSend } from "react-icons/bi";
import { FaPhoneAlt } from "react-icons/fa";
import { company } from "@/constants/company";

import styles from "./ContactLinks.module.scss";

/** Phone number and e-mail address of the company, as links. */
export function ContactLinks() {
  return (
    <ul className={styles.links}>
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
