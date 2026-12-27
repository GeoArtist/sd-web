import { GlassCard } from "@/components/GlassCard/GlassCard";
import { PageSection } from "@/components/PageSection/PageSection";
import { Prose } from "@/components/Prose/Prose";

import styles from "./RegulationView.module.scss";

/** The text of a document; its title stands in the header of the page. */
export function RegulationView({ html }: { html: string }) {
  return (
    <PageSection pattern="lines" width="text">
      <GlassCard as="article" light={false} solid className={styles.regulation}>
        <Prose html={html} />
      </GlassCard>
    </PageSection>
  );
}
