import { writeText } from "../lib/output.js";

export async function inspectDOM(page) {
  const headline = await page.$eval("h1", (el) => el.innerText);
  writeText("headline.txt", headline);
}
