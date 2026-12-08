/**
 * ============================================================================
 * JavaScript Assignment 5 - Q9: ES6 Class Inheritance (extends & super)
 * ============================================================================
 * Requirements:
 * 1. Rewrite the Person -> Student inheritance example using ES6 classes
 *    with `extends` and `super()`.
 * 2. Show that both ES6 class and constructor-prototype versions behave the same.
 * ============================================================================
 */

// 1. Prototype-based Version (from Q5)
function ProtoPerson(name) {
  this.name = name;
}
ProtoPerson.prototype.getName = function () {
  return `Name: ${this.name}`;
};

function ProtoStudent(name, branch) {
  ProtoPerson.call(this, name);
  this.branch = branch;
}
ProtoStudent.prototype = Object.create(ProtoPerson.prototype);
ProtoStudent.prototype.constructor = ProtoStudent;
ProtoStudent.prototype.getBranch = function () {
  return `Branch: ${this.branch}`;
};
ProtoStudent.prototype.describe = function () {
  return `${this.getName()} | ${this.getBranch()}`;
};

// 2. ES6 Class Version using `extends` and `super()`
class ClassPerson {
  constructor(name) {
    this.name = name;
  }

  getName() {
    return `Name: ${this.name}`;
  }
}

class ClassStudent extends ClassPerson {
  constructor(name, branch) {
    super(name); // Invokes parent ClassPerson constructor
    this.branch = branch;
  }

  getBranch() {
    return `Branch: ${this.branch}`;
  }

  describe() {
    return `${super.getName()} | ${this.getBranch()}`;
  }
}

console.log("=== Assignment 5 - Q9: ES6 Class vs Prototype Inheritance ===");

const protoStudent = new ProtoStudent("Ritu Raj", "Information Technology");
const classStudent = new ClassStudent("Ritu Raj", "Information Technology");

console.log("\nPrototype Version Output:", protoStudent.describe());
console.log("ES6 Class Version Output:", classStudent.describe());

console.log("\nBehavioral Equivalence Checks:");
console.log("Identical describe() output        :", protoStudent.describe() === classStudent.describe());
console.log("protoStudent instanceof ProtoPerson:", protoStudent instanceof ProtoPerson);
console.log("classStudent instanceof ClassPerson:", classStudent instanceof ClassPerson);
console.log(
  "Both share methods via prototype   :",
  typeof ClassStudent.prototype.describe === "function" &&
    Object.getPrototypeOf(ClassStudent.prototype) === ClassPerson.prototype
);
