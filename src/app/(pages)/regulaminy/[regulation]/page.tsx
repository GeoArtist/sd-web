import { RegulationView } from "@/views/RegulationView/RegulationView";
import { pagesMetadata } from "@/constants/metatags";
import { regulations } from "@/constants/regulations";

import { getSelectedContentHTML } from "@/utils/markdownParser";
import { Metadata } from "next/types";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return regulations.map((reg) => ({ regulation: reg.path }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ regulation: string }>;
}): Promise<Metadata> {
  const regulation = (await params).regulation;

  return pagesMetadata[regulation];
}

/** The document opens with its title (`<h1>`): the page header shows it, the text follows. */
function splitTitle(html: string, fallback: string) {
  const heading = /<h1>([\s\S]*?)<\/h1>/.exec(html);
  if (!heading) return { title: fallback, body: html };
  return { title: heading[1], body: html.replace(heading[0], "") };
}

export default async function RegulationsPage(
  props: PageProps<"/regulaminy/[regulation]">,
) {
  const path = (await props.params).regulation;
  const regulation = regulations.find((reg) => reg.path === path);
  if (!regulation) notFound();

  const html = await getSelectedContentHTML(
    regulation.mdFileName,
    "regulations",
  );
  const { title, body } = splitTitle(html, regulation.navName);

  return <RegulationView title={title} md_contentHTML={body} />;
}
