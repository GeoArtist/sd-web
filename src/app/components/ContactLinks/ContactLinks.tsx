import Link from "next/link";
import { BiMailSend } from "react-icons/bi";
import { FaPhoneAlt } from "react-icons/fa";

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
        <Link href="tel:+48535154251" className={styles.link}>
          <FaPhoneAlt aria-hidden="true" />
          +48 535 154 251
        </Link>
      </li>
      <li>
        <Link href="mailto:kontakt@soft-data.pl" className={styles.link}>
          <BiMailSend aria-hidden="true" />
          kontakt@soft-data.pl
        </Link>
      </li>
    </ul>
  );
}
