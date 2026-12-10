// totalTill takes an object representing coins in a till

// Given an object of coins
// When this till object is passed to totalTill()
// Then it should return the total amount in pounds

function totalTill(till) {
  let total = 0;

  for (const [coin, quantity] of Object.entries(till)) {
    total += parseInt(coin) * quantity;
  }

  return `£${total / 100}`;
}

const till = {
  "1p": 10,
  "5p": 6,
  "50p": 4,
  "20p": 10,
};
const totalAmount = totalTill(till);

// a) What is the target output when totalTill is called with the till object
// It should return "£4.4".

// b) Why do we need to use Object.entries inside the for...of loop in this function?
// Object.entries() converts the object into an array of key-value pairs. This allows to access both the coin and its quantity in each iteration.

// c) What does coin * quantity evaluate to inside the for...of loop?
// It evaluates to NaN because "coin" is a string containing the letter "p" and cannot be automatically converted to a number.

// d) Write a test for this function to check it works and then fix the implementation of totalTill
module.exports = totalTill;