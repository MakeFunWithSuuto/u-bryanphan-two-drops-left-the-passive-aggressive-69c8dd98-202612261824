import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NOTE =
  "Warm thanks to whoever left two drops in the pot—great teamwork, saving one for the rest of us and one for the burner.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const line = NOTE.trim();

  if (line.length < 1 || line.length > 180 || /[\r\n]/.test(line)) {
    throw new Error(`Invalid entry length or format: ${line.length} chars`);
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
