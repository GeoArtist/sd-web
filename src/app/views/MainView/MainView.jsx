import { HomeHero } from "@/components/HomeHero/HomeHero";
import { HomePipeline } from "@/components/HomePipeline/HomePipeline";
import { HomeOffer } from "@/components/HomeOffer/HomeOffer";
import { HomeFeatures } from "@/components/HomeFeatures/HomeFeatures";
import { HomeTech } from "@/components/HomeTech/HomeTech";
import { HomeContact } from "@/components/HomeContact/HomeContact";
import { archivo } from "../../fonts/fonts";

import styles from "./MainView.module.scss";

export function MainView() {
  return (
    // data-home: the top bar switches to its dark, scroll-aware look (TopBar.module.scss)
    <div className={`${styles.home} ${archivo.variable}`} data-home>
      <HomeHero />
      <HomePipeline />
      <HomeOffer />
      <HomeFeatures />
      <HomeTech />
      <HomeContact />
    </div>
  );
}
