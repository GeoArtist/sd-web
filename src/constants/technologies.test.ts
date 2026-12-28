import { expect, test } from "vite-plus/test";
import { locales } from "@/i18n/routing";
import { inLocale } from "@/types/localized";
import {
  technologies,
  technologiesMixed,
  technologyGroups,
} from "./technologies";

test.each(locales)(
  "every tool is listed once (%s): its name is a key",
  (locale) => {
    const names = technologies.map(({ name }) => inLocale(name, locale));
    expect(new Set(names).size).toBe(names.length);
  },
);

test("the strip holds the same tools and starts with one of each group", () => {
  expect(new Set(technologiesMixed)).toEqual(new Set(technologies));
  expect(technologiesMixed).toHaveLength(technologies.length);
  expect(technologiesMixed.slice(0, technologyGroups.length)).toEqual(
    technologyGroups.map(({ items }) => items[0]),
  );
});
