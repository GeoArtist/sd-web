import { TechnologyView } from "@/views/TechnologyView/TechnologyView";

import { pageMetadata } from "@/constants/metatags";
import { Metadata } from "next/types";

export const metadata: Metadata = pageMetadata("technologie");

export default function TechnologyPage() {
  return <TechnologyView />;
}
