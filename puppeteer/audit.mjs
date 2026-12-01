import { DEFAULT_URL } from "./lib/config.js";
import { runAudit } from "./lib/runAudit.js";
import { publishResults } from "./lib/publishResults.js";

const url = process.argv[2] ?? DEFAULT_URL;

await runAudit(url);
publishResults();
