import Image from "next/image";
import Link from "next/link";
import {
  imgsTechAi,
  imgsTechData,
  imgsTechDb,
  imgsTechWeb,
} from "@/constants/InfiniteScrollImgs";
import { ImgsLinks } from "@/types/imgsLinks";

import styles from "./HomeTech.module.scss";

const rows: ImgsLinks[][] = [
  [...imgsTechWeb, ...imgsTechDb],
  [...imgsTechAi, ...imgsTechData],
];

// "pandas-logo" / "geopandas_logo" -> "pandas" / "geopandas"
function logoName(alt: string) {
  return alt.replace(/[-_.]?logo$/i, "").replace(/[-_]/g, " ");
}

function LogoRow({ logos, reverse }: { logos: ImgsLinks[]; reverse: boolean }) {
  return (
    <div className={styles.marquee}>
      <ul
        className={`${styles.marquee__track} ${reverse ? styles["marquee__track--reverse"] : ""}`}
        style={{ "--_count": logos.length } as React.CSSProperties}
      >
        {/* The second copy only makes the loop seamless: hidden from assistive tech and from Tab */}
        {[false, true].map((isCopy) =>
          logos.map((logo) => (
            <li
              key={`${logo.alt}-${isCopy}`}
              className={styles.marquee__item}
              aria-hidden={isCopy || undefined}
            >
              <Link
                href={logo.href || "/technologie"}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.marquee__logo}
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

export function HomeTech() {
  return (
    <section className={styles.tech} aria-labelledby="home-tech">
      <div className={styles.tech__inner}>
        <div className={styles.tech__header}>
          <h2 id="home-tech" className={styles.tech__heading}>
            Technologie, z którymi pracujemy
          </h2>
          <p className={styles.tech__lead}>
            Aplikacje webowe, bazy danych, analiza danych i narzędzia AI.
          </p>
        </div>
        <div className={styles.tech__panel}>
          {rows.map((logos, index) => (
            <LogoRow key={index} logos={logos} reverse={index % 2 === 1} />
          ))}
        </div>
        <Link href="/technologie" className={styles.tech__link}>
          Wszystkie technologie
        </Link>
      </div>
    </section>
  );
}
