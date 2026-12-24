import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch();
const p = await b.newPage({
  viewport: { width: 1280, height: 920 },
  deviceScaleFactor: 0.72,
});
const base = process.env.TEST_URL || "http://127.0.0.1:3217";
try {
  p.on("pageerror", (e) => console.log(e));
  await p.goto(base, { waitUntil: "networkidle" });
  const shot = async (selector, name) => {
    await p
      .locator(selector)
      .first()
      .evaluate((el) =>
        el.scrollIntoView({ block: "start", behavior: "instant" }),
      );
    await p.waitForTimeout(1100);
    if (process.env.SHOTS)
      await p.screenshot({ path: process.env.SHOTS + "/" + name + ".png" });
  };
  await shot(".hero", "newhero");
  await shot("#experience", "newjob");
  await shot("#education", "newedu");
  await shot("#projects", "newproject");
  await shot("#skills", "newskills");
  await p.locator(".head button").last().click();
  await p.setViewportSize({ width: 365, height: 930 });
  await shot("#experience", "newmjob");
  await shot("#education", "newmedu");
  await shot("#projects", "newmproject");
  assert.equal(await p.locator(".sequence").count(), 6);
  assert.equal(
    await p
      .locator(".brandmark img")
      .evaluateAll(
        (els) => els.filter((e) => e.complete && e.naturalWidth).length,
      ),
    4,
  );
  for (const href of await p
    .locator('a[href*="mail.google.com"]')
    .evaluateAll((a) => a.map((n) => n.href))) {
    const url = new URL(href);
    assert.equal(
      url.searchParams.get("to"),
      "Rajaraman Rajagopalan <rajaramansiva667@gmail.com>",
    );
  }
  assert.equal(await p.locator('[href^="mailto:"]').count(), 0);
  if (await p.getByText("Open Gmail draft").count()) {
    await p.evaluate(() => {
      window.open = (url) => {
        window.draft = url;
      };
    });
    await p.fill("[name=name]", "Test");
    await p.fill("[name=email]", "example@example.com");
    await p.fill("[name=message]", "Hello & welcome");
    await p.click("form button");
    const url = new URL(await p.evaluate(() => window.draft));
    assert.equal(url.hostname, "mail.google.com");
    assert.equal(
      url.searchParams.get("body"),
      "Hello & welcome\n\nTest\nexample@example.com",
    );
  }
  await p.locator(".sequence").first().locator("button").nth(2).click();
  assert.equal(
    await p.locator(".sequence").first().getAttribute("data-step"),
    "2",
  );
  console.log("Edition passed");
} finally {
  await b.close();
}
