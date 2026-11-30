// Task 1.3: Basic math operations (#4)
// Performs basic math operations in the console.
// Uses variables and arithmetic operators: +, -, /, *, %, **.

// Subtraction: daily work hours
const workStart = 7;
const workEnd = 17;
const dailyWorkHour = workEnd - workStart;
console.log("I work " + dailyWorkHour + " hours a day.");

// Addition: the year I turn 30
const birthYear = 2005;
const targetAge = 30;
const targetYear = birthYear + targetAge;
console.log("I will turn " + targetAge + " in " + targetYear + ".");

// Multiplication: weekly work hours
const workDaysPerWeek = 5;
const weeklyWorkHours = dailyWorkHour * workDaysPerWeek;
console.log("I work " + weeklyWorkHours + " hours a week.");

// Division: daily and hourly earnings (example salary)
const monthlySalary = 50000;
const monthDays = 30;

const dailyEarnings = monthlySalary / monthDays;
console.log("I earn " + dailyEarnings.toFixed(2) + " TL per day.");

const hourlyRate = dailyEarnings / dailyWorkHour;
console.log("That is about " + hourlyRate.toFixed(2) + " TL per hour.");

// Modulus: weekly work hours in full days and hours.
const fullDays = weeklyWorkHours / 24;
const remainingHours = weeklyWorkHours % 24;
console.log(weeklyWorkHours + " hours is " + parseInt(fullDays) + " days and " + remainingHours + " hours.");

// Exponentiation: bytes in kilobyte
const byteInKilobyte = 2**10;
console.log("1 kilobyte is " + byteInKilobyte + " bytes.");