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