import { expect, test } from "vite-plus/test";
import {
  technologies,
  technologiesMixed,
  technologyGroups,
} from "./technologies";

test("every tool is listed once: its name is the key of its tile", () => {
  const names = technologies.map(({ name }) => name);
  expect(new Set(names).size).toBe(names.length);
});

test("the strip holds the same tools and starts with one of each group", () => {
  expect(new Set(technologiesMixed)).toEqual(new Set(technologies));
  expect(technologiesMixed).toHaveLength(technologies.length);
  expect(technologiesMixed.slice(0, technologyGroups.length)).toEqual(
    technologyGroups.map(({ items }) => items[0]),
  );
});
