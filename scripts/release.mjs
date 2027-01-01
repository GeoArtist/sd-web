// Releases what is on `main`: counts the version from the commits since the last tag,
// commits it with `npm version`, and pushes the branch with the new tag.
//   npm run release                 the version follows from the commits
//   npm run release -- --dry-run    only says what it would do
//   npm run release:major           (or :minor, :patch) the version is chosen by hand
import { execFileSync, execSync } from "node:child_process";
import { levelOf } from "./commits.mjs";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const stop = (reason) => {
  console.error(`❌ ${reason}`);
  process.exit(1);
};

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const chosen = args.find((arg) => !arg.startsWith("--"));
if (chosen && !["major", "minor", "patch"].includes(chosen))
  stop(`"${chosen}" is not major, minor or patch.`);

if (git("branch", "--show-current") !== "main")
  stop("A release is made on main.");
git("fetch", "--quiet", "origin", "main");
if (git("rev-list", "--count", "HEAD..origin/main") !== "0")
  stop("origin/main has commits that are not here: pull them first.");

const last = git("describe", "--tags", "--abbrev=0", "--match", "v[0-9]*");
const messages = git("log", "--no-merges", "--format=%B%x00", `${last}..HEAD`)
  .split("\0")
  .map((message) => message.trim())
  .filter(Boolean);
console.log(`Since ${last}:`);
for (const message of messages) console.log(`  ${message.split("\n")[0]}`);

const level = chosen ?? levelOf(messages);
if (!level) {
  console.log(
    "No commit here raises the version. To put them on the site: git push origin main",
  );
  process.exit(0);
}
console.log(`→ ${level}${chosen ? " (chosen by hand)" : ""}`);
if (dryRun) process.exit(0);

execSync(`npm version ${level} -m "release: v%s"`, { stdio: "inherit" });
const tag = git("describe", "--tags", "--exact-match");
// only the new tag: --follow-tags would send every older one that is not there yet
execFileSync("git", ["push", "--atomic", "origin", "main", tag], {
  stdio: "inherit",
});
