/**
 * ============================================================================
 * JavaScript Assignment 5 - Q1: Callback Flow (greetUser + showEndMessage)
 * ============================================================================
 * Requirements:
 * 1. Write greetUser(name, callback) that prints "Hello <name>" and then
 *    executes a callback function showEndMessage().
 * 2. showEndMessage() prints "Welcome to the course!".
 * 3. Demonstrate callback flow clearly.
 * ============================================================================
 */

function showEndMessage() {
  console.log("Welcome to the course!");
}

/**
 * Greets a user and invokes the provided callback right after.
 * @param {string} name - Student or user name.
 * @param {Function} callback - Function executed after greeting.
 */
function greetUser(name, callback) {
  console.log(`Hello ${name}`);
  if (typeof callback === "function") {
    callback();
  }
}

// ---------------------------------------------------------------------------
// Execution & Callback Flow Demonstration
// ---------------------------------------------------------------------------
console.log("=== Assignment 5 - Q1: Callback Function Flow ===");

console.log("\nStep 1 -> Calling greetUser('Ritu Raj', showEndMessage):");
greetUser("Ritu Raj", showEndMessage);

console.log("\nStep 2 -> Calling greetUser('Alex', anonymous callback):");
greetUser("Alex", () => {
  console.log("Course modules unlocked! Enjoy learning JavaScript.");
});
