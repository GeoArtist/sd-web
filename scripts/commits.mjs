// The types of commits, for the commit-msg hook (commit-msg.mjs) and for the version of the
// next release (release.mjs). A message is `type: text`, `type(scope): text`, and with `!`
// before the colon for a change as large as a redesign.

/** What a commit of the type does to the version: null leaves it as it is. */
export const TYPES = {
  feat: "minor",
  fix: "patch",
  perf: "patch",
  revert: "patch",
  // a post is content: it goes live with a plain push
  blog: null,
  docs: null,
  style: null,
  refactor: null,
  test: null,
  build: null,
  chore: null,
  release: null,
};

const MESSAGE = new RegExp(
  `^(?<type>${Object.keys(TYPES).join("|")})(\\([\\w./-]+\\))?(?<large>!)?: \\S`,
);

// written by git itself
const OF_GIT = /^(Merge |Revert "|fixup! |squash! |amend! )/;

/** The first line that is not empty and not a comment of git. */
const subjectOf = (message) =>
  message.split(/\r?\n/).find((line) => line.trim() && !line.startsWith("#")) ??
  "";

/** @param {string} message */
export function isAllowed(message) {
  const subject = subjectOf(message);
  return MESSAGE.test(subject) || OF_GIT.test(subject);
}

/**
 * The part of the version that the commits raise together: the largest one.
 * @param {string[]} messages
 * @returns {"major" | "minor" | "patch" | null}
 */
export function levelOf(messages) {
  const levels = messages.map((message) => {
    const subject = subjectOf(message);
    const { type, large } = MESSAGE.exec(subject)?.groups ?? {};
    if (large || /^BREAKING CHANGE: /m.test(message)) return "major";
    if (subject.startsWith('Revert "')) return "patch";
    return type ? TYPES[type] : null;
  });
  return ["major", "minor", "patch"].find((l) => levels.includes(l)) ?? null;
}
