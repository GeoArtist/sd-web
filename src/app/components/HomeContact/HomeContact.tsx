import Link from "next/link";
import { BiMailSend } from "react-icons/bi";
import { FaPhoneAlt } from "react-icons/fa";

import { Spotlight } from "@/components/HomeOffer/Spotlight";

import styles from "./HomeContact.module.scss";

export function HomeContact() {
  return (
    <section className={styles.contact} aria-labelledby="home-contact">
      <Spotlight as="div" className={styles.contact__inner}>
        <div className={styles.contact__card} data-spot>
          <span className={styles.contact__clip} aria-hidden="true">
            <span className={styles.contact__light} data-spot-light />
          </span>
          <h2 id="home-contact" className={styles.contact__heading}>
            Zadzwoń do nas lub wyślij e-mail
          </h2>
          <ul className={styles.contact__links}>
            <li>
              <Link href="tel:+48535154251" className={styles.contact__link}>
                <FaPhoneAlt aria-hidden="true" />
                +48 535 154 251
              </Link>
            </li>
            <li>
              <Link
                href="mailto:kontakt@soft-data.pl"
                className={styles.contact__link}
              >
                <BiMailSend aria-hidden="true" />
                kontakt@soft-data.pl
              </Link>
            </li>
          </ul>
          <Link href="/kontakt" className={styles.contact__button}>
            Napisz do nas
          </Link>
        </div>
      </Spotlight>
    </section>
  );
}
