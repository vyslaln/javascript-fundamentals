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

// ================== OBJECTS ================================
const person = {
    firstName: "Veysel",
    lastName: "Alan",
    age: 21,
    city: "Istanbul",
    hasJob: true
};

console.log(person.firstName);
console.log(person["firstName"]);
console.log(typeof(person));

console.log(person);
console.log(person["city"]);
console.log(person.job);

person.age = 22;
person.job = "Digital printing operator";
console.log(person);

const config = {theme: "dark"};
Object.freeze(config);

config.theme = "light";
config.language = "tr";
console.log(config);

// Objects store data as key: value pairs, written inside curly braces {}.
// Unlike arrays there is no order: values are accessed by name, not by index.
// Access a value with dot notation (person.age) or bracket notation (person["age"]).
// Accessing a key that doesn't exist returns undefined.
// You can update a value (person.age = 22) or add a new key (person.job = "...").
// The contents of a const object can be changed, but the object cannot be reassigned.
// Object.freeze(obj) locks the object; changes are silently ignored.
// The typeof of an object is "object".

// ================== COMPARISON OPERATORS ================================
console.log(21 > 18);
console.log(21 < 18);
console.log(21 >= 21);
console.log(5 == 5);
console.log(5 == "5");
console.log(5 === "5");
console.log(5 != "5");
console.log(5 !== "5");

// Comparison operators compare two values and always return true or false.
// > greater than, < less than, >= greater than or equal to, <= less than or equal to.
// == only compares values, converting types implicitly first (type coercion). 5 == "5" -> true
// === compares both value and type, does not convert types. 5 === "5" -> false
// The != and !== operators are their "not equal to" counterparts.
// Rule: always use === and !==.

// ================== LOGICAL OPERATORS ================================
const userAge = 21;
const userHasJob = true;

console.log(userAge >= 18 && userHasJob);
console.log(userAge >= 30 && userHasJob);
console.log(userAge >= 30 || userHasJob);
console.log(!userHasJob);
console.log(!(userAge >= 18));

// && (AND): returns true if both sides are true.
// || (OR): returns true if at least one side is true.
// NOT (!): returns the opposite of the value.