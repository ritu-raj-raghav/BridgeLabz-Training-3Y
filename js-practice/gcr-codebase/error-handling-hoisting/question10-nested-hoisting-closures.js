"use strict";

/**
 * ============================================================================
 * JavaScript Assignment 3 - Q10: Nested Hoisting and Closures
 * ============================================================================
 * Original Code:
 *   function outer() {
 *     console.log(count);
 *     var count = 5;
 *     function inner() {
 *       console.log(count);
 *       var count = 10;
 *     }
 *     inner();
 *   }
 *   outer();
 *
 * Tasks:
 * 1. Predict and explain output.
 * 2. Show how hoisting creates separate memory contexts (Execution Contexts).
 * 3. Convert the inner function to an arrow function and note behavior changes.
 * 4. Explain the Call Stack flow during execution.
 * ============================================================================
 */

console.log("=== Assignment 3 - Q10: Nested Hoisting and Closures ===");

// ---------------------------------------------------------------------------
// 1 & 2. Original Function: Prediction & Execution
// ---------------------------------------------------------------------------
// Predicted Output:
//   Line A (`outer` before `var count = 5`): undefined
//   Line B (`inner` before `var count = 10`): undefined
//
// Explanation:
// - When `outer()` enters its Creation Phase, JS allocates a Variable Environment
//   for `outer` with `count = undefined` and `inner = <function>`.
// - When `inner()` is pushed onto the Call Stack, it creates its OWN separate
//   Variable Environment. Because `inner` declares its own `var count = 10`,
//   the local `count` shadows `outer`'s `count` (which is 5) and gets hoisted
//   to `undefined` inside `inner`! Thus `inner` prints `undefined`, NOT `5`!
console.log("\n1. Original Nested Functions Output:");
function outer() {
  console.log("  [outer()] console.log(count) before assignment ->", count); // undefined
  var count = 5;

  function inner() {
    console.log("  [inner()] console.log(count) before assignment ->", count); // undefined (local `var count` shadows outer `count`)
    var count = 10;
    console.log("  [inner()] console.log(count) after assignment  ->", count); // 10
  }

  inner();
  console.log("  [outer()] outer count remains untouched        ->", count); // 5
}
outer();

// ---------------------------------------------------------------------------
// 3. Convert `inner` to an Arrow Function & Compare Behavior
// ---------------------------------------------------------------------------
console.log("\n2. Arrow Function Conversion Comparison:");

// Case A: Arrow function STILL declares its own `var count = 10`
// Behavior does NOT change for `var` hoisting because arrow functions still have
// their own variable scope for `var`/`let`/`const` (they only share lexical `this`/`arguments`).
function outerWithArrowShadowing() {
  var count = 5;
  const innerArrow = () => {
    console.log("  [Case A - Arrow with local `var count`] ->", count); // Still undefined due to local hoisting!
    var count = 10;
  };
  innerArrow();
}
outerWithArrowShadowing();

// Case B: Arrow function WITHOUT re-declaring `count` (True Closure over outer's `count`)
// Now no local `count` is hoisted in `innerArrow`, so JS resolves `count` up the Scope Chain
// directly from `outerWithClosure`'s Lexical Environment (`count = 5`).
function outerWithClosure() {
  var count = 5;
  const innerArrowClosure = () => {
    console.log("  [Case B - Arrow closure reading outer `count`] ->", count); // 5!
  };
  return innerArrowClosure;
}
const closureFn = outerWithClosure();
closureFn(); // Call Stack executes closureFn AFTER outerWithClosure returned, still remembering count = 5!

// ---------------------------------------------------------------------------
// 4. Call Stack Flow Summary
// ---------------------------------------------------------------------------
console.log("\n3. Call Stack Execution Flow:");
console.log("  Step 1: [Global Execution Context] pushed -> invokes outer()");
console.log("  Step 2: [outer() Context] pushed (allocates own `count` = undefined -> 5) -> invokes inner()");
console.log("  Step 3: [inner() Context] pushed (allocates own shadowed `count` = undefined -> 10) -> finishes & pops");
console.log("  Step 4: [outer() Context] resumes (own `count` is still 5) -> finishes & pops");
console.log("  Step 5: [Global Context] resumes -> script ends");
