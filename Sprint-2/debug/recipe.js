// Predict and explain first...
/*
  The program will not print the ingredients correctly.
  The ${recipe} part uses the whole "recipe" object, so it prints "[object Object]".
  It should use the "ingredients" list instead, with a loop that prints each item on a new line.
*/

// This program should log out the title, how many it serves and the ingredients.
// Each ingredient should be logged on a new line
// How can you fix it?

const recipe = {
  title: "bruschetta",
  serves: 2,
  ingredients: ["olive oil", "tomatoes", "salt", "pepper"],
};

console.log(`${recipe.title} serves ${recipe.serves}
  ingredients:`);
for (const item of recipe.ingredients) {
  console.log(item);
}
