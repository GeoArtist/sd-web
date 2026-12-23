import { Navbar } from "@/components/Navbar/Navbar";
import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logos/logo_cut.png";
import { MenuProvider } from "@/contexts/MenuContext";

import styles from "./TopBar.module.scss";

export function TopBar() {
  return (
    <>
      <div className={styles.topbar}>
        <div className={styles.topbar__wrapper}>
          <Link href="/">
            <Image className={styles.topbar__logo} src={logo} alt="logo" />
            {/* Shown instead of the image on the dark top bar of the home page */}
            <span className={styles.topbar__wordmark}>
              <span className={styles.topbar__wordmarkIcon} />
              <span className={styles.topbar__wordmarkText}>SOFT-DATA</span>
            </span>
          </Link>
          <MenuProvider>
            <Navbar />
          </MenuProvider>
        </div>
      </div>
    </>
  );
}
