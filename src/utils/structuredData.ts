import { company } from "@/constants/company";
import { absoluteUrl, BASE_URL } from "@/constants/site";
import { socialLinks } from "@/constants/socialLinks";
import { localizePath } from "@/i18n/paths";
import type { Locale } from "@/i18n/routing";
import type { BlogPost, BlogPostMeta } from "@/types/blogPost";

// schema.org structured data. Plain objects, rendered by components/JsonLd.

const CONTEXT = "https://schema.org";
/** Identifier of the company node: other nodes point to it instead of repeating it. */
const ORGANIZATION_ID = `${BASE_URL}/#organization`;
const organizationRef = { "@id": ORGANIZATION_ID };

/** The company: shown on every page. */
export function organizationJsonLd() {
  const [latitude, longitude] = company.position;
  return {
    "@context": CONTEXT,
    "@type": "LocalBusiness",
    "@id": ORGANIZATION_ID,
    name: company.name,
    legalName: company.legalName,
    // one company, so one address in every language
    url: BASE_URL,
    logo: absoluteUrl(company.logoPath),
    image: absoluteUrl(company.logoPath),
    telephone: company.phone,
    email: company.email,
    vatID: company.nip,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.street,
      postalCode: company.postalCode,
      addressLocality: company.city,
      addressCountry: company.country,
    },
    geo: { "@type": "GeoCoordinates", latitude, longitude },
    sameAs: socialLinks.map((link) => link.url),
  };
}

type Crumb = { name: string; path: string };

/** The way from the home page to the page that is open. */
export function breadcrumbJsonLd(locale: Locale, crumbs: Crumb[]) {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(localizePath(crumb.path, locale)),
    })),
  };
}

type ServiceInput = {
  name: string;
  description?: string;
  /** Name of the category of the offer. */
  category: string;
  path: string;
  imagePath?: string;
};

/** One service of the offer. */
export function serviceJsonLd(locale: Locale, service: ServiceInput) {
  return {
    "@context": CONTEXT,
    "@type": "Service",
    name: service.name,
    description: service.description,
    serviceType: service.category,
    url: absoluteUrl(localizePath(service.path, locale)),
    image: service.imagePath ? absoluteUrl(service.imagePath) : undefined,
    provider: organizationRef,
    areaServed: {
      "@type": "Country",
      name: locale === "pl" ? "Polska" : "Poland",
    },
  };
}

/** A blog post. */
export function blogPostingJsonLd(
  post: BlogPostMeta & Pick<BlogPost, "cover">,
  locale: Locale,
) {
  const picture = post.cover ?? post.thumbnail;
  const url = absoluteUrl(localizePath(`/blog/${post.slug}`, locale));
  return {
    "@context": CONTEXT,
    "@type": "BlogPosting",
    // search engines take at most 110 characters
    headline:
      post.title.length > 110 ? (post.seoTitle ?? post.title) : post.title,
    description: post.summary || undefined,
    image: picture ? absoluteUrl(picture.src) : undefined,
    datePublished: post.addDate.toISOString(),
    dateModified: post.modifyDate.toISOString(),
    keywords: post.keywords.length ? post.keywords.join(", ") : undefined,
    inLanguage: locale === "pl" ? "pl-PL" : "en-GB",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    author: organizationRef,
    publisher: organizationRef,
  };
}
