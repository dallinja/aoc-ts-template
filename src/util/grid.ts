export type Point = [row: number, col: number];

/** Up, right, down, left */
export const DIRS4: readonly Point[] = [
  [-1, 0],
  [0, 1],
  [1, 0],
  [0, -1],
];

/** DIRS4 plus the four diagonals */
export const DIRS8: readonly Point[] = [
  ...DIRS4,
  [-1, -1],
  [-1, 1],
  [1, -1],
  [1, 1],
];

/** Lines -> 2D array of characters */
export const toGrid = (lines: string[]): string[][] =>
  lines.map((line) => [...line]);

export const inBounds = <T>(grid: T[][], [r, c]: Point) =>
  r >= 0 && r < grid.length && c >= 0 && c < (grid[r]?.length ?? 0);

/** In-bounds neighbors of a cell */
export const neighbors = <T>(
  grid: T[][],
  [r, c]: Point,
  diagonals = false
): Point[] =>
  (diagonals ? DIRS8 : DIRS4)
    .map(([dr, dc]): Point => [r + dr, c + dc])
    .filter((p) => inBounds(grid, p));

/** Every cell whose value matches */
export const findAll = <T>(grid: T[][], value: T): Point[] =>
  grid.flatMap((row, r) =>
    row.flatMap((v, c): Point[] => (v === value ? [[r, c]] : []))
  );

/** A string key for Sets and Maps: "r,c" */
export const key = ([r, c]: Point) => `${r},${c}`;
