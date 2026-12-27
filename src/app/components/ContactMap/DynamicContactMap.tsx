"use client";
import dynamic from "next/dynamic";

import styles from "./MapPlace.module.scss";

const DynamicMap = dynamic(
  () =>
    import("@/components/ContactMap/ContactMap").then((mod) => mod.ContactMap),
  {
    ssr: false,
    // holds the place of the map, so the footer does not jump
    loading: () => <div className={styles.place} />,
  },
);

export function DynamicContactMap() {
  return <DynamicMap />;
}
