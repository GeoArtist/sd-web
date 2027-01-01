// Renders the brand assets (logos, covers for social media, the link preview) into
// `brand/` as PNG + JPG, and puts lighter copies of the link previews into `public/logos/social_logo.png`
// (Polish) and `social_logo_en.png`.
//
// The pictures are drawn in headless Edge on a page of the running site, so they use
// its fonts, feather and backgrounds: start `npm run dev` first, then
//   npm run brand:assets            every asset
//   npm run brand:assets -- og      only the assets whose name contains "og"
//
// The logo, as on the site (see components/BrandName and components/Wordmark):
// - the name starts in cyan and ends in pink; the two meet in a gradient across
//   most of the name (its middle three quarters);
// - a feather beside the name is cyan, like the start of the name;
// - a feather above the name changes colour where the name does: cyan to the left of that
//   stretch, pink to the right.
// The pictures in brand/art were generated in Higgsfield (Nano Banana 3); the logo and every
// text are drawn here, never generated.
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import sharp from "sharp";
const outDir = "brand";
const only = process.argv[2];
const SITE = process.env.SITE_URL ?? "http://localhost:3000";
const edge = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
].find(fs.existsSync);
const ud = fs.mkdtempSync(path.join(os.tmpdir(), "edge-"));
const port = 9400 + Math.floor(Math.random() * 400);
const p = spawn(
  edge,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    `--user-data-dir=${ud}`,
    `--remote-debugging-port=${port}`,
    "--window-size=2400,1400",
    "about:blank",
  ],
  { stdio: "ignore" },
);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let tabs;
for (let i = 0; i < 40; i++) {
  try {
    tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    if (tabs.length) break;
  } catch {}
  await sleep(250);
}
const ws = new WebSocket(
  tabs.find((t) => t.type === "page").webSocketDebuggerUrl,
);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pend = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pend.has(m.id)) {
    pend.get(m.id)(m);
    pend.delete(m.id);
  }
};
const send = (method, params = {}) =>
  new Promise((r) => {
    const i = ++id;
    pend.set(i, r);
    ws.send(JSON.stringify({ id: i, method, params }));
  });
await send("Page.enable");
await send("Page.navigate", { url: SITE + "/regulaminy/polityka-cookies" });
await sleep(5000);

const CYAN = "#3fe1ff",
  PINK = "#feabfd",
  BG = "#050b18",
  TEXT = "#eaf3ff",
  MUTED = "#a3b6d2";
// the texts come from the messages of the site, so the pictures say the same as the pages
const texts = (locale) => {
  const { home, headers } = JSON.parse(
    fs.readFileSync(`src/messages/${locale}.json`, "utf8"),
  );
  return { ...home, services: headers.aboutTagline };
};
const pl = texts("pl"),
  en = texts("en");
// the pictures of brand/art are not served by the site: they go into the page as data
const art = (file) =>
  `url(data:image/webp;base64,${fs.readFileSync(`brand/art/${file}.webp`).toString("base64")})`;

// cyan at the start of the name, pink at its end, the change over the 76% between
const BLEND = `linear-gradient(to right in oklch, ${CYAN} 12%, ${PINK} 88%)`;
const FEATHER = "mask:url(/icons/feather.svg) center/contain no-repeat";
// the padding keeps the end of the last letter, which the negative letter spacing cuts off
const name = `<span style="background:${BLEND};background-clip:text;-webkit-background-clip:text;color:transparent;padding-right:.02em">SOFT-DATA</span>`;
// feather + name of letter height h (px) in a row, spaced as in Wordmark.module.scss:
// the negative margin takes away the empty margin of the feather file
const wordmark = (h) =>
  `<div class="wm" style="display:inline-flex;align-items:center;gap:.26em;font-size:${h}px"><span style="display:block;margin-left:-.38em;width:1.54em;height:1.54em;background:${CYAN};${FEATHER}"></span>${name}</div>`;
const full = "position:absolute;inset:0;";
const bgArt = `radial-gradient(110% 80% at 85% 0%, rgb(63 225 255 / .24), transparent 60%), radial-gradient(80% 70% at 0% 100%, rgb(254 171 253 / .10), transparent 60%), ${BG}`;
// the logos have a smaller light, in the upper left corner, away from the feather
const logoArt = `radial-gradient(55% 50% at 8% 0%, rgb(63 225 255 / .24), transparent 75%), ${BG}`;
const ground = (opacity = 0.5, light = bgArt) =>
  `<div style="${full}background:${light}"></div><div style="position:absolute;inset:-10% 0;background:url(/images/home/contours.svg) center/cover no-repeat;opacity:${opacity}"></div>`;
