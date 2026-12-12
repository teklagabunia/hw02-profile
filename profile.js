// profile.js - prints a short profile card

const firstName = "Tekla";
const city = "Tbilisi";
const isStudent = true;

let age = 24;
let sessionsDone = 1;

// Update the number of completed sessions
sessionsDone = sessionsDone + 1;

// Print profile card
console.log(`
----- MY PROFILE -----
Name: ${firstName}
Age: ${age}
City: ${city}
Student: ${isStudent}
Sessions completed: ${sessionsDone}
---------------------
`);

// Print variable types
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);