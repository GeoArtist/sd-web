import { AboutUsDescription } from "@/components/AboutUsDescription/AboutUsDescription";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import { PageSection } from "@/components/PageSection/PageSection";

export function AboutUsView() {
  return (
    <>
      <PageHeader
        title="O nas"
        tagline="Geodezja | GIS | Geoinformatyka | Programowanie | AI"
        art="o-nas"
      />
      <PageSection pattern="crosses">
        <AboutUsDescription />
      </PageSection>
    </>
  );
}
