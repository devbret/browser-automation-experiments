import { writeJson } from "../lib/output.js";

export async function getWebVitals(page) {
  const webVitals = await page.evaluate(() => {
    const perf = performance.getEntriesByType("paint");
    return perf.map((entry) => ({
      name: entry.name,
      startTime: entry.startTime,
    }));
  });
  writeJson("web-vitals.json", webVitals);
}
