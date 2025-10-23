# Week 4 Assignment Report: Deep Copy vs Shallow Copy

## Problem Analysis
The lecturer's question: "Why does Putri's primary address show as Aceh when we only changed Bayu's address?"

## Root Cause: Shallow Copy
When using `Object.assign()`, JavaScript performs a **shallow copy**:
- Top-level properties (name, birthday, phone) are copied
- Nested objects (address) remain as **references** to the original

## Code Demonstration
```javascript
const putri = {
    name: "Putri",
    address: { primary: "Bandung" }  // Nested object
};

const bayu = Object.assign({}, putri); // Shallow copy
bayu.address.primary = "Aceh"; // Changes BOTH objects!