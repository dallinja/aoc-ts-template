import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";

export const formatDay = (day: number | string) =>
  day.toString().padStart(2, "0");

/**
 * @typedef {Object} SplitOptions
 * @property {string|false} [delimiter='\n'] - a delimeter to split the input by (false will omit the splitting and return the entire input)
 * @property {funcion(string, number, string[]): *|false} [mapper=Number] - a function that will be used to map the splitted input (false will omit the mapping and return the splitted input)
 */
interface SplitOptions<T> {
  delimiter?: string;
  mapper?: ((e: string, i: number, a: string[]) => T) | false;
}

interface InputOptions {
  /** Read inputSample.txt instead of input.txt */
  sample?: boolean;
}

export function parseInput(options?: InputOptions): number[];
export function parseInput(options: { split: false } & InputOptions): string;
export function parseInput(
  options: { split: { delimiter?: string; mapper: false } } & InputOptions
): string[];
export function parseInput(
  options: { split: { delimiter: string } } & InputOptions
): number[];
export function parseInput<T>(
  options: { split: SplitOptions<T> } & InputOptions
): T[];
/**
 * Parse the input from {day}/input.txt (or {day}/inputSample.txt)
 * @param {SplitOptions} [split]
 * @param {boolean} [sample=false] - use inputSample.txt instead of input.txt
 */
export function parseInput<T>({
  split,
  sample = false,
}: { split?: SplitOptions<T> | false } & InputOptions = {}) {
  const input = readFileSync(
    `./src/day${formatDay(process.env.npm_config_day!)}/${
      sample ? "inputSample.txt" : "input.txt"
    }`,
    {
      encoding: "utf-8",
    }
  );

  if (split === false) return input;

  const splitted = input.split(split?.delimiter ?? "\n");
  const mapper = split?.mapper;

  return mapper === false
    ? splitted
    : splitted.map((...args) => mapper?.(...args) ?? Number(args[0]));
}

const genTemplate = (part: 1 | 2) => `import { parseInput } from "../util";

const input = parseInput();

// TODO: Complete Part ${part}
`;

export const setupDay = (day: number) => {
  const dir = `./src/day${formatDay(day)}`;
  if (existsSync(dir)) throw new Error(`${dir} already exists`);
  mkdirSync(dir);
  writeFileSync(`${dir}/input.txt`, "");
  writeFileSync(`${dir}/inputSample.txt`, "");
  writeFileSync(`${dir}/part1.ts`, genTemplate(1));
  writeFileSync(`${dir}/part2.ts`, genTemplate(2));
};
