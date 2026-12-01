// Task 2.5: Grade average (#10)
// Calculates the average of a student's grades and checks if they passed.
// Uses an array, arithmetic and comparison operators, toFixed().

// first exam, second exam, oral grade, performance grade
const grades = [75, 65, 90, 85];

const sum = grades[0] + grades[1] + grades[2] + grades[3];
const average = sum / grades.length;

const passingGrade = 50;
const isPassed = average >= passingGrade; 

console.log(
    "------------ REPORT CARD -------------\n" + 
    "Grades: " + grades.join(", ") + "\n" + 
    "Average: " + average.toFixed(2) + "\n" + 
    "Passing Grade: " + passingGrade + "\n" + 
    "Passed: " + isPassed + "\n" + 
    "--------------------------------------"
);