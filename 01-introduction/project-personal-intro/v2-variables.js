// Project 1: Personal Introduction App - v2 variables (#5)
// Prints an introduction screen with my profile card, about me and my goals.
// Same output as v1, but all data is stored in variables.

const myName = "Veysel";
const mySurname = "Alan";
const currentYear = 2026;
const birthYear = 2005;
const myAge = currentYear - birthYear;
const myCity = "Istanbul";
const myJob = "Digital Printing Operator";
const workStartYear = 2024;
const experienceYears = currentYear - workStartYear;
const aboutMe = "I have been working as a " + myJob.toLowerCase() + " for " + experienceYears + " years.\nI am learning HTML, CSS, JavaScript and React to move into software development.";
const myGoals = "My main goal is to join the industry as a front-end developer.\nAfter that, I plan to learn back-end: REST APIs and databases.";

console.log("========== INTRODUCTION ==========");
console.log("------------ PROFILE -------------");
console.log("Name: " + myName);
console.log("Surname: " + mySurname);
console.log("Age: " + myAge);
console.log("City: " + myCity);
console.log("Job: " + myJob);
console.log("------------ ABOUT ME ------------");
console.log(aboutMe);
console.log("------------- GOALS --------------");
console.log(myGoals);
console.log("==================================");