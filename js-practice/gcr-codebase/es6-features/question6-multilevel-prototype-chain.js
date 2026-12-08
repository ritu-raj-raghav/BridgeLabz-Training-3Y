/**
 * ============================================================================
 * JavaScript Assignment 5 - Q6: Multi-Level Prototype Chain
 * ============================================================================
 * Chain: Person -> Faculty -> Professor
 * Requirements:
 * 1. Each level has its own property and prototype method.
 * 2. Show how a Professor object can access all methods up the prototype chain.
 * ============================================================================
 */

// Level 1: Person
function Person(name) {
  this.name = name;
}
Person.prototype.introduce = function () {
  console.log(`Hello, my name is ${this.name}.`);
};

// Level 2: Faculty -> inherits from Person
function Faculty(name, department) {
  Person.call(this, name);
  this.department = department;
}
Faculty.prototype = Object.create(Person.prototype);
Faculty.prototype.constructor = Faculty;
Faculty.prototype.showDepartment = function () {
  console.log(`${this.name} belongs to the ${this.department} department.`);
};

// Level 3: Professor -> inherits from Faculty
function Professor(name, department, researchArea) {
  Faculty.call(this, name, department);
  this.researchArea = researchArea;
}
Professor.prototype = Object.create(Faculty.prototype);
Professor.prototype.constructor = Professor;
Professor.prototype.publishResearch = function () {
  console.log(`Prof. ${this.name} publishes research in ${this.researchArea}.`);
};

console.log("=== Assignment 5 - Q6: Person -> Faculty -> Professor Chain ===");

const prof = new Professor("Dr. Ananya Rao", "Computer Science", "Distributed Systems");

// Calling methods across every tier of the prototype chain:
prof.introduce();       // Resolved on Person.prototype
prof.showDepartment();  // Resolved on Faculty.prototype
prof.publishResearch(); // Resolved on Professor.prototype

console.log("\nPrototype Chain Verification:");
console.log("prof instanceof Professor :", prof instanceof Professor);
console.log("prof instanceof Faculty   :", prof instanceof Faculty);
console.log("prof instanceof Person    :", prof instanceof Person);
