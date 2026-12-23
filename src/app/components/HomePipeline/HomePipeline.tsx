import styles from "./HomePipeline.module.scss";

const steps = [
  {
    title: "Pozyskanie",
    text: "Pomiary GNSS w terenie, naloty dronem i dane z zasobów publicznych.",
  },
  {
    title: "Przetwarzanie",
    text: "Porządkujemy, harmonizujemy i łączymy dane z wielu źródeł.",
  },
  {
    title: "Analiza",
    text: "Analizy przestrzenne, które odpowiadają na konkretne pytania.",
  },
  {
    title: "Wizualizacja",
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
