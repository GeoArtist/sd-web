import { Link } from "@/i18n/Link";
import { TOP_BAR_TRANSITION } from "@/constants/transitions";
import { Navbar } from "@/components/Navbar/Navbar";
import { Wordmark } from "@/components/Wordmark/Wordmark";
import { MenuProvider } from "@/contexts/MenuContext";

import styles from "./TopBar.module.scss";

export function TopBar() {
  return (
    <header
      className={styles.topbar}
      style={{ viewTransitionName: TOP_BAR_TRANSITION }}
    >
      <div className={styles.topbar__wrapper}>
        <Link href="/" className={styles.topbar__home} aria-label="Soft-Data">
          <Wordmark />
        </Link>
        <MenuProvider>
          <Navbar />
        </MenuProvider>
      </div>
    </header>
  );
}
