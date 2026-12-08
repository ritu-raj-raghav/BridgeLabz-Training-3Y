/**
 * ============================================================================
 * JavaScript Assignment 7 - Q3: Multi-Step Form with Next/Back & Validation
 * ============================================================================
 * Requirements:
 * 1. 3-step form:
 *    - Step 1: Name
 *    - Step 2: Email
 *    - Step 3: Password
 * 2. "Next" advances only if the current step input is valid.
 * 3. "Back" moves to the previous step.
 * 4. When all 3 steps complete -> show summary.
 * ============================================================================
 */

function validateStep(stepNumber, value) {
  const trimmed = String(value ?? "").trim();
  if (stepNumber === 1) {
    return /^[A-Za-z\s]{2,}$/.test(trimmed)
      ? { valid: true, error: "" }
      : { valid: false, error: "Please enter a valid name (at least 2 letters)." };
  }
  if (stepNumber === 2) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
      ? { valid: true, error: "" }
      : { valid: false, error: "Please enter a valid email address." };
  }
  if (stepNumber === 3) {
    return String(value ?? "").length >= 6
      ? { valid: true, error: "" }
      : { valid: false, error: "Password must be at least 6 characters long." };
  }
  return { valid: false, error: "Unknown step." };
}

// Browser DOM Integration
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const stepPanels = [1, 2, 3].map((n) => document.getElementById(`step${n}`));
    const summaryPanel = document.getElementById("summaryStep");
    const stepIndicator = document.getElementById("stepIndicator");
    const errorEl = document.getElementById("stepError");

    const nameInput = document.getElementById("stepName");
    const emailInput = document.getElementById("stepEmail");
    const passwordInput = document.getElementById("stepPassword");

    const backBtn = document.getElementById("backBtn");
    const nextBtn = document.getElementById("nextBtn");

    if (!stepIndicator) return;

    let currentStep = 1;

    function renderStep() {
      stepPanels.forEach((panel, idx) => {
        panel.style.display = idx + 1 === currentStep ? "block" : "none";
      });
      summaryPanel.style.display = currentStep === 4 ? "block" : "none";
      errorEl.textContent = "";

      if (currentStep <= 3) {
        stepIndicator.textContent = `Step ${currentStep} of 3`;
        backBtn.style.display = currentStep === 1 ? "none" : "inline-block";
        nextBtn.style.display = "inline-block";
        nextBtn.textContent = currentStep === 3 ? "Finish" : "Next";
      } else {
        stepIndicator.textContent = "Registration Summary";
        backBtn.style.display = "inline-block";
        nextBtn.style.display = "none";
        document.getElementById("summaryName").textContent = nameInput.value.trim();
        document.getElementById("summaryEmail").textContent = emailInput.value.trim();
        document.getElementById("summaryPassword").textContent = "*".repeat(passwordInput.value.length);
      }
    }

    nextBtn.addEventListener("click", () => {
      const valueMap = {
        1: nameInput.value,
        2: emailInput.value,
        3: passwordInput.value,
      };
      const check = validateStep(currentStep, valueMap[currentStep]);
      if (!check.valid) {
        errorEl.textContent = check.error;
        return;
      }
      currentStep++;
      renderStep();
    });

    backBtn.addEventListener("click", () => {
      if (currentStep > 1) {
        currentStep--;
        renderStep();
      }
    });

    renderStep();
  });
}

// Node.js Verification
if (typeof document === "undefined") {
  console.log("=== Assignment 7 - Q3: Multi-Step Form Validation ===");
  console.table([
    { Step: 1, Input: "A", ...validateStep(1, "A") },
    { Step: 1, Input: "Ritu Raj", ...validateStep(1, "Ritu Raj") },
    { Step: 2, Input: "bad-email", ...validateStep(2, "bad-email") },
    { Step: 2, Input: "ritu@mail.com", ...validateStep(2, "ritu@mail.com") },
    { Step: 3, Input: "123", ...validateStep(3, "123") },
    { Step: 3, Input: "secret123", ...validateStep(3, "secret123") },
  ]);
}
