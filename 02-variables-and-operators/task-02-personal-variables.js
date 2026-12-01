// Task 2.2: Personal info in variables (#7)
// Stores my personal info in an object and prints it as a profile card.
// Uses an object, an array and dot notation.

const profile = {
    firstName: "Veysel",
    lastName: "Alan",
    birthYear: 2005,
    city: "Istanbul",
    hasJob: true,
    job: "Digital Printing Operator",
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js"]
};

const currentYear = 2026;
const age = currentYear - profile.birthYear;

console.log("------------ PROFILE -------------");
console.log("Name: " + profile.firstName + " " + profile.lastName);
console.log("Age: " + age);
console.log("City: " + profile.city);
console.log("Has a job: " + profile.hasJob);
console.log("Job: " + profile.job);
console.log("Skills: " + profile.skills.join(", "));
console.log("----------------------------------");