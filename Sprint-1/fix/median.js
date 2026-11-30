// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {
  // Checks if "list" is an array
  if (!Array.isArray(list)) return null;

  // Creates a new array containing only numbers
  const numbers = [];

  for (const item of list) {
    if (typeof item === "number") numbers.push(item);
  }

  // Returns null if there are no numbers
  if (numbers.length === 0) return null;

  // Sorts the numbers in ascending order
  numbers.sort((a, b) => a - b);

  // Finds the middle index
  const middleIndex = Math.floor(numbers.length / 2);

  // Calculates the median based on the number of elements
  let median;

  if (numbers.length % 2 === 0) {
    median = (numbers[middleIndex - 1] + numbers[middleIndex]) / 2;
  } else {
    median = numbers[middleIndex];
  }

  return median;
}

module.exports = calculateMedian;
