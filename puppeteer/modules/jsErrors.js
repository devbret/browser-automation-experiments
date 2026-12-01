import { writeJson } from "../lib/output.js";

export function trackJSErrors(page) {
  const jsErrors = [];
  page.on("pageerror", (err) => jsErrors.push({ message: err.message }));
  return jsErrors;
}

export function saveJSErrors(jsErrors) {
  writeJson("js-errors.json", jsErrors);
}
