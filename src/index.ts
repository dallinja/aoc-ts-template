import { existsSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { readCliFlag, readCliNumber, requireDay } from "./util/cli.ts";
import { dayDir } from "./util/index.ts";

const usage = "npm start -- --day=N [--part=1|2] [--sample]";
const day = requireDay(usage);
const onlyPart = readCliNumber("part");
const sample = readCliFlag("sample");

if (onlyPart !== undefined && onlyPart !== 1 && onlyPart !== 2) {
  console.error(`--part must be 1 or 2\nUsage: ${usage}`);
  process.exit(1);
}

if (!existsSync(dayDir(day))) {
  console.error(
    `Day ${day} isn't set up yet. Run: npm run setup -- --day=${day}`
  );
  process.exit(1);
}

// parseInput() reads these
process.env.AOC_DAY = String(day);
process.env.AOC_SAMPLE = sample ? "1" : "";

interface DayModule {
  default: () => unknown;
  sampleAnswer?: unknown;
}

let failed = false;

for (const part of onlyPart ? [onlyPart] : [1, 2]) {
  const file = join(dayDir(day), `part${part}.ts`);
  const mod = (await import(pathToFileURL(file).href)) as DayModule;

  const start = performance.now();
  const answer = mod.default();
  const ms = performance.now() - start;

  let check = "";
  if (sample && mod.sampleAnswer !== undefined) {
    const ok = String(answer) === String(mod.sampleAnswer);
    check = ok ? "  ✓ matches sample" : `  ✗ expected ${mod.sampleAnswer}`;
    if (!ok) failed = true;
  }

  console.log(
    `Day ${day} | Part ${part}${sample ? " (sample)" : ""}: ${answer}  [${ms.toFixed(1)} ms]${check}`
  );
}

if (failed) process.exit(1);
