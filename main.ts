import * as fs from "node:fs";

const line =
  "If your AI coding agent needs you to babysit every diff, you did not hire a pair programmer, you adopted a very fast intern who never learns.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n", "utf8");
