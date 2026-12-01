import lighthouse from "lighthouse";
import { DEBUG_PORT } from "../lib/config.js";
import { writeJson, writeText } from "../lib/output.js";

export async function runLighthouseAudit(url) {
  return await lighthouse(url, {
    port: DEBUG_PORT,
    output: ["json"],
    logLevel: "info",
  });
}

export async function saveLighthouseScores(result) {
  const { categories } = result.lhr;
  const scores = {
    performance: categories.performance.score * 100,
    accessibility: categories.accessibility.score * 100,
    bestPractices: categories["best-practices"].score * 100,
    seo: categories.seo.score * 100,
  };
  writeJson("lighthouse-scores.json", scores);
  writeText("lighthouse-report.json", result.report[0]);
}
