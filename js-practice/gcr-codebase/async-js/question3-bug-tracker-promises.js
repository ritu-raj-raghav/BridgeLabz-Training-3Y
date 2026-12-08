/**
 * ============================================================================
 * JavaScript Assignment 6 - Q3: Bug Tracker: Callback to Promise Migration
 * ============================================================================
 * Original Callback Function:
 *   function fetchBugs(callback) {
 *     setTimeout(() => callback(["UI glitch", "API timeout", "Login failure"]), 1000);
 *   }
 *
 * Requirements:
 * 1. Convert fetchBugs into a Promise-based function named `getBugs()`.
 * 2. Log all bugs neatly using `console.table()`.
 * 3. Simulate random API failure using a boolean and handle it using `.catch()`.
 * ============================================================================
 */

/**
 * Promise-based bug fetcher replacing callback-style fetchBugs().
 * @param {boolean} simulateFailure - Random or forced boolean controlling API outcome.
 * @returns {Promise<string[]>} Resolves with array of bug descriptions.
 */
function getBugs(simulateFailure = Math.random() < 0.3) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (simulateFailure) {
        reject(new Error("API Connection Error 503: Bug tracker service unavailable."));
      } else {
        resolve(["UI glitch", "API timeout", "Login failure"]);
      }
    }, 1000);
  });
}

console.log("=== Assignment 6 - Q3: Bug Tracker (Callback -> Promise) ===");
console.log("Fetching open QA bugs from tracker...\n");

// Run 1: Normal / random failure check (passing false to guarantee clean table demo,
// plus a second call testing boolean true failure handling!)
getBugs(false)
  .then((bugs) => {
    console.log("Fetched QA Bug List:");
    const formattedBugs = bugs.map((title, index) => ({
      BugID: `BUG-${101 + index}`,
      Title: title,
      Severity: index === 2 ? "Critical" : "Medium",
    }));
    console.table(formattedBugs);

    // Explicitly demonstrate simulated API failure with boolean `true`
    console.log("Simulating API failure (simulateFailure = true)...");
    return getBugs(true);
  })
  .catch((error) => {
    console.log(`[Caught API Failure]: ${error.message}`);
  });
