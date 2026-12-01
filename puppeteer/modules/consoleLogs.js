import { writeJson } from "../lib/output.js";

export function trackConsoleMessages(page) {
  const consoleMessages = [];
  page.on("console", (msg) => {
    consoleMessages.push({
      type: msg.type(),
      text: msg.text(),
    });
  });
  return consoleMessages;
}

export function saveConsoleMessages(consoleMessages) {
  writeJson("console-logs.json", consoleMessages);
}
