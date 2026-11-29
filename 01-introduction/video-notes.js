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