// Task 1.1: Self-introduction program (#2)
// A console program that introduces me.
// Uses string methods, type conversion and basic math.

console.log("about me".toUpperCase());
console.log("Hello everyone!");
console.log("My name is " + "veysel".charAt(0).toUpperCase() + "veysel".slice(1) + " and my surname is " + "alan".charAt(0).toUpperCase() + "alan".slice(1) + ".");
console.log("I am " + (2026-2005) + " years old.");
console.log("I live in Istanbul and work as a digital printing operator at a printing factory in Beylikdüzü.");
console.log("I have been doing this job for " + parseInt("2 years") + " years" + ", which is about " + parseInt("2 years")*12 + " months.");
console.log("Before entering the software industry, I am learning " + "HTML-CSS-JS-React.js".split("-").join(", ")+" for front-end.");
console.log("I build interactive projects to reinforce what I learn.");
console.log("After front-end, I plan to continue with back-end: REST APIs, database connections and more.");
console.log("But my main goal is to join the industry as a front-end developer.");
console.log("Am I learning React? " + "HTML-CSS-JS-React.js".includes("React"));
// console.log("Am I learning React? ".includes("React"));