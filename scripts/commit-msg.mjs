// Run by .vite-hooks/commit-msg with the file of the message: refuses one without a type.
import fs from "node:fs";
import { isAllowed, TYPES } from "./commits.mjs";

const message = fs.readFileSync(process.argv[2], "utf8");
if (!isAllowed(message)) {
  const raising = (level) =>
    Object.keys(TYPES)
      .filter((type) => TYPES[type] === level)
      .join(", ");
  console.error(`❌ The message needs a type: "fix: what-was-wrong".
   new minor version: ${raising("minor")}
   new patch version: ${raising("patch")}
   version unchanged: ${raising(null)}
   a redesign (new major version): "feat!: ..."`);
  process.exit(1);
}
