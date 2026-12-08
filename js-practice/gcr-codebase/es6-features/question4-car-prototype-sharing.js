/**
 * ============================================================================
 * JavaScript Assignment 5 - Q4: Constructor Function & Prototype Method Sharing
 * ============================================================================
 * Requirements:
 * 1. Create a constructor function Car(brand, model).
 * 2. Add a prototype method getDetails() that prints car brand and model.
 * 3. Create two car objects and call getDetails() to show method sharing
 *    via Car.prototype.
 * ============================================================================
 */

function Car(brand, model) {
  this.brand = brand;
  this.model = model;
}

// Shared once on Car.prototype instead of duplicating per instance
Car.prototype.getDetails = function () {
  const details = `Car -> Brand: ${this.brand} | Model: ${this.model}`;
  console.log(details);
  return details;
};

console.log("=== Assignment 5 - Q4: Car Constructor & Prototype Sharing ===");

const car1 = new Car("Toyota", "Camry");
const car2 = new Car("Honda", "Civic");

car1.getDetails();
car2.getDetails();

// Verify prototype sharing: both objects point to the exact same function reference
console.log("\nPrototype Sharing Verification:");
console.log("car1.getDetails === car2.getDetails :", car1.getDetails === car2.getDetails);
console.log("car1.hasOwnProperty('getDetails')   :", Object.prototype.hasOwnProperty.call(car1, "getDetails"));
console.log("Car.prototype.hasOwnProperty(...)   :", Object.prototype.hasOwnProperty.call(Car.prototype, "getDetails"));
