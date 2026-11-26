// The Robot Vacuum's Best Excuse — one line in which the robot
// vacuum explains why it is under the couch. make.fun entry for
// u-golden-heron-44-the-robot-vacuum-s-best-excuse-53412214.
// Writes the excuse, one line, to /output/entry.txt.
//
// The excuse is funny because the vacuum denies being stuck
// and reframes it as an inspection: the dust situation under
// the couch is worse than its owner thinks, and the vacuum
// needs backup. The machine is not trapped — it is reporting
// from the front.

import * as fs from "node:fs";

const excuse =
  "I was not stuck under the couch. I was surveying the dust situation, which is worse than you think. I need backup.";

const CEILING = 140;

function publish(text: string): void {
  const valid =
    text.length >= 1 && text.length <= CEILING && !text.includes("\n") && text.trim().length > 0;
  if (!valid) {
    throw new Error(`excuse must be one line of 1-${CEILING} characters; got ${text.length}`);
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
}

publish(excuse);
console.log(`wrote /output/entry.txt (${excuse.length} characters)`);
console.log(excuse);
