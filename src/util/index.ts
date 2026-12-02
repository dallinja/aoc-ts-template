import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export * from "./grid.ts";

export const formatDay = (day: number | string) =>
  day.toString().padStart(2, "0");

/** Absolute path to src/dayNN */
export const dayDir = (day: number | string) =>
  join(import.meta.dirname, "..", `day${formatDay(day)}`);

interface SplitOptions<T> {
  /** What to split the input by. Default `"\n"` */
  delimiter?: string;
  /** Map each piece, like `Array#map`. Default: leave as strings */
  mapper?: (e: string, i: number, a: string[]) => T;
}

interface InputOptions {
  /**
   * Read inputSample.txt instead of input.txt. Normally you don't need this:
   * `npm start -- --day=N --part=N --sample` switches every parseInput call.
   */
  sample?: boolean;
}

export function parseInput(
  options?: { split?: { delimiter?: string } } & InputOptions
): string[];
export function parseInput(options: { split: false } & InputOptions): string;
export function parseInput<T>(
  options: { split: SplitOptions<T> } & InputOptions
): T[];
/**
 * Read the current day's input.txt (or inputSample.txt) with trailing
 * newlines removed, then split it into lines (or by `split.delimiter`).
 */
export function parseInput<T>({
  split,
  sample = process.env.AOC_SAMPLE === "1",
}: { split?: SplitOptions<T> | false } & InputOptions = {}) {
  const day = process.env.AOC_DAY;
  if (!day)
    throw new Error("parseInput() needs AOC_DAY; run days with `npm start`");

  const file = join(dayDir(day), sample ? "inputSample.txt" : "input.txt");
  const input = readFileSync(file, "utf-8").replace(/(\r?\n)+$/, "");
  if (!input)
    throw new Error(
      `${file} is empty. ${
        sample ? "Paste the example input into it." : "Run `npm run fetch`."
      }`
    );

  if (split === false) return input;

  const pieces = input.split(split?.delimiter ?? "\n");
  const mapper = split?.mapper;
  return mapper ? pieces.map(mapper) : pieces;
}

/** All integers in a string, including negatives: "x=3, y=-4" -> [3, -4] */
export const ints = (s: string): number[] =>
  (s.match(/-?\d+/g) ?? []).map(Number);

export const sum = (ns: number[]) => ns.reduce((a, b) => a + b, 0);

const genTemplate = (
  part: 1 | 2
) => `import { parseInput } from "../util/index.ts";

/** The example's answer. When set, \`--sample\` runs check against it. */
export const sampleAnswer = undefined;

export default function run() {
  const input = parseInput();

  // TODO: Complete Part ${part}
  return input.length;
}
`;

/** Create src/dayNN with empty inputs and part stubs. Keeps existing files. */
export const setupDay = (day: number) => {
  const dir = dayDir(day);
  mkdirSync(dir, { recursive: true });
  const files: Record<string, string> = {
    "input.txt": "",
    "inputSample.txt": "",
    "part1.ts": genTemplate(1),
    "part2.ts": genTemplate(2),
  };
  const created = Object.entries(files)
    .filter(([name]) => !existsSync(join(dir, name)))
    .map(([name, content]) => {
      writeFileSync(join(dir, name), content);
      return name;
    });
  return { dir, created };
};
