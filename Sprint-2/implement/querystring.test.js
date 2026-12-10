// In the prep, we implemented a function to parse query strings.
// Unfortunately, it contains several bugs!
// Below is one test case for an edge case the implementation doesn't handle well.
// Fix the implementation for this test, and try to think of as many other edge cases as possible - write tests and fix those too.

const parseQueryString = require("./querystring.js");

// Given a query string with a value containing an equals sign
// When passed to parseQueryString()
// Then it should preserve the full value
test("parses querystring values containing =", () => {
  expect(parseQueryString("equation=x=y+1")).toEqual({
    equation: "x=y+1",
  });
});

// Given a query string with multiple parameters
// When passed to parseQueryString()
// Then it should return an object containing all parameters and their values
test("parses a querystring with multiple parameters", () => {
  expect(parseQueryString("param1=a&param2=b")).toEqual({
    param1: "a",
    param2: "b",
  });
});

// Given a query string with an empty parameter value
// When passed to parseQueryString()
// Then it should preserve the empty value
test("parses a querystring with an empty value", () => {
  expect(parseQueryString("param=")).toEqual({
    param: "",
  });
});

// Given an empty query string
// When passed to parseQueryString()
// Then it should return an empty object
test("parses an empty querystring", () => {
  expect(parseQueryString("")).toEqual({});
});
