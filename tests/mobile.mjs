import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch();
const base = process.env.TEST_URL || "http://127.0.0.1:3217";
try {
  const page = await browser.newPage({
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(6000);
  for (const [width, height] of [
    [320, 568],
    [360, 800],
    [390, 844],
    [430, 932],
    [740, 360],
    [844, 390],
    [768, 1024],
    [1024, 768],
  ]) {
    await page.setViewportSize({ width, height });
    for (const slug of [
      "",
      "policypilot",
      "agentic-vision",
      "automl",
      "gn-biggan",
    ]) {
      await page.goto(base + (slug ? "/projects/" + slug : ""), {
        waitUntil: "load",
      });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForSelector("html[data-motion]");
      if (!slug && width <= 760) {
        const bottom = await page
          .locator(".cta")
          .evaluate((e) => e.getBoundingClientRect().bottom);
        assert.ok(bottom <= height + 1, "CTA too low " + width + " " + bottom);
        await page.locator(".head button").first().tap();
        await page.locator(".drawer").waitFor();
        assert.notEqual(
          await page.evaluate(() => document.activeElement.tagName),
          "INPUT",
        );
        await page.locator('.drawer a[href="/#skills"]').tap();
        await page.waitForURL("**/#skills");
        assert.ok(await page.locator("#skill-1").isVisible());
        assert.ok(!(await page.locator("#skill-2").isVisible()));
        await page.locator('[aria-controls="skill-2"]').tap();
        assert.ok(await page.locator("#skill-2").isVisible());
        await page.locator("#notes summary").first().tap();
        await page.locator("#note-3 summary").tap();
        await page.waitForFunction(
          () => document.querySelectorAll("#notes details[open]").length === 1,
        );
        assert.ok(await page.locator("#note-3 .comparisons").isVisible());
      }
      if (slug && width <= 760) {
        const links = page.locator(".jumps");
        assert.ok(await links.isVisible());
        if (width === 390)
          console.log(
            slug,
            "jump links at",
            await links.evaluate((e) => e.offsetTop),
          );
        await page.locator(".architecture .disclosure").tap();
        assert.ok(await page.locator(".flow").isVisible());
        await links.evaluate((el) =>
          el.scrollIntoView({ block: "center", behavior: "instant" }),
        );
        await links.locator("a").nth(2).tap();
        await page.waitForURL(/#part2$/);
        if (slug === "policypilot")
          assert.equal(await page.locator(".comparisons dl").count(), 3);
      }
      const issues = await page.evaluate(() => [
        document.documentElement.scrollWidth - innerWidth,
        ...Array.from(
          document.querySelectorAll(
            ".tablebox,.head,.chart,.stages button,.typing,.school,.comparisons",
          ),
        )
          .filter((el) => el.scrollWidth > el.clientWidth + 2)
          .map((el) => el.className),
      ]);
      if (issues.length !== 1 || issues[0]) errors.push([width, slug, issues]);
    }
    console.log(width, "done");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
