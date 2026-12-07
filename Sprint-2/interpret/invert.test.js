const invert = require("./invert.js");

test("invert on an object with one property swaps the key and value", () => {
  expect(invert({ a: 1 })).toEqual({ 1: "a" });
});

test("invert on an object with multiple properties swaps keys and values", () => {
  expect(invert({ a: 1, b: 2, c: 3 })).toEqual({
    1: "a",
    2: "b",
    3: "c",
  });
});

test("invert on an empty object returns an empty object", () => {
  expect(invert({})).toEqual({});
});
