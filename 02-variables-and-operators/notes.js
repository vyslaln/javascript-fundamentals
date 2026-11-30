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