/**
 * ============================================================================
 * JavaScript Assignment 6 - Q9: Debugging the Event Loop
 * ============================================================================
 * Code Under Analysis:
 *   console.log("Script start");
 *   setTimeout(() => console.log("Timeout callback"), 0);
 *   Promise.resolve().then(() => console.log("Promise callback"));
 *   console.log("Script end");
 *
 * ----------------------------------------------------------------------------
 * PREDICTED OUTPUT ORDER (Before Execution):
 *   1. Script start
 *   2. Script end
 *   3. Promise callback
 *   4. Timeout callback
 *
 * WHY PROMISES (MICROTASKS) EXECUTE BEFORE setTimeout (MACROTASKS):
 * - Synchronous statements execute immediately on the Call Stack (`Script start`
 *   followed by `Script end`).
 * - `setTimeout(..., 0)` places its callback into the Macrotask (Task) Queue.
 * - `Promise.resolve().then(...)` places its callback into the Microtask Queue.
 * - After the Call Stack clears, the Event Loop checks and empties the ENTIRE
 *   Microtask Queue BEFORE dequeuing even a single Macrotask from the Task Queue.
 * - Thus `Promise callback` always runs before `Timeout callback`.
 * ============================================================================
 */

console.log("=== Assignment 6 - Q9: Event Loop Execution Order ===");

console.log("Script start");
setTimeout(() => console.log("Timeout callback"), 0);
Promise.resolve().then(() => console.log("Promise callback"));
console.log("Script end");
