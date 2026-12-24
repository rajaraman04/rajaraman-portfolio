import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const base = process.env.TEST_URL || "http://127.0.0.1:3217";
const errors = [];
page.on("pageerror", (err) => errors.push(err.message));
const snap = async (name) => {
  if (process.env.SHOTS)
    await page.screenshot({ path: process.env.SHOTS + "/" + name + ".png" });
};
try {
  await page.goto(base, { waitUntil: "networkidle" });
  const line = page.locator(".typing .full-line");
  const initial = await line.textContent();
  await page.waitForFunction(
    (previous) =>
      document.querySelector(".typing .full-line").textContent !== previous,
    initial,
    { timeout: 8000 },
  );
  await snap("typed");
  await page.locator("footer .motion-button").click();
  assert.equal(await page.locator("html").getAttribute("data-motion"), "off");
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await page.locator("html").getAttribute("data-motion"), "off");
  await page.locator("footer .motion-button").click();
  for (const [i, x] of (await page.locator(".scene").all()).entries()) {
    await x.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await page.waitForTimeout(800);
    assert.equal(await x.getAttribute("data-running"), "true");
    let stage = await x.getAttribute("data-stage");
    if (i === 0 || i === 2) await snap("project" + i);
    await page.waitForTimeout(2900);
    assert.notEqual(await x.getAttribute("data-stage"), stage);
  }
  await page.setViewportSize({ width: 390, height: 850 });
  await page.goto(base + "/projects/agentic-vision", {
    waitUntil: "networkidle",
  });
  await page.waitForTimeout(1200);
  await snap("mobilecase");
  await page.locator(".architecture .disclosure").click();
  const flow = page.locator(".flow");
  await flow.evaluate((el) =>
    el.scrollIntoView({ block: "center", behavior: "instant" }),
  );
  await page.waitForTimeout(5100);
  assert.equal(
    await flow.locator("button").nth(1).getAttribute("aria-pressed"),
    "true",
  );
  await flow.locator("button").nth(3).click();
  assert.equal(
    await flow.locator("button").nth(3).getAttribute("aria-pressed"),
    "true",
  );
  await snap("flow");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForTimeout(200);
  assert.equal(await page.locator("html").getAttribute("data-motion"), "off");
  await page.locator("footer .motion-button").click();
  await page.waitForTimeout(200);
  assert.equal(await page.locator("html").getAttribute("data-motion"), "on");
  assert.deepEqual(errors, []);
  console.log("Motion checks passed");
} finally {
  await browser.close();
}
