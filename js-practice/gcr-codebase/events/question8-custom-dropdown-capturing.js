/**
 * ============================================================================
 * JavaScript Assignment 7 - Q8: Custom Dropdown (NO <select> Tag)
 * ============================================================================
 * Requirements:
 * 1. Build a custom dropdown using only JS + HTML/CSS (no <select> tag).
 * 2. A button toggles showing/hiding options.
 * 3. Clicking an option updates the button text.
 * 4. Clicking outside closes the dropdown using CAPTURING PHASE
 *    (`addEventListener("click", ..., true)`).
 * ============================================================================
 */

const DROPDOWN_OPTIONS = ["JavaScript ES6+", "TypeScript", "Node.js", "HTML5 & CSS3", "Bootstrap 5"];

// Browser DOM Integration
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const dropdownWrapper = document.getElementById("customDropdown");
    const toggleBtn = document.getElementById("dropdownToggleBtn");
    const optionsMenu = document.getElementById("dropdownMenu");
    const selectedLog = document.getElementById("selectedValueLog");

    if (!dropdownWrapper || !toggleBtn || !optionsMenu) return;

    // Populate custom options dynamically
    DROPDOWN_OPTIONS.forEach((optText) => {
      const item = document.createElement("li");
      item.textContent = optText;
      item.className = "dropdown-option";
      optionsMenu.appendChild(item);
    });

    function closeDropdown() {
      optionsMenu.style.display = "none";
      toggleBtn.setAttribute("aria-expanded", "false");
    }

    function openDropdown() {
      optionsMenu.style.display = "block";
      toggleBtn.setAttribute("aria-expanded", "true");
    }

    toggleBtn.addEventListener("click", () => {
      const isOpen = optionsMenu.style.display === "block";
      if (isOpen) closeDropdown();
      else openDropdown();
    });

    optionsMenu.addEventListener("click", (event) => {
      const optionEl = event.target.closest(".dropdown-option");
      if (!optionEl) return;

      toggleBtn.textContent = `${optionEl.textContent} ▼`;
      if (selectedLog) {
        selectedLog.textContent = `Selected Option: ${optionEl.textContent}`;
      }
      closeDropdown();
    });

    // Requirement: Use CAPTURING phase (3rd argument = true) to detect outside clicks
    document.addEventListener(
      "click",
      (event) => {
        if (!dropdownWrapper.contains(event.target)) {
          closeDropdown();
        }
      },
      true // <-- true enables Capturing Phase!
    );
  });
}

// Node.js Verification
if (typeof document === "undefined") {
  console.log("=== Assignment 7 - Q8: Custom Dropdown (Capturing Phase) ===");
  console.log("Available custom options (no <select> tag):", DROPDOWN_OPTIONS);
  console.log("Outside click listener uses document.addEventListener('click', handler, true) [Capturing Phase].");
}
