import { writeJson } from "../lib/output.js";

export async function startCoverage(page) {
  await Promise.all([
    page.coverage.startJSCoverage(),
    page.coverage.startCSSCoverage(),
  ]);
}

export async function saveCoverageData(page) {
  const [jsCoverage, cssCoverage] = await Promise.all([
    page.coverage.stopJSCoverage(),
    page.coverage.stopCSSCoverage(),
  ]);

  writeJson("js-coverage.json", jsCoverage);
  writeJson("css-coverage.json", cssCoverage);
}
