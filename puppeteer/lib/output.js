import { existsSync, mkdirSync, writeFileSync } from "fs";
import path from "path";
import { RESULTS_DIR } from "./config.js";

export function ensureResultsDir() {
  if (!existsSync(RESULTS_DIR)) mkdirSync(RESULTS_DIR);
}

export function resultPath(fileName) {
  return path.join(RESULTS_DIR, fileName);
}

export function writeText(fileName, text) {
  writeFileSync(resultPath(fileName), text);
}

export function writeJson(fileName, data) {
  writeText(fileName, JSON.stringify(data, null, 2));
}
