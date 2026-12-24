import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ headless: true });
const base = process.env.TEST_URL || "http://127.0.0.1:3217";
const page = await browser.newPage({ reducedMotion: "reduce" });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => {
  if (m.type() === "error") console.log(m.text().slice(0, 160));
});
try {
  page.setDefaultTimeout(6000);
  for (const width of [1280, 390, 320, 800]) {
    await page.setViewportSize({ width, height: 870 });
    for (const path of [
      "",
      ...["policypilot", "agentic-vision", "automl", "gn-biggan"].map(
        (s) => "/projects/" + s,
      ),
    ]) {
      const res = await page.goto(base + path, { waitUntil: "networkidle" });
      assert.equal(res.status(), 200);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      console.log(width, path, overflow);
      if (overflow > 1) errors.push(width + path + " overflow " + overflow);
      if (!path) {
        if (process.env.SHOTS && width !== 800)
          await page.screenshot({
            path: process.env.SHOTS + "/" + width + ".png",
          });
        await page.locator(".head button").last().click();
        if (process.env.SHOTS && width === 1280)
          await page.screenshot({ path: process.env.SHOTS + "/light.png" });
        await page.reload({ waitUntil: "networkidle" });
        assert.equal(
          (await page.locator("html").getAttribute("data-theme")) || "dark",
          width === 1280 || width === 320 ? "light" : "dark",
        );
        assert.equal(await page.locator("#notes details[open]").count(), 0);
        await page.locator("#notes summary").first().click();
        assert.equal(await page.locator("#notes details[open]").count(), 1);
        await page.keyboard.press("Control+k");
        await page.locator(".palette input").fill("skills");
        await page.keyboard.press("Enter");
        await page.waitForURL("**/#skills");
        await page.locator("#research .chart button").last().click();
        assert.match(
          await page.locator("#research .chart").innerText(),
          /9.222/,
        );
      } else {
        if (await page.locator(".architecture .disclosure").isVisible())
          await page.locator(".architecture .disclosure").click();
        await page.locator(".flow button").first().click();
        assert.equal(
          await page
            .locator(".flow button")
            .first()
            .getAttribute("aria-pressed"),
          "true",
        );
        if (path.endsWith("pilot")) {
          await page.locator("summary").click();
          await page.locator("fieldset input").last().check();
          assert.ok(await page.locator("fieldset span").last().isVisible());
        }
      }
    }
  }
  assert.equal(
    (
      await page.request.post(base + "/api/contact", { data: { email: "bad" } })
    ).status(),
    400,
  );
  assert.equal(
    (await page.request.get(base + "/projects/unknown")).status(),
    404,
  );
  assert.deepEqual(errors, []);
  console.log("All checks passed");
} finally {
  await browser.close();
}
