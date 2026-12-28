import type { Localized } from "@/types/localized";
import type { StaticImageData } from "next/image";

export type FeatureCard = {
  title: Localized;
  /** An imported SVG: used as a mask, so only its shape counts. */
  icon: StaticImageData;
  description: Localized;
};
