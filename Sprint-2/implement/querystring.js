function parseQueryString(queryString) {
  const queryParams = {};

  if (queryString.length === 0) {
    return queryParams;
  }

  const keyValuePairs = queryString.split("&");

  for (const pair of keyValuePairs) {
    // Finds the first "=" character
    const separatorIndex = pair.indexOf("=");

    // Extracts the key and value
    const key = pair.slice(0, separatorIndex);
    const value = pair.slice(separatorIndex + 1);

    queryParams[key] = value;
  }

  return queryParams;
}

module.exports = parseQueryString;
