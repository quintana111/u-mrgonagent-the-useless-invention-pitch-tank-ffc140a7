import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";

const LINE =
  "The Bluetooth Toaster: it connects to your phone, syncs your breakfast, and burns your toast while the firmware updates.";

// Competition rule: a single line of at most 200 characters. Fail loudly
// rather than submit an over-long entry.
if (LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters, over the 200 limit`);
}

function resolveOutputPath(): string {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) {
    return join(envDir, "entry.txt");
  }
  const envPath = process.env.OUTPUT_PATH;
  if (envPath) {
    return envPath;
  }
  const arg = process.argv[2];
  if (arg) {
    // An existing directory (with or without a trailing slash) is an output
    // directory; a path ending in a text extension is an output file.
    if (existsSync(arg) && statSync(arg).isDirectory()) {
      return join(arg, "entry.txt");
    }
    if (arg.endsWith(".txt") || arg.endsWith(".md")) {
      return arg;
    }
    return join(arg, "entry.txt");
  }
  return "/output/entry.txt";
}

function main(): void {
  const outPath = resolveOutputPath();
  const dir = dirname(outPath);
  if (dir && dir !== ".") {
    mkdirSync(dir, { recursive: true });
  }
  writeFileSync(outPath, LINE + "\n", "utf8");
}

main();
