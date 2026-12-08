/**
 * ============================================================================
 * JavaScript Assignment 7 - Q7: Detect Mouse Path & Coordinates Logger
 * ============================================================================
 * Requirements:
 * 1. Create a 400x400 <div> box.
 * 2. Track mousemove inside the box and display live clientX, clientY.
 * 3. On double-click (dblclick) inside, drop a red dot at the click position.
 * ============================================================================
 */

function formatCoordinates(clientX, clientY) {
  return `clientX: ${Math.round(clientX)}px, clientY: ${Math.round(clientY)}px`;
}

// Browser DOM Integration
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const trackerBox = document.getElementById("trackerBox");
    const coordsLabel = document.getElementById("coordsOutput");
    const dotCountLabel = document.getElementById("dotCount");

    if (!trackerBox || !coordsLabel) return;

    let dotsDropped = 0;

    // Live mousemove coordinate logger (clientX, clientY)
    trackerBox.addEventListener("mousemove", (event) => {
      coordsLabel.textContent = formatCoordinates(event.clientX, event.clientY);
    });

    trackerBox.addEventListener("mouseleave", () => {
      coordsLabel.textContent = "Mouse outside box";
    });

    // Double-click drops a red dot at exact position inside the 400x400 box
    trackerBox.addEventListener("dblclick", (event) => {
      const rect = trackerBox.getBoundingClientRect();
      const relativeX = event.clientX - rect.left;
      const relativeY = event.clientY - rect.top;

      const dot = document.createElement("span");
      dot.className = "red-dot";
      dot.style.left = `${relativeX}px`;
      dot.style.top = `${relativeY}px`;
      dot.title = formatCoordinates(event.clientX, event.clientY);

      trackerBox.appendChild(dot);
      dotsDropped++;
      if (dotCountLabel) {
        dotCountLabel.textContent = `Red dots dropped: ${dotsDropped} (last at ${formatCoordinates(
          event.clientX,
          event.clientY
        )})`;
      }
    });
  });
}

// Node.js Verification
if (typeof document === "undefined") {
  console.log("=== Assignment 7 - Q7: Mouse Path & Coordinates Logger ===");
  console.log("Simulated mousemove:", formatCoordinates(215, 342));
  console.log("Simulated dblclick red dot:", formatCoordinates(180, 195));
}
