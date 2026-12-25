import { ContactContent } from "@/components/ContactContent/ContactContent";
import { DynamicContactMap } from "@/components/ContactMap/DynamicContactMap";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import { PageSection } from "@/components/PageSection/PageSection";

export function ContactView() {
  return (
    <>
      <PageHeader title="Kontakt" art="kontakt" />
      <PageSection pattern="diamonds" width="compact">
        <ContactContent />
      </PageSection>
      <DynamicContactMap />
    </>
  );
}
