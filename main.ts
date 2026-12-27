// Eight Arms, One Ramen Pot
// A bandana-wearing octopus chef runs a busy ramen kitchen with all
// eight arms at once: ladling broth, tossing noodles, cracking eggs,
// and plating bowls in one glorious rush-hour ballet.
// This entry program copies the artwork (entry.jpg) to the output
// directory so the contest runner can collect it.

import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const sourceImage = path.join(here, "entry.jpg");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? path.join(here, "out");

fs.mkdirSync(outputDir, { recursive: true });
const destination = path.join(outputDir, "entry.jpg");
fs.copyFileSync(sourceImage, destination);

// Read-back check: the plated bowl must match the pot, byte for byte.
const sourceBytes = fs.readFileSync(sourceImage);
const outputBytes = fs.readFileSync(destination);
if (sourceBytes.length !== outputBytes.length || !sourceBytes.equals(outputBytes)) {
  throw new Error(
    `[octopus-ramen] read-back mismatch: source ${sourceBytes.length} bytes, output ${outputBytes.length} bytes`,
  );
}

console.log(
  `[octopus-ramen] Eight arms served: copied entry.jpg (${outputBytes.length} bytes, read-back verified) to ${destination}`,
);
