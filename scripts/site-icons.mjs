// Draws the icons of the site from the feather of the logo: `npm run brand:icons`.
//   src/app/icon.svg        the tab of the browser
//   src/app/favicon.ico     16, 32 and 48 px: older browsers and search engines
//   src/app/apple-icon.png  180 px: the home screen of a phone
// Next.js adds their <link> tags by the names of the files. The colours are those of the
// logo, copied by value from theme.scss, as in brand-assets.mjs.
import fs from "node:fs";
import sharp from "sharp";

const CYAN = "#3fe1ff",
  PINK = "#feabfd",
  BG = "#050b18";
const app = "src/app";

// The feather lies in the middle of a file with wide empty margins: this part of it.
const FEATHER_BOX = "98 92 322 322";
const file = fs.readFileSync("public/icons/feather.svg", "utf8");
const feather = file
  .slice(file.indexOf("<g "), file.lastIndexOf("</g>") + 4)
  .replace(/fill="#[0-9a-f]+"/i, 'fill="#fff"')
  .replace(/\s+/g, " ");

// margin: space around the feather, radius: of the corners, both in % of the side
const icon = ({ margin, radius }) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g"><stop offset=".12" stop-color="${CYAN}"/><stop offset=".88" stop-color="${PINK}"/></linearGradient><mask id="m"><svg x="${margin}" y="${margin}" width="${100 - 2 * margin}" height="${100 - 2 * margin}" viewBox="${FEATHER_BOX}">${feather}</svg></mask></defs><rect width="100" height="100" rx="${radius}" fill="${BG}"/><rect width="100" height="100" fill="url(#g)" mask="url(#m)"/></svg>\n`;

const png = (svg, side) =>
  sharp(Buffer.from(svg), { density: Math.max(72, side * 1.5) })
    .resize(side, side)
    .png()
    .toBuffer();

// An .ico file: a header, one entry of 16 bytes for each picture, then the PNG files.
function ico(pictures) {
  const head = Buffer.alloc(6 + 16 * pictures.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(pictures.length, 4);
  let offset = head.length;
  pictures.forEach(({ side, data }, index) => {
    const at = 6 + 16 * index;
    head.writeUInt8(side, at);
    head.writeUInt8(side, at + 1);
    head.writeUInt16LE(1, at + 4);
    head.writeUInt16LE(32, at + 6);
    head.writeUInt32LE(data.length, at + 8);
    head.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([head, ...pictures.map(({ data }) => data)]);
}

const tab = icon({ margin: 5, radius: 20 });
fs.writeFileSync(`${app}/icon.svg`, tab);
fs.writeFileSync(
  `${app}/favicon.ico`,
  ico(
    await Promise.all(
      [16, 32, 48].map(async (side) => ({ side, data: await png(tab, side) })),
    ),
  ),
);
// a phone rounds the corners itself and shows transparent ones in black
fs.writeFileSync(
  `${app}/apple-icon.png`,
  await sharp(await png(icon({ margin: 14, radius: 0 }), 180))
    .removeAlpha()
    .png()
    .toBuffer(),
);
