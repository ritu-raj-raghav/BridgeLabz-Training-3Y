/**
 * ============================================================================
 * JavaScript Assignment 2 - Question 10: Departmental Employee Evaluator
 * ============================================================================
 * Problem Statement:
 * Evaluate employees across multiple departments based on their performance
 * scores using nested arrays, loops, comparison operators, and nested if-else.
 *
 * Requirements:
 * 1. Create a nested array for departments:
 *    const departments = [
 *      ["HR", 72],
 *      ["Finance", 88],
 *      ["Tech", 95],
 *      ["Support", 63]
 *    ];
 * 2. Use loops and nested if-else conditionals to print:
 *    - "Excellent" if score >= 90
 *    - "Good" if 75–89
 *    - "Average" if 60–74
 *    - "Needs Improvement" otherwise
 * 3. Use comparison operators and nested if-else conditions.
 * ============================================================================
 */

// 1. Nested array storing [departmentName, performanceScore]
const departments = [
  ["HR", 72],
  ["Finance", 88],
  ["Tech", 95],
  ["Support", 63],
];

/**
 * Classifies performance tier using nested if-else and comparison operators.
 * @param {number} score - Performance points (0–100).
 * @returns {string} Performance rating tier.
 */
function evaluateDepartmentScore(score) {
  let rating = "";

  if (score >= 90) {
    rating = "Excellent";
  } else {
    // Nested if-else checking remaining score brackets
    if (score >= 75 && score <= 89) {
      rating = "Good";
    } else {
      if (score >= 60 && score <= 74) {
        rating = "Average";
      } else {
        rating = "Needs Improvement";
      }
    }
  }

  return rating;
}

// ---------------------------------------------------------------------------
// Execution: Loop Through Nested Array & Print Evaluation
// ---------------------------------------------------------------------------
console.log("=== Question 10: Departmental Employee Evaluator ===");
console.log("\nDepartmental Performance Evaluation:");

const reportRows = [];

for (let i = 0; i < departments.length; i++) {
  const departmentName = departments[i][0];
  const score = departments[i][1];
  const performanceRating = evaluateDepartmentScore(score);

  console.log(` - ${departmentName.padEnd(10)} | Score: ${score} | Rating: ${performanceRating}`);

  reportRows.push({
    Department: departmentName,
    Score: score,
    Rating: performanceRating,
  });
}

// Additional verification sample covering < 60 ("Needs Improvement")
console.log("\n--- Full Scale Verification (Including < 60 Threshold) ---");
const extendedSample = [...departments, ["Operations", 54]];
const extendedReport = extendedSample.map(([dept, score]) => ({
  Department: dept,
  Score: score,
  Rating: evaluateDepartmentScore(score),
}));

console.table(extendedReport);
