import { getLocale } from "next-intl/server";
import { TechnologyView } from "@/views/TechnologyView/TechnologyView";

import { pageMetadata } from "@/constants/metatags";
import { Metadata } from "next/types";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("technologie", await getLocale());
}

export default function TechnologyPage() {
  return <TechnologyView />;
}
