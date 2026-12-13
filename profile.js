// profile.js - prints a short profile card using well-named variables

// Facts that don't change -> const
const firstName = "Davit";
const lastName = "Andriadze";
const city = "Tbilisi";
const favoriteLanguage = "JavaScript";

// Facts that can change -> let
let age = 22;
let sessionsDone = 1;
let isStudent = true;
let hasLaptop = true;

// Later in the code a let variable gets a new value
sessionsDone = sessionsDone + 1;

// Print the card with template literals and ${}
console.log("==============================");
console.log(`  Profile card: ${firstName} ${lastName}`);
console.log("==============================");
console.log(`Name:              ${firstName} ${lastName}`);
console.log(`City:              ${city}`);
console.log(`Age:               ${age}`);
console.log(`Favorite language: ${favoriteLanguage}`);
console.log(`Sessions done:     ${sessionsDone}`);
console.log(`Student:           ${isStudent}`);
console.log(`Has a laptop:      ${hasLaptop}`);
console.log("==============================");

// typeof for three variables
console.log(`typeof firstName: ${typeof firstName}`);
console.log(`typeof age: ${typeof age}`);
console.log(`typeof isStudent: ${typeof isStudent}`);
