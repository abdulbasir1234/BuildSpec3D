import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { spawnSync } from "node:child_process";

const require = createRequire(import.meta.url);
const BASE_URL = process.argv.includes("--local")
  ? "http://localhost:3195"
  : "https://www.buildspec3d.com";
const OUT_DIR = path.resolve("demos");
const TEMP_DIR = path.join(OUT_DIR, "_raw");

function loadPlaywright() {
  try {
    return require("playwright");
  } catch {
    const npxCache = path.join(process.env.LOCALAPPDATA || "", "npm-cache", "_npx");
    if (fs.existsSync(npxCache)) {
      for (const entry of fs.readdirSync(npxCache)) {
        const candidate = path.join(npxCache, entry, "node_modules", "playwright");
        if (fs.existsSync(candidate)) return require(candidate);
      }
    }
    throw new Error("Could not locate Playwright module.");
  }
}

function findFfmpeg() {
  const msPw = path.join(process.env.LOCALAPPDATA || "", "ms-playwright");
  if (!fs.existsSync(msPw)) return null;
  const dir = fs.readdirSync(msPw).find((d) => d.startsWith("ffmpeg-"));
  if (!dir) return null;
  const bin = path.join(msPw, dir, "ffmpeg-win64.exe");
  return fs.existsSync(bin) ? bin : null;
}

async function smoothDragCanvas(page, deltaX, deltaY, steps = 32) {
  const canvas = page.locator("canvas").first();
  await canvas.waitFor({ state: "visible", timeout: 15000 });
  await canvas.scrollIntoViewIfNeeded();
  const box = await canvas.boundingBox();
  if (!box) return;
  const startX = box.x + box.width * 0.5;
  const startY = box.y + box.height * 0.5;
  await page.mouse.move(startX, startY);
  await page.mouse.down();
  for (let i = 1; i <= steps; i++) {
    await page.mouse.move(
      startX + (deltaX * i) / steps,
      startY + (deltaY * i) / steps
    );
    await page.waitForTimeout(25);
  }
  await page.mouse.up();
}

async function smoothScroll(page, targetY, steps = 25) {
  const currentY = await page.evaluate(() => window.scrollY);
  for (let i = 1; i <= steps; i++) {
    const y = currentY + ((targetY - currentY) * i) / steps;
    await page.evaluate((pos) => window.scrollTo(0, pos), y);
    await page.waitForTimeout(24);
  }
}

async function recordScenario(browser, name, viewport, fn) {
  console.log(`Starting scenario: ${name} (${viewport.width}x${viewport.height})`);
  fs.mkdirSync(TEMP_DIR, { recursive: true });
  const context = await browser.newContext({
    viewport,
    recordVideo: { dir: TEMP_DIR, size: viewport },
  });
  const page = await context.newPage();
  page.setDefaultTimeout(20000);
  const video = page.video();
  try {
    await fn(page);
  } finally {
    await context.close();
  }
  const rawPath = await video.path();
  const finalPath = path.join(OUT_DIR, `${name}.webm`);
  fs.copyFileSync(rawPath, finalPath);
  console.log(`Saved demo: ${finalPath}`);
  return finalPath;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const { chromium } = loadPlaywright();

  console.log(`Launching browser for ${BASE_URL}...`);
  const browser = await chromium.launch({
    headless: true,
    channel: "chrome",
    args: ["--enable-webgl", "--ignore-gpu-blocklist"],
  });
  console.log("Browser launched.");

  const savedVideos = [];

  try {
    // 1. Vertical 9:16 — 3D Stair Stringer Calculator
    savedVideos.push(
      await recordScenario(
        browser,
        "01-stair-stringer-vertical",
        { width: 540, height: 960 },
        async (page) => {
          await page.goto(`${BASE_URL}/stairs/stringer-calculator`, {
            waitUntil: "load",
          });
          await page.locator("canvas").first().waitFor({ state: "visible" });
          await page.waitForTimeout(700);

          const riseInput = page.locator("input[type='text']").first();
          await riseInput.click({ clickCount: 3 });
          await riseInput.type("9' 2\"", { delay: 80 });
          await page.waitForTimeout(600);

          await smoothScroll(page, 480, 20);
          await page.waitForTimeout(300);
          await smoothDragCanvas(page, 180, -35, 36);
          await page.waitForTimeout(250);
          await smoothDragCanvas(page, -140, 25, 32);
          await page.waitForTimeout(400);

          await smoothScroll(page, 1080, 28);
          await page.waitForTimeout(1200);
        }
      )
    );

    // 2. Landscape 16:9 — Homepage 3D Hero Switcher + Blueprint Showcase
    savedVideos.push(
      await recordScenario(
        browser,
        "02-homepage-3d-hero-landscape",
        { width: 1280, height: 720 },
        async (page) => {
          await page.goto(`${BASE_URL}/`, { waitUntil: "load" });
          await page.locator("canvas").first().waitFor({ state: "visible" });
          await page.waitForTimeout(700);

          await smoothDragCanvas(page, 180, -25, 34);
          await page.waitForTimeout(300);

          await page.getByRole("button", { name: "6:12 Roof Rafters" }).click();
          await page.waitForTimeout(650);
          await smoothDragCanvas(page, -160, 25, 32);
          await page.waitForTimeout(300);

          await page.getByRole("button", { name: "Porch Concrete Steps" }).click();
          await page.waitForTimeout(650);
          await smoothDragCanvas(page, 140, -20, 28);
          await page.waitForTimeout(350);

          await smoothScroll(page, 760, 28);
          await page.waitForTimeout(800);
          await smoothScroll(page, 1750, 28);
          await page.waitForTimeout(900);
        }
      )
    );

    // 3. Vertical 9:16 — NEC Conduit Fill Diagram
    savedVideos.push(
      await recordScenario(
        browser,
        "03-conduit-fill-vertical",
        { width: 540, height: 960 },
        async (page) => {
          await page.goto(`${BASE_URL}/electrical/conduit-fill-calculator`, {
            waitUntil: "load",
          });
          await page.waitForTimeout(700);

          await page.getByRole("button", { name: /Add Wire Size/i }).click();
          await page.waitForTimeout(750);
          await smoothScroll(page, 460, 22);
          await page.waitForTimeout(900);

          await smoothScroll(page, 120, 18);
          await page.locator("select").nth(1).selectOption('1"');
          await page.waitForTimeout(600);
          await smoothScroll(page, 480, 22);
          await page.waitForTimeout(1000);
        }
      )
    );
  } finally {
    await browser.close();
    fs.rmSync(TEMP_DIR, { recursive: true, force: true });
  }

  const ffmpeg = findFfmpeg();
  if (ffmpeg) {
    for (const vid of savedVideos) {
      const png = vid.replace(/\.webm$/, "-preview.png");
      spawnSync(ffmpeg, ["-y", "-ss", "3", "-i", vid, "-vframes", "1", png], {
        stdio: "ignore",
      });
    }
    console.log("Extracted preview PNG frames with Playwright ffmpeg.");
  }
}

await main();
