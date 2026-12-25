import acquire from "@/public/icons/pipeline/acquire.svg";
import analyse from "@/public/icons/pipeline/analyse.svg";
import process from "@/public/icons/pipeline/process.svg";
import visualise from "@/public/icons/pipeline/visualise.svg";
import { MaskIcon } from "@/components/MaskIcon/MaskIcon";

import styles from "./HomePipeline.module.scss";

const steps = [
  {
    title: "Pozyskanie",
    icon: acquire,
    text: "Pomiary satelitarne (GNSS) w terenie, zdjęcia z drona i dane z zasobów publicznych.",
  },
  {
    title: "Przetwarzanie",
    icon: process,
    text: "Porządkujemy, ujednolicamy i łączymy dane z wielu źródeł.",
  },
  {
    title: "Analiza",
    icon: analyse,
    text: "Analizy przestrzenne, które odpowiadają na konkretne pytania.",
  },
  {
    title: "Wizualizacja",
    icon: visualise,
    text: "Mapy, dashboardy i geoportale czytelne dla odbiorcy.",
  },
];

export function HomePipeline() {
  return (
    <section className={styles.pipeline} aria-labelledby="home-pipeline">
      <div className={styles.pipeline__inner}>
        <h2 id="home-pipeline" className={styles.pipeline__heading}>
          Od pomiaru do gotowych odpowiedzi
        </h2>
        <ol className={styles.pipeline__steps}>
          {steps.map((step, index) => (
            <li
              key={step.title}
              className={styles.step}
              style={{ "--i": index } as React.CSSProperties}
            >
              <MaskIcon icon={step.icon} className={styles.step__icon} />
              <span className={styles.step__number} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className={styles.step__title}>{step.title}</h3>
              <p className={styles.step__text}>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
