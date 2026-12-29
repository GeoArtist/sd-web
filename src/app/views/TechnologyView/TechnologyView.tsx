import { useLocale } from "next-intl";
import { PageSection } from "@/components/PageSection/PageSection";
import {
  TechnologyGrid,
  type ToolGroup,
} from "@/components/TechnologyGrid/TechnologyGrid";
import { technologyGroups } from "@/constants/technologies";
import type { Locale } from "@/i18n/routing";
import { inLocale } from "@/types/localized";

// The groups in their own order, the tools of each by name.
// one language and no blurred previews: all of it travels to the browser
const groupsIn = (locale: Locale): ToolGroup[] =>
  technologyGroups.map(({ id, title, text, items }) => ({
    id,
    title: title[locale],
    text: text[locale],
    items: items
      .map((item) => ({
        name: inLocale(item.name, locale),
        text: item.text[locale],
        href: inLocale(item.href, locale),
        logo: item.logo.src,
      }))
      .sort((a, b) => a.name.localeCompare(b.name, locale)),
  }));

export function TechnologyView() {
  const groups = groupsIn(useLocale());
  return (
    <PageSection pattern="grid" tone="raised">
      <TechnologyGrid groups={groups} />
    </PageSection>
  );
}
