// Create a program that takes two numbers from the user and displays their sum
const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question('Enter first number: ', (num1) => {
    readline.question('Enter second number: ', (num2) => {
        let sum = parseFloat(num1) + parseFloat(num2);
        console.log(`The sum of ${num1} and ${num2} is ${sum}`);
        readline.close();
    });
});