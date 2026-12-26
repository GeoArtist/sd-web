import {
  imgsTechAi,
  imgsTechData,
  imgsTechDb,
  imgsTechGeo,
  imgsTechTech,
  imgsTechWeb,
} from "@/constants/InfiniteScrollImgs";
import { ButtonLink } from "@/components/Button/Button";
import { GlassCard } from "@/components/GlassCard/GlassCard";
import { LogoMarquee } from "@/components/LogoMarquee/LogoMarquee";

import styles from "./TechnologyDescription.module.scss";

const groups = [
  {
    id: "ai",
    title: "AI",
    text: "Modele językowe i narzędzia do pracy z nimi: w chmurze i uruchamiane lokalnie.",
    logos: imgsTechAi,
  },
  {
    id: "narzedzia",
    title: "Narzędzia",
    text: "Kontrola wersji, edytor kodu, zarządzanie zadaniami i środowisko pracy.",
    logos: imgsTechTech,
  },
  {
    id: "strony-aplikacje-mapy",
    title: "Strony, aplikacje i mapy",
    text: "Strony i aplikacje webowe, dashboardy oraz mapy interaktywne.",
    logos: imgsTechWeb,
  },
  {
    id: "analiza-danych",
    title: "Analiza i przetwarzanie danych",
    text: "Przetwarzanie danych przestrzennych i tabelarycznych, uczenie maszynowe.",
    logos: imgsTechData,
  },
  {
    id: "bazy-danych",
    title: "Bazy danych",
    text: "Bazy relacyjne i przestrzenne, bazy szeregów czasowych oraz bazy nierelacyjne.",
    logos: imgsTechDb,
  },
  {
    id: "geodezja",
    title: "Geodezja",
    text: "Oprogramowanie do map numerycznych i opracowań geodezyjnych, CAD i GIS.",
    logos: imgsTechGeo,
  },
];

export function TechnologyDescription() {
  return (
    <>
      <div className={styles.intro}>
        <p className={styles.intro__lead}>
          Narzędzia dobieramy do konkretnego zadania.
        </p>
        <p className={styles.intro__text}>
          Poniżej przedstawiamy przykłady tych, z których korzystamy
          najczęściej, pogrupowane według zastosowania.
        </p>
        <nav aria-label="Grupy technologii">
          <ul className={styles.intro__groups}>
            {groups.map(({ id, title }) => (
              <li key={id}>
                <ButtonLink href={`#${id}`} size="sm">
                  {title}
                </ButtonLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <ul className={styles.groups}>
        {groups.map(({ id, title, text, logos }, index) => (
          <GlassCard as="li" key={id} id={id} className={styles.group}>
            <h2 className={styles.group__title}>{title}</h2>
            <p className={styles.group__text}>{text}</p>
            <LogoMarquee logos={logos} reverse={index % 2 === 1} />
          </GlassCard>
        ))}
      </ul>
    </>
  );
}
