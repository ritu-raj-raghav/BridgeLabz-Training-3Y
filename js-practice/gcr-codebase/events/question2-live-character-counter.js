/**
 * ============================================================================
 * JavaScript Assignment 7 - Q2: Live Character Counter with Warning Behavior
 * ============================================================================
 * Requirements:
 * 1. Build a textarea showing remaining characters (max 100 chars).
 * 2. Turns the counter yellow at <= 20 chars remaining.
 * 3. Turns counter red at 0 and prevents further typing using preventDefault().
 * 4. A "Reset" button clears everything and restores defaults.
 * ============================================================================
 */

const MAX_CHARS = 100;

function computeCounterState(text) {
  const currentLength = String(text).length;
  const remaining = Math.max(0, MAX_CHARS - currentLength);

  let statusColor = "#16a34a"; // Green (normal)
  let level = "Normal";

  if (remaining === 0) {
    statusColor = "#dc2626"; // Red at 0
    level = "Limit Reached (Red)";
  } else if (remaining <= 20) {
    statusColor = "#ca8a04"; // Yellow at <= 20 chars left
    level = "Warning (Yellow)";
  }

  return { currentLength, remaining, statusColor, level };
}

// Browser DOM Integration
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const textarea = document.getElementById("messageBox");
    const counterBadge = document.getElementById("charCounter");
    const resetBtn = document.getElementById("resetBtn");

    if (!textarea || !counterBadge || !resetBtn) return;

    function updateUI() {
      const state = computeCounterState(textarea.value);
      counterBadge.textContent = `${state.remaining} characters remaining`;
      counterBadge.style.color = state.statusColor;
      counterBadge.style.fontWeight = "bold";
      counterBadge.style.backgroundColor =
        state.remaining === 0 ? "#fee2e2" : state.remaining <= 20 ? "#fef9c3" : "#dcfce7";
    }

    // Prevent typing additional characters using preventDefault() when at 0 remaining
    textarea.addEventListener("keydown", (event) => {
      const allowedControlKeys = [
        "Backspace",
        "Delete",
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Home",
        "End",
        "Tab",
      ];
      const hasSelection = textarea.selectionStart !== textarea.selectionEnd;

      if (
        textarea.value.length >= MAX_CHARS &&
        !allowedControlKeys.includes(event.key) &&
        !event.ctrlKey &&
        !event.metaKey &&
        !hasSelection
      ) {
        event.preventDefault();
      }
    });

    // Fallback clamp for paste events
    textarea.addEventListener("input", () => {
      if (textarea.value.length > MAX_CHARS) {
        textarea.value = textarea.value.slice(0, MAX_CHARS);
      }
      updateUI();
    });

    // Reset button clears everything
    resetBtn.addEventListener("click", () => {
      textarea.value = "";
      updateUI();
    });

    updateUI();
  });
}

// Node.js Verification
if (typeof document === "undefined") {
  console.log("=== Assignment 7 - Q2: Live Character Counter ===");
  const tests = [
    "Hello world!",
    "A".repeat(80),  // 20 left -> Yellow
    "B".repeat(95),  // 5 left  -> Yellow
    "C".repeat(100), // 0 left  -> Red + preventDefault()
  ];
  console.table(tests.map((txt) => computeCounterState(txt)));
}
