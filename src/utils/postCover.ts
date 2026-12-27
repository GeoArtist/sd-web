import path from "path";
import sharp from "sharp";

const PUBLIC_DIR = path.join(process.cwd(), "public");

/** Mean difference of brightness (0..255) under which two pictures are the same one. */
const SAME_PICTURE = 4;
const SIDE = 16;

const brightness = (src: string) =>
  sharp(path.join(PUBLIC_DIR, src))
    .resize(SIDE, SIDE, { fit: "fill" })
    .greyscale()
    .raw()
    .toBuffer();

/** Whether two pictures show the same thing, also when their size or quality differs. */
export async function isSamePicture(a: string, b: string): Promise<boolean> {
  const [first, second] = await Promise.all([brightness(a), brightness(b)]);
  const difference = first.reduce(
    (sum, value, index) => sum + Math.abs(value - second[index]),
    0,
  );
  return difference / first.length < SAME_PICTURE;
}

const RULE = /(?:-{3,}|_{3,}|\*{3,})[ \t]*/.source;
const RULE_AT_END = new RegExp(`(?:^|\\n)${RULE}\\s*$`);
const RULE_AT_START = new RegExp(`^\\s*?\\n\\s*${RULE}(?=\\r?\\n|$)`);

/** The text without its lead picture; of two rules around the picture one stays. */
export function withoutPicture(content: string, markdown: string): string {
  const start = content.indexOf(markdown);
  if (start < 0) return content;
  const before = content.slice(0, start);
  const after = content.slice(start + markdown.length);
  return (
    before +
    (RULE_AT_END.test(before) ? after.replace(RULE_AT_START, "") : after)
  );
}

type LeadPicture = { src: string; alt: string; markdown: string };

/** The picture a post opens with: the first one, above its first section. */
export function leadPicture(content: string): LeadPicture | undefined {
  const opening = content.split(/^###\s/m)[0];
  const match = /!\[([^\]]*)\]\((\/[^)\s]+)[^)]*\)/.exec(opening);
  return match
    ? { markdown: match[0], alt: match[1], src: match[2] }
    : undefined;
}
