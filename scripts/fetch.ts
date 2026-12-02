import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { readCliFlag, readCliNumber, requireDay } from "../src/util/cli.ts";
import { setupDay } from "../src/util/index.ts";

// Load .env if there is one
try {
  process.loadEnvFile();
} catch {
  // no .env; rely on the environment
}

const usage = "npm run fetch -- --day=N [--year=YYYY] [--force]";
const day = requireDay(usage);
const year = readCliNumber("year") ?? Number(process.env.AOC_YEAR);
const force = readCliFlag("force");

function fail(msg: string): never {
  console.error(msg);
  process.exit(1);
}

if (!Number.isInteger(year) || year < 2015)
  fail(`Set AOC_YEAR in .env or pass --year\nUsage: ${usage}`);

const session = process.env.AOC_SESSION;
if (!session)
  fail(
    "Set AOC_SESSION in .env to your adventofcode.com session cookie (see .env.example)"
  );

// Puzzles unlock at midnight US Eastern (UTC-5) on Dec N
const unlock = Date.UTC(year, 11, day, 5);
if (Date.now() < unlock)
  fail(`Day ${day} of ${year} unlocks at ${new Date(unlock).toLocaleString()}`);

const { dir } = setupDay(day);
const file = join(dir, "input.txt");

// Don't download what we already have
if (!force && readFileSync(file, "utf-8").trim()) {
  console.log(`${file} already has input (use --force to download again)`);
  process.exit(0);
}

const res = await fetch(`https://adventofcode.com/${year}/day/${day}/input`, {
  headers: {
    Cookie: `session=${session}`,
    // adventofcode.com asks automated tools to identify themselves
    "User-Agent":
      process.env.AOC_USER_AGENT ??
      "aoc-ts-template input fetcher (node fetch)",
  },
});

if (!res.ok)
  fail(
    `Download failed: ${res.status} ${res.statusText}\n${(await res.text()).trim()}` +
      (res.status === 400 || res.status === 500
        ? "\nYour AOC_SESSION may have expired. Copy a fresh one from the browser."
        : "")
  );

writeFileSync(file, await res.text());
console.log(`Saved day ${day} input to ${file}`);
