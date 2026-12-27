type Stage = { id: string; title: string; text: string; hint?: string };

/** The four stages of the work with data, shown on the terrain. */
export const stages: Stage[] = [
  {
    id: "pozyskanie",
    title: "Pozyskanie",
    text: "Pomiary satelitarne (GNSS) w terenie, zdjęcia z drona i dane z zasobów publicznych.",
  },
  {
    id: "przetwarzanie",
    title: "Przetwarzanie",
    text: "Porządkujemy, ujednolicamy i łączymy dane z wielu źródeł.",
  },
  {
    id: "analiza",
    title: "Analiza",
    text: "Analizy przestrzenne, które odpowiadają na konkretne pytania. Na przykład: którędy spłynie woda?",
    /** Only where there is a model, not a picture of it. */
    hint: "Wskaż punkt na modelu.",
  },
  {
    id: "wizualizacja",
    title: "Wizualizacja",
    text: "Mapy, dashboardy i geoportale czytelne dla odbiorcy.",
  },
];
