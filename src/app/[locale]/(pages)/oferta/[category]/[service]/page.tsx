import { getLocale, getTranslations } from "next-intl/server";
import { ViewTransition } from "react";
import { Metadata } from "next/types";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { ServiceDescription } from "@/components/ServiceDescription/ServiceDescription";
import { pageMetadata, withSocialImage } from "@/constants/metatags";
import { OfferCategories, offerServices } from "@/constants/offerCategories";
import { getOfferContent } from "@/utils/markdownParser";
import { breadcrumbJsonLd, serviceJsonLd } from "@/utils/structuredData";

// Only the services of the offer exist; any other address is a 404
export const dynamicParams = false;

function findOffer(category: string, service: string) {
  return offerServices.find(
    (offer) => offer.path === service && offer.category === category,
  );
}

export async function generateStaticParams() {
  return offerServices.map((service) => ({
    service: service.path,
    category: service.category,
  }));
}

export async function generateMetadata(
  props: PageProps<"/[locale]/oferta/[category]/[service]">,
): Promise<Metadata> {
  const { service, category } = await props.params;
  const offer = findOffer(category, service);
  if (!offer) notFound();
  const locale = await getLocale();
  const metadata = pageMetadata(`${category}/${service}`, locale);
  return offer.imgUrl
    ? withSocialImage(
        metadata,
        offer.imgUrl[locale],
        offer.imgAlt?.[locale] ?? "",
      )
    : metadata;
}

export default async function Offer(
  props: PageProps<"/[locale]/oferta/[category]/[service]">,
) {
  const { service, category } = await props.params;
  const offer = findOffer(category, service);
  const offerCategory = OfferCategories.find(
    (item) => item.path === `/oferta/${category}`,
  );
  if (!offer || !offerCategory) notFound();

  const locale = await getLocale();
  const t = await getTranslations();
  const content = await getOfferContent(
    offer.mdFileName,
    `offer/${offer.category}`,
    locale,
  );
  if (!content) notFound();

  const path = `${offerCategory.path}/${offer.path}`;
  const description =
    pageMetadata(`${offer.category}/${offer.path}`, locale).description ??
    undefined;

  const categoryName = t(`offerCategories.${offerCategory.slug}`);

  return (
    // The text of one service gives way to the next; the menu beside it stays.
    <ViewTransition key={path} enter="service" exit="service" default="none">
      <div>
        <ServiceDescription content={content} offer={offer} />
        <JsonLd
          data={serviceJsonLd(locale, {
            name: content.title,
            description,
            category: categoryName,
            path,
            imagePath: offer.imgUrl?.[locale].src,
          })}
        />
        <JsonLd
          data={breadcrumbJsonLd(locale, [
            { name: t("nav.home"), path: "/" },
            {
              name: t("service.crumb", { category: categoryName }),
              path: `${offerCategory.path}/${offerCategory.mainCategoryPage}`,
            },
            { name: content.title, path },
          ])}
        />
      </div>
    </ViewTransition>
  );
}
