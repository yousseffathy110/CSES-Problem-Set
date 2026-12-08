let n = parseInt(require("fs").readFileSync(0, "utf8")),
  i = `${n} `;

while (n !== 1) {
  if (n % 2 == 0) {
    n /= 2;
    i += `${n} `;
  } else {
    n = n * 3 + 1;
    i += `${n} `;
  }
}

console.log(i);
