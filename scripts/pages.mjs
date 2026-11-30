// Runtime page check: start the built docs app, load every docs route in headless
// Chromium, open/click every demo trigger and FAIL on console errors, page errors
// or the Next error overlay. Run after `pnpm build`.
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { chromium } from "playwright";

const freePort = () =>
  new Promise((resolve, reject) => {
    const s = createServer();
    s.listen(0, "127.0.0.1", () => {
      const { port } = s.address();
      s.close(() => resolve(port));
    });
    s.on("error", reject);
  });

const port = await freePort();
const origin = `http://127.0.0.1:${port}`;
const server = spawn(
  "node_modules/.bin/next",
  ["start", "-p", String(port), "-H", "127.0.0.1"],
  {
    stdio: ["ignore", "pipe", "pipe"],
  },
);
let serverLog = "";
server.stdout.on("data", (d) => (serverLog += d));
server.stderr.on("data", (d) => (serverLog += d));
const stop = () => server.kill();
process.on("exit", stop);

for (let i = 0; ; i++) {
  try {
    if ((await fetch(origin)).ok) break;
  } catch {}
  if (i > 100) {
    console.error(`server did not start\n${serverLog}`);
    process.exit(1);
  }
  await new Promise((r) => setTimeout(r, 200));
}

// Routes come from the docs content list: the sidebar is rendered from it.
const home = await (await fetch(origin)).text();
const slugs = [
  ...new Set(
    [...home.matchAll(/href="(\/docs\/components\/[^"#?]+)"/g)].map(
      (m) => m[1],
    ),
  ),
];
if (slugs.length === 0) {
  console.error("no component routes found in the sidebar");
  stop();
  process.exit(1);
}
const routes = [
  "/",
  "/docs",
  "/docs/components",
  "/docs/design-language",
  ...slugs,
];

const browser = await chromium.launch();
const failures = [];
let clicks = 0;

for (const route of routes) {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 900 },
  });
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`console.error: ${m.text()}`);
  });
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  const overlay = async (when) => {
    if ((await page.locator("nextjs-portal").count()) > 0) {
      const text = await page
        .locator("nextjs-portal")
        .first()
        .textContent()
        .catch(() => "");
      errors.push(
        `next error overlay ${when}: ${(text ?? "").slice(0, 300).replace(/\s+/g, " ")}`,
      );
    }
  };

  const res = await page.goto(origin + route, { waitUntil: "networkidle" });
  if (res?.status() !== 200) errors.push(`status ${res?.status()}`);
  await overlay("on load");

  const selector =
    'main [data-slot$="trigger"], main button, main [role="tab"], main [role="combobox"], main select, main [role="separator"], main [data-slot="combobox-chip-input"]';
  const count = await page.locator(selector).count();
  for (let i = 0; i < count; i++) {
    const el = page.locator(selector).nth(i);
    try {
      if (!(await el.isVisible()) || (await el.isDisabled())) continue;
      const slot = (await el.getAttribute("data-slot")) ?? "";
      await el.scrollIntoViewIfNeeded({ timeout: 1000 });
      if (slot.startsWith("context-menu"))
        await el.click({ button: "right", timeout: 1500 });
      else {
        await el.hover({ timeout: 1500 });
        await el.click({ timeout: 1500 });
      }
      clicks++;
    } catch {
      // not clickable right now (covered, animating): not a page error
    }
    await page.waitForTimeout(120);
    await overlay(`after clicking #${i}`);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(60);
    if (new URL(page.url()).pathname !== route)
      await page.goto(origin + route, { waitUntil: "networkidle" });
  }
  if (errors.length) failures.push({ route, errors: [...new Set(errors)] });
  await page.close();
}

await browser.close();
stop();

if (failures.length) {
  for (const f of failures)
    console.error(`FAIL ${f.route}\n  ${f.errors.join("\n  ")}`);
  process.exit(1);
}
console.log(`pages: ok (${routes.length} routes, ${clicks} interactions)`);
