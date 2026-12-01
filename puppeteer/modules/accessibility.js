import { createRequire } from "module";
import { writeJson } from "../lib/output.js";

const require = createRequire(import.meta.url);

export async function runAccessibilityAudit(page) {
  await page.addScriptTag({ path: require.resolve("axe-core") });
  const accessibility = await page.evaluate(async () => await window.axe.run());
  writeJson("accessibility-report.json", accessibility);
}
