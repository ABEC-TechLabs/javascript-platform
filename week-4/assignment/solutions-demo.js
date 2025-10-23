// solutions-demo.js - Demonstrating deep copy solutions
console.log("=== DEEP COPY SOLUTIONS ===");

const putri = {
    "name": "Putri",
    "birthday": "2005-02-13", 
    "phone": "081234567890",
    "address": {
        "primary": "Bandung",
        "secondary": "Sukabumi"
    }
}

console.log("Original Putri address:", putri.address.primary); // Bandung

// SOLUTION 1: JSON method (Deep Copy)
console.log("\n✅ SOLUTION 1: JSON Deep Copy");
const bayu1 = JSON.parse(JSON.stringify(putri));
bayu1.name = "Bayu";
bayu1.address.primary = "Aceh";

console.log("Putri address:", putri.address.primary); // Bandung ✅
console.log("Bayu address:", bayu1.address.primary);  // Aceh ✅

// SOLUTION 2: Spread Operator (Manual Deep Copy)
console.log("\n✅ SOLUTION 2: Spread Operator Deep Copy");
const bayu2 = {
    ...putri,
    name: "Bayu",
    address: {
        ...putri.address,
        primary: "Aceh"
    }
};

console.log("Putri address:", putri.address.primary); // Bandung ✅
console.log("Bayu address:", bayu2.address.primary);  // Aceh ✅

console.log("\n🎉 SUCCESS: With deep copy, Bayu's address is Aceh and Putri's stays Bandung!");