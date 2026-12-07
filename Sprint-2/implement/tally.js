function tally(items) {
  // Checks if "items" is an array
  if (!Array.isArray(items)) {
    throw new Error("Input must be an array");
  }

  const itemCounts = {};

  // Counts the occurrences of each item
  for (const item of items) {
    if (Object.hasOwn(itemCounts, item)) {
      itemCounts[item]++;
    } else {
      itemCounts[item] = 1;
    }
  }

  return itemCounts;
}

module.exports = tally;
