/**
 * ============================================================================
 * JavaScript Assignment 6 - Q5: Frontend Rush: Avoiding Callback Hell
 * ============================================================================
 * Pipeline Stages (1 second each):
 *   design -> build -> test -> deploy -> celebrate
 *
 * Requirements:
 * 1. Implement first using nested callbacks (demonstrating callback hell).
 * 2. Rewrite using async/await for cleaner linear flow.
 * 3. Comment on why async/await improves readability and error handling.
 * ============================================================================
 */

console.log("=== Assignment 6 - Q5: Avoiding Callback Hell ===");

// Helper for callback-based async delay
function runStageCallback(stageName, callback) {
  setTimeout(() => {
    console.log(`  [Callback] Stage completed: ${stageName}`);
    callback();
  }, 1000);
}

// Helper returning a Promise for async/await
function runStagePromise(stageName) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`  [async/await] Stage completed: ${stageName}`);
      resolve(stageName);
    }, 1000);
  });
}

// ---------------------------------------------------------------------------
// 1. Callback Hell Version ("Pyramid of Doom")
// ---------------------------------------------------------------------------
function executeWithCallbackHell(onAllDone) {
  console.log("\n1. Running Pipeline via Nested Callbacks (Callback Hell):");
  runStageCallback("design", () => {
    runStageCallback("build", () => {
      runStageCallback("test", () => {
        runStageCallback("deploy", () => {
          runStageCallback("celebrate", () => {
            console.log("  -> Callback pipeline finished!");
            if (onAllDone) onAllDone();
          });
        });
      });
    });
  });
}

// ---------------------------------------------------------------------------
// 2. Clean Refactored Version using async/await
// ---------------------------------------------------------------------------
async function executeWithAsyncAwait() {
  console.log("\n2. Running Refactored Pipeline via async/await:");
  // Why async/await is cleaner:
  // - Eliminates deep horizontal nesting ("Pyramid of Doom").
  // - Reads top-to-bottom just like synchronous code.
  // - Allows a single unified try/catch block for error handling across all steps.
  try {
    await runStagePromise("design");
    await runStagePromise("build");
    await runStagePromise("test");
    await runStagePromise("deploy");
    await runStagePromise("celebrate");
    console.log("  -> Async/Await pipeline finished cleanly!");
  } catch (error) {
    console.log("Pipeline error:", error.message);
  }
}

executeWithCallbackHell(() => {
  executeWithAsyncAwait();
});
