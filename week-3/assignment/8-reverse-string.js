// Ask the user for a word and print it reversed
const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question('Enter a word: ', (word) => {
    let reversedWord = word.split('').reverse().join('');
    console.log(`Original: ${word}`);
    console.log(`Reversed: ${reversedWord}`);
    readline.close();
});