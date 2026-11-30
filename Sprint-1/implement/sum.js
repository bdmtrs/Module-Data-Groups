function sum(elements) {
  let total = 0;

  // Adds all numerical elements to "total"
  for (const element of elements) {
    if (typeof element === "number") {
      total += element;
    }
  }

  return total;
}

module.exports = sum;
