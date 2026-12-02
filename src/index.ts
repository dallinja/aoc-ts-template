import { formatDay } from "./util";

const readCliNumber = (name: string): number | undefined => {
  const argv = process.argv.slice(2);
  const eq = argv.find((a) => a.startsWith(`--${name}=`));
  if (eq) {
    const v = Number(eq.slice(`--${name}=`.length));
    return Number.isFinite(v) ? v : undefined;
  }

  const idx = argv.indexOf(`--${name}`);
  if (idx !== -1 && idx + 1 < argv.length) {
    const v = Number(argv[idx + 1]);
    return Number.isFinite(v) ? v : undefined;
  }

  return undefined;
};

const cliDay = readCliNumber("day");
const cliPart = readCliNumber("part");

// Support both `npm start --day=1 --part=1` (npm_config_*) and
// `npm start -- --day=1 --part=1` (plain CLI args). parseInput reads
// npm_config_day, so copy CLI values there.
if (!process.env.npm_config_day && cliDay !== undefined)
  process.env.npm_config_day = String(cliDay);
if (!process.env.npm_config_part && cliPart !== undefined)
  process.env.npm_config_part = String(cliPart);

const day = Number(process.env.npm_config_day ?? 0);
const part = Number(process.env.npm_config_part ?? 0);

const outputSolution = (part: number) =>
  console.log(
    `Day ${day} | Part ${part} - Solution: ${
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require(`./day${formatDay(day)}/part${part}.js`).default
    }`
  );

const validate = (type: "day" | "part", num: number, max: number) => {
  if (!Number.isInteger(num) || num < 1 || num > max)
    throw new Error(
      `The ${type} must be a number between 1 and ${max}, you entered ${num}`
    );
};

validate("day", day, 25);
validate("part", part, 2);

outputSolution(part);
