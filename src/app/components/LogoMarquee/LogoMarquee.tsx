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
// The strip must stay wider than its panel, however few logos a group has.
const MIN_TILES = 20;

export function LogoMarquee({ logos, reverse = false }: LogoMarqueeProps) {
  const copies = Math.max(2, Math.ceil(MIN_TILES / logos.length));

  return (
    <div className={styles.marquee}>
      <ul
        className={`${styles.track} ${reverse ? styles["track--reverse"] : ""}`}
        style={
          {
            "--_count": logos.length,
            "--_copies": copies,
          } as React.CSSProperties
        }
      >
        {/* Only the first copy is content; the rest makes the loop seamless:
            hidden from assistive tech and from Tab */}
        {Array.from({ length: copies }, (_, copy) =>
          logos.map((logo) => (
            <li
              key={`${logo.alt}-${copy}`}
              className={styles.item}
              aria-hidden={copy > 0 || undefined}
            >
              <Link
                href={logo.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.logo}
                tabIndex={copy > 0 ? -1 : undefined}
              >
                {/* Eager: a lazy image would pop in while its tile is already moving.
                    Low priority: the strip must not compete with the picture of the header. */}
                <Image
                  src={logo.url}
                  alt={copy > 0 ? "" : logoName(logo.alt)}
                  sizes="108px"
                  loading="eager"
                  fetchPriority="low"
                />
              </Link>
            </li>
          )),
        )}
      </ul>
    </div>
  );
}
