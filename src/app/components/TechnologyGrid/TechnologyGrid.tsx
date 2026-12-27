"use client";
import Image from "next/image";
import { startTransition, useState, ViewTransition } from "react";
import { technologies, technologyGroups } from "@/constants/technologies";

import styles from "./TechnologyGrid.module.scss";

const ALL = "wszystkie";

const filters = [
  { id: ALL, title: "Wszystkie", count: technologies.length },
  ...technologyGroups.map(({ id, title, items }) => ({
    id,
    title,
    count: items.length,
  })),
];

/** The tools as tiles; a filter leaves one group and the tiles glide to new places. */
export function TechnologyGrid() {
  const [filter, setFilter] = useState(ALL);
  const group = technologyGroups.find(({ id }) => id === filter);
  const shown = technologyGroups.filter(
    ({ id }) => filter === ALL || id === filter,
  );

  return (
    <section aria-labelledby="technology-grid">
      <h2 id="technology-grid" className={styles.heading}>
        Narzędzia dobieramy do konkretnego zadania
      </h2>
      <p className={styles.lead}>
        Poniżej znajdziesz te, z których korzystamy najczęściej, z krótkim
        opisem zastosowania.
      </p>
      <div
        className={styles.filters}
        role="group"
        aria-label="Pokaż technologie z grupy"
      >
        {filters.map(({ id, title, count }) => (
          <button
            key={id}
            type="button"
            className={styles.filter}
            aria-pressed={id === filter}
            onClick={() => startTransition(() => setFilter(id))}
          >
            {title} <span className={styles.filter__count}>{count}</span>
          </button>
        ))}
      </div>
      <p className={styles.about} aria-live="polite">
        {group?.text ?? "Wybierz grupę, żeby zawęzić listę."}
      </p>
      <ul className={styles.grid}>
        {shown.flatMap(({ title, items }) =>
          items.map(({ name, text, href, logo }) => (
            <ViewTransition
              key={name}
              enter="tile"
              exit="tile"
              update="tile"
              default="none"
            >
              <li className={styles.tile}>
                <span className={styles.tile__logo}>
                  <Image src={logo} alt="" width={64} height={64} />
                </span>
                <span className={styles.tile__group}>{title}</span>
                <h3 className={styles.tile__name}>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {name}
                  </a>
                </h3>
                <p className={styles.tile__text}>{text}</p>
              </li>
            </ViewTransition>
          )),
        )}
      </ul>
    </section>
  );
}
