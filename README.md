# Advent of Code TypeScript template

Forked from [izexi/aoc-ts-template](https://github.com/izexi/aoc-ts-template). Needs Node 22.18 or newer, which runs TypeScript files directly, so there's no build step.

## Starting a new year

Each year gets its own repo, created from this template:

```sh
gh repo create aoc-ts-YYYY --template dallinja/aoc-ts-template --public --clone
cd aoc-ts-YYYY
npm install
cp .env.example .env   # then fill in AOC_YEAR and AOC_SESSION
```

Or, on GitHub, use **Use this template → Create a new repository** on the template's page, then clone it.

- `AOC_SESSION` is your adventofcode.com session cookie. Log in, open your browser's dev tools, and copy the `session` cookie for adventofcode.com.
- Rename the project for the year: change `name` in `package.json` and the title at the top of this README.
- The new repo starts with a single commit and isn't linked to the template, so later template changes don't reach it. Copy them over by hand if you want them.
- Public is fine: inputs are gitignored (see below).

## Each day

```sh
npm run fetch -- --day=7               # creates src/day07/ and downloads your input
# paste the example from the puzzle into src/day07/inputSample.txt
npm start -- --day=7 --part=1 --sample # run against the example
npm start -- --day=7 --part=1          # run against your input
npm start -- --day=7                   # run both parts
```

- `npm run setup -- --day=7` creates the day folder without downloading anything. Neither `setup` nor `fetch` overwrites files that already exist.
- `npm run fetch` won't download an input you already have. Pass `--force` to download it again, or `--year=2024` to use a different year from `.env`.
- `--day 7` (with a space) works as well as `--day=7`. The `--` after `npm start` is required: without it npm 11+ treats the flags as npm settings.

Each run prints the answer and how long it took:

```
Day 7 | Part 1 (sample): 3749  [0.4 ms]  ✓ matches sample
```

### Part files

`npm run setup` (and `fetch`) creates `part1.ts` and `part2.ts` like this:

```ts
import { parseInput } from "../util/index.ts";

/** The example's answer. When set, `--sample` runs check against it. */
export const sampleAnswer = undefined;

export default function run() {
  const input = parseInput();

  // TODO: Complete Part 1
  return input.length;
}
```

Return your answer from `run()`. Set `sampleAnswer` to the example's answer from the puzzle text, and `--sample` runs will show ✓ or ✗ (and exit with an error on a mismatch).

### Inputs aren't committed

`input.txt` and `inputSample.txt` are gitignored, because Advent of Code asks people not to share their inputs or puzzle text publicly. Run `npm run fetch` again on a new machine to get them back.

## `parseInput`

Reads the current day's input with trailing newlines removed. On `--sample` runs it reads `inputSample.txt` instead; to force that in code, pass `sample: true`.

| Call                                                      | Input                       | Result                        |
| --------------------------------------------------------- | --------------------------- | ----------------------------- |
| `parseInput()`                                            | `A`⏎`B`⏎`C`                 | `["A", "B", "C"]`             |
| `parseInput({ split: { mapper: Number } })`               | `1`⏎`2`⏎`3`                 | `[1, 2, 3]`                   |
| `parseInput({ split: { delimiter: "," } })`               | `a,b,c`                     | `["a", "b", "c"]`             |
| `parseInput({ split: { delimiter: "\n\n" } })`            | blank-line-separated groups | one string per group          |
| `parseInput({ split: false })`                            | anything                    | the whole input as one string |
| `parseInput({ split: { mapper: (n) => Number(n) * 2 } })` | `1`⏎`2`                     | `[2, 4]`                      |

`mapper` is called like an `Array#map` callback: `(line, index, allLines)`.

## Other helpers

Import from `../util/index.ts`:

- `ints("x=3, y=-4")` → `[3, -4]`: every integer in a string
- `sum([1, 2, 3])` → `6`
- Grids: `toGrid(lines)` makes a `string[][]`. `neighbors(grid, [r, c], diagonals?)` gives the in-bounds neighbors of a cell, `inBounds(grid, [r, c])` checks a point, `findAll(grid, "S")` finds every matching cell, `key([r, c])` gives `"r,c"` for Sets and Maps, and `DIRS4` / `DIRS8` hold the direction offsets.

## Scripts

| Script                                       | What it does                                                  |
| -------------------------------------------- | ------------------------------------------------------------- |
| `npm start -- --day=N [--part=N] [--sample]` | Run a day                                                     |
| `npm run setup -- --day=N`                   | Create `src/dayNN/`                                           |
| `npm run fetch -- --day=N`                   | Create `src/dayNN/` and download the input                    |
| `npm run typecheck`                          | Type-check everything (Node doesn't check types when running) |
| `npm run lint`                               | ESLint                                                        |
| `npm run format`                             | Prettier                                                      |
