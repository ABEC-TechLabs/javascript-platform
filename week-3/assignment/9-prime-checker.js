// Check if a number is prime
function isPrime(n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    
    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i + 2) === 0) return false;
    }
    return true;
}

const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question('Enter a number: ', (number) => {
    let num = parseInt(number);
    if (isPrime(num)) {
        console.log(`${num} is a prime number`);
    } else {
        console.log(`${num} is not a prime number`);
    }
    readline.close();
});