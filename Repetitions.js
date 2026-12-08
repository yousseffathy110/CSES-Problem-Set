const input = require("fs").readFileSync(0, "utf8").trim();

let temp = 1;
let count = 1;

for (let i = 0; i < input.length - 1; i++) {
  if (input[i] === input[i + 1]) {
    count++;
  } else {
    temp = Math.max(temp, count);
    count = 1;
  }
}

console.log(Math.max(temp, count));
