// Task 2.1: Sum, difference and product (#6)
// Calculates the sum, difference and product of two numbers.
// Uses variables, arithmetic and comparison operators.

// two numbers
const num1 = 17;
const num2 = 38;

// sum
const sum = num1 + num2;

// difference (both directions)
const difference = num1 - num2;
const reverseDifference = num2 - num1;

// product
const product = num1 * num2;

// results
console.log(sum);
console.log(difference);
console.log(reverseDifference);
console.log(product);

// comparisons
console.log(num1 <= num2);
console.log(difference !== reverseDifference);
console.log(sum < product && difference > reverseDifference);