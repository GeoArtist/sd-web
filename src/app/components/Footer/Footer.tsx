import { FooterLinks } from "@/components/FooterLinks/FooterLinks";
import { VersionTag } from "@/components/VersionTag/VersionTag";

import styles from "./Footer.module.scss";

// Read on the server and passed down: read again in the browser, the year would
// differ from the prerendered page after New Year and break hydration.
const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className={styles.footer}>
      <FooterLinks year={year} />
      <VersionTag />
    </footer>
  );
}
