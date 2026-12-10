function contains(object, property) {
  // Checks if "object" is a valid object
  if (typeof object !== "object" || Array.isArray(object)) {
    return false;
  }

  // Checks if the object contains the property
  return Object.hasOwn(object, property);
}

module.exports = contains;
