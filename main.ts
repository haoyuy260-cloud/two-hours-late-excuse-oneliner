import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: specific culprit (overnight update flipped the alarm to PM),
// honest admission, immediate action, and a small coffee bribe to soften it.
const line: string =
  "Sorry, my phone updated overnight and reset my alarm to PM; I just woke up, leaving now, coffee's on me.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath: string = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", { mode: 0o644 });
chmodSync(entryPath, 0o644);
