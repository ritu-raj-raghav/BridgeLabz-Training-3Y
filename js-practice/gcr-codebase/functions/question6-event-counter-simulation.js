/**
 * ============================================================================
 * JavaScript Assignment 2 - Question 6: Event-Based Counter Simulation
 * ============================================================================
 * Problem Statement:
 * Create a simple counter that increases or decreases based on simulated
 * click events, demonstrating function scope with nested functions.
 *
 * Requirements:
 * 1. Use variable count = 0.
 * 2. Create two functions: increment() and decrement().
 * 3. Each function modifies count and logs the current value.
 * 4. Simulate "click" events by calling these functions manually in code.
 * 5. Use a nested function to show function scope of count updates.
 * ============================================================================
 */

// Top-level counter state variable
let count = 0;

/**
 * Increments the counter by 1 and uses a nested function to format & log state.
 */
function increment() {
  count += 1;

  // Nested helper function with lexical access to both outer `count` and local step info
  function logIncrementEvent(actionName) {
    const timestamp = new Date().toLocaleTimeString();
    console.log(`[CLICK -> ${actionName}] Current count: ${count} (updated at ${timestamp})`);
  }

  logIncrementEvent("increment()");
  return count;
}

/**
 * Decrements the counter by 1 and uses a nested function to format & log state.
 */
function decrement() {
  count -= 1;

  // Nested helper function scoped strictly inside decrement()
  function logDecrementEvent(actionName) {
    const timestamp = new Date().toLocaleTimeString();
    console.log(`[CLICK -> ${actionName}] Current count: ${count} (updated at ${timestamp})`);
  }

  logDecrementEvent("decrement()");
  return count;
}

/**
 * Isolated simulation container demonstrating how nested functions inside a parent
 * function maintain their own independent function-scoped `count` without altering
 * the outer global `count`.
 */
function runScopedCounterWidget() {
  let count = 100; // Function-scoped counter (shadows top-level `count`)

  function incrementScoped() {
    count += 1;
    console.log(`  [Scoped Widget +1] Function-scoped count = ${count}`);
  }

  function decrementScoped() {
    count -= 1;
    console.log(`  [Scoped Widget -1] Function-scoped count = ${count}`);
  }

  console.log("\n--- Nested Function Scope Demonstration (Isolated Widget) ---");
  console.log(`  Initial function-scoped count: ${count}`);
  incrementScoped();
  incrementScoped();
  decrementScoped();
  console.log(`  Final function-scoped count  : ${count}`);
}

// ---------------------------------------------------------------------------
// Execution: Simulate User Click Events
// ---------------------------------------------------------------------------
console.log("=== Question 6: Event-Based Counter Simulation ===");
console.log(`Initial Global Count: ${count}\n`);

console.log("--- Simulating Button Clicks ---");
increment(); // +1 -> 1
increment(); // +1 -> 2
increment(); // +1 -> 3
decrement(); // -1 -> 2
increment(); // +1 -> 3
decrement(); // -1 -> 2
decrement(); // -1 -> 1

console.log(`\nGlobal Count after click sequence: ${count}`);

// Run nested-function scope demo and verify top-level `count` stayed unaffected
runScopedCounterWidget();
console.log(`\nGlobal Count remains unchanged by scoped widget: ${count}`);
