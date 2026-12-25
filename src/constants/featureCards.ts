import clock from "@/public/icons/featureCards/clock.svg";
import hand from "@/public/icons/featureCards/hand.svg";
import experience from "@/public/icons/featureCards/experience.svg";
import agile from "@/public/icons/featureCards/agile.svg";
import software from "@/public/icons/featureCards/software.svg";
import { FeatureCard } from "@/types/featureCard";

export const featureCards: FeatureCard[] = [
  {
    title: "Szybka realizacja",
    icon: clock,
    description: "Podajemy realne terminy i ich dotrzymujemy.",
  },
  {
    title: "Wieloletnie doświadczenie",
    icon: experience,
    description:
      "Od wielu lat pracujemy w geodezji, geoinformatyce i programowaniu.",
  },
  {
    title: "Rzetelność",
    icon: hand,
    description:
      "Pracujemy zgodnie z przepisami i standardami technicznymi, a wyniki kontrolujemy.",
  },
  {
    title: "Elastyczność",
    icon: agile,
    description: "Zakres prac i formę wyniku dopasowujemy do potrzeb klienta.",
  },
  {
    title: "Nowoczesne technologie",
    icon: software,
    description:
      "Łączymy pomiary satelitarne, drony, własne oprogramowanie i narzędzia AI.",
  },
];
