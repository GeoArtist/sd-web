import { HomeHero } from "@/components/HomeHero/HomeHero";
import { HomePipeline } from "@/components/HomePipeline/HomePipeline";
import { HomeOffer } from "@/components/HomeOffer/HomeOffer";
import { HomeFeatures } from "@/components/HomeFeatures/HomeFeatures";
import { HomeTech } from "@/components/HomeTech/HomeTech";
import { ContactCta } from "@/components/ContactCta/ContactCta";

import styles from "./MainView.module.scss";

export function MainView() {
  return (
    <div className={styles.home}>
      <HomeHero />
      <HomePipeline />
      <HomeOffer />
      <HomeFeatures />
      <HomeTech />
      <ContactCta title="Zadzwoń do nas lub wyślij e-mail" />
    </div>
  );
}
