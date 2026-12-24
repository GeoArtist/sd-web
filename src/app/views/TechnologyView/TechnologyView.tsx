import { PageHeader } from "@/components/PageHeader/PageHeader";
import { PageSection } from "@/components/PageSection/PageSection";
import { TechnologyDescription } from "@/components/TechnologyDescription/TechnologyDescription";

export function TechnologyView() {
  return (
    <>
      <PageHeader title="TECHNOLOGIE" />
      <PageSection pattern="grid" tone="raised" width="broad">
        <TechnologyDescription />
      </PageSection>
    </>
  );
}
