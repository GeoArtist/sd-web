import { getLocale, getTranslations } from "next-intl/server";
import { getAllPostsMeta } from "@/utils/blog";
import { HomeAiGis } from "@/components/HomeAiGis/HomeAiGis";
import { HOME_POSTS, HomeBlog } from "@/components/HomeBlog/HomeBlog";
import { HomeHero } from "@/components/HomeHero/HomeHero";
import { HomeOffer } from "@/components/HomeOffer/HomeOffer";
import { HomeFeatures } from "@/components/HomeFeatures/HomeFeatures";
import { HomeTerrain } from "@/components/HomeTerrain/HomeTerrain";
import { HomeTech } from "@/components/HomeTech/HomeTech";
import { ContactCta } from "@/components/ContactCta/ContactCta";

export async function MainView() {
  const posts = await getAllPostsMeta(await getLocale());

  const t = await getTranslations("home");

  return (
    <>
      <HomeHero />
      <HomeTerrain />
      <HomeOffer />
      <HomeAiGis />
      <HomeFeatures />
      <HomeBlog posts={posts.slice(0, HOME_POSTS)} />
      <HomeTech />
      <ContactCta title={t("contact")} />
    </>
  );
}
