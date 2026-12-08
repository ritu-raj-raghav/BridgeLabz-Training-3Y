"use strict";

/**
 * ============================================================================
 * JavaScript Assignment 3 - Q9: JSON Audit
 * ============================================================================
 * Given:
 *   const rawData = [
 *     '{"user":"Alex","age":25}',
 *     '{"id":2}',
 *     '{invalid}',
 *     '{"user":"Mina","age":"22"}'
 *   ];
 *
 * Tasks:
 * 1. Parse each entry in a loop using try...catch.
 * 2. Detect missing keys (user, age) and invalid JSON.
 * 3. Push valid entries to a clean array; log errors with line numbers.
 * 4. Debug observation: Control jumps immediately to `catch` when JSON.parse() throws.
 * 5. Bonus: Convert `age` to Number and filter under-18 users.
 * ============================================================================
 */

const rawData = [
  '{"user":"Alex","age":25}',
  '{"id":2}',
  '{invalid}',
  '{"user":"Mina","age":"22"}',
  '{"user":"Leo","age":"16"}', // Extra sample to demonstrate under-18 filtering
];

const cleanUsers = [];
const auditErrors = [];

console.log("=== Assignment 3 - Q9: JSON Audit ===");

for (let i = 0; i < rawData.length; i++) {
  const lineNumber = i + 1;
  const jsonString = rawData[i];

  try {
    // Step 1: Parse JSON string (throws SyntaxError if malformed, jumping straight to catch)
    const parsed = JSON.parse(jsonString);

    // Step 2: Validate required keys (`user` and `age`)
    const missingKeys = [];
    if (!Object.prototype.hasOwnProperty.call(parsed, "user") || !parsed.user) {
      missingKeys.push("user");
    }
    if (!Object.prototype.hasOwnProperty.call(parsed, "age") || parsed.age === undefined || parsed.age === null) {
      missingKeys.push("age");
    }

    if (missingKeys.length > 0) {
      throw new Error(`Missing required key(s): ${missingKeys.join(", ")}`);
    }

    // Bonus Step: Convert age to Number and validate numeric integrity
    const numericAge = Number(parsed.age);
    if (!Number.isFinite(numericAge) || numericAge < 0) {
      throw new TypeError(`Invalid age value: "${parsed.age}"`);
    }

    // Step 3: Push normalized valid entry to clean array
    cleanUsers.push({
      line: lineNumber,
      user: String(parsed.user),
      age: numericAge,
    });
  } catch (error) {
    // Log errors with 1-based line numbers
    auditErrors.push({
      Line: lineNumber,
      RawInput: jsonString,
      ErrorType: error.name,
      Message: error.message,
    });
    console.log(`[Line ${lineNumber} ERROR] (${error.name}): ${error.message} | Raw: ${jsonString}`);
  }
}

console.log(`\nClean Parsed Entries (${cleanUsers.length}):`);
console.table(cleanUsers);

// Bonus: Filter under-18 vs adult (18+) users
const adultUsers = cleanUsers.filter((entry) => entry.age >= 18);
const under18Users = cleanUsers.filter((entry) => entry.age < 18);

console.log(`Adult Users (>= 18): ${adultUsers.map((u) => `${u.user} (${u.age})`).join(", ")}`);
console.log(`Filtered Under-18 Users: ${under18Users.map((u) => `${u.user} (${u.age})`).join(", ")}`);

console.log(`\nAudit Errors Summary (${auditErrors.length}):`);
console.table(auditErrors);
