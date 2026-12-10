function createLookup(currencyPairs) {
  const currencyLookup = {};

  // Adds each country code and its currency code to "currencyLookup"
  for (const pair of currencyPairs) {
    const countryCode = pair[0];
    const currencyCode = pair[1];

    currencyLookup[countryCode] = currencyCode;
  }

  return currencyLookup;
}

module.exports = createLookup;
