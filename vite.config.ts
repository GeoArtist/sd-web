// Vite+ runs the formatter (`vp fmt`), the linter (`vp lint`), the unit tests (`vp test`) and the pre-commit
// checks (`vp staged`) here:
// the app itself is still built and served by Next.js.
import { fileURLToPath } from "node:url";
import { defineConfig, type UserConfig } from "vite-plus";

import oxfmtConfig from "./.oxfmtrc.json" with { type: "json" };
import oxlintConfig from "./.oxlintrc.json" with { type: "json" };

// The options live in the JSON files so that the VS Code Oxc extension (standalone oxfmt/oxlint) sees them too
const { $schema: _fmtSchema, ...fmt } = oxfmtConfig as NonNullable<
  UserConfig["fmt"]
> & { $schema?: string };
const { $schema: _lintSchema, ...lint } = oxlintConfig as NonNullable<
  UserConfig["lint"]
> & { $schema?: string };

// The path aliases of tsconfig.json, for the tests (the more specific ones first).
const fromRoot = (path: string) =>
  fileURLToPath(new URL(path, import.meta.url));
const alias = [
  { find: /^@\/public\//, replacement: fromRoot("./public/") },
  { find: /^@\/components\//, replacement: fromRoot("./src/app/components/") },
  { find: /^@\/views\//, replacement: fromRoot("./src/app/views/") },
  { find: /^@\//, replacement: fromRoot("./src/") },
];

export default defineConfig({
  resolve: { alias },
  // Unit tests of the plain functions (`vp test`): no browser, no Next.js runtime.
  test: {
    include: ["src/**/*.test.ts"],
    environment: "node",
    env: { NEXT_PUBLIC_BASE_URL: "https://example.test" },
    // `npm run test:coverage`: the plain modules; components and pages are
    // exercised by the end-to-end tests (`npm run e2e`), which this does not count
    coverage: {
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.test.ts"],
      reporter: ["text", "html"],
    },
  },
  // Check-only on the staged files (run by .vite-hooks/pre-commit): the hook never modifies files.
  staged: {
    "*.{js,mjs,cjs,jsx,ts,mts,tsx,json,md,yml,yaml,css,scss,html}":
      "vp fmt --check --no-error-on-unmatched-pattern",
    "*.{js,mjs,cjs,jsx,ts,mts,tsx}": "vp lint --deny-warnings",
  },
  fmt,
  lint,
});
