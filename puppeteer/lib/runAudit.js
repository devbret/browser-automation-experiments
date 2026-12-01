import { launchBrowser } from "./browser.js";
import { ensureResultsDir } from "./output.js";
import { trackJSErrors, saveJSErrors } from "../modules/jsErrors.js";
import {
  trackConsoleMessages,
  saveConsoleMessages,
} from "../modules/consoleLogs.js";
import {
  trackThirdPartyRequests,
  saveThirdPartySummary,
} from "../modules/thirdPartyRequests.js";
import { inspectDOM } from "../modules/domInspection.js";
import { savePerformanceTiming } from "../modules/performanceTiming.js";
import { runAccessibilityAudit } from "../modules/accessibility.js";
import { detectBrokenLinks } from "../modules/brokenLinks.js";
import { generatePDF } from "../modules/pdfGeneration.js";
import {
  runLighthouseAudit,
  saveLighthouseScores,
} from "../modules/lighthouse.js";
import { getWebVitals } from "../modules/webVitals.js";
import { trackPayloadSize, savePayloadSize } from "../modules/payloadSize.js";
import { saveCookiesAndStorage } from "../modules/storage.js";
import { extractSEOMetadata } from "../modules/seoMeta.js";
import { startCoverage, saveCoverageData } from "../modules/coverage.js";
import { saveMeta } from "../modules/meta.js";

export async function runAudit(url) {
  ensureResultsDir();

  const targetHostname = new URL(url).hostname;
  const browser = await launchBrowser();

  try {
    const page = await browser.newPage();

    const jsErrors = trackJSErrors(page);
    const consoleMessages = trackConsoleMessages(page);
    const thirdPartyRequests = trackThirdPartyRequests(page, targetHostname);
    const payloadSize = trackPayloadSize(page);

    await startCoverage(page);

    await page.goto(url, { waitUntil: "networkidle2" });

    await saveCoverageData(page);

    await inspectDOM(page);
    await savePerformanceTiming(page);
    await runAccessibilityAudit(page);
    await detectBrokenLinks(page);
    await generatePDF(page);

    const lighthouseResult = await runLighthouseAudit(url);
    await saveLighthouseScores(lighthouseResult);
    await getWebVitals(page);
    await saveCookiesAndStorage(page);
    await extractSEOMetadata(page);

    saveJSErrors(jsErrors);
    saveConsoleMessages(consoleMessages);
    saveThirdPartySummary(thirdPartyRequests);
    savePayloadSize(payloadSize);

    saveMeta(url);
  } finally {
    await browser.close();
  }
}
