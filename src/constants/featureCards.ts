import clock from "@/public/icons/featureCards/clock.svg";
import hand from "@/public/icons/featureCards/hand.svg";
import experience from "@/public/icons/featureCards/experience.svg";
import agile from "@/public/icons/featureCards/agile.svg";
import software from "@/public/icons/featureCards/software.svg";
import { FeatureCard } from "@/types/featureCard";

export const featureCards: FeatureCard[] = [
  {
    title: { pl: "Szybka realizacja", en: "Fast delivery" },
    icon: clock,
    description: {
      pl: "Podajemy realne terminy i ich dotrzymujemy.",
      en: "We give realistic deadlines and keep them.",
    },
  },
  {
    title: { pl: "Wieloletnie doświadczenie", en: "Years of experience" },
    icon: experience,
    description: {
      pl: "Od wielu lat pracujemy w geodezji, geoinformatyce i programowaniu.",
      en: "We have worked in surveying, geoinformatics and programming for many years.",
    },
  },
  {
    title: { pl: "Rzetelność", en: "Reliability" },
    icon: hand,
    description: {
      pl: "Pracujemy zgodnie z przepisami i standardami technicznymi, a wyniki kontrolujemy.",
      en: "We work in line with regulations and technical standards, and we check the results.",
    },
  },
  {
    title: { pl: "Elastyczność", en: "Flexibility" },
    icon: agile,
    description: {
      pl: "Zakres prac i formę wyniku dopasowujemy do potrzeb klienta.",
      en: "We adapt the scope of work and the form of the result to your needs.",
    },
  },
  {
    title: { pl: "Nowoczesne technologie", en: "Modern technologies" },
    icon: software,
    description: {
      pl: "Łączymy pomiary satelitarne, drony, własne oprogramowanie i narzędzia AI.",
      en: "We combine satellite surveying, drones, our own software and AI tools.",
    },
  },
];
