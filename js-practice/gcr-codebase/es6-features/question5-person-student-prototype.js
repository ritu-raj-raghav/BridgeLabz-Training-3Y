/**
 * ============================================================================
 * JavaScript Assignment 5 - Q5: Constructor Inheritance (Person -> Student)
 * ============================================================================
 * Requirements:
 * 1. Create a Person constructor with property `name`.
 * 2. Create a Student constructor inheriting from Person and adding `branch`.
 * 3. Add prototype methods to print both name and branch.
 * 4. Demonstrate the prototype chain working.
 * ============================================================================
 */

function Person(name) {
  this.name = name;
}

Person.prototype.printName = function () {
  console.log(`Person Name: ${this.name}`);
};

function Student(name, branch) {
  // Call parent constructor to initialize inherited `name` property
  Person.call(this, name);
  this.branch = branch;
}

// Link Student.prototype to inherit from Person.prototype
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

Student.prototype.printBranch = function () {
  console.log(`Student Branch: ${this.branch}`);
};

Student.prototype.printStudentDetails = function () {
  console.log(`Student -> Name: ${this.name}, Branch: ${this.branch}`);
};

console.log("=== Assignment 5 - Q5: Person -> Student Prototype Chain ===");

const student1 = new Student("Aarav Sharma", "Computer Science");

student1.printName();           // Inherited from Person.prototype
student1.printBranch();         // Defined on Student.prototype
student1.printStudentDetails(); // Uses both own & inherited properties

console.log("\nPrototype Chain Checks:");
console.log("student1 instanceof Student:", student1 instanceof Student);
console.log("student1 instanceof Person :", student1 instanceof Person);
console.log(
  "Object.getPrototypeOf(Student.prototype) === Person.prototype:",
  Object.getPrototypeOf(Student.prototype) === Person.prototype
);
