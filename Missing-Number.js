const input = require("fs").readFileSync(0, "utf8").split("\n");
const target = parseInt(input[0]);
const x = input[1].trim().split(" ").map(Number);
const valuesSet = new Set();

x.forEach((element) => valuesSet.add(element));

for (let index = 1; index <= target; index++) {
  if (!valuesSet.has(index)) {
    console.log(index);
    return;
  }
}
