import { ContactContent } from "@/components/ContactContent/ContactContent";
import { DynamicContactMap } from "@/components/ContactMap/DynamicContactMap";
import { PageSection } from "@/components/PageSection/PageSection";
import { Toasts } from "@/components/Toasts/Toasts";

export function ContactView() {
  return (
    <>
      <PageSection pattern="diamonds" width="compact">
        <ContactContent />
      </PageSection>
      <DynamicContactMap />
      <Toasts />
    </>
  );
}
