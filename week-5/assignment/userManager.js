# Update userManager.js to handle duplicates better
@'
// userManager.js - Handles user data management
const users = [];

function addUser(name, email) {
    // Check if user already exists
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
        return existingUser; // Return existing user instead of adding duplicate
    }
    
    const user = {
        id: users.length + 1,
        name,
        email,
        createdAt: new Date().toISOString()
    };
    users.push(user);
    return user;
}

function getAllUsers() {
    return users;
}

function findUserByName(name) {
    return users.find(user => user.name.toLowerCase().includes(name.toLowerCase()));
}

function getUsersCount() {
    return users.length;
}

function clearUsers() {
    users.length = 0; // Clear the array
}

module.exports = {
    addUser,
    getAllUsers,
    findUserByName,
    getUsersCount,
    clearUsers
};
'@ | Set-Content userManager.js