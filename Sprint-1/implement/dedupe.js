function dedupe(elements) {
  const uniqueElements = [];

  // Adds only unique elements to "uniqueElements"
  for (const element of elements) {
    if (!uniqueElements.includes(element)) {
      uniqueElements.push(element);
    }
  }

  return uniqueElements;
}

module.exports = dedupe;
