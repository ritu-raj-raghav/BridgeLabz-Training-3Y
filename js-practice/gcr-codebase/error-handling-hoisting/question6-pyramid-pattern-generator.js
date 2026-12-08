"use strict";

/**
 * ============================================================================
 * JavaScript Assignment 3 - Q6: Pyramid Pattern Generator
 * ============================================================================
 * Tasks:
 * 1. Generate the 4-row star pattern:
 *    *
 *    * *
 *    * * *
 *    * * * *
 * 2. Replace `let` with `var` and observe variable scope leakage / re-use.
 * 3. Debug step-by-step tracking loop variables (`row`, `col`, `patternLine`).
 * 4. Add an outer loop limit controlled by user input (default = 5).
 * 5. Use "use strict" to catch undeclared loop variables.
 * ============================================================================
 */

console.log("=== Assignment 3 - Q6: Pyramid Pattern Generator ===");

// 1. Standard 4-Row Pattern using block-scoped `let`
console.log("\n1. Standard 4-Row Pattern (using `let`):");
function generatePyramidWithLet(rows = 4) {
  for (let row = 1; row <= rows; row++) {
    let patternLine = "";
    for (let col = 1; col <= row; col++) {
      patternLine += col === row ? "*" : "* ";
    }
    console.log(patternLine);
  }
  // `row` and `col` are strictly block-scoped: typeof row === "undefined" here
}
generatePyramidWithLet(4);

// 2. Replace `let` with `var` and observe variable scope & re-use differences
console.log("\n2. `var` vs `let` Scope & Closure Behavior Observation:");
function observeVarLoopBehavior(rows = 4) {
  const rowCallbacksWithVar = [];
  const rowCallbacksWithLet = [];

  for (var r = 1; r <= rows; r++) {
    var line = "";
    for (var c = 1; c <= r; c++) {
      line += c === r ? "*" : "* ";
    }
    rowCallbacksWithVar.push(() => `var closure saw r=${r}`);
  }

  for (let i = 1; i <= rows; i++) {
    rowCallbacksWithLet.push(() => `let closure saw i=${i}`);
  }

  // Observation 1: `var` leaks outside the loop block (`r` is 5, `c` is 5!)
  console.log(`  - After var loop ends, 'r' leaked to function scope: r = ${r}, c = ${c}`);
  console.log(`  - Delayed callback with 'var' shares single 'r': [${rowCallbacksWithVar.map((fn) => fn()).join(", ")}]`);
  console.log(`  - Delayed callback with 'let' captures each iteration: [${rowCallbacksWithLet.map((fn) => fn()).join(", ")}]`);
}
observeVarLoopBehavior(4);

// 3. Outer loop limit controlled by user input (CLI arg in Node.js, default = 5)
const cliInput = typeof process !== "undefined" && process.argv[2] ? Number(process.argv[2]) : 5;
const rowLimit = Number.isInteger(cliInput) && cliInput > 0 ? cliInput : 5;

console.log(`\n3. Configurable Pyramid (User Input / Default = 5 rows -> ${rowLimit} rows):`);
generatePyramidWithLet(rowLimit);

// 4. Strict Mode Catching Undeclared Loop Variables
console.log("\n4. Strict Mode Verification on Undeclared Loop Variable:");
function testUndeclaredLoopVariable() {
  try {
    // Under "use strict", omitting `let`/`const`/`var` in `for (undeclaredIdx = ...)` throws ReferenceError
    undeclaredIdx = 1; // eslint-disable-line no-undef
  } catch (error) {
    console.log(`  [Caught in "use strict"] ${error.name}: ${error.message}`);
  }
}
testUndeclaredLoopVariable();
