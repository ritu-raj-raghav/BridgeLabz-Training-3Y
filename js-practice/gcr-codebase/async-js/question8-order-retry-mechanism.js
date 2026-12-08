/**
 * ============================================================================
 * JavaScript Assignment 6 - Q8: Order Processing Flow: Async Retry Mechanism
 * ============================================================================
 * Requirements:
 * 1. Create submitOrder() returning a Promise that fails 50% of the time.
 * 2. Create async function processOrder() that:
 *    - Tries up to 3 times using a loop + await.
 *    - Logs "Attempt X: Success" or "Attempt X: Failed".
 *    - Throws "Order could not be processed" if all 3 fail.
 * 3. Use try/catch to handle final failure gracefully.
 * ============================================================================
 */

function submitOrder() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 50% chance of success, 50% chance of failure
      if (Math.random() >= 0.5) {
        resolve("Order #ORD-7892 confirmed!");
      } else {
        reject(new Error("Payment gateway timeout"));
      }
    }, 500);
  });
}

async function processOrder(maxAttempts = 3) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const confirmation = await submitOrder();
      console.log(`Attempt ${attempt}: Success (${confirmation})`);
      return confirmation;
    } catch (err) {
      console.log(`Attempt ${attempt}: Failed (${err.message})`);
    }
  }

  throw new Error("Order could not be processed");
}

async function runOrderWorkflow() {
  console.log("=== Assignment 6 - Q8: Order Processing Async Retry ===");
  try {
    const result = await processOrder(3);
    console.log(`Final Order Status: ${result}`);
  } catch (finalError) {
    console.log(`Final Order Status (Graceful Catch): ${finalError.message}`);
  }
}

runOrderWorkflow();
