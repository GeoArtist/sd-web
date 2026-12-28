import type { Localized } from "@/types/localized";

type Stage = {
  /** Part of the names of the pictures. */
  id: string;
  title: Localized;
  text: Localized;
  hint?: Localized;
};

/** The four stages of the work with data, shown on the terrain. */
export const stages: Stage[] = [
  {
    id: "pozyskanie",
    title: { pl: "Pozyskanie", en: "Acquisition" },
    text: {
      pl: "Pomiary satelitarne (GNSS) w terenie, zdjęcia z drona i dane z zasobów publicznych.",
      en: "Satellite (GNSS) measurements in the field, drone photos and data from public resources.",
    },
  },
  {
    id: "przetwarzanie",
    title: { pl: "Przetwarzanie", en: "Processing" },
    text: {
      pl: "Porządkujemy, ujednolicamy i łączymy dane z wielu źródeł.",
      en: "We clean, unify and combine data from many sources.",
    },
  },
  {
    id: "analiza",
    title: { pl: "Analiza", en: "Analysis" },
    text: {
      pl: "Analizy przestrzenne, które odpowiadają na konkretne pytania. Na przykład: którędy spłynie woda?",
      en: "Spatial analysis that answers specific questions. For example: which way will the water run?",
    },
    /** Only where there is a model, not a picture of it. */
    hint: { pl: "Wskaż punkt na modelu.", en: "Pick a point on the model." },
  },
  {
    id: "wizualizacja",
    title: { pl: "Wizualizacja", en: "Visualization" },
    text: {
      pl: "Mapy, dashboardy i geoportale czytelne dla odbiorcy.",
      en: "Maps, dashboards and geoportals that are clear to the reader.",
    },
  },
];
