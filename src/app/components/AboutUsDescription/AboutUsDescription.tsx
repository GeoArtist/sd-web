import Image from "next/image";
import aboutUs from "@/public/images/about-us-v3-min.jpg";
import { getSelectedContentHTML } from "@/utils/markdownParser";
import { CertificatesImage } from "@/components/CertificatesImages/CertificatesImage";
import { GlassCard } from "@/components/GlassCard/GlassCard";
import { ImageZoom } from "@/components/ImageZoom/ImageZoom";
import { Prose } from "@/components/Prose/Prose";

import styles from "./AboutUsDescription.module.scss";

export async function AboutUsDescription() {
  const [aboutCompany, aboutCertificates, aboutWork] = await Promise.all([
    getSelectedContentHTML("aboutUsP1", "aboutUs"),
    getSelectedContentHTML("aboutUsCertificates", "aboutUs"),
    getSelectedContentHTML("aboutUsP2", "aboutUs"),
  ]);

  return (
    <div className={styles.about}>
      {/* as tall as the card beside it: the photo travels down this column */}
      <div className={styles.about__media}>
        <div className={styles.about__frame}>
          <ImageZoom
            src={aboutUs}
            alt="świecące pióro nad modelem terenu z warstwic, w tle tachimetr i monitor"
            width={aboutUs.width}
            height={aboutUs.height}
          >
            <Image
              src={aboutUs}
              alt="świecące pióro nad modelem terenu z warstwic, w tle tachimetr i monitor"
              className={styles.about__image}
              sizes="(max-width: 60rem) 100vw, 620px"
              placeholder="blur"
            />
          </ImageZoom>
        </div>
      </div>
      <GlassCard className={styles.about__card}>
        <Prose html={aboutCompany} />
      </GlassCard>
      <div className={styles.about__certificates}>
        <CertificatesImage />
        <Prose html={aboutCertificates} />
      </div>
      <GlassCard className={`${styles.about__card} ${styles.about__work}`}>
        <Prose html={aboutWork} />
      </GlassCard>
    </div>
  );
}
