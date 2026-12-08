"use strict";

/**
 * ============================================================================
 * JavaScript Assignment 3 - Q4: Debugging Mystery
 * ============================================================================
 * Original Buggy Snippet:
 *   "use strict";
 *   function showMessage() {
 *     greeting = "Welcome"; // undeclared
 *     console.log(greeting);
 *   }
 *   showMessage();
 *
 * Tasks:
 * 1. Identify why this throws an error under strict mode.
 * 2. Fix it and explain how scope declaration rules changed behavior.
 * 3. Debugger guide for watch variables & call stack observation in VS Code.
 * ============================================================================
 */

console.log("=== Assignment 3 - Q4: Debugging Mystery ===");

// 1. Reproduce & Observe the Strict Mode Error Safely
function buggyShowMessage() {
  // Under "use strict", assigning to an undeclared identifier throws:
  // ReferenceError: greeting is not defined
  // In non-strict ("sloppy") mode, JS silently created a global property on globalThis/window,
  // causing hard-to-trace accidental global variable leaks.
  greeting = "Welcome"; // eslint-disable-line no-undef
  console.log(greeting);
}

try {
  console.log("Running original buggy code under 'use strict':");
  buggyShowMessage();
} catch (err) {
  console.log(`Caught Expected Error -> ${err.name}: ${err.message}`);
}

// 2. Fixed Version Using Explicit Local Block/Function Declaration (`const`)
function showMessageFixed() {
  // Declaring with `const` (or `let`) binds `greeting` strictly to showMessageFixed's local scope.
  // - Cannot pollute the global scope (`typeof globalThis.greeting === "undefined"`).
  // - Satisfies strict mode variable declaration rules.
  const greeting = "Welcome";
  console.log(`Fixed Output -> ${greeting}`);
  return greeting;
}

console.log("\nRunning fixed version:");
showMessageFixed();

// 3. Debugging & Call Stack Notes (VS Code Debugger):
// - Watch variables to add: `greeting`, `typeof globalThis.greeting`
// - Call Stack flow when breakpoint is set inside showMessageFixed():
//   1) (anonymous / module wrapper) -> calls showMessageFixed()
//   2) showMessageFixed (Local scope shows: greeting: "Welcome")
console.log(`Global pollution check: typeof globalThis.greeting === "${typeof globalThis.greeting}"`);
