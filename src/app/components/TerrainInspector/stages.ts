/** The four stages of the work with data, shown on the terrain of the hero. */
export const stages = [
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
    text: "Analizy przestrzenne, które odpowiadają na konkretne pytania. Na przykład: którędy spłynie woda? Wskaż punkt na modelu.",
  },
  {
    id: "wizualizacja",
    title: "Wizualizacja",
    text: "Mapy, dashboardy i geoportale czytelne dla odbiorcy.",
  },
] as const;
