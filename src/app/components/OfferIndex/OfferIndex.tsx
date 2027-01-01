"use client";
import { useLocale } from "next-intl";
import Image, { type StaticImageData } from "next/image";
import { useState, ViewTransition } from "react";
import { Link } from "@/i18n/Link";
import { serviceTransition } from "@/constants/transitions";
import { opensAtTop } from "@/contexts/CurrentPathContext";
import { useMediaQuery } from "@/hooks/useMediaQuery";

import styles from "./OfferIndex.module.scss";

export type OfferRow = {
  title: string;
  text: string;
  href: string;
  image: StaticImageData;
  /** Address of the service: names the picture shared with its page. */
  path: string;
};

// keep in step with the media query in OfferIndex.module.scss
const WIDE = "(width >= 62em)";

/** A picture that grows into the one of the page of the service at `path`. */
function SharedPicture({
  path,
  children,
}: {
  path?: string;
  children: React.ReactNode;
}) {
  const locale = useLocale();
  return (
    <ViewTransition
      // a new name needs a new element: a name must never stand on two at once
      key={path}
      name={path && serviceTransition(locale, path)}
      share="morph"
      default="none"
    >
      {children}
    </ViewTransition>
  );
}

/**
 * The offer as a list of names. On a wide screen the row that is pointed at unfolds
 * its description and shows its picture beside the list; on a narrow one every row
 * has its picture and description. The picture grows into the one of the service page.
 */
export function OfferIndex({ rows }: { rows: OfferRow[] }) {
  const [active, setActive] = useState(0);
  // pictures already shown stay under the newest one, so it can wipe over them
  const [shown, setShown] = useState([0]);
  const wide = useMediaQuery(WIDE);

  function show(index: number) {
    if (index === active) return;
    setActive(index);
    setShown((current) => [...current.filter((item) => item !== index), index]);
  }

  return (
    <div className={styles.index}>
      <ul className={styles.list}>
        {rows.map((row, index) => (
          <li key={row.title} className={styles.item}>
            <Link
              href={row.href}
              {...opensAtTop(row.href)}
              className={`${styles.row} ${index === active ? styles.active : ""}`}
              onPointerEnter={(event) =>
                event.pointerType === "mouse" && show(index)
              }
              onFocus={() => show(index)}
            >
              {/* on a wide screen the name belongs to the picture beside the list */}
              <SharedPicture path={wide ? undefined : row.path}>
                <Image
                  src={row.image}
                  alt=""
                  width={96}
                  height={64}
                  className={styles.row__image}
                />
              </SharedPicture>
              <strong className={styles.row__title}>{row.title}</strong>
              <span className={styles.row__text}>{row.text}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className={styles.preview} aria-hidden="true">
        {/* for the mouse only: the same link as the row that is unfolded */}
        {wide && (
          <Link
            href={rows[active].href}
            {...opensAtTop(rows[active].href)}
            tabIndex={-1}
            className={styles.preview__link}
          >
            {shown.map((index) => {
              const { path, image } = rows[index];
              return (
                <SharedPicture key={path} path={path}>
                  <Image
                    src={image}
                    alt=""
                    placeholder="blur"
                    sizes="(max-width: 100em) 50vw, 50em"
                    className={styles.preview__image}
                  />
                </SharedPicture>
              );
            })}
          </Link>
        )}
      </div>
    </div>
  );
}
