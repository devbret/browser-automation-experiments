import fs from "fs";
import path from "path";
import { RESULTS_DIR, VISUALIZER_DATA_DIR } from "./config.js";

export function publishResults() {
  const sourceDir = path.resolve(RESULTS_DIR);
  const targetDir = path.resolve(VISUALIZER_DATA_DIR);

  fs.mkdirSync(targetDir, { recursive: true });

  fs.readdirSync(targetDir).forEach((file) => {
    if (file.endsWith(".json")) {
      fs.unlinkSync(path.join(targetDir, file));
      console.log(`Deleted old file: ${file}`);
    }
  });

  fs.readdirSync(sourceDir).forEach((file) => {
    if (file.endsWith(".json")) {
      const src = path.join(sourceDir, file);
      const dest = path.join(targetDir, file);
      fs.copyFileSync(src, dest);
      console.log(`Copied new file: ${file}`);
    }
  });
}
