/**
 * ============================================================================
 * JavaScript Assignment 4 - Q9: Shopping Cart Total (Classes + RegExp Coupon)
 * ============================================================================
 * Requirements:
 * 1. Build a shopping cart system using a `Cart` class.
 * 2. Add items with name, price, quantity.
 * 3. Calculate total using getTotal().
 * 4. Apply coupon validation using RegExp:
 *    - Coupon format must be like SAVE20 or DISC10 (`^(SAVE|DISC)(\d{1,2})$`).
 * 5. If valid, apply corresponding % discount and show final total.
 * ============================================================================
 */

class Cart {
  constructor() {
    this.items = [];
    // Pattern: Starts with SAVE or DISC followed by 1 or 2 digits (e.g., SAVE20, DISC10)
    this.couponRegex = /^(SAVE|DISC)(\d{1,2})$/;
  }

  /**
   * Adds an item to the cart.
   */
  addItem(name, price, quantity = 1) {
    if (price < 0 || quantity <= 0) {
      throw new RangeError("Price must be >= 0 and quantity must be > 0.");
    }
    this.items.push({ name, price, quantity });
  }

  /**
   * Calculates raw cart subtotal before coupon discount.
   */
  getTotal() {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  /**
   * Validates coupon using RegExp and applies corresponding percentage discount.
   * @param {string} couponCode - e.g. "SAVE20", "DISC10".
   */
  applyCoupon(couponCode) {
    const normalizedCode = String(couponCode).trim().toUpperCase();
    const match = this.couponRegex.exec(normalizedCode);

    const subtotal = this.getTotal();

    if (!match) {
      return {
        valid: false,
        couponCode: normalizedCode,
        discountPercent: 0,
        discountAmount: 0,
        subtotal,
        finalTotal: subtotal,
        message: `Invalid coupon "${normalizedCode}". Format must be like SAVE20 or DISC10.`,
      };
    }

    const discountPercent = Number(match[2]);
    if (discountPercent <= 0 || discountPercent > 90) {
      return {
        valid: false,
        couponCode: normalizedCode,
        discountPercent: 0,
        discountAmount: 0,
        subtotal,
        finalTotal: subtotal,
        message: `Coupon "${normalizedCode}" discount percentage (${discountPercent}%) out of allowed range (1–90%).`,
      };
    }

    const discountAmount = Number(((subtotal * discountPercent) / 100).toFixed(2));
    const finalTotal = Number((subtotal - discountAmount).toFixed(2));

    return {
      valid: true,
      couponCode: normalizedCode,
      discountPercent,
      discountAmount,
      subtotal,
      finalTotal,
      message: `Coupon "${normalizedCode}" applied! Saved ${discountPercent}% (₹${discountAmount}).`,
    };
  }
}

// ---------------------------------------------------------------------------
// Execution & Coupon Validation Tests
// ---------------------------------------------------------------------------
console.log("=== Assignment 4 - Q9: Shopping Cart Total & Coupon Validator ===");

const cart = new Cart();
cart.addItem("Wireless Mouse", 1200, 2);
cart.addItem("USB-C Hub", 1800, 1);
cart.addItem("Laptop Stand", 1400, 1);

console.log("\nCart Items:");
console.table(cart.items);
console.log(`Raw Cart Subtotal (getTotal()): ₹${cart.getTotal().toFixed(2)}`);

const couponTests = ["SAVE20", "DISC10", "FREE50", "SAVE123", "INVALID"];
console.log("\nTesting Coupon Codes:");
const couponReport = couponTests.map((code) => {
  const res = cart.applyCoupon(code);
  return {
    Coupon: res.couponCode,
    Valid: res.valid,
    Discount: `${res.discountPercent}%`,
    Saved: `₹${res.discountAmount.toFixed(2)}`,
    FinalTotal: `₹${res.finalTotal.toFixed(2)}`,
    Message: res.message,
  };
});
console.table(couponReport);
