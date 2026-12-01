import { writeJson } from "../lib/output.js";

export function saveMeta(url) {
  writeJson("meta.json", { url, timestamp: new Date().toISOString() });
}
