import { chromium } from "playwright";
import assert from "node:assert/strict";

const base = process.env.TEST_URL || "http://127.0.0.1:3217";
const browser = await chromium.launch();
try {
  for (const width of [320, 390, 1280]) {
    const page = await browser.newPage({
      viewport: { width, height: 850 },
      isMobile: width < 760,
      reducedMotion: "no-preference",
    });
    let release;
    const scripts = new Promise((resolve) => {
      release = resolve;
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.route("**/_next/static/**/*.js*", async (route) => {
      await scripts;
      await route.continue();
    });
    await page.addInitScript(() => {
      window.intro = [];
      document.addEventListener("animationstart", (event) => {
        if (
          event.target.matches(
            ".hero .role, .hero h1 span:first-child, .typing span",
          )
        ) {
          window.intro.push(event.animationName);
        }
      });
    });
    try {
      await page.goto(base, { waitUntil: "commit" });
      await page.waitForFunction(
        () =>
          window.intro.includes("type-line") &&
          window.intro.includes("hueflow"),
        null,
        { timeout: 10000 },
      );
      const before = await page.evaluate(() => window.intro);
      if (width > 760) assert.ok(before.includes("letters"));
      release();
      await page.waitForSelector("footer [aria-label='Pause animations']", {
        state: "attached",
      });
      await page.waitForTimeout(350);
      assert.deepEqual(
        await page.evaluate(() => window.intro),
        before,
        "Hero restarted during hydration",
      );
      assert.deepEqual(errors, []);
      console.log(
        width,
        "intro started before React and continued through hydration",
      );
    } finally {
      release();
      await page.close();
    }
  }
} finally {
  await browser.close();
}
