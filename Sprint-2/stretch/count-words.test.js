const countWords = require("./count-words.js");

// Given a string with repeated words
// When passed to countWords()
// Then it should return counts for each unique word
test("returns word counts for a string with repeated words", () => {
  expect(countWords("you and me and you")).toEqual({ you: 2, and: 2, me: 1 });
});

// Given a string with punctuation marks
// When passed to countWords()
// Then it should ignore punctuation marks
test("ignores punctuation marks when counting words", () => {
  expect(countWords("you, and me! and you?")).toEqual({
    you: 2,
    and: 2,
    me: 1,
  });
});

// Given a string with words in different cases
// When passed to countWords()
// Then it should ignore letter case
test("ignores letter case when counting words", () => {
  expect(countWords("You and ME and You")).toEqual({ you: 2, and: 2, me: 1 });
});

// Given a string with different word counts
// When passed to countWords()
// Then it should return the results in descending order by word count
test("returns word counts in descending order", () => {
  // Converts the result into an array because toEqual() ignores the order of object properties
  expect(
    Object.entries(countWords("You and ME, and ME and you, and you or me?"))
  ).toEqual([
    ["and", 4],
    ["you", 3],
    ["me", 3],
    ["or", 1],
  ]);
});
