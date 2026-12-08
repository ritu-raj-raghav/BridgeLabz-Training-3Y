/**
 * ============================================================================
 * JavaScript Assignment 6 - Q4: DevOps Delay: Async Timeout Race
 * ============================================================================
 * Requirements:
 * 1. Server A responds in 2 seconds; Server B responds in 3 seconds.
 * 2. Use Promise.all() to show: "Deployment completed for all servers".
 * 3. Use Promise.race() to show: "Fastest response:" for whichever finishes first.
 * 4. Simulate random failure using Math.random() and handle with .catch().
 * ============================================================================
 */

function pingDeploymentServer(serverName, delayMs) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate random deployment failure (~15% chance)
      if (Math.random() < 0.15) {
        reject(new Error(`${serverName} failed health check during deployment!`));
      } else {
        resolve(`${serverName} responded in ${delayMs / 1000}s`);
      }
    }, delayMs);
  });
}

console.log("=== Assignment 6 - Q4: DevOps Concurrent Server Race ===");
console.log("Dispatching concurrent deployments to Server A (2s) and Server B (3s)...\n");

const serverAPromise = pingDeploymentServer("Server A", 2000);
const serverBPromise = pingDeploymentServer("Server B", 3000);

// 1. Promise.race() resolves/rejects as soon as the fastest promise settles
Promise.race([serverAPromise, serverBPromise])
  .then((fastestResult) => {
    console.log(`Fastest response: ${fastestResult}`);
  })
  .catch((err) => {
    console.log(`[Promise.race Failure]: ${err.message}`);
  });

// 2. Promise.all() waits for all servers to succeed, or fails immediately if any fails
Promise.all([serverAPromise, serverBPromise])
  .then((allResults) => {
    console.log("Deployment completed for all servers");
    console.log("Server Logs:", allResults);
  })
  .catch((err) => {
    console.log(`[Promise.all Failure]: Deployment aborted -> ${err.message}`);
  });
