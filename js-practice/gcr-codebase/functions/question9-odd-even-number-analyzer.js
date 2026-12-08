/**
 * ============================================================================
 * JavaScript Assignment 2 - Question 9: Odd–Even Number Analyzer
 * ============================================================================
 * Problem Statement:
 * Classify numbers in the range 1–30 based on divisibility by 3 and 5,
 * or odd/even parity, storing the labeled output in a new array.
 *
 * Requirements:
 * 1. Populate an array with numbers 1–30 using a loop.
 * 2. For each number:
 *    - If divisible by 3 and 5 -> "FizzBuzz"
 *    - Else if even -> "Even"
 *    - Else -> "Odd"
 * 3. Store results in a new array and display it.
 * 4. Use modulus (%), push(), and conditional statements.
 * ============================================================================
 */

// 1. Populate input array with numbers 1 to 30 using a loop
const numbersRange = [];
for (let num = 1; num <= 30; num++) {
  numbersRange.push(num);
}

// 2. Classify each number and store formatted labels in a new array
const classifiedResults = [];
const formattedTableRows = [];

for (let i = 0; i < numbersRange.length; i++) {
  const currentNum = numbersRange[i];
  let classification = "";

  // Check divisibility by both 3 and 5 first using modulus (%)
  if (currentNum % 3 === 0 && currentNum % 5 === 0) {
    classification = "FizzBuzz";
  }
  // Check if even (divisible by 2)
  else if (currentNum % 2 === 0) {
    classification = "Even";
  }
  // Otherwise odd
  else {
    classification = "Odd";
  }

  classifiedResults.push(`${currentNum}: ${classification}`);
  formattedTableRows.push({
    Number: currentNum,
    Classification: classification,
  });
}

// 3. Display the resulting array and structured table
console.log("=== Question 9: Odd–Even Number Analyzer (1–30) ===");
console.log("\nResulting Classification Array:");
console.log(classifiedResults);

console.log("\nFormatted Classification Table:");
console.table(formattedTableRows);
