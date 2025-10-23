// app.js - Main application demonstrating shallow vs deep copy
console.log("=== WEEK 4: DEEP COPY vs SHALLOW COPY ASSIGNMENT ===\n");

// Import demonstration files
require('./problem-demo');
require('./solutions-demo');

console.log("\n=== EXPLANATION ===");
console.log(`
ANSWER TO LECTURER'S QUESTION:

WHY PUTRI'S ADDRESS CHANGED TO ACEH:
- Object.assign() does SHALLOW COPY
- Only top-level properties are copied
- Nested objects (like 'address') remain REFERENCES
- Changing bayu.address.primary affects BOTH objects

SOLUTION: Use DEEP COPY methods:
- JSON.parse(JSON.stringify())
- Spread operator with manual nested copying
- These create completely independent copies

RESULT: With proper deep copy, Bayu's address becomes "Aceh" 
        and Putri's address stays "Bandung" as intended!
`);