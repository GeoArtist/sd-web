import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/Link";
import { company } from "@/constants/company";

import styles from "./CompanyInfo.module.scss";

/** How to reach the company and its registered details. */
export function CompanyInfo() {
  const t = useTranslations("contact");
  const locale = useLocale();

  return (
    <address className={styles.company}>
      {/* <address> may not contain headings: the name is its first line */}
      <p className={styles.company__name}>{company.legalName}</p>
      <dl className={styles.company__list}>
        <div>
          <dt>{t("phone")}</dt>
          <dd>
            <Link href={`tel:${company.phone}`}>{company.phoneLabel}</Link>
          </dd>
        </div>
        <div>
          <dt>{t("email")}</dt>
          <dd>
            <Link href={`mailto:${company.email}`}>{company.email}</Link>
          </dd>
        </div>
        <div>
          <dt>{t("address")}</dt>
          <dd>
            {company.street}, {company.postalCode} {company.city}
            {locale !== "pl" && `, ${t("country")}`}
          </dd>
        </div>
        <div>
          <dt>{t("nip")}</dt>
          <dd>{company.nip}</dd>
        </div>
        <div>
          <dt>{t("regon")}</dt>
          <dd>{company.regon}</dd>
        </div>
      </dl>
    </address>
  );
}
