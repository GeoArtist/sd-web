import { describe, expect, it } from "vite-plus/test";
import { isAllowed, levelOf } from "../../scripts/commits.mjs";

describe("isAllowed", () => {
  it.each([
    "feat: a",
    "blog: new-post",
    "fix(map): a",
    "feat!: redesign",
    "release: v2.1.0",
    'Revert "feat: a"',
    "Merge branch 'x'",
    "\n# a comment of git\nfix: a\n\nbody",
  ])("lets %j through", (message) => {
    expect(isAllowed(message)).toBe(true);
  });

  it.each(["update version", "Feat: a", "feat:a", "feat: ", "other: a", ""])(
    "stops %j",
    (message) => {
      expect(isAllowed(message)).toBe(false);
    },
  );
});

describe("levelOf", () => {
  it("takes the largest change", () => {
    expect(levelOf(["fix: a", "feat: b", "docs: c"])).toBe("minor");
    expect(levelOf(["docs: a", "fix: b"])).toBe("patch");
    expect(levelOf(["feat: a", "feat!: b"])).toBe("major");
    expect(levelOf(["fix: a\n\nBREAKING CHANGE: b"])).toBe("major");
  });

  it("leaves the version for posts and work inside the repository", () => {
    expect(levelOf(["blog: a", "docs: b", "chore: c", "test: d"])).toBeNull();
    expect(levelOf([])).toBeNull();
  });

  it("passes over old messages without a type", () => {
    expect(levelOf(["update version", "fix: a"])).toBe("patch");
  });
});
