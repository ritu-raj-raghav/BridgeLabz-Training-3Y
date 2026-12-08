"use strict";

/**
 * ============================================================================
 * JavaScript Assignment 3 - Q7: Smart Calculator
 * ============================================================================
 * Given:
 *   const operations = ["add", "divide", "power", "root", "subtract"];
 *   const num1 = 25, num2 = 0;
 *
 * Tasks:
 * 1. Use a switch statement to handle each operation.
 * 2. Add custom error handling for divide by 0 and root of a negative number.
 * 3. If operation is not recognized, throw InvalidOperationError.
 * 4. Wrap execution in try...catch and print results in a formatted summary.
 * ============================================================================
 */

// Custom Error Classes
class InvalidOperationError extends Error {
  constructor(op) {
    super(`Unrecognized operation '${op}'. Supported: add, subtract, divide, power, root.`);
    this.name = "InvalidOperationError";
  }
}

class DivisionByZeroError extends Error {
  constructor(a, b) {
    super(`Cannot divide ${a} by ${b} (Division by zero is undefined).`);
    this.name = "DivisionByZeroError";
  }
}

class NegativeRootError extends Error {
  constructor(value) {
    super(`Cannot compute real square root of negative number (${value}).`);
    this.name = "NegativeRootError";
  }
}

/**
 * Performs arithmetic computation using a switch statement and strict error guards.
 */
function computeOperation(operation, num1, num2) {
  switch (operation) {
    case "add":
      return num1 + num2;

    case "subtract":
      return num1 - num2;

    case "divide":
      if (num2 === 0) {
        throw new DivisionByZeroError(num1, num2);
      }
      return num1 / num2;

    case "power":
      return Math.pow(num1, num2);

    case "root":
      if (num1 < 0) {
        throw new NegativeRootError(num1);
      }
      return Math.sqrt(num1);

    default:
      throw new InvalidOperationError(operation);
  }
}

console.log("=== Assignment 3 - Q7: Smart Calculator ===");

const operations = ["add", "divide", "power", "root", "subtract"];
const num1 = 25;
const num2 = 0;

const summaryReport = [];

console.log(`\nRunning operations with num1 = ${num1}, num2 = ${num2}:`);
for (let i = 0; i < operations.length; i++) {
  const op = operations[i];
  try {
    const result = computeOperation(op, num1, num2);
    summaryReport.push({ Operation: op, Inputs: `${num1}, ${num2}`, Status: "SUCCESS", Result: result });
  } catch (err) {
    summaryReport.push({ Operation: op, Inputs: `${num1}, ${num2}`, Status: `ERROR (${err.name})`, Result: err.message });
  }
}

// Also test negative root and unrecognized operation for full coverage
const edgeCases = [
  { op: "root", a: -16, b: 0 },
  { op: "modulo_unknown", a: 10, b: 3 },
];

for (let i = 0; i < edgeCases.length; i++) {
  const { op, a, b } = edgeCases[i];
  try {
    const result = computeOperation(op, a, b);
    summaryReport.push({ Operation: op, Inputs: `${a}, ${b}`, Status: "SUCCESS", Result: result });
  } catch (err) {
    summaryReport.push({ Operation: op, Inputs: `${a}, ${b}`, Status: `ERROR (${err.name})`, Result: err.message });
  }
}

console.table(summaryReport);
