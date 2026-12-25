import { company } from "@/constants/company";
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
        <p className={styles.company__name}>{company.legalName}</p>
        <p>{company.street}</p>
        <p>
          {company.postalCode} {company.city}
        </p>
        <p>NIP: {company.nip}</p>
        <p>REGON: {company.regon}</p>
      </address>
    </div>
  );
}
