import { serializeJsonLd } from "@/utils/jsonLd";

/** schema.org structured data of a page, as an inert JSON script. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
