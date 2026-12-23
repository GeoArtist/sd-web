import Image from "next/image";
import Link from "next/link";
import { ImgsLinks } from "@/types/imgsLinks";

import styles from "./LogoMarquee.module.scss";

// "pandas-logo" / "geopandas_logo" -> "pandas" / "geopandas"
function logoName(alt: string) {
  return alt.replace(/[-_.]?logo$/i, "").replace(/[-_]/g, " ");
}

type LogoMarqueeProps = {
  logos: ImgsLinks[];
  /** Run from left to right. */
  reverse?: boolean;
};

/**
 * One endless strip of technology logos; every logo links to its home page.
 * The strip stops while it is pointed at or holds keyboard focus.
 */
export function LogoMarquee({ logos, reverse = false }: LogoMarqueeProps) {
  return (
    <div className={styles.marquee}>
      <ul
        className={`${styles.track} ${reverse ? styles["track--reverse"] : ""}`}
        style={{ "--_count": logos.length } as React.CSSProperties}
      >
        {/* The second copy only makes the loop seamless: hidden from assistive tech and from Tab */}
        {[false, true].map((isCopy) =>
          logos.map((logo) => (
            <li
              key={`${logo.alt}-${isCopy}`}
              className={styles.item}
              aria-hidden={isCopy || undefined}
            >
              <Link
                href={logo.href || "/technologie"}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.logo}
                tabIndex={isCopy ? -1 : undefined}
              >
                {/* Eager: a lazy image would pop in while its tile is already moving */}
                <Image
                  src={logo.url}
                  alt={isCopy ? "" : logoName(logo.alt)}
                  sizes="108px"
                  loading="eager"
                />
              </Link>
            </li>
          )),
        )}
      </ul>
    </div>
  );
}
