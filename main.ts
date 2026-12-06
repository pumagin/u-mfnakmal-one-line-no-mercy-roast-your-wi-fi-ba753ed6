// Roast Wi-Fi — one line, no mercy.
// Writes a single brutal roast of the entrant's own Wi-Fi to entry.txt
// in the make.fun output directory. Never deletes the output directory:
// the grader mounts it as a volume, so we only create/write inside it.
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const ROOT = new URL(".", import.meta.url).pathname;

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (isAbsolute(env)) return env;
  return resolve(ROOT, env);
}

// The roast: full bars, zero backbone — it only ever fails when it matters.
const ROAST =
  "My Wi-Fi shows full bars, then dies the second the job interview starts — it's not a network, it's a coward in a router costume that only works when nobody needs it.";

const outDir = outputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ROAST + "\n", "utf8");
console.log(`Wrote ${ROAST.length} chars to ${join(outDir, "entry.txt")}`);
