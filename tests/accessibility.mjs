import { chromium } from "playwright";
import axe from "axe-core";
const b = await chromium.launch();
const page = await b.newPage({ reducedMotion: "reduce" });
try {
  for (const path of [
    "",
    "policypilot",
    "agentic-vision",
    "automl",
    "gn-biggan",
  ]) {
    await page.goto(
      (process.env.TEST_URL || "http://127.0.0.1:3217") +
        (path ? "/projects/" + path : ""),
      { waitUntil: "networkidle" },
    );
    await page.addScriptTag({ content: axe.source });
    await page.evaluate(() =>
      document.querySelectorAll("details").forEach((el) => (el.open = true)),
    );
    for (const theme of ["dark", "light"]) {
      const issues = await page.evaluate(async (theme) => {
        document.documentElement.dataset.theme = theme;
        return (await window.axe.run()).violations.map((v) => [
          v.id,
          v.nodes.length,
          v.nodes[0].target,
          v.nodes[0].failureSummary.slice(0, 175),
        ]);
      }, theme);
      console.log(path || "home", theme, JSON.stringify(issues));
      if (issues.length) process.exitCode = 1;
    }
  }
} finally {
  await b.close();
}
