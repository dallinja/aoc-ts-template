import { requireDay } from "../src/util/cli.ts";
import { setupDay } from "../src/util/index.ts";

const day = requireDay("npm run setup -- --day=N");
const { dir, created } = setupDay(day);

console.log(
  created.length
    ? `Created ${created.join(", ")} in ${dir}`
    : `${dir} is already set up`
);
