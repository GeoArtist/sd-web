import { ContactLinks } from "@/components/ContactLinks/ContactLinks";

import styles from "./CompanyInfo.module.scss";

/** How to reach the company and its registered details. */
export function CompanyInfo() {
  return (
    <div className={styles.company}>
      <section className={styles.company__block}>
        <h3 className={styles.company__label}>
          Zadzwoń do nas lub wyślij e-mail
        </h3>
        <ContactLinks layout="column" />
      </section>
      {/* <address> may not contain headings: the name is its first line */}
      <address className={styles.company__block}>
        <p className={styles.company__name}>SOFT-DATA Marek Szczepkowski</p>
        <p>ul. Marii Dąbrowskiej 13/52</p>
        <p>10-685 Olsztyn</p>
        <p>NIP: 739-387-00-60</p>
        <p>REGON: 281628752</p>
      </address>
    </div>
  );
}
