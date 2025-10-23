// stringUtils.js - Handles string manipulations
function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

function reverseString(text) {
    return text.split('').reverse().join('');
}

function countWords(text) {
    return text.trim().split(/\s+/).length;
}

module.exports = {
    capitalize,
    reverseString,
    countWords
};