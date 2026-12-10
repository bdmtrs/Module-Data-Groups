/*
  Count the number of times a word appears in a given string.

  Write a function called countWords that
    - takes a string as an argument
    - returns an object where
          - the keys are the words from the string and
          - the values are the number of times the word appears in the string

  Example
  If we call countWords like this:

  countWords("you and me and you") then the target output is { you: 2, and: 2, me: 1 }

  To complete this exercise you should understand
    - Strings and string manipulation
    - Loops
    - Comparison inside if statements
    - Setting values on an object

## Advanced challenges

1. Remove all of the punctuation (e.g. ".", ",", "!", "?") to tidy up the results

2. Ignore the case of the words to find more unique words. e.g. (A === a, Hello === hello)

3. Order the results to find out which word is the most common in the input
*/

function countWords(string) {
  // Removes all punctuation marks using a regular expression with Unicode support
  const cleanString = string.replace(/\p{Punctuation}/gu, "");

  // Converts the string to lowercase
  const lowercaseString = cleanString.toLowerCase();

  // Splits the text into an array of words
  const words = lowercaseString.split(" ");

  const wordCounts = {};

  // Counts the occurrences of each word
  for (const word of words) {
    if (Object.hasOwn(wordCounts, word)) {
      wordCounts[word]++;
    } else {
      wordCounts[word] = 1;
    }
  }

  // Converts the object into an array of key-value pairs
  const wordCountPairs = Object.entries(wordCounts);

  // Sorts the entries by word count in descending order
  wordCountPairs.sort((a, b) => b[1] - a[1]);

  // Converts the sorted entries back into an object
  const sortedWordCounts = Object.fromEntries(wordCountPairs);

  return sortedWordCounts;
}

module.exports = countWords;
