import { TopLink } from "@/components/TopLink/TopLink";
import { offerTiles } from "@/constants/homeOfferTiles";
import { MaskIcon } from "@/components/MaskIcon/MaskIcon";
import { GlassCard } from "@/components/GlassCard/GlassCard";

import styles from "./HomeOffer.module.scss";

export function HomeOffer() {
  return (
    <section id="oferta" className={styles.offer} aria-labelledby="home-offer">
      <div className={styles.offer__inner}>
        <h2 id="home-offer" className={styles.offer__heading}>
          Czym się zajmujemy
        </h2>
        <ul className={styles.offer__grid}>
          {offerTiles.map((tile, index) => (
            <li
              key={tile.title}
              className={styles.offer__item}
              style={{ "--i": index } as React.CSSProperties}
            >
              <GlassCard as="article" className={styles.tile}>
                <MaskIcon icon={tile.icon} className={styles.tile__icon} />
                <h3 className={styles.tile__title}>
                  <TopLink href={tile.href} className={styles.tile__link}>
                    {tile.title}
                  </TopLink>
                </h3>
                <p className={styles.tile__text}>{tile.text}</p>
              </GlassCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
