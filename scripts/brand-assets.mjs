// Renders the brand assets (logos, covers for social media, the link preview) into
// `brand/` as PNG + JPG, and copies the link previews to `public/logos/social_logo.png`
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
// - a feather above the name is centred on it and changes colour exactly where
//   the name does: cyan to the left of that stretch, pink to the right.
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
  BG = "#050b18";
// cyan at the start of the name, pink at its end, the change over the 76% between
const BLEND = `linear-gradient(to right in oklch, ${CYAN} 12%, ${PINK} 88%)`;
const FEATHER = "mask:url(/icons/feather.svg) center/contain no-repeat";
// the name: three parts, so the gradient lies on "T-D" alone
const name = (extra = "") =>
  `<span style="background:${BLEND};background-clip:text;-webkit-background-clip:text;color:transparent;${extra}">SOFT-DATA</span>`;
// feather + name of letter height h (px): in a row, or the feather above the name
const wordmark = (h, stack = false) => {
  const icon = h * 1.55,
    gap = h * 0.26;
  // Stacked: one grid column, as wide as the name. The cell of the feather is a
  // size container, so 100cqi is the width of the name: the gradient of the feather
  // starts and ends where the gradient of the name does.
  if (stack) {
    const big = icon * 3.1;
    return `<div class="wm" style="display:inline-grid;row-gap:${h * 0.05}px;font-size:${h}px"><span style="position:relative;container-type:inline-size;height:${big}px"><span style="position:absolute;left:50%;top:0;translate:-50% 0;display:block;width:${big}px;height:${big}px;background:linear-gradient(to right in oklch, ${CYAN} calc(50% - 38cqi), ${PINK} calc(50% + 38cqi));${FEATHER}"></span></span>${name()}</div>`;
  }
  return `<div style="display:inline-flex;align-items:center;gap:${gap}px"><span style="display:block;width:${icon}px;height:${icon}px;background:${CYAN};${FEATHER}"></span><span class="wm" style="font-size:${h}px">${name()}</span></div>`;
};
const bgArt = `radial-gradient(110% 80% at 85% 0%, rgb(63 225 255 / .24), transparent 60%), radial-gradient(80% 70% at 0% 100%, rgb(254 171 253 / .10), transparent 60%), ${BG}`;
const contours = `<div style="position:absolute;inset:-10% 0;background:url(/images/home/contours.svg) center/cover no-repeat;opacity:.5"></div>`;
const layers = ["pozyskanie", "przetwarzanie", "analiza", "wizualizacja"];
const stack = (size) =>
  `<div style="position:relative;width:${size}px;height:${size}px;transform-style:preserve-3d;transform:rotateX(58deg) rotateZ(-40deg)">${layers.map((n, i) => `<div style="position:absolute;inset:16% 6%;transform:translateZ(${i * size * 0.16}px);border:${Math.max(2, size * 0.004)}px solid transparent;border-radius:${size * 0.03}px;background:linear-gradient(#0a1428,#0a1428) padding-box, linear-gradient(100deg in oklch, ${CYAN}, ${PINK}) border-box;box-shadow:0 0 ${size * 0.04}px rgb(63 225 255 / .35), ${-size * 0.03}px ${size * 0.04}px ${size * 0.06}px rgb(0 0 0 / .55);overflow:clip"><img src="/images/home/layer-${n}.jpg" style="width:100%;height:100%;object-fit:cover;display:block"></div>`).join("")}</div>`;

