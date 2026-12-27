import Link from "next/link";
import { company } from "@/constants/company";

import styles from "./CompanyInfo.module.scss";

/** How to reach the company and its registered details. */
export function CompanyInfo() {
  return (
    <address className={styles.company}>
      {/* <address> may not contain headings: the name is its first line */}
      <p className={styles.company__name}>{company.legalName}</p>
      <dl className={styles.company__list}>
        <div>
          <dt>Telefon:</dt>
          <dd>
            <Link href={`tel:${company.phone}`}>{company.phoneLabel}</Link>
          </dd>
        </div>
        <div>
          <dt>E-mail:</dt>
          <dd>
            <Link href={`mailto:${company.email}`}>{company.email}</Link>
          </dd>
        </div>
        <div>
          <dt>Adres:</dt>
          <dd>
            {company.street}, {company.postalCode} {company.city}
          </dd>
        </div>
        <div>
          <dt>NIP:</dt>
          <dd>{company.nip}</dd>
          <dt className={styles.company__second}>REGON:</dt>
          <dd>{company.regon}</dd>
        </div>
      </dl>
    </address>
  );
}
