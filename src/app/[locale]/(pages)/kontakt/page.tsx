import { getLocale } from "next-intl/server";
import { ContactView } from "@/views/ContactView/ContactView";
import { pageMetadata } from "@/constants/metatags";
import { Metadata } from "next/types";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("kontakt", await getLocale());
}

export default function KontaktPage() {
  return <ContactView />;
}
