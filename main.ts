// SPDX-License-Identifier: MIT
// One Funny Line — writes a single original joke to /output/entry.txt.
// Runs on Node 22 (type stripping); stdlib only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I asked my AI assistant to act more human. Now it leaves me on read.";

// Setup promises a human touch; the payoff is the most human habit of all.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
