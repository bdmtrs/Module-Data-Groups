const fs = require("fs");

// Reads the input file
const input = fs.readFileSync(`${__dirname}/input.txt`, "utf8");

// Splits the input into an array of frequency changes
const frequencyChanges = input.trim().split("\n");

let frequency = 0;

// Calculates the resulting frequency
for (const change of frequencyChanges) {
  frequency += Number(change);
}

console.log(frequency);
