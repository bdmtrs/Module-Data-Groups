const totalTill = require("./till.js");

// Given an object with different coin denominations and quantities
// When passed to totalTill()
// Then it should return the total amount in pounds
test("returns the total amount in pounds for different coins", () => {
  expect(
    totalTill({
      "1p": 10,
      "5p": 6,
      "50p": 4,
      "20p": 10,
    })
  ).toBe("£4.4");
});

// Given an empty object
// When passed to totalTill()
// Then it should return zero pounds
test("returns zero pounds for an empty object", () => {
  expect(totalTill({})).toBe("£0");
});
