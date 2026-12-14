import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const entry =
  "Borrowed Light Day: at dusk put a lamp in your window, wave to one passerby, " +
  "and agree without words that the dark is temporary.";

function outputPath(): string {
  try {
    mkdirSync("/output", { recursive: true });
    return "/output/entry.txt";
  } catch {
    const local = join(process.cwd(), "output");
    mkdirSync(local, { recursive: true });
    return join(local, "entry.txt");
  }
}

const target = outputPath();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, entry, "utf8");
console.log(`${entry.length} characters -> ${target}`);