const assets = {
  // logo on the dark background of the site
  "logo-poziome": {
    w: 1600,
    h: 520,
    html: `<div style="position:absolute;inset:0;background:${bgArt}">${contours}</div><div style="position:absolute;inset:0;display:grid;place-items:center">${wordmark(170)}</div>`,
  },
  "logo-poziome-przezroczyste": {
    w: 1500,
    h: 380,
    transparent: true,
    html: `<div style="position:absolute;inset:0;display:grid;place-items:center">${wordmark(190)}</div>`,
  },
  "logo-kwadrat-linkedin": {
    w: 1200,
    h: 1200,
    html: `<div style="position:absolute;inset:0;background:${bgArt}">${contours}</div><div style="position:absolute;inset:0;display:grid;place-items:center">${wordmark(165, true)}</div>`,
  },
  // round profile picture: everything important inside the inscribed circle
  "ikona-piorko-okragla": {
    w: 1024,
    h: 1024,
    html: `<div style="position:absolute;inset:0;background:radial-gradient(circle at 30% 20%, rgb(63 225 255 / .38), transparent 55%), radial-gradient(circle at 80% 90%, rgb(254 171 253 / .32), transparent 55%), ${BG}"></div><div style="position:absolute;inset:-20%;background:url(/images/home/contours.svg) center/cover no-repeat;opacity:.45"></div><div style="position:absolute;inset:6%;border-radius:50%;border:10px solid transparent;background:linear-gradient(100deg in oklch, ${CYAN}, ${PINK}) border-box;mask:linear-gradient(#000 0 0) padding-box exclude, linear-gradient(#000 0 0)"></div><div style="position:absolute;inset:0;display:grid;place-items:center"><span style="display:block;width:760px;height:760px;background:linear-gradient(100deg in oklch, ${CYAN} 15%, ${PINK} 90%);mask:url(/icons/feather.svg) center/contain no-repeat;filter:drop-shadow(0 0 40px rgb(63 225 255 / .45))"></span></div>`,
  },
  // Open Graph image of the site (link previews)
  "og-1200x630": {
    w: 1200,
    h: 630,
    html: `<div style="position:absolute;inset:0;background:${bgArt}">${contours}</div><div style="position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:0">${wordmark(120)}<div class="disp" style="font-size:44px;color:#eaf3ff;font-weight:300;margin-top:-6px">więcej niż dane</div><div style="font:400 26px var(--font-roboto),Arial;color:#a3b6d2;margin-top:44px">Geodezja | GIS | Analiza danych | Programowanie | AI</div></div>`,
  },
  // the same for the English pages
  "link-preview-en-1200x630": {
    w: 1200,
    h: 630,
    html: `<div style="position:absolute;inset:0;background:${bgArt}">${contours}</div><div style="position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:0">${wordmark(120)}<div class="disp" style="font-size:44px;color:#eaf3ff;font-weight:300;margin-top:-6px">more than data</div><div style="font:400 26px var(--font-roboto),Arial;color:#a3b6d2;margin-top:44px">Land surveying | GIS | Data analysis | Software | AI</div></div>`,
  },
  // LinkedIn company cover 6:1 (1128x191 at 2x)
  "linkedin-tlo-2256x382": {
    w: 2256,
    h: 382,
    html: `<div style="position:absolute;inset:0;background:${bgArt}">${contours}</div><div style="position:absolute;inset:0 0 0 auto;width:34%;background:url(/images/backgrounds/bg-home.webp) right center/cover no-repeat;opacity:.5;mask:linear-gradient(to right, transparent, #000 60%)"></div><div style="position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:18px">${wordmark(104)}<div style="font:400 30px var(--font-roboto),Arial;color:#a3b6d2">Geodezja | GIS | Analiza danych | Programowanie | AI</div></div>`,
  },
  // Facebook cover: the hero of the home page, static. Text in the middle band that phones keep.
  "facebook-tlo-1640x624": {
    w: 1640,
    h: 624,
    html: `<div style="position:absolute;inset:0;background:${bgArt}">${contours}</div><div style="position:absolute;inset:0;background:url(/images/backgrounds/bg-home.webp) right top/cover no-repeat;opacity:.38;mask:linear-gradient(to right, transparent 15%, #000 70%)"></div><div style="position:absolute;left:58%;top:22%;width:300px;height:300px;border-radius:50%;background:radial-gradient(closest-side, rgb(63 225 255 / .38), transparent)"></div><div style="position:absolute;right:120px;top:50%;translate:0 -36%">${stack(440)}</div><div style="position:absolute;left:190px;top:0;bottom:0;display:grid;align-content:center;gap:14px"><div class="disp" style="font-size:96px;font-weight:800;font-stretch:125%;letter-spacing:-.02em;line-height:.95;white-space:nowrap">${name()}</div><div class="disp" style="font-size:50px;font-weight:300;color:#eaf3ff;line-height:1.1">więcej niż dane</div><div style="font:400 26px/1.5 var(--font-roboto),Arial;color:#a3b6d2;margin-top:10px">Geodezja, GIS, analiza danych i oprogramowanie.<br>Od pomiaru w terenie po działającą aplikację.</div></div>`,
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
if (!only || "og-1200x630".includes(only))
  fs.copyFileSync(
    path.join(outDir, "og-1200x630.png"),
    "public/logos/social_logo.png",
  );
if (!only || "link-preview-en-1200x630".includes(only))
  fs.copyFileSync(
    path.join(outDir, "link-preview-en-1200x630.png"),
    "public/logos/social_logo_en.png",
  );
ws.close();
p.kill();
await sleep(300);
try {
  fs.rmSync(ud, { recursive: true, force: true });
} catch {}
process.exit(0);
