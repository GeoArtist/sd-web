import { FooterLinks } from "@/components/FooterLinks/FooterLinks";
import { VersionTag } from "@/components/VersionTag/VersionTag";
import { PAGE_FOOTER_TRANSITION } from "@/constants/transitions";

import styles from "./Footer.module.scss";

// The year of the build: what the prerendered page says. After New Year the browser
// replaces it with the current one (see CurrentYear).
const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer
      className={styles.footer}
      data-page-footer
      style={{ viewTransitionName: PAGE_FOOTER_TRANSITION }}
    >
      <FooterLinks year={year}>
        <VersionTag />
      </FooterLinks>
    </footer>
  );
}
