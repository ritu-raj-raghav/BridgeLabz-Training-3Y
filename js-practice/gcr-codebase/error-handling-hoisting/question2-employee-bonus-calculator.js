"use strict";

/**
 * ============================================================================
 * JavaScript Assignment 3 - Q2: Employee Bonus Calculator
 * ============================================================================
 * Tasks:
 * 1. Convert salary and years to numbers.
 * 2. Calculate bonus = (salary * 0.1) if years > 3 else (salary * 0.05).
 * 3. Apply strict validation using "use strict" (no implicit globals).
 * 4. Use template strings to print each employee's formatted details.
 * 5. Add try...catch to handle conversion or missing property errors.
 * ============================================================================
 */

const employees = [
  { name: "Amit", salary: "45000", years: "5" },
  { name: "Sara", salary: "38000", years: "2" },
  { name: "Kiran", salary: "52000", years: "7" },
];

/**
 * Validates and calculates bonus for a single employee record.
 * All variables are strictly declared (let/const) so strict mode never throws ReferenceError.
 */
function calculateEmployeeBonus(employee) {
  if (!employee || typeof employee !== "object") {
    throw new TypeError("Invalid employee record: expected an object.");
  }

  if (!employee.name || employee.salary === undefined || employee.years === undefined) {
    throw new Error(`Missing required property for employee: ${JSON.stringify(employee)}`);
  }

  // Convert string fields to numeric values
  const salaryNum = Number(employee.salary);
  const yearsNum = Number(employee.years);

  if (!Number.isFinite(salaryNum) || salaryNum < 0) {
    throw new RangeError(`Invalid salary "${employee.salary}" for employee ${employee.name}.`);
  }
  if (!Number.isFinite(yearsNum) || yearsNum < 0) {
    throw new RangeError(`Invalid service years "${employee.years}" for employee ${employee.name}.`);
  }

  // Calculate bonus based on years of service (> 3 years => 10%, else => 5%)
  const bonusRate = yearsNum > 3 ? 0.1 : 0.05;
  const bonusAmount = salaryNum * bonusRate;
  const totalCompensation = salaryNum + bonusAmount;

  return {
    name: employee.name,
    salary: salaryNum,
    years: yearsNum,
    bonusRatePercent: bonusRate * 100,
    bonusAmount,
    totalCompensation,
  };
}

console.log("=== Assignment 3 - Q2: Employee Bonus Calculator ===");

// Process valid employees list
for (let i = 0; i < employees.length; i++) {
  try {
    const record = calculateEmployeeBonus(employees[i]);
    console.log(
      `Employee: ${record.name.padEnd(6)} | Salary: ₹${record.salary} | Years: ${record.years} | Rate: ${record.bonusRatePercent}% | Bonus: ₹${record.bonusAmount.toFixed(2)} | Total: ₹${record.totalCompensation.toFixed(2)}`
    );
  } catch (error) {
    console.log(`[ERROR at index ${i}]: ${error.name} - ${error.message}`);
  }
}

// Verify try...catch error handling on faulty records (missing property & invalid numeric string)
console.log("\n--- Testing Error Handling on Corrupted Records ---");
const faultyEmployees = [
  { name: "Rohan", salary: "not_a_number", years: "4" },
  { name: "Priya", years: "3" }, // missing salary property
];

for (let i = 0; i < faultyEmployees.length; i++) {
  try {
    calculateEmployeeBonus(faultyEmployees[i]);
  } catch (error) {
    console.log(`[Caught Faulty Record #${i + 1}] ${error.name}: ${error.message}`);
  }
}
