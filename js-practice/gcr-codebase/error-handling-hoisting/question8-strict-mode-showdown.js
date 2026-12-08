"use strict";

/**
 * ============================================================================
 * JavaScript Assignment 3 - Q8: Strict Mode Showdown
 * ============================================================================
 * Target Snippet:
 *   function demo(a, a) {
 *     total = 10;
 *     delete total;
 *   }
 *   demo(5, 10);
 *
 * Tasks:
 * 1. Run this with and without "use strict".
 * 2. Record the errors and differences in behavior.
 * 3. Explain why strict mode makes these operations illegal.
 * 4. Show a correct version using ES6 rules.
 * ============================================================================
 */

console.log("=== Assignment 3 - Q8: Strict Mode Showdown ===");

const findings = [];

// 1A. Without "use strict" (Sloppy Mode) — simulated in an isolated Function call
// Note: We save/clean globalThis.total afterwards so we leave no pollution.
console.log("\n1. Testing WITHOUT 'use strict' (Sloppy Mode):");
try {
  // Using new Function without "use strict" evaluates in non-strict mode
  const runSloppy = new Function(`
    function demo(a, a) {
      total = 10;          // Silently creates a global variable
      const deleted = delete total; // Returns true on configurable global property
      return { secondParamWins: a, deletedGlobalTotal: deleted };
    }
    return demo(5, 10);
  `);
  const sloppyOutcome = runSloppy();
  console.log("  Sloppy mode succeeded silently:", sloppyOutcome);
  findings.push({
    Mode: "Non-Strict (Sloppy)",
    Issue: "Duplicate param `(a, a)` + undeclared `total` + `delete total`",
    Behavior: `Ran without error! Last param 'a' shadowed first (a=${sloppyOutcome.secondParamWins}); implicit global created & deleted.`,
  });
} catch (err) {
  console.log("  Sloppy error:", err.message);
}

// 1B. With "use strict" — Checking each illegal operation individually
console.log("\n2. Testing WITH 'use strict':");

// Strict Violation 1: Duplicate parameter names `(a, a)`
try {
  new Function('"use strict"; function demo(a, a) {}');
} catch (err) {
  console.log(`  Violation #1 (Duplicate params)    -> ${err.name}: ${err.message}`);
  findings.push({
    Mode: "Strict Mode",
    Issue: "function demo(a, a)",
    Behavior: `${err.name}: ${err.message} (prevents accidental parameter shadowing bugs)`,
  });
}

// Strict Violation 2: Undeclared assignment `total = 10`
try {
  const fnUndeclared = new Function('"use strict"; total = 10;');
  fnUndeclared();
} catch (err) {
  console.log(`  Violation #2 (Undeclared variable) -> ${err.name}: ${err.message}`);
  findings.push({
    Mode: "Strict Mode",
    Issue: "total = 10 (no let/const/var)",
    Behavior: `${err.name}: ${err.message} (prevents accidental global namespace leaks)`,
  });
}

// Strict Violation 3: `delete` on unqualified identifier (`delete total`)
try {
  new Function('"use strict"; let total = 10; delete total;');
} catch (err) {
  console.log(`  Violation #3 (delete identifier)   -> ${err.name}: ${err.message}`);
  findings.push({
    Mode: "Strict Mode",
    Issue: "delete total",
    Behavior: `${err.name}: ${err.message} (variables are static bindings; delete is only for object properties)`,
  });
}

console.log("\n3. Comparison Table:");
console.table(findings);

// 4. Correct ES6+ Compliant Version (Strict Mode Safe)
console.log("4. Correct ES6 Version Running Under 'use strict':");
const demoES6 = (firstValue, secondValue) => {
  // Unique parameter names + explicit block-scoped `let`/`const`
  const sum = firstValue + secondValue;

  // Use an object property if dynamic deletion is actually required
  const state = { total: sum };
  console.log(`  ES6 demo(${firstValue}, ${secondValue}) -> initial state:`, state);

  delete state.total; // Valid: deleting an explicit object property, not a variable binding
  console.log("  After delete state.total ->", state);
  return sum;
};

demoES6(5, 10);
