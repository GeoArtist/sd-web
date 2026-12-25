import { AboutUsView } from "@/views/AboutUsView/AboutUsView";
import { pageMetadata } from "@/constants/metatags";
import { Metadata } from "next/types";

export const metadata: Metadata = pageMetadata("o-nas");

export default function AboutUs() {
  return <AboutUsView />;
}
