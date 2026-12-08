/**
 * ============================================================================
 * JavaScript Assignment 5 - Q3: Arrow Function vs Normal Function (`this`)
 * ============================================================================
 * Requirements:
 * 1. Create an object `user` with property `name` and method `showName`
 *    written as an arrow function.
 * 2. Log output and explain why `this.name` is undefined.
 * 3. Fix it using a normal function.
 * ============================================================================
 */

console.log("=== Assignment 5 - Q3: Arrow vs Normal Method `this` Binding ===");

// 1. Broken version using an arrow function as an object method
const userBroken = {
  name: "Ritu Raj",
  showName: () => {
    // Arrow functions do NOT have their own `this` binding.
    // Instead, they lexically inherit `this` from the surrounding outer scope
    // (globalThis / module exports `{}` in Node.js), where `name` does not exist!
    console.log("Arrow function `this.name` ->", this.name);
  },
};

console.log("\n1. Calling arrow-function method:");
userBroken.showName(); // undefined

// 2. Fixed version using a standard function method
const userFixed = {
  name: "Ritu Raj",
  showName: function () {
    // Regular functions bind `this` dynamically to the calling object (`userFixed`)
    console.log("Normal function `this.name` ->", this.name);
  },
};

console.log("\n2. Calling fixed normal-function method:");
userFixed.showName(); // "Ritu Raj"
