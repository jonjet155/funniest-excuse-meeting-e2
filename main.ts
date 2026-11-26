// The Funniest Excuse for Skipping a Meeting
// make.fun entry — u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163
//
// Writes the entry text to <output>/entry.txt — exactly 102 chars,
// no trailing newline, no extra output, no network. Stdlib only.
// Output dir: $MAKEFUN_OUTPUT_DIR, else /output.

import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "I can't make it — my out-of-office reply already attended, took notes, and has been promoted above me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
