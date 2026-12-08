"use strict";

/**
 * ============================================================================
 * JavaScript Assignment 3 - Q5: Hoisting Lab: The Sequence Trap
 * ============================================================================
 * Original Snippet:
 *   console.log(score);
 *   announce();
 *   var score = 50;
 *   function announce() { console.log("Game started"); }
 *   let status = "ready";
 *   startGame();
 *   function startGame() {
 *     console.log(status);
 *   }
 *
 * Tasks:
 * 1. Explain each hoisted element's memory state during Creation Phase.
 * 2. Run & fix the code in clean logical declaration order.
 * 3. Rewrite using arrow functions (`const`) to compare hoisting differences.
 * ============================================================================
 */

console.log("=== Assignment 3 - Q5: Hoisting Lab: The Sequence Trap ===");

/**
 * PART 1: Prediction & Memory State Explanation (inside isolated scope)
 * Creation Phase before execution:
 *  - `var score`       -> Hoisted to function/global scope, initialized to `undefined`.
 *  - `function announce` -> Fully hoisted (both identifier and body), callable before line of definition!
 *  - `let status`      -> Hoisted, but stays UNINITIALIZED in the Temporal Dead Zone (TDZ) until `let status = "ready"`.
 *  - `function startGame` -> Fully hoisted. Because `startGame()` is called AFTER `let status = "ready"`,
 *                           `status` has exited the TDZ and prints "ready" cleanly!
 */
console.log("\n--- Part 1: Running Original Hoisting Sequence ---");
(function runOriginalSequence() {
  console.log("1) console.log(score) before initialization ->", score); // undefined
  announce(); // "Game started" (function declaration fully hoisted)

  var score = 50;
  function announce() {
    console.log("2) announce() -> Game started");
  }

  let status = "ready";
  startGame(); // "ready" (called AFTER `let status = "ready"` initializes it)

  function startGame() {
    console.log("3) startGame() -> status:", status);
  }
})();

/**
 * PART 2: Fixed & Predictable Code (Declare before use)
 */
console.log("\n--- Part 2: Clean Fixed Version (No Relying on Hoisting) ---");
(function runFixedVersion() {
  const score = 50;
  const status = "ready";

  function announce() {
    console.log("Game started");
  }

  function startGame() {
    console.log(`Status: ${status} | Score: ${score}`);
  }

  announce();
  startGame();
})();

/**
 * PART 3: Arrow Function Comparison (TDZ vs Function Declaration Hoisting)
 * When `announce` is rewritten with `const announce = () => ...`:
 *  - `const` variables are NOT callable before their initialization line!
 *  - Calling `announce()` before `const announce = ...` throws a ReferenceError (TDZ).
 *  - Even with `var announce = () => ...`, `announce` is hoisted as `undefined`, so calling it early
 *    throws TypeError: announce is not a function.
 */
console.log("\n--- Part 3: Arrow Function Hoisting Comparison ---");
(function compareArrowHoisting() {
  try {
    announceArrow(); // Accessing `const` arrow function in TDZ throws ReferenceError
  } catch (err) {
    console.log(`[Early Arrow Call Caught] ${err.name}: ${err.message}`);
  }

  const announceArrow = () => console.log("Game started (Arrow Function)");
  const startGameArrow = (status) => console.log(`Game status (Arrow): ${status}`);

  const status = "ready";
  announceArrow();
  startGameArrow(status);
})();
