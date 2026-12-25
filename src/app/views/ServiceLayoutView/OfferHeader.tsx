"use client";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import { useCurrentPath } from "@/contexts/CurrentPathContext";

/** Picture of the header for each category of the offer; geodesy is the default. */
const categoryArt = {
  gis: "oferta-gis",
  "analiza-danych": "oferta-analiza-danych",
  programowanie: "oferta-programowanie",
  "uslugi-ai": "oferta-uslugi-ai",
} as const;

/** Header of the offer pages: its picture follows the category that is open. */
export function OfferHeader() {
  const category = useCurrentPath().split("/")[2] as keyof typeof categoryArt;
  return <PageHeader title="OFERTA" art={categoryArt[category] ?? "oferta"} />;
}
