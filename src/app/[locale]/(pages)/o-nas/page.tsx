import { getLocale } from "next-intl/server";
import { AboutUsView } from "@/views/AboutUsView/AboutUsView";
import { pageMetadata } from "@/constants/metatags";
import { Metadata } from "next/types";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("o-nas", await getLocale());
}

export default function AboutUs() {
  return <AboutUsView />;
}
