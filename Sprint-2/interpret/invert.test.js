const invert = require("./invert.js");

// Given an object with one property
// When passed to invert()
// Then it should swap the key and value
test("invert on an object with one property swaps the key and value", () => {
  expect(invert({ a: 1 })).toEqual({ 1: "a" });
});

// Given an object with multiple properties
// When passed to invert()
// Then it should swap the keys and values
test("invert on an object with multiple properties swaps keys and values", () => {
  expect(invert({ a: 1, b: 2, c: 3 })).toEqual({
    1: "a",
    2: "b",
    3: "c",
  });
});

// Given an empty object
// When passed to invert()
// Then it should return an empty object
test("invert on an empty object returns an empty object", () => {
  expect(invert({})).toEqual({});
});
