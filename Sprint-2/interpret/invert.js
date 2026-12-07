// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

/*
Initial implementation:

  function invert(obj) {
    const invertedObj = {};

    for (const [key, value] of Object.entries(obj)) {
      invertedObj.key = value;
    }

    return invertedObj;
  }

  module.exports = invert;
*/

// a) What is the current return value when invert is called with { a : 1 }
// Returns { key: 1 }

// b) What is the current return value when invert is called with { a: 1, b: 2 }
// Returns { key: 2 }

// c) What is the target return value when invert is called with {a : 1, b: 2}
// Should return { "1": "a", "2": "b" }

// c) What does Object.entries return? Why is it needed in this program?
// Object.entries() returns an array of key-value pairs
// It allows to access both the key and value in each iteration

// d) Explain why the current return value is different from the target output
// The code always uses "key" as a fixed property name instead of the value of the variable
// Each iteration replaces the previous value
// The keys and values are not swapped

// e) Fix the implementation of invert (and write tests to prove it's fixed!)
function invert(obj) {
  const invertedObj = {};

  // Swaps the keys and values of the object
  for (const [key, value] of Object.entries(obj)) {
    invertedObj[value] = key;
  }

  return invertedObj;
}

module.exports = invert;
