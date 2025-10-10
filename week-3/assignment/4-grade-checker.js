// Write a program that accepts a student's score and outputs their grade
const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question('Enter student\'s score: ', (score) => {
    let numScore = parseFloat(score);
    let grade;

    if (numScore >= 90 && numScore <= 100) {
        grade = "A";
    } else if (numScore >= 80 && numScore < 90) {
        grade = "B";
    } else if (numScore >= 70 && numScore < 80) {
        grade = "C";
    } else if (numScore < 70 && numScore >= 0) {
        grade = "Fail";
    } else {
        grade = "Invalid score";
    }

    console.log(`Grade: ${grade}`);
    readline.close();
});