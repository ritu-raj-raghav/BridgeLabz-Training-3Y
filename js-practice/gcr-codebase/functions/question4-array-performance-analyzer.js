/**
 * ============================================================================
 * JavaScript Assignment 2 - Question 4: Array Performance Analyzer
 * ============================================================================
 * Problem Statement:
 * Analyze student performance using an array of randomly generated scores.
 *
 * Requirements:
 * 1. Create an array of 8 random scores between 30 and 100.
 * 2. Calculate:
 *    - Highest and lowest score (Math.max(...arr), Math.min(...arr))
 *    - Average score
 *    - Number of students who passed (>= 50)
 * 3. Use array methods like map(), filter(), and reduce().
 * 4. Display a full summary in a formatted output.
 * ============================================================================
 */

const STUDENT_COUNT = 8;
const MIN_SCORE = 30;
const MAX_SCORE = 100;
const PASSING_SCORE = 50;

// 1. Create an array of 8 random scores between 30 and 100 (inclusive)
const scores = Array.from({ length: STUDENT_COUNT }, () => {
  return Math.floor(Math.random() * (MAX_SCORE - MIN_SCORE + 1)) + MIN_SCORE;
});

// 2. Calculate highest and lowest score using spread syntax (...)
const highestScore = Math.max(...scores);
const lowestScore = Math.min(...scores);

// 3. Calculate total and average score using reduce()
const totalScore = scores.reduce((accumulator, currentScore) => accumulator + currentScore, 0);
const averageScore = totalScore / scores.length;

// 4. Filter passing scores (>= 50) using filter()
const passingScores = scores.filter((score) => score >= PASSING_SCORE);
const passedCount = passingScores.length;
const failedCount = scores.length - passedCount;

// 5. Transform each score into an analytical student record using map()
const studentBreakdown = scores.map((score, index) => {
  const status = score >= PASSING_SCORE ? "Pass" : "Fail";
  let grade = "F";
  if (score >= 90) grade = "A+";
  else if (score >= 80) grade = "A";
  else if (score >= 70) grade = "B";
  else if (score >= 60) grade = "C";
  else if (score >= 50) grade = "D";

  return {
    Student: `Student ${index + 1}`,
    Score: score,
    Grade: grade,
    Status: status,
  };
});

// 6. Display full formatted summary
console.log("=== Question 4: Array Performance Analyzer ===");
console.log(`Generated Scores (8 students) : [${scores.join(", ")}]`);
console.log("------------------------------------------------");
console.log(`Highest Score                 : ${highestScore}`);
console.log(`Lowest Score                  : ${lowestScore}`);
console.log(`Average Score                 : ${averageScore.toFixed(2)}`);
console.log(`Students Passed (>= 50)       : ${passedCount} of ${scores.length} (${((passedCount / scores.length) * 100).toFixed(1)}%)`);
console.log(`Students Failed (< 50)        : ${failedCount}`);
console.log("------------------------------------------------");

console.log("\nDetailed Student Performance Breakdown:");
console.table(studentBreakdown);