// The sign of the set: the quill of the feather touches a summit and the contour lines
// spread from that point. (x, y) is the point, "size" the side of the feather file, "spread"
// the width of the contour picture. The fractions say where the tip of the quill and the
// summit lie in their files.
const quill = ({ x, y, size, spread, fill }) =>
  `<div style="position:absolute;left:${x - spread * 0.317}px;top:${y - spread * 0.652}px;width:${spread}px;height:${spread}px;background:${art("warstwice")} center/100% 100%;mix-blend-mode:screen;mask:radial-gradient(closest-side, #000 70%, transparent)"></div><div style="position:absolute;left:${x - size * 0.229}px;top:${y - size * 0.804}px;filter:drop-shadow(0 0 ${size * 0.035}px rgb(63 225 255 / .4))"><span style="display:block;width:${size}px;height:${size}px;background:${fill};${FEATHER}"></span></div>`;
// The scene of the home page (components/HeroScene) at rest, w px wide
const plane = (file, style) =>
  `<img src="/images/home/hero-${file}.webp" style="position:absolute;height:auto;${style}">`;
const scene = (w) =>
  `<div style="position:relative;width:${w}px;height:${w * 0.94}px">${plane("satellite", "top:0;right:2%;width:36%;opacity:.85")}${plane("terrain", "bottom:2%;left:0;width:100%")}${plane("drone", "top:9%;left:15%;width:41%")}<div style="position:absolute;bottom:0;right:8%;width:39%;filter:drop-shadow(0 18px 24px rgb(0 0 0 / .6))"><div style="position:absolute;inset:6% 3%;border-radius:12px;background:rgb(5 11 24 / .75);clip-path:polygon(0 10%, 100% 0, 100% 100%, 0 88%)"></div>${plane("window", "position:relative;display:block;width:100%")}</div></div>`;
const line = (text, size, style = "") =>
  `<div class="disp" style="font-size:${size}px;color:${TEXT};line-height:1.1;white-space:nowrap;${style}">${text}</div>`;
const LIGHT = "font-weight:300;";
const services = (text, size, style = "") =>
  line(text, size, `font-weight:600;font-stretch:115%;color:${MUTED};${style}`);

// Open Graph image: the texts end above the satellite and the drone
const linkPreview = (t) => ({
  w: 1200,
  h: 630,
  html: `${ground(0.3)}<div style="position:absolute;left:0;top:58px;width:1200px;height:675px;background:${art("dolina")} center/100% 100%;mix-blend-mode:screen;mask:linear-gradient(transparent 25%, #000 45%)"></div><div style="${full}display:grid;align-content:start;justify-items:center;padding-top:30px">${wordmark(116)}${line(t.slogan, 50, LIGHT + "margin-top:2px")}${services(t.services, 25, "margin-top:18px")}</div>`,
});

