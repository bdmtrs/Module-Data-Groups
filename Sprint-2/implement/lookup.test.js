const createLookup = require("./lookup.js");

// Given an array with multiple country and currency code pairs
// When passed to createLookup()
// Then it should return an object with country codes as keys and currency codes as values
test("creates a country currency code lookup for multiple codes", () => {
  expect(
    createLookup([
      ["US", "USD"],
      ["CA", "CAD"],
    ])
  ).toEqual({
    US: "USD",
    CA: "CAD",
  });
});

// Given an empty array
// When passed to createLookup()
// Then it should return an empty object
test("creates an empty lookup for an empty array", () => {
  expect(createLookup([])).toEqual({});
});

/*

Create a lookup object of key value pairs from an array of code pairs

Acceptance Criteria:

Given
 - An array of arrays representing country code and currency code pairs
   e.g. [['US', 'USD'], ['CA', 'CAD']]

When
 - createLookup function is called with the country-currency array as an argument

Then
 - It should return an object where:
 - The keys are the country codes
 - The values are the corresponding currency codes

Example
Given: [['US', 'USD'], ['CA', 'CAD']]

When
createLookup(countryCurrencyPairs) is called

Then
It should return:
 {
   'US': 'USD',
   'CA': 'CAD'
 }
*/
