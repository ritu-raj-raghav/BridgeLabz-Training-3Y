/**
 * ============================================================================
 * JavaScript Assignment 6 - Q7: The Lazy Loader: Promise.allSettled() Practice
 * ============================================================================
 * Requirements:
 * 1. Use loaders:
 *    - loadProfile()  -> 2000ms
 *    - loadPosts()    -> 1500ms
 *    - loadMessages() -> 1000ms
 * 2. Use Promise.allSettled() to handle them concurrently.
 * 3. Randomly reject one Promise.
 * 4. Print which modules succeeded or failed.
 * 5. Calculate total time taken using Date.now() before and after.
 * ============================================================================
 */

// Pick one module index (0, 1, or 2) at random to simulate a failure
const failingModuleIndex = Math.floor(Math.random() * 3);

function loadProfile() {
  return new Promise((resolve, reject) =>
    setTimeout(() => {
      if (failingModuleIndex === 0) reject(new Error("Profile service timed out"));
      else resolve("Profile Loaded");
    }, 2000)
  );
}

function loadPosts() {
  return new Promise((resolve, reject) =>
    setTimeout(() => {
      if (failingModuleIndex === 1) reject(new Error("Posts feed unreachable"));
      else resolve("Posts Loaded");
    }, 1500)
  );
}

function loadMessages() {
  return new Promise((resolve, reject) =>
    setTimeout(() => {
      if (failingModuleIndex === 2) reject(new Error("Messages socket disconnected"));
      else resolve("Messages Loaded");
    }, 1000)
  );
}

async function runLazyDashboardLoader() {
  console.log("=== Assignment 6 - Q7: Dashboard Lazy Loader (Promise.allSettled) ===");
  const moduleNames = ["Profile", "Posts", "Messages"];
  const startTime = Date.now();

  const results = await Promise.allSettled([
    loadProfile(),
    loadPosts(),
    loadMessages(),
  ]);

  const elapsedMs = Date.now() - startTime;

  const summary = results.map((res, idx) => {
    const succeeded = res.status === "fulfilled";
    return {
      Module: moduleNames[idx],
      Status: succeeded ? "SUCCEEDED" : "FAILED",
      OutputOrError: succeeded ? res.value : res.reason.message,
    };
  });

  console.table(summary);
  console.log(`Total Concurrent Load Time: ${elapsedMs}ms (measured via Date.now())`);
}

runLazyDashboardLoader();
