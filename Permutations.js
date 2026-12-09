const n = Number(require("fs").readFileSync(0, "utf8").trim());

if (n === 2 || n === 3) {
  console.log("NO SOLUTION");
} else {
  const result = [];
  for (let i = 2; i <= n; i += 2) result.push(i); // evens
  for (let i = 1; i <= n; i += 2) result.push(i); // odds
  console.log(result.join(" "));
}
