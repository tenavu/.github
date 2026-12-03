// Builds the tenavu brand files from the specs in specs/, with the pinned @brunosouzas/signwright.
//   node build.mjs          writes svg/ and png/
//   node build.mjs --check  fails when a committed SVG differs from what the specs draw
// PNGs need Google Chrome or Chromium (set CHROME to its executable if it is elsewhere). The SVGs are
// byte-for-byte reproducible; PNG bytes depend on the browser version, so --check covers their size only.
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const cover = join(root, "node_modules/@brunosouzas/signwright/dist/scripts/cover.js");

// [spec, svg file]
const SVGS = [
  "avatar", "favicon", "connector-icon-log", "og", "banner-light", "banner-dark",
  "social-github", "social-tenavu-contract", "social-tenavu-log",
];
// [svg, png file, width, height]
const PNGS = [
  ["avatar", "avatar-500", 500, 500],
  // GitHub crops an App logo to a circle, so it takes the mark without a product sign.
  ["avatar", "app-icon-512", 512, 512],
  ["favicon", "favicon-32", 32, 32],
  // Apple touch icons are masked by the system: the square tile, with no transparent corner.
  ["avatar", "apple-touch-icon-180", 180, 180],
  ["og", "og-1200x630", 1200, 630],
  ["social-github", "social-github-1280x640", 1280, 640],
  ["social-tenavu-contract", "social-tenavu-contract-1280x640", 1280, 640],
  ["social-tenavu-log", "social-tenavu-log-1280x640", 1280, 640],
];

const draw = (name, out) =>
  execFileSync(process.execPath, [cover, join(root, "specs", `${name}.json`), "--out", out], { stdio: ["ignore", "ignore", "inherit"] });

const pngSize = (file) => {
  const b = readFileSync(file);
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
};

if (process.argv.includes("--check")) {
  const tmp = mkdtempSync(join(tmpdir(), "brand-"));
  const problems = [];
  for (const name of SVGS) {
    const out = join(tmp, `${name}.svg`);
    draw(name, out);
    const committed = join(root, "svg", `${name}.svg`);
    if (!existsSync(committed) || !readFileSync(committed).equals(readFileSync(out))) problems.push(`svg/${name}.svg differs from its spec`);
  }
  for (const [, png, width, height] of PNGS) {
    const file = join(root, "png", `${png}.png`);
    if (!existsSync(file) || pngSize(file).join("x") !== `${width}x${height}`) problems.push(`png/${png}.png is missing or not ${width}x${height}`);
  }
  const known = new Set([...SVGS.map((n) => `${n}.svg`), ...PNGS.map(([, n]) => `${n}.png`), ...SVGS.map((n) => `${n}.json`)]);
  for (const dir of ["svg", "png", "specs"]) for (const f of readdirSync(join(root, dir))) if (!known.has(f)) problems.push(`${dir}/${f} is not built by build.mjs`);
  rmSync(tmp, { recursive: true, force: true });
  if (problems.length) {
    console.error(problems.join("\n"));
    process.exit(1);
  }
  console.log(`ok: ${SVGS.length} SVG files match their specs, ${PNGS.length} PNG files have their size`);
  process.exit(0);
}

mkdirSync(join(root, "svg"), { recursive: true });
mkdirSync(join(root, "png"), { recursive: true });
for (const name of SVGS) draw(name, join(root, "svg", `${name}.svg`));

const browser = [
  process.env.CHROME,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((p) => p && existsSync(p));
if (!browser) throw new Error("no Chrome or Chromium found: set CHROME to its executable");

// Headless Chrome through its DevTools protocol, so a 32 px image renders at exactly 32 px.
const profile = mkdtempSync(join(tmpdir(), "brand-chrome-"));
const chrome = spawn(browser, ["--headless", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
  "--host-resolver-rules=MAP * ~NOTFOUND", `--user-data-dir=${profile}`, "--remote-debugging-pipe"],
  { stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] });
const pending = new Map();
let buffer = "";
let id = 0;
chrome.stdio[4].setEncoding("utf8");
chrome.stdio[4].on("data", (chunk) => {
  buffer += chunk;
  for (let end = buffer.indexOf("\0"); end >= 0; end = buffer.indexOf("\0")) {
    const message = JSON.parse(buffer.slice(0, end));
    buffer = buffer.slice(end + 1);
    const wait = pending.get(message.id);
    if (!wait) continue;
    pending.delete(message.id);
    message.error ? wait.reject(new Error(message.error.message)) : wait.resolve(message.result);
  }
});
const send = (method, params = {}, sessionId) =>
  new Promise((resolve, reject) => {
    pending.set(++id, { resolve, reject });
    chrome.stdio[3].write(`${JSON.stringify({ id, method, params, sessionId })}\0`);
  });
const timer = setTimeout(() => {
  chrome.kill("SIGKILL");
  console.error("the browser took over 60 s");
  process.exit(1);
}, 60_000);

try {
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  await send("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } }, sessionId);
  for (const [svg, png, width, height] of PNGS) {
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false }, sessionId);
    // Through one <img>, the renderer that honours the faces embedded in the SVG (signwright ADR 0008).
    const data = readFileSync(join(root, "svg", `${svg}.svg`)).toString("base64");
    const expression = `(async () => {
      document.documentElement.style.background = "transparent";
      document.body.style.margin = "0";
      const img = new Image(${width}, ${height});
      img.style.display = "block";
      img.src = "data:image/svg+xml;base64,${data}";
      document.body.replaceChildren(img);
      await img.decode();
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    })()`;
    const result = await send("Runtime.evaluate", { expression, awaitPromise: true }, sessionId);
    if (result.exceptionDetails) throw new Error(`cannot show ${svg}.svg`);
    const shot = await send("Page.captureScreenshot", { format: "png" }, sessionId);
    writeFileSync(join(root, "png", `${png}.png`), Buffer.from(shot.data, "base64"));
    console.log(`wrote png/${png}.png`);
  }
} finally {
  clearTimeout(timer);
  chrome.kill();
  await new Promise((r) => (chrome.exitCode === null && chrome.signalCode === null ? chrome.once("exit", r) : r()));
  rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
}
