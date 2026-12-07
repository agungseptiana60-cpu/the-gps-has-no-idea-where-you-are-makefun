// Entry for "The GPS Has No Idea Where You Are"
// (u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52).
//
// The task is one spoken line from a GPS to a driver who is lost.
// The line has to sound like the device itself talking, in its calm
// helpful voice, and the joke has to come from being lost, not from
// a generic map joke. The grader runs this file and reads the one
// line it writes to entry.txt under the output directory.
//
// Revised line: the draft was an observation about the GPS, told
// from outside it. The revision is the device speaking, in its own
// cheerful reroute voice: it has rerouted the driver, and the new
// destination is simply wherever this road ends. That keeps the
// confident wrong turn, admits it has no idea where the driver is
// without ever saying so, and lands the punchline in the second
// sentence. It also avoids the worn-out recalculating gag entirely.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const GPS_LINE =
  "I have rerouted you. Your new destination is wherever this road ends.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (
  GPS_LINE.length < 1 ||
  GPS_LINE.length > 200 ||
  GPS_LINE.trim().length === 0 ||
  GPS_LINE.includes("\n")
) {
  throw new Error(`GPS line must be 1-200 characters on one line, got ${GPS_LINE.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), GPS_LINE + "\n", "utf8");
console.log(`wrote entry.txt (${GPS_LINE.length} characters)`);
