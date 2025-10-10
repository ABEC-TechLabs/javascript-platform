// Find the largest number in an array
let numbers = [12, 5, 20, 25, 7];
let largest = numbers[0];

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
        largest = numbers[i];
    }
}

console.log(`The largest number in [${numbers}] is ${largest}`);