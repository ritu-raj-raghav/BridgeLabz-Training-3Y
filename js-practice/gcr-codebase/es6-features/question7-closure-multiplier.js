/**
 * ============================================================================
 * JavaScript Assignment 5 - Q7: Closure Multiplier (makeMultiplier)
 * ============================================================================
 * Requirements:
 * 1. Write makeMultiplier(multiplier) that returns another function to
 *    multiply any number by that multiplier.
 * 2. Example:
 *      const triple = makeMultiplier(3);
 *      console.log(triple(5)); // 15
 * 3. Explain how closure works in this example.
 * ============================================================================
 */

/**
 * Factory function creating a multiplier closure.
 * @param {number} multiplier - Captured in lexical closure scope.
 * @returns {Function} Inner function accepting `value`.
 */
function makeMultiplier(multiplier) {
  // Even after makeMultiplier() returns and pops off the Call Stack,
  // the returned inner function retains a live lexical reference (closure)
  // to the `multiplier` variable stored in its [[Environment]].
  return function (value) {
    return value * multiplier;
  };
}

console.log("=== Assignment 5 - Q7: Closure Multiplier ===");

const triple = makeMultiplier(3);
const double = makeMultiplier(2);
const tenTimes = makeMultiplier(10);

console.log("triple(5)   ->", triple(5));   // 15
console.log("double(8)   ->", double(8));   // 16
console.log("tenTimes(4) ->", tenTimes(4)); // 40

console.log("\nClosure Explanation:");
console.log(
  "Each call to makeMultiplier(n) creates an independent lexical environment holding its own 'multiplier'. " +
    "The returned function closes over that environment, remembering 'multiplier' across future calls."
);
