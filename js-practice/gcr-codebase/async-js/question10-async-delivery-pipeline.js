/**
 * ============================================================================
 * JavaScript Assignment 6 - Q10: The Final Delivery: Async Pipeline Debugger
 * ============================================================================
 * Pipeline Steps:
 *   takeOrder -> prepare -> pack -> dispatch -> deliver
 *
 * Requirements:
 * 1. Each step returns a Promise with random 1–2s delay & success/failure.
 * 2. Implement runPipeline() using async/await and try/catch.
 * 3. Log steps clearly:
 *    Start Pipeline
 *    Step 1: Order taken
 *    Step 2: Food prepared
 *    Step 3: Package ready
 *    Step 4: Out for delivery
 *    Delivery completed!
 * 4. If any step fails, print "Pipeline failed!".
 * 5. Detailed comments explaining async behavior and Event Loop control flow.
 * ============================================================================
 */

/**
 * Creates a Promise-based pipeline stage with random 1–2s async timer.
 * EVENT LOOP FLOW:
 * - setTimeout registers a macrotask timer with the host environment (libuv / browser Web APIs).
 * - While waiting, the `await` keyword suspends `runPipeline()` WITHOUT blocking the main thread,
 *   returning control to the Event Loop.
 * - When the timer fires, the callback runs and invokes `resolve()` or `reject()`.
 * - Resolving schedules the `runPipeline()` continuation as a MICROTASK so it resumes cleanly.
 */
function createStage(stepMessage, failureChance = 0.08) {
  return () =>
    new Promise((resolve, reject) => {
      const delayMs = Math.floor(Math.random() * 1001) + 1000; // 1000ms - 2000ms
      setTimeout(() => {
        if (Math.random() < failureChance) {
          reject(new Error(`Failure during '${stepMessage}'`));
        } else {
          console.log(stepMessage);
          resolve(stepMessage);
        }
      }, delayMs);
    });
}

const takeOrder = createStage("Step 1: Order taken");
const prepare = createStage("Step 2: Food prepared");
const pack = createStage("Step 3: Package ready");
const dispatch = createStage("Step 4: Out for delivery");
const deliver = createStage("Delivery completed!");

async function runPipeline() {
  console.log("=== Assignment 6 - Q10: Async Delivery Pipeline Debugger ===");
  console.log("Start Pipeline");

  try {
    // Each `await` suspends runPipeline until the Promise settles on a future microtask tick
    await takeOrder();
    await prepare();
    await pack();
    await dispatch();
    await deliver();
  } catch (error) {
    // Any rejected Promise immediately jumps control here, bypassing remaining awaits
    console.log(`Pipeline failed! (${error.message})`);
  }
}

runPipeline();
