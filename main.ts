import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The 5 A.M. Alarm Clock Text-Off: one cheerful, faintly smug line.
// Appliance-gossip angle: the alarm has already told the coffee machine,
// so staying in bed now disappoints two appliances at once.
const line =
  "Good morning. I told the coffee machine you were getting up, so now two appliances will be disappointed.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");
