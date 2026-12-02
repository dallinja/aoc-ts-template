const args = () => process.argv.slice(2);

/** Read `--name=5` or `--name 5` from the command line. */
export const readCliNumber = (name: string): number | undefined => {
  const argv = args();
  const eq = argv.find((a) => a.startsWith(`--${name}=`));
  const raw = eq
    ? eq.slice(`--${name}=`.length)
    : argv[argv.indexOf(`--${name}`) + 1];
  if (!eq && !argv.includes(`--${name}`)) return undefined;
  const v = Number(raw);
  return Number.isFinite(v) ? v : undefined;
};

/** True if `--name` is on the command line. */
export const readCliFlag = (name: string): boolean =>
  args().includes(`--${name}`);

/** Read `--day` and check it's 1–25, or exit with a usage message. */
export const requireDay = (usage: string): number => {
  const day = readCliNumber("day");
  if (day === undefined || !Number.isInteger(day) || day < 1 || day > 25) {
    console.error(`--day must be a whole number from 1 to 25\nUsage: ${usage}`);
    process.exit(1);
  }
  return day;
};
