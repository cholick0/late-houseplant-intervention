// The Funniest One-Line Late Excuse — make.fun entry.
// Final excuse: a plant, an intervention, and documentary evidence.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late — my houseplant staged an intervention about my watering schedule, and it brought charts.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, excuse + "\n", "utf8");
console.log(excuse);
