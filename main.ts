// Last Words at One Percent — make.fun entry
// The program writes a single line: the last words of a phone battery
// at 1%, spoken to its owner just before the screen goes black.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final draft: same favour, sharper goodbye — the battery dies petty,
// and "you're welcome" is the last word it leaves its owner with.
const line =
  "I spent my last percent finding your charger. It's under the bed. You're welcome.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
