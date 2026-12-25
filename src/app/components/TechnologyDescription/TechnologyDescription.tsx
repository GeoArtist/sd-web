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
  {
    title: "AI",
    text: "Modele językowe i narzędzia do pracy z nimi: w chmurze i uruchamiane lokalnie.",
    logos: imgsTechAi,
  },
  {
    title: "Narzędzia",
    text: "Kontrola wersji, edytor kodu, zarządzanie zadaniami i środowisko pracy.",
    logos: imgsTechTech,
  },
  {
    title: "Strony, aplikacje i mapy",
    text: "Strony i aplikacje webowe, dashboardy oraz mapy interaktywne.",
    logos: imgsTechWeb,
  },
  {
    title: "Analiza i przetwarzanie danych",
    text: "Przetwarzanie danych przestrzennych i tabelarycznych, uczenie maszynowe.",
    logos: imgsTechData,
  },
  {
    title: "Bazy danych",
    text: "Bazy relacyjne i przestrzenne, bazy szeregów czasowych oraz bazy nierelacyjne.",
    logos: imgsTechDb,
  },
  {
    title: "Geodezja",
    text: "Oprogramowanie do map numerycznych i opracowań geodezyjnych, CAD i GIS.",
    logos: imgsTechGeo,
  },
];

export function TechnologyDescription() {
  return (
    <>
      <p className={styles.intro}>
        Narzędzia dobieramy do konkretnego zadania. Poniżej przedstawiamy
        przykłady tych, z których korzystamy najczęściej, pogrupowane według
        zastosowania.
      </p>
      <ul className={styles.groups}>
        {groups.map(({ title, text, logos }, index) => (
          <GlassCard as="li" key={title} className={styles.group}>
            <h2 className={styles.group__title}>{title}</h2>
            <p className={styles.group__text}>{text}</p>
            <LogoMarquee logos={logos} reverse={index % 2 === 1} />
          </GlassCard>
        ))}
      </ul>
    </>
  );
}
