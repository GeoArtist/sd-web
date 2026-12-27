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

type LeadPicture = { src: string; alt: string; markdown: string };

/** The picture a post opens with: the first one, above its first section. */
export function leadPicture(content: string): LeadPicture | undefined {
  const opening = content.split(/^###\s/m)[0];
  const match = /!\[([^\]]*)\]\((\/[^)\s]+)[^)]*\)/.exec(opening);
  return match
    ? { markdown: match[0], alt: match[1], src: match[2] }
    : undefined;
}
