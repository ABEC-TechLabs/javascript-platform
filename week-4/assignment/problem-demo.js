// problem-demo.js - Demonstrating the shallow copy problem
console.log("=== SHALLOW COPY PROBLEM DEMONSTRATION ===");

const putri = {
    "name": "Putri",
    "birthday": "2005-02-13",
    "phone": "081234567890",
    "address": {
        "primary": "Bandung",
        "secondary": "Sukabumi"
    }
}

console.log("Before changing Bayu:");
console.log("Putri address primary:", putri.address.primary); // Bandung

// Shallow copy - THIS IS THE PROBLEM!
const bayu = Object.assign({}, putri);
bayu.name = "Bayu";
bayu.address.primary = "Aceh";

console.log("\nAfter changing Bayu:");
console.log("Putri name:", putri.name); // "Putri" 
console.log("Putri address primary:", putri.address.primary); // 😱 "Aceh" instead of "Bandung"!

console.log("\nBayu name:", bayu.name); // "Bayu"
console.log("Bayu address primary:", bayu.address.primary); // "Aceh"

console.log("\n❌ PROBLEM: Putri's address changed to Aceh when we only changed Bayu's address!");