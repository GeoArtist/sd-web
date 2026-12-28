import { useTranslations } from "next-intl";
import { TerrainInspector } from "@/components/TerrainInspector/TerrainInspector";

import styles from "./HomeTerrain.module.scss";

/** The four stages of the work with data, on a terrain that can be turned and asked. */
export function HomeTerrain() {
  const t = useTranslations("home");

  return (
    <section className={styles.terrain} aria-labelledby="home-terrain">
      <div className={styles.terrain__inner}>
        <h2 id="home-terrain" className={styles.terrain__heading}>
          {t("terrain")}
        </h2>
        <TerrainInspector />
      </div>
    </section>
  );
}
