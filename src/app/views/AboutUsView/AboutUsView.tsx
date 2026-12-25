import { AboutUsDescription } from "@/components/AboutUsDescription/AboutUsDescription";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import { PageSection } from "@/components/PageSection/PageSection";

export function AboutUsView() {
  return (
    <>
      <PageHeader
        title="GEODEZJA | GIS | GEOINFORMATYKA | PROGRAMOWANIE"
        art="o-nas"
        long
      />
      <PageSection pattern="crosses">
        <AboutUsDescription />
      </PageSection>
    </>
  );
}
