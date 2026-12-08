"use strict";

/**
 * ============================================================================
 * JavaScript Assignment 3 - Q3: Transaction Validator
 * ============================================================================
 * Tasks:
 * 1. Loop through each transaction.
 * 2. Throw custom errors for:
 *    - Negative amount
 *    - Missing amount or id
 *    - Null entries
 * 3. Catch and categorize each error type in arrays (valid, invalid).
 * 4. Print final reports with counts of successful and failed transactions.
 * 5. Debugger note: Place a breakpoint inside validateTransaction() or catch
 *    block in VS Code to inspect `tx`, `validTransactions`, and `invalidTransactions`.
 * ============================================================================
 */

// Custom Error Subclasses for clear error categorization
class NullTransactionError extends Error {
  constructor(index) {
    super(`Transaction at index ${index} is null or undefined.`);
    this.name = "NullTransactionError";
  }
}

class MissingFieldError extends Error {
  constructor(id, missingField) {
    super(`Transaction ${id ?? "(unknown id)"} is missing required field: '${missingField}'.`);
    this.name = "MissingFieldError";
  }
}

class NegativeAmountError extends Error {
  constructor(id, amount) {
    super(`Transaction #${id} has negative/invalid amount: ${amount}.`);
    this.name = "NegativeAmountError";
  }
}

const transactions = [
  { id: 1, amount: 2000 },
  { id: 2, amount: -500 },
  { id: 3 },
  null,
];

const validTransactions = [];
const invalidTransactions = [];

function validateTransaction(tx, index) {
  // Breakpoint Watch Tip: Inspect `tx` state before validation checks
  if (tx === null || tx === undefined) {
    throw new NullTransactionError(index);
  }

  if (tx.id === undefined || tx.id === null) {
    throw new MissingFieldError(null, "id");
  }

  if (tx.amount === undefined || tx.amount === null) {
    throw new MissingFieldError(tx.id, "amount");
  }

  if (typeof tx.amount !== "number" || tx.amount < 0) {
    throw new NegativeAmountError(tx.id, tx.amount);
  }

  return true;
}

console.log("=== Assignment 3 - Q3: Transaction Validator ===");

for (let i = 0; i < transactions.length; i++) {
  const tx = transactions[i];
  try {
    validateTransaction(tx, i);
    validTransactions.push({
      Index: i,
      TransactionID: tx.id,
      Amount: tx.amount,
      Status: "SUCCESS",
    });
  } catch (err) {
    // Categorize caught errors cleanly into invalidTransactions
    invalidTransactions.push({
      Index: i,
      TransactionID: tx && tx.id !== undefined ? tx.id : "N/A",
      ErrorType: err.name,
      Reason: err.message,
    });
  }
}

console.log(`\nSuccessful Transactions (${validTransactions.length}):`);
console.table(validTransactions);

console.log(`Failed Transactions (${invalidTransactions.length}):`);
console.table(invalidTransactions);

console.log(
  `Summary -> Total Processed: ${transactions.length} | Valid: ${validTransactions.length} | Invalid: ${invalidTransactions.length}`
);
