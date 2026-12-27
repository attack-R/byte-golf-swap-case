import * as fs from "node:fs";
const name = fs.readdirSync("/input")[0];
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out",
  fs.readFileSync("/input/" + name).map((byte) =>
    (byte | 32) >= 97 && (byte | 32) <= 122 ? byte ^ 32 : byte));
