import {
  imgsTechAi,
  imgsTechData,
  imgsTechDb,
  imgsTechGeo,
  imgsTechTech,
  imgsTechWeb,
} from "@/constants/InfiniteScrollImgs";
import { GlassCard } from "@/components/GlassCard/GlassCard";
import { LogoMarquee } from "@/components/LogoMarquee/LogoMarquee";

import styles from "./TechnologyDescription.module.scss";

const groups = [
  { title: "AI", logos: imgsTechAi },
  { title: "Narzędzia", logos: imgsTechTech },
  { title: "Wizualizacje", logos: imgsTechWeb },
  { title: "Analiza i Przetwarzanie Danych", logos: imgsTechData },
  { title: "Bazy Danych", logos: imgsTechDb },
  { title: "Geodezja", logos: imgsTechGeo },
];

export function TechnologyDescription() {
  return (
    <ul className={styles.groups}>
      {groups.map(({ title, logos }, index) => (
        <GlassCard as="li" key={title} className={styles.group}>
          <h2 className={styles.group__title}>{title}</h2>
          <LogoMarquee logos={logos} reverse={index % 2 === 1} />
        </GlassCard>
      ))}
    </ul>
  );
}
