// Filter only the ages 18 or above
let ages = [12, 18, 25, 30, 15];
let adults = ages.filter(age => age >= 18);

console.log(`All ages: [${ages}]`);
console.log(`Adults only (18+): [${adults}]`);