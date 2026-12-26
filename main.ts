import fs from "node:fs";

const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const result = text
  .split("\n")
  .map((line) => line.replace(/(.)(.)/gsu, "$2$1"))
  .join("\n");
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", result);
