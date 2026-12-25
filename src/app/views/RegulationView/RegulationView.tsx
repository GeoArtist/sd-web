import { GlassCard } from "@/components/GlassCard/GlassCard";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import { PageSection } from "@/components/PageSection/PageSection";
import { Prose } from "@/components/Prose/Prose";

import styles from "./RegulationView.module.scss";

type RegulationViewProps = {
  title: string;
  html: string;
};

export function RegulationView({ title, html }: RegulationViewProps) {
  return (
    <>
      <PageHeader title={title} long />
      <PageSection pattern="lines" width="text">
        <GlassCard
          as="article"
          light={false}
          solid
          className={styles.regulation}
        >
          <Prose html={html} />
        </GlassCard>
      </PageSection>
    </>
  );
}
