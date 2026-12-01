import { writeText } from "../lib/output.js";

export async function savePerformanceTiming(page) {
  const timing = await page.evaluate(() =>
    JSON.stringify(window.performance.timing)
  );
  writeText("performance-timing.json", timing);
}
