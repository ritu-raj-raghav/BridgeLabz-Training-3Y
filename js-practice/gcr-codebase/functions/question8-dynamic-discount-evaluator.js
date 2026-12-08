/**
 * ============================================================================
 * JavaScript Assignment 2 - Question 8: Dynamic Discount Evaluator
 * ============================================================================
 * Problem Statement:
 * Calculate dynamic item-level category discounts and an overall high-value
 * cart discount on an array of shopping cart objects.
 *
 * Requirements:
 * 1. Use array of objects:
 *    const cart = [
 *      { item: "Laptop", category: "electronics", price: 45000 },
 *      { item: "Shoes", category: "fashion", price: 2500 },
 *      { item: "Book", category: "education", price: 600 }
 *    ];
 * 2. If category = "electronics" -> 10% discount
 * 3. If category = "fashion" -> 5% discount
 * 4. If total cart value > 50000 -> apply extra 5% overall discount.
 * 5. Use loops, conditionals, and reduce() to calculate the final total.
 * ============================================================================
 */

const cart = [
  { item: "Laptop", category: "electronics", price: 45000 },
  { item: "Shoes", category: "fashion", price: 2500 },
  { item: "Book", category: "education", price: 600 },
];

/**
 * Evaluates category discounts via loop/conditionals and computes totals with reduce().
 * @param {Array<{item: string, category: string, price: number}>} items
 */
function evaluateCartDiscounts(items) {
  const discountedItems = [];

  // 1. Apply category-level discounts using a loop and conditionals
  for (let i = 0; i < items.length; i++) {
    const product = items[i];
    let discountPercent = 0;

    if (product.category === "electronics") {
      discountPercent = 10;
    } else if (product.category === "fashion") {
      discountPercent = 5;
    } else {
      discountPercent = 0;
    }

    const discountAmount = (product.price * discountPercent) / 100;
    const netItemPrice = product.price - discountAmount;

    discountedItems.push({
      Item: product.item,
      Category: product.category,
      "Original Price": product.price,
      "Category Discount": `${discountPercent}%`,
      "Price After Category Discount": netItemPrice,
    });
  }

  // 2. Calculate original total and post-category-discount total using reduce()
  const originalCartTotal = items.reduce((sum, product) => sum + product.price, 0);
  const subtotalAfterCategory = discountedItems.reduce(
    (sum, row) => sum + row["Price After Category Discount"],
    0
  );

  // 3. Apply extra 5% overall discount if total cart value > 50000
  let extraDiscountPercent = 0;
  let extraDiscountAmount = 0;

  if (subtotalAfterCategory > 50000) {
    extraDiscountPercent = 5;
    extraDiscountAmount = subtotalAfterCategory * 0.05;
  }

  const finalTotal = subtotalAfterCategory - extraDiscountAmount;

  return {
    discountedItems,
    originalCartTotal,
    subtotalAfterCategory,
    extraDiscountPercent,
    extraDiscountAmount,
    finalTotal,
  };
}

// ---------------------------------------------------------------------------
// Execution 1: Provided Cart Dataset
// ---------------------------------------------------------------------------
console.log("=== Question 8: Dynamic Discount Evaluator ===");

const primaryReport = evaluateCartDiscounts(cart);
console.log("\n--- Assigned Cart Breakdown ---");
console.table(primaryReport.discountedItems);
console.log(`Original Cart Total          : ₹${primaryReport.originalCartTotal.toFixed(2)}`);
console.log(`Subtotal (Category Discounts): ₹${primaryReport.subtotalAfterCategory.toFixed(2)}`);
console.log(`Extra Overall Discount (>50k): ${primaryReport.extraDiscountPercent}% (-₹${primaryReport.extraDiscountAmount.toFixed(2)})`);
console.log(`Final Payable Total          : ₹${primaryReport.finalTotal.toFixed(2)}`);

// ---------------------------------------------------------------------------
// Execution 2: Extended High-Value Cart (> 50,000) to Verify Extra 5% Tier
// ---------------------------------------------------------------------------
const highValueCart = [
  ...cart,
  { item: "4K Monitor", category: "electronics", price: 22000 },
];

const highValueReport = evaluateCartDiscounts(highValueCart);
console.log("\n--- High-Value Cart (> 50,000) Verification ---");
console.table(highValueReport.discountedItems);
console.log(`Original Cart Total          : ₹${highValueReport.originalCartTotal.toFixed(2)}`);
console.log(`Subtotal (Category Discounts): ₹${highValueReport.subtotalAfterCategory.toFixed(2)}`);
console.log(`Extra Overall Discount (>50k): ${highValueReport.extraDiscountPercent}% (-₹${highValueReport.extraDiscountAmount.toFixed(2)})`);
console.log(`Final Payable Total          : ₹${highValueReport.finalTotal.toFixed(2)}`);
