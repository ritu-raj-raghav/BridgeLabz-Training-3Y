"use strict";

/**
 * ============================================================================
 * JavaScript Assignment 3 - Q1: Dynamic Data Parser
 * ============================================================================
 * Tasks:
 * 1. Convert each value from mixed API data into Number, Boolean, and String forms.
 * 2. Skip invalid numbers (NaN, " ", "100px", null, undefined, boolean strings)
 *    and log them separately.
 * 3. Build two arrays: one for valid numeric data, one for invalid entries.
 * 4. Print a detailed report using loops and conditional formatting.
 * ============================================================================
 */

const apiData = ["25", "true", "false", "NaN", " ", "100px", "3.14", null, undefined];

const validNumericData = [];
const invalidNumericData = [];
const conversionReport = [];

console.log("=== Assignment 3 - Q1: Dynamic Data Parser ===");

// Loop through every element in the API payload
for (let i = 0; i < apiData.length; i++) {
  const rawValue = apiData[i];

  // Explicit type conversions
  const asNumber = Number(rawValue);
  const asBoolean = Boolean(rawValue);
  const asString = String(rawValue);

  // Strict numeric check:
  // Note: Number(" ") === 0 and Number(null) === 0 in JS coercion,
  // so we explicitly exclude whitespace-only strings, null, and booleans/non-numeric strings.
  const isBlankString = typeof rawValue === "string" && rawValue.trim() === "";
  const isNullOrUndefined = rawValue === null || rawValue === undefined;
  const isValidNumber = !isBlankString && !isNullOrUndefined && Number.isFinite(asNumber);

  if (isValidNumber) {
    validNumericData.push({ index: i, raw: rawValue, parsedNumber: asNumber });
  } else {
    let reason = "Not a finite number (NaN)";
    if (isBlankString) reason = "Blank/whitespace string coerces to 0 unintentionally";
    else if (isNullOrUndefined) reason = `${rawValue} is missing/nullish`;
    else if (typeof rawValue === "string" && /px$/i.test(rawValue)) reason = "Contains CSS unit suffix ('px')";

    invalidNumericData.push({
      index: i,
      raw: rawValue === undefined ? "undefined" : JSON.stringify(rawValue),
      coercedNumber: String(asNumber),
      reason,
    });
  }

  // Record full conversion matrix for reporting
  conversionReport.push({
    Index: i,
    RawValue: rawValue === undefined ? "undefined" : JSON.stringify(rawValue),
    NumberForm: isValidNumber ? asNumber : `INVALID (${asNumber})`,
    BooleanForm: asBoolean,
    StringForm: `"${asString}"`,
    NumericStatus: isValidNumber ? "VALID" : "SKIPPED",
  });
}

// Conditional formatted console report
console.log("\n1. Full Type Conversion Matrix:");
console.table(conversionReport);

console.log("2. Valid Numeric Array:");
for (let i = 0; i < validNumericData.length; i++) {
  const entry = validNumericData[i];
  console.log(`  [VALID #${entry.index}] "${entry.raw}" -> ${entry.parsedNumber}`);
}

console.log("\n3. Invalid / Skipped Numeric Entries:");
for (let i = 0; i < invalidNumericData.length; i++) {
  const entry = invalidNumericData[i];
  console.log(`  [INVALID #${entry.index}] ${entry.raw} (Number() = ${entry.coercedNumber}) | Reason: ${entry.reason}`);
}
