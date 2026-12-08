/**
 * ============================================================================
 * JavaScript Assignment 4 - Q6: Employee Management System (Classes + Methods)
 * ============================================================================
 * Requirements:
 * 1. Create a class `Employee` with properties: id, name, department, salary (monthly).
 * 2. Add methods:
 *    - getAnnualSalary()
 *    - applyBonus(percent)
 * 3. Create 5 employee objects and calculate annual salary for each.
 * 4. Use reduce() to calculate total annual payout of the company.
 * ============================================================================
 */

class Employee {
  constructor(id, name, department, salary) {
    this.id = id;
    this.name = name;
    this.department = department;
    this.salary = salary; // Monthly salary
  }

  /**
   * Returns 12-month base annual salary.
   */
  getAnnualSalary() {
    return Number((this.salary * 12).toFixed(2));
  }

  /**
   * Applies an annual/base percentage raise to salary and returns updated monthly salary.
   * @param {number} percent - Percentage increase.
   */
  applyBonus(percent) {
    if (percent < 0) {
      throw new RangeError("Bonus percentage cannot be negative.");
    }
    this.salary = Number((this.salary * (1 + percent / 100)).toFixed(2));
    return this.salary;
  }
}

// ---------------------------------------------------------------------------
// Execution: 5 Employee Objects & Company Payout Calculation via reduce()
// ---------------------------------------------------------------------------
console.log("=== Assignment 4 - Q6: Employee Management System ===");

const employees = [
  new Employee(1, "Aarav Mehta", "Engineering", 75000),
  new Employee(2, "Divya Nair", "Product", 68000),
  new Employee(3, "Rohan Kulkarni", "Design", 55000),
  new Employee(4, "Sneha Kapoor", "DevOps", 72000),
  new Employee(5, "Vikram Joshi", "QA", 50000),
];

console.log("\n1. Annual Salaries Before Bonus:");
const initialTable = employees.map((emp) => ({
  ID: emp.id,
  Name: emp.name,
  Department: emp.department,
  MonthlySalary: `₹${emp.salary.toLocaleString()}`,
  AnnualSalary: `₹${emp.getAnnualSalary().toLocaleString()}`,
}));
console.table(initialTable);

// Apply performance bonus (e.g., 10% for Engineering/DevOps, 8% for others)
employees.forEach((emp) => {
  const bonusPercent = emp.department === "Engineering" || emp.department === "DevOps" ? 10 : 8;
  emp.applyBonus(bonusPercent);
});

console.log("2. Annual Salaries After Departmental Bonus:");
const updatedTable = employees.map((emp) => ({
  ID: emp.id,
  Name: emp.name,
  Department: emp.department,
  UpdatedMonthly: `₹${emp.salary.toLocaleString()}`,
  UpdatedAnnual: `₹${emp.getAnnualSalary().toLocaleString()}`,
}));
console.table(updatedTable);

// Calculate total company annual payout using Array.prototype.reduce()
const totalAnnualPayout = employees.reduce(
  (total, emp) => total + emp.getAnnualSalary(),
  0
);

console.log(`Total Company Annual Payout (5 Employees): ₹${totalAnnualPayout.toLocaleString()}`);
