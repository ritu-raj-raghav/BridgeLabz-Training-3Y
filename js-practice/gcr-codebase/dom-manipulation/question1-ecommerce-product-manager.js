/**
 * ============================================================================
 * JavaScript Assignment 4 - Q1: E-Commerce Product Manager (Classes + Objects)
 * ============================================================================
 * Requirements:
 * 1. Create a `Product` class with properties: id, name, price, category.
 * 2. Add methods:
 *    - applyDiscount(discountPercent)
 *    - displayDetails() (returns a formatted string)
 * 3. Create multiple Product objects and store them in an array.
 * 4. Display products with price > 1000 in the console using filter().
 * ============================================================================
 */

class Product {
  constructor(id, name, price, category) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
  }

  /**
   * Reduces the product's price by the given discount percentage.
   * @param {number} discountPercent - Percentage between 0 and 100.
   * @returns {number} Updated price after discount.
   */
  applyDiscount(discountPercent) {
    if (discountPercent < 0 || discountPercent > 100) {
      throw new RangeError("Discount percentage must be between 0 and 100.");
    }
    const discountAmount = (this.price * discountPercent) / 100;
    this.price = Number((this.price - discountAmount).toFixed(2));
    return this.price;
  }

  /**
   * Returns formatted product details string.
   */
  displayDetails() {
    return `[ID: ${this.id}] ${this.name} (${this.category}) - ₹${this.price.toFixed(2)}`;
  }
}

// ---------------------------------------------------------------------------
// Execution: Create Products, Apply Discount & Filter Price > 1000
// ---------------------------------------------------------------------------
console.log("=== Assignment 4 - Q1: E-Commerce Product Manager ===");

const catalog = [
  new Product(101, "Noise-Cancelling Headphones", 4500, "Electronics"),
  new Product(102, "Mechanical Keyboard", 3200, "Electronics"),
  new Product(103, "Cotton Graphic Tee", 650, "Apparel"),
  new Product(104, "Ergonomic Desk Chair", 8900, "Furniture"),
  new Product(105, "Stainless Steel Flask", 499, "Accessories"),
];

console.log("\n1. Initial Product Catalog:");
catalog.forEach((product) => console.log(" ", product.displayDetails()));

// Apply 10% discount on Headphones (ID 101) and Mechanical Keyboard (ID 102)
console.log("\n2. Applying 10% Seasonal Discount to Electronics:");
catalog
  .filter((product) => product.category === "Electronics")
  .forEach((product) => {
    product.applyDiscount(10);
    console.log("  Updated ->", product.displayDetails());
  });

// Filter and display products with price > 1000
console.log("\n3. Premium Products (Price > ₹1000):");
const premiumProducts = catalog.filter((product) => product.price > 1000);
premiumProducts.forEach((product) => console.log(" ", product.displayDetails()));
console.table(premiumProducts);
