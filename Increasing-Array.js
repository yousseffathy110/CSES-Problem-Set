let input = require("fs").readFileSync(0, "utf8").split("\n"),
  arr = input[1].split(" ").map(Number),
  steps = 0,
  temp = 0;

for (let i = 1; i < arr.length; i++) {
  if (arr[i] < arr[i - 1]) {
    temp = arr[i - 1] - arr[i];
    steps += temp;
    arr[i] = arr[i - 1];
  }
}

console.log(steps);
