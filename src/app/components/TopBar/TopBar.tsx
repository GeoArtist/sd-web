import Link from "next/link";
import { Navbar } from "@/components/Navbar/Navbar";
import { Wordmark } from "@/components/Wordmark/Wordmark";
import { MenuProvider } from "@/contexts/MenuContext";

import styles from "./TopBar.module.scss";

export function TopBar() {
  return (
    <header className={styles.topbar}>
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
