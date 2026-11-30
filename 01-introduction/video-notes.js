// ================== COMMENTS ================================
// "//" is used for single-line comments.

// Veysel Alan

/*
Multi-line comment: starts with slash-star, ends with star-slash.
Everything between these marks is ignored by JavaScript.
*/

/*
Veysel
Alan
*/

// ================== CONSOLE.LOG ================================
console.log(1);
console.log("1");
console.log('1');

// When you add a string and a number, JavaScript joins them as strings (concatenation)
console.log(1+1);
console.log("1"+1);

// console.log is a JavaScript function that prints values to the console.
// We use it for testing and debugging while developing a project.

// ================== VAR/LET/CONST ================================
const nameVariable = "Veysel Alan";
console.log(nameVariable);
// nameVariable = 1;
// console.log(nameVariable);

// const: creates a variable whose value cannot be reassigned.
// Trying to reassign a const variable throws an error (TypeError).

let surName = "Alan";
console.log(surName);
// let surName = 12;
// console.log(surName);

surName = "Alan2";
console.log(surName);

// let: creates a variable whose value can be reassigned.
// But the same name cannot be declared twice with let (SyntaxError).

var age = 21;
console.log(age);

var age = 24;
console.log(age);

console.log(age);

// var: allows redeclaring the same name without any error.
// The new value silently overwrites the old one.
// This can cause hidden bugs, which is why let and const are preferred.

// RULE: use const by default, use let if the value will change, avoid var.

// ================== DATA TYPES & TYPEOF ================================
const firstName = "Veysel";
console.log(typeof(firstName));

// string: text data. Written with single ('') or double ("") quotes.

const nameLength = "6";
console.log(typeof(nameLength));
// Even numbers inside quotes are treated as strings: "21" is a string

// integer
const myAge = 21;
console.log(typeof(myAge));

// decimal
const price = 21.4;
console.log(typeof(price));

// negative
const temperature = -21;
console.log(typeof(temperature));

// number: all numbers (integers, decimals, negatives), written without quotes.

const hasJob = true;
console.log(typeof(hasJob));

// boolean: a data type with only two values: true or false.

console.log(typeof "21");
console.log(typeof 21);

// typeof: an operator that returns the type of a value, e.g. typeof 21 -> "number"

// ================== TYPE CONVERSION ================================
console.log(Number("21px"));
// Number(): converts a string to a number, if the string contains a valid number.
// The whole string must be a number, otherwise it returns NaN.

console.log(parseInt("21px"));
console.log(parseInt("21.7px"));
console.log(parseInt("px21"));
// parseInt(): reads a string from left to right and returns the integer part.
// It stops at the first non-number character and does not round.

console.log(parseFloat("21.7px"));
console.log(parseFloat("px21"));
console.log(parseFloat("21px"));
// parseFloat(): works like parseInt, but keeps the decimal part.

console.log(myAge.toString());
console.log(typeof myAge.toString());
// toString(): converts a value to a string.

// Note: NaN (Not a Number) is not an error, it's a value. The program keeps running.

console.log(price.toFixed(2));
console.log(typeof(price.toFixed(2)));
console.log((21.456).toFixed(2));
// toFixed(n): rounds a number to n decimal places and returns it as a STRING.
// It adds zeros if needed.
// If you need to use the result in calculations, convert it back to a number.

// ================== STRING METHODS ================================
const city = "Istanbul";
const job = "  digital printing operator  ";
const skills = "HTML, CSS, JavaScript";

console.log(firstName.length);
// length: a property (not a method, no parentheses) that returns the number of characters.

console.log(firstName.toUpperCase());
console.log(firstName.toLowerCase());
// toUpperCase(): converts all letters to uppercase.
// toLowerCase(): converts all letters to lowercase.

console.log(job.trim());
// trim(): removes spaces from the beginning and the end of a string.

console.log(firstName.concat(" ", surName));
// concat(): joins strings together.

console.log(skills.split(","));
console.log(skills.split(", "));
console.log(skills.split(", ").join(" - "));
// split(): splits a string into an array, using the given separator.
// join(): the opposite of split. Joins array items into a string with the given separator.

console.log(job.trim().replace("digital", "3D"));
// replace(): replaces a part of the string with something else.
// Methods can be chained: trim() runs first, then replace().

console.log(firstName.charAt(0));
console.log(firstName.indexOf("s"));
console.log(firstName.indexOf("z"));
console.log(firstName.search("e"));
console.log(firstName.includes("sel"));
console.log(firstName.includes("sesl"));
// Index: the position of a character. Counting starts from 0.
// charAt(i): returns the character at index i.
// indexOf(): returns the index of the first match, or -1 if not found.
// search(): similar to indexOf, but also accepts regex (advanced search patterns).
// includes(): checks if the string contains the given value, returns true or false.

console.log(city.slice(0, 3));
console.log(city.slice(-3));
console.log(city.substring(0, 3));
console.log(city.substring(-3));
// slice(start, end): returns the part between start and end. The end index is NOT included.
// Negative numbers count from the end.
// substring(start, end): same as slice for positive numbers, but treats negative numbers as 0.