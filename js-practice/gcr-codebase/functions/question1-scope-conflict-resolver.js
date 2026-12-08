/**
 * ============================================================================
 * JavaScript Assignment 2 - Question 1: Scope Conflict Resolver
 * ============================================================================
 * Problem Statement:
 * A company's payroll script has variables defined in multiple scopes.
 * Correct the logic using proper variable scoping (global vs. local/function).
 *
 * Requirements:
 * 1. Declare a global variable bonus = 5000.
 * 2. Inside a function calculateSalary(), declare a local variable salary = 40000.
 * 3. Add the bonus only if a local variable isPermanent (boolean) is true.
 * 4. Print total salary inside the function.
 * 5. Demonstrate how changing isPermanent affects the global variable scope.
 * ============================================================================
 */

// 1. Global Scope Variable
// Accessible across the entire script and inside functions
let bonus = 5000;

/**
 * Computes and logs total employee salary using local and global scopes.
 * @param {boolean} permanentFlag - Optional override to demonstrate changing isPermanent.
 */
function calculateSalary(permanentFlag = true) {
  // 2. Local (Function) Scope Variables
  // Declared with const/let inside calculateSalary(), so they do NOT leak to global scope
  const salary = 40000;
  const isPermanent = permanentFlag;

  let totalSalary = salary;

  // 3. Add global bonus only if the local isPermanent flag is true
  if (isPermanent) {
    totalSalary += bonus; // Reads global `bonus` without mutating it
  }

  // 4. Print total salary inside the function
  console.log(`Inside calculateSalary(isPermanent = ${isPermanent}):`);
  console.log(` - Base Salary (local)  : $${salary}`);
  console.log(` - Global Bonus Applied : $${isPermanent ? bonus : 0}`);
  console.log(` - Total Salary         : $${totalSalary}`);

  return totalSalary;
}

/**
 * Demonstrates accidental vs. proper handling of global scope when isPermanent changes.
 */
function demonstrateScopeImpact(isPermanent) {
  const salary = 40000;

  // Intentional local shadow variable `bonus` prevents mutating the global `bonus`
  // when a temporary/contract employee gets zero bonus.
  let bonus = 0;

  if (isPermanent) {
    // Re-read or assign permanent bonus locally without overwriting global state
    bonus = 5000;
  }

  const totalSalary = salary + bonus;
  console.log(`\nInside demonstrateScopeImpact(isPermanent = ${isPermanent}):`);
  console.log(` - Local shadowed bonus : $${bonus}`);
  console.log(` - Total Salary         : $${totalSalary}`);
}

// ---------------------------------------------------------------------------
// Execution & Scope Behavior Verification
// ---------------------------------------------------------------------------
console.log("=== Question 1: Scope Conflict Resolver ===");
console.log(`Initial Global 'bonus': $${bonus}\n`);

// Case 1: Permanent employee (isPermanent = true)
calculateSalary(true);
console.log(`Global 'bonus' after calculateSalary(true): $${bonus}\n`);

// Case 2: Contract/Non-permanent employee (isPermanent = false)
calculateSalary(false);
console.log(`Global 'bonus' after calculateSalary(false): $${bonus}`);

// Case 3: Local shadowing keeps global scope safe even when local bonus changes
demonstrateScopeImpact(false);
console.log(`Global 'bonus' remains untouched due to local block/function scoping: $${bonus}`);

// Case 4: Verify local variables do not leak into global scope
console.log("\n--- Scope Isolation Check ---");
console.log(`typeof salary in global scope      : ${typeof salary} (strictly local to function)`);
console.log(`typeof isPermanent in global scope : ${typeof isPermanent} (strictly local to function)`);
console.log(`typeof bonus in global scope       : ${typeof bonus} (value = ${bonus})`);
