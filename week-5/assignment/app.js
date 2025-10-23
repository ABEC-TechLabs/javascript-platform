// app.js - Main application file that uses all modules
const mathOps = require('./mathOperations');
const stringUtils = require('./stringUtils');
const dateUtils = require('./dateUtils');
const userManager = require('./userManager');

console.log("=== NODE.JS MODULARIZATION APPLICATION ===");
console.log("Demonstrating modularization with 4 separate modules\n");

// Demonstrate Math Operations
console.log("1. MATH OPERATIONS MODULE:");
console.log(`   Addition: 15 + 7 = ${mathOps.add(15, 7)}`);
console.log(`   Subtraction: 15 - 7 = ${mathOps.subtract(15, 7)}`);
console.log(`   Multiplication: 5 * 6 = ${mathOps.multiply(5, 6)}`);
console.log(`   Division: 20 / 4 = ${mathOps.divide(20, 4)}`);

// Demonstrate String Utilities
console.log("\n2. STRING UTILITIES MODULE:");
console.log(`   Capitalize 'hello world': ${stringUtils.capitalize('hello world')}`);
console.log(`   Reverse 'JavaScript': ${stringUtils.reverseString('JavaScript')}`);
console.log(`   Word count: 'This is a test sentence' has ${stringUtils.countWords('This is a test sentence')} words`);

// Demonstrate Date Utilities
console.log("\n3. DATE UTILITIES MODULE:");
console.log(`   Current Date: ${dateUtils.getCurrentDate()}`);
console.log(`   Current Time: ${dateUtils.getCurrentTime()}`);
console.log(`   Formatted Date: ${dateUtils.formatDate(new Date(), 'dd/mm/yyyy')}`);

// Demonstrate User Management
console.log("\n4. USER MANAGEMENT MODULE:");
userManager.addUser("John Doe", "john@email.com");
userManager.addUser("Jane Smith", "jane@email.com");
userManager.addUser("Bob Johnson", "bob@email.com");

const allUsers = userManager.getAllUsers();
console.log(`   Total Users: ${userManager.getUsersCount()}`);
console.log("   User List:");
allUsers.forEach(user => {
    console.log(`     - ${user.name} (${user.email})`);
});

const foundUser = userManager.findUserByName("john");
console.log(`   Search Result for 'john': ${foundUser ? foundUser.name : 'Not found'}`);

console.log("\n=== APPLICATION COMPLETED SUCCESSFULLY ===");
console.log("All 4 modules working correctly with modularization!");