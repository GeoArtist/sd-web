import { getLocale } from "next-intl/server";
import { RegulationView } from "@/views/RegulationView/RegulationView";
import { pageMetadata } from "@/constants/metatags";
import { regulations } from "@/constants/regulations";

import { getSelectedContentHTML } from "@/utils/markdownParser";
import { Metadata } from "next/types";
import { notFound } from "next/navigation";

// Only the listed documents exist; any other address is a 404
export const dynamicParams = false;

export async function generateStaticParams() {
  return regulations.map((reg) => ({ regulation: reg.path }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ regulation: string }>;
}): Promise<Metadata> {
  const regulation = (await params).regulation;

  if (!regulations.some((item) => item.path === regulation)) notFound();
  return pageMetadata(regulation, await getLocale());
}

export default async function RegulationsPage(
  props: PageProps<"/[locale]/regulaminy/[regulation]">,
) {
  const path = (await props.params).regulation;
  const regulation = regulations.find((reg) => reg.path === path);
  if (!regulation) notFound();

  const html = await getSelectedContentHTML(
    regulation.mdFileName,
    "regulations",
    await getLocale(),
  );
  // the document opens with its title, which the header of the page already shows
  return <RegulationView html={html.replace(/<h1>[\s\S]*?<\/h1>/, "")} />;
}
