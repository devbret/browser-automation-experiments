import { writeJson } from "../lib/output.js";

export async function saveCookiesAndStorage(page) {
  const cookies = await page.cookies();
  const localStorage = await page.evaluate(() => ({ ...localStorage }));
  const sessionStorage = await page.evaluate(() => ({ ...sessionStorage }));

  writeJson("cookies.json", cookies);
  writeJson("local-storage.json", localStorage);
  writeJson("session-storage.json", sessionStorage);
}
