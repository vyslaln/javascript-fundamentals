// Task 2.4: Age calculator (#9)
// Calculates my age in years, months and days, and checks some conditions.
// Uses variables, arithmetic, comparison and logical operators.

const currentYear = 2026;
const birthYear = 2005;

const age = currentYear - birthYear;

const ageInMonths = age * 12;
const ageInDays = age * 365;

const isAdult = age >= 18;

const targetAge = 30;
const yearsUntil30 = targetAge - age;

const isInTwenties = age >= 20 && age < 30;

console.log("------------ AGE CALCULATOR -------------");
console.log("Age: " + age);
console.log("Age in months: " + ageInMonths);
console.log("Age in days (approx.): " + ageInDays);
console.log("Is adult: " + isAdult);
console.log("Years until " + targetAge + ": " + yearsUntil30);
console.log("Is in twenties: " + isInTwenties);
console.log("-----------------------------------------");