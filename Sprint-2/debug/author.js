// Predict and explain first...
/*
  The program will not work, because a "for...of" loop works with arrays but not with objects.
  The loop should use "Object.values(author)", which gives an array of the property values.
*/

// This program attempts to log out all the property values in the object.
// But it isn't working. Explain why first and then fix the problem

const author = {
  firstName: "Zadie",
  lastName: "Smith",
  occupation: "writer",
  age: 40,
  alive: true,
};

for (const value of Object.values(author)) {
  console.log(value);
}
