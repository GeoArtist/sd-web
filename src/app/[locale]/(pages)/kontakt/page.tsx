import { ContactView } from "@/views/ContactView/ContactView";
import { pageMetadata } from "@/constants/metatags";
import { Metadata } from "next/types";

export const metadata: Metadata = pageMetadata("kontakt");

export default function KontaktPage() {
  return <ContactView />;
}
