import { PageSection } from "@/components/PageSection/PageSection";
import { TechnologyGrid } from "@/components/TechnologyGrid/TechnologyGrid";

export function TechnologyView() {
  return (
    <PageSection pattern="grid" tone="raised">
      <TechnologyGrid />
    </PageSection>
  );
}
