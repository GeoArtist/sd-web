"use client";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import type { CategorySlug } from "@/constants/offerNav";
import { useCurrentPath } from "@/contexts/CurrentPathContext";

type HeaderArt = NonNullable<React.ComponentProps<typeof PageHeader>["art"]>;

/** Picture of the header for each category of the offer; geodesy is the default. */
const categoryArt: Partial<Record<CategorySlug, HeaderArt>> = {
  gis: "oferta-gis",
  "analiza-danych": "oferta-analiza-danych",
  programowanie: "oferta-programowanie",
  "uslugi-ai": "oferta-uslugi-ai",
};

/**
 * Header of the offer pages: its picture follows the category that is open.
 * Plain text, not a heading: the heading of an offer page is the name of the service.
 */
export function OfferHeader() {
  const category = useCurrentPath().split("/")[2] as CategorySlug | undefined;
  return (
    <PageHeader
      title="Oferta"
      as="p"
      art={(category && categoryArt[category]) ?? "oferta"}
    />
  );
}
