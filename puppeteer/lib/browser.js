import puppeteer from "puppeteer";
import { DEBUG_PORT, VIEWPORT } from "./config.js";

export function launchBrowser() {
  return puppeteer.launch({
    headless: true,
    args: [
      `--remote-debugging-port=${DEBUG_PORT}`,
      `--window-size=${VIEWPORT.width},${VIEWPORT.height}`,
    ],
    defaultViewport: VIEWPORT,
  });
}
