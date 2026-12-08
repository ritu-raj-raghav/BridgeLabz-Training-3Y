/**
 * ============================================================================
 * JavaScript Assignment 2 - Question 3: Math Utility Dashboard
 * ============================================================================
 * Problem Statement:
 * Create a math dashboard for a scientific calculator displaying core
 * mathematical transformations and a bounded random integer.
 *
 * Requirements:
 * 1. Take a number x = 16.75.
 * 2. Display:
 *    - Rounded value (Math.round)
 *    - Square root (Math.sqrt)
 *    - Power (Math.pow(x, 3))
 *    - Random number between 10–50 (Math.floor(Math.random() * 41) + 10)
 * 3. Use template literals to show a formatted result summary.
 * ============================================================================
 */

// Input number
const x = 16.75;

// Perform required Math operations
const roundedValue = Math.round(x);
const squareRootValue = Math.sqrt(x);
const cubePowerValue = Math.pow(x, 3);
const randomInRange = Math.floor(Math.random() * 41) + 10; // Range: [10, 50]

// Format summary using template literals
const dashboardSummary = `
=== Question 3: Math Utility Dashboard ===
------------------------------------------
Input Value (x)              : ${x}
Rounded Value Math.round(x)  : ${roundedValue}
Square Root   Math.sqrt(x)   : ${squareRootValue.toFixed(4)}
Cube Power    Math.pow(x, 3) : ${cubePowerValue.toFixed(4)}
Random Integer (10 to 50)    : ${randomInRange}
------------------------------------------
`;

console.log(dashboardSummary);

// Structured console table view
console.table([
  { Operation: "Input Value (x)", Expression: "x", Result: x },
  { Operation: "Rounded Value", Expression: "Math.round(x)", Result: roundedValue },
  { Operation: "Square Root", Expression: "Math.sqrt(x)", Result: Number(squareRootValue.toFixed(4)) },
  { Operation: "Cube (Power of 3)", Expression: "Math.pow(x, 3)", Result: Number(cubePowerValue.toFixed(4)) },
  { Operation: "Random (10–50)", Expression: "Math.floor(Math.random() * 41) + 10", Result: randomInRange },
]);
