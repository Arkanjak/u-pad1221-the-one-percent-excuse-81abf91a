import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line =
  "At 1% I'm not dying, I'm quitting the group project where I did all the work and you presented.";

function writeTo(target: string): boolean {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
    return true;
  } catch {
    return false;
  }
}

const here = import.meta.dirname;
const candidates = [
  "/output/entry.txt",
  join(here, "output", "entry.txt"),
  join(here, "entry.txt"),
];

let wrote = false;
for (const target of candidates) {
  wrote = writeTo(target) || wrote;
}

if (!wrote) {
  throw new Error("could not write entry.txt");
}
