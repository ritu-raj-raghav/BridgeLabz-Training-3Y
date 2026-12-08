/**
 * ============================================================================
 * JavaScript Assignment 6 - Q2: Task Scheduler: Micro vs Macro Challenge
 * ============================================================================
 * Requirements:
 * 1. Log "Start".
 * 2. Schedule:
 *    - One setTimeout() callback (macrotask)
 *    - One resolved Promise.then() callback (microtask)
 *    - One synchronous log
 * 3. Log "End".
 * 4. Explain (in comments) why microtasks run before macrotasks.
 * ============================================================================
 */

console.log("=== Assignment 6 - Q2: Microtask vs Macrotask Execution Order ===");

// 1. Synchronous log #1 (executes immediately on Call Stack)
console.log("Start");

// 2. Macrotask queued in the Task/Callback Queue (delay 0ms)
setTimeout(() => {
  console.log("Macrotask: setTimeout() callback executed");
}, 0);

// 3. Microtask queued in the Microtask Queue
Promise.resolve().then(() => {
  console.log("Microtask: Promise.then() callback executed");
});

// 4. Synchronous log #2
console.log("Synchronous log: Executing middle sync statement");

// 5. Synchronous log #3
console.log("End");

/**
 * WHY MICROTASKS RUN BEFORE MACROTASKS:
 * 1. All synchronous statements ("Start", "Synchronous log", "End") run first
 *    until the Call Stack becomes completely empty.
 * 2. Before picking the next task from the Macrotask Queue (setTimeout, setInterval, UI events),
 *    the Event Loop MUST completely drain the Microtask Queue (Promise.then/catch/finally,
 *    queueMicrotask, MutationObserver).
 * 3. Therefore, the execution order is strictly:
 *      Start -> Synchronous log -> End -> Microtask (Promise.then) -> Macrotask (setTimeout)
 */
