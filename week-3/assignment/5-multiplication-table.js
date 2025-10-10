// Ask the user for a number and print its multiplication table
const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question('Enter a number: ', (number) => {
    let num = parseInt(number);
    console.log(`Multiplication table for ${num}:`);
    for (let i = 1; i <= 10; i++) {
        console.log(`${num} × ${i} = ${num * i}`);
    }
    readline.close();
});