const assets = {
  // logo on the dark background of the site
  "logo-poziome": {
    w: 1600,
    h: 520,
    html: `${ground(0.25, logoArt)}<div style="${full}background:${art("horyzont")} center bottom/100% auto no-repeat;mix-blend-mode:screen;mask:linear-gradient(transparent 30%, #000 60%)"></div><div style="${full}display:grid;place-items:center;padding-bottom:50px">${wordmark(186)}</div>`,
  },
  "logo-poziome-przezroczyste": {
    w: 1500,
    h: 380,
    transparent: true,
    html: `<div style="${full}display:grid;place-items:center">${wordmark(200)}</div>`,
  },
  // The colours of the feather change exactly where the colours of the name do.
  "logo-kwadrat-linkedin": {
    w: 1200,
    h: 1200,
    html: `<div style="${full}background:${logoArt}"></div>${quill({ x: 307, y: 720, size: 1020, spread: 1700, fill: `linear-gradient(to right in oklch, ${CYAN} 205px, ${PINK} 850px)` })}<div style="${full}background:linear-gradient(transparent 62%, rgb(5 11 24 / .88) 78%)"></div><div class="wm" style="position:absolute;inset:auto 0 62px;text-align:center;font-size:172px">${name}</div>`,
  },
  // Round profile picture with the name: the feather and the whole name stay inside the
  // inscribed circle, with a margin. The colours of the feather follow the name here too.
  "ikona-piorko-okragla": {
    w: 1024,
    h: 1024,
    html: `<div style="${full}background:radial-gradient(circle at 20% 14%, rgb(63 225 255 / .28), transparent 36%), radial-gradient(circle at 85% 95%, rgb(254 171 253 / .2), transparent 50%), ${BG}"></div>${quill({ x: 262, y: 650, size: 860, spread: 1440, fill: `linear-gradient(to right in oklch, ${CYAN} 182px, ${PINK} 712px)` })}<div style="${full}background:linear-gradient(transparent 62%, rgb(5 11 24 / .88) 74%)"></div><div class="wm" style="position:absolute;inset:auto 0 184px;text-align:center;font-size:136px">${name}</div>`,
  },
  "og-1200x630": linkPreview(pl),
  // the same for the English pages
  "link-preview-en-1200x630": linkPreview(en),
  // LinkedIn company cover 6:1 (1128x191 at 2x), only the picture: the name is in the profile
  // picture beside it. That one covers x 68-524 from y 137 down, so the drone starts to the
  // right of it and only the first points of the cloud go behind it.
  "linkedin-tlo-2256x382": {
    w: 2256,
    h: 382,
    html: `${ground(0.35)}<div style="position:absolute;left:414px;top:-55px;width:1860px;height:465px;background:${art("droga-danych")} center/100% 100%;mix-blend-mode:screen;mask:linear-gradient(to right, transparent, #000 14%), linear-gradient(transparent 8%, #000 15% 92%, transparent);mask-composite:intersect"></div>`,
  },
  // Facebook cover: the hero of the home page, static. Phones show only the middle
  // 1109 px, so the text and most of the scene stay between 266 and 1375.
  "facebook-tlo-1640x624": {
    w: 1640,
    h: 624,
    html: `${ground()}<div style="${full}background:url(/images/backgrounds/bg-home.webp) right top/cover no-repeat;opacity:.38;mask:linear-gradient(to right, transparent 15%, #000 70%)"></div><div style="position:absolute;left:890px;top:26px">${scene(610)}</div><div style="position:absolute;left:280px;top:0;bottom:0;display:grid;align-content:center;gap:12px"><div class="disp" style="font-size:84px;font-weight:800;font-stretch:125%;letter-spacing:-.02em;line-height:.95;white-space:nowrap">${name}</div>${line(pl.slogan, 50, LIGHT)}<div style="font:400 25px/1.5 var(--font-roboto),Arial;color:${MUTED};margin-top:10px">${pl.lead1}<br>${pl.lead2}</div></div>`,
  },
};
for (const [name, a] of Object.entries(assets)) {
  if (only && !name.includes(only)) continue;
  await send("Emulation.setDeviceMetricsOverride", {
    width: a.w,
    height: a.h,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send(
    "Emulation.setDefaultBackgroundColorOverride",
    a.transparent ? { color: { r: 0, g: 0, b: 0, a: 0 } } : {},
  );
  const setup = `(async()=>{document.documentElement.style.cssText+=";background:${a.transparent ? "transparent" : BG};overflow:hidden";
  document.body.innerHTML='<style>body{margin:0;background:${a.transparent ? "transparent" : BG}!important;overflow:hidden}.wm{font-family:var(--font-roboto),Arial,sans-serif;font-weight:700;line-height:1;letter-spacing:-.01em;white-space:nowrap}.disp{font-family:var(--font-display),Arial,sans-serif}nextjs-portal{display:none!important}</style><div id="stage" style="position:fixed;inset:0;width:${a.w}px;height:${a.h}px;overflow:hidden">'+${JSON.stringify(a.html)}+'</div>';
  await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));await new Promise(r=>setTimeout(r,1200));return 'ok'})()`;
  await send("Runtime.evaluate", { expression: setup, awaitPromise: true });
  const s = await send("Page.captureScreenshot", {
    format: "png",
    clip: { x: 0, y: 0, width: a.w, height: a.h, scale: 1 },
    captureBeyondViewport: false,
  });
  const png = Buffer.from(s.result.data, "base64");
  fs.writeFileSync(path.join(outDir, name + ".png"), png);
  if (!a.transparent)
    await sharp(png)
      .jpeg({ quality: 92 })
      .toFile(path.join(outDir, name + ".jpg"));
  console.log("ok", name, a.w + "x" + a.h);
  await send("Page.navigate", { url: SITE + "/regulaminy/polityka-cookies" });
  await sleep(2500);
}
// The copies for the site have a palette of 256 colours: some messengers skip a link
// picture that is too heavy.
for (const [file, copy] of [
  ["og-1200x630", "social_logo"],
  ["link-preview-en-1200x630", "social_logo_en"],
]) {
  if (only && !file.includes(only)) continue;
  await sharp(path.join(outDir, file + ".png"))
    .png({ palette: true, quality: 95, effort: 10 })
    .toFile(`public/logos/${copy}.png`);
}
ws.close();
p.kill();
await sleep(300);
try {
  fs.rmSync(ud, { recursive: true, force: true });
} catch {}
process.exit(0);
