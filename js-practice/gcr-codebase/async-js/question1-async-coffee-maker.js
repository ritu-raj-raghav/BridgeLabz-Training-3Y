/**
 * ============================================================================
 * JavaScript Assignment 6 - Q1: The Startup Morning: Async Coffee Maker
 * ============================================================================
 * Requirements:
 * 1. Three async steps returning Promises resolving after 1–2 seconds:
 *    - boilWater()
 *    - brewCoffee()
 *    - pourIntoCup()
 * 2. Use Promise chaining (.then()) to run the steps sequentially.
 * 3. Log each step and finally display: "Coffee ready for the team!"
 * 4. Simulate random failure using Math.random() and handle with .catch().
 * ============================================================================
 */

// Helper for random delay between 1000ms and 2000ms (1–2 seconds)
function getRandomStepDelay() {
  return Math.floor(Math.random() * 1001) + 1000;
}

function boilWater() {
  return new Promise((resolve, reject) => {
    const delay = getRandomStepDelay();
    console.log(`[Step 1] Heating water (${delay}ms)...`);

    setTimeout(() => {
      // Simulate random failure (~15% chance per step)
      if (Math.random() < 0.15) {
        reject(new Error("Kettle power failure while boiling water!"));
      } else {
        console.log("[Step 1 Done] Water boiled at 96°C.");
        resolve("Boiled Water");
      }
    }, delay);
  });
}

function brewCoffee(boiledWater) {
  return new Promise((resolve, reject) => {
    const delay = getRandomStepDelay();
    console.log(`[Step 2] Brewing fresh espresso with ${boiledWater} (${delay}ms)...`);

    setTimeout(() => {
      if (Math.random() < 0.15) {
        reject(new Error("Coffee machine ran out of roasted beans!"));
      } else {
        console.log("[Step 2 Done] Rich espresso brewed.");
        resolve("Brewed Espresso");
      }
    }, delay);
  });
}

function pourIntoCup(brewedCoffee) {
  return new Promise((resolve, reject) => {
    const delay = getRandomStepDelay();
    console.log(`[Step 3] Pouring ${brewedCoffee} into team mugs (${delay}ms)...`);

    setTimeout(() => {
      if (Math.random() < 0.15) {
        reject(new Error("Oops! Last mug slipped off the counter!"));
      } else {
        console.log("[Step 3 Done] Poured cleanly into cups.");
        resolve("Coffee ready for the team!");
      }
    }, delay);
  });
}

// ---------------------------------------------------------------------------
// Execute Promise Chain with .then() and .catch()
// ---------------------------------------------------------------------------
console.log("=== Assignment 6 - Q1: Async Coffee Maker ===");

boilWater()
  .then((water) => brewCoffee(water))
  .then((coffee) => pourIntoCup(coffee))
  .then((finalMessage) => {
    console.log(`\nFINAL OUTPUT: "${finalMessage}"`);
  })
  .catch((error) => {
    console.log(`\n[Coffee Maker Error Caught]: ${error.message}`);
  });
