// Phase 2 notes (#15)
// null, undefined, arrays, objects and operators.

// ================== NULL / UNDEFINED ================================
let city;
console.log(city);
console.log(typeof(city));

// undefined: if a variable is declared but no value is assigned,
// JavaScript automatically assigns undefined. Its typeof() is also 'undefined'.

let middleName = null;
console.log(middleName);
console.log(typeof(middleName));

// null: the developer intentionally assigns null to the variable.
// Its typeof() result is 'object', but this is actually a bug from the early years of JavaScript.
// It was never fixed because many websites were already built this way.

// ================== ARRAYS ================================
const skills = ["HTML", "CSS", "JavaScript", "React"];

console.log(skills);
console.log(skills[0]);
console.log(skills[3]);
console.log(skills[4]);
console.log(skills.length);
console.log(typeof(skills));
console.log(Array.isArray(skills));

skills[0] = "HTML5";
console.log(skills);

skills.push("Node.js");
console.log(skills);
console.log(skills.length);

skills.pop();
console.log(skills);

// skills = ["python"];
// console.log(skills);

// Arrays are defined with square brackets.
// Arrays start at index 0: array[0] is the first element.
// array.length gives the number of elements in the array.
// The typeof of an array is 'object'.
// Array.isArray(array) checks if a value is an array. It returns true or false.
// array[index] = value; changes the element at that index.
// push() adds an element to the end of the array.
// pop() removes the last element of the array.
// Accessing a non-existent index returns undefined.
// The contents of a const array can be changed, but the array cannot be reassigned (TypeError).