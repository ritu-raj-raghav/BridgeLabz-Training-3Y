/**
 * ============================================================================
 * JavaScript Assignment 5 - Q2: Higher-Order Function (applyOperation)
 * ============================================================================
 * Requirements:
 * 1. Create applyOperation(numbers, operation) taking an array and a callback.
 * 2. Use it to:
 *    - Double each number in [1, 2, 3, 4]
 *    - Square each number in [1, 2, 3, 4]
 * ============================================================================
 */

/**
 * Applies a callback transformation to every element of a numeric array.
 * @param {number[]} numbers - Input numbers array.
 * @param {Function} operation - Callback applied to each element.
 * @returns {number[]} New transformed array.
 */
function applyOperation(numbers, operation) {
  const result = [];
  for (let i = 0; i < numbers.length; i++) {
    result.push(operation(numbers[i], i, numbers));
  }
  return result;
}

const inputNumbers = [1, 2, 3, 4];
const doubleNumber = (num) => num * 2;
const squareNumber = (num) => num * num;

console.log("=== Assignment 5 - Q2: applyOperation with Callbacks ===");
console.log("Input Array       :", inputNumbers);

const doubled = applyOperation(inputNumbers, doubleNumber);
console.log("Doubled Elements  :", doubled);

const squared = applyOperation(inputNumbers, squareNumber);
console.log("Squared Elements  :", squared);
