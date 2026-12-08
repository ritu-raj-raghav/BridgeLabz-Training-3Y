/**
 * ============================================================================
 * JavaScript Assignment 4 - Q2: Student Form Validator (Forms + RegExp)
 * ============================================================================
 * Requirements:
 * 1. Fields: Name, Email, Phone, Password.
 * 2. Validate with RegExp:
 *    - Name     : Only alphabets (and spaces) -> /^[A-Za-z\s]+$/
 *    - Email    : Valid format (example@domain.com) -> /^[^\s@]+@[^\s@]+\.[^\s@]+$/
 *    - Phone    : Exactly 10 digits -> /^\d{10}$/
 *    - Password : >=1 uppercase, >=1 number, >=1 special char -> /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{6,}$/
 * 3. UI Feedback: Red border + error message if invalid, green border if valid.
 * 4. Runs cleanly in both Browser DOM and Node.js console!
 * ============================================================================
 */

const VALIDATION_RULES = {
  name: {
    regex: /^[A-Za-z\s]+$/,
    errorMsg: "Name must contain alphabets only (no numbers or special characters).",
  },
  email: {
    regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    errorMsg: "Enter a valid email address (e.g., example@domain.com).",
  },
  phone: {
    regex: /^\d{10}$/,
    errorMsg: "Phone number must be exactly 10 digits.",
  },
  password: {
    regex: /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{6,}$/,
    errorMsg:
      "Password must be at least 6 chars and include 1 uppercase letter, 1 number, and 1 special character.",
  },
};

/**
 * Pure validation function usable in both Node.js tests and Browser DOM submit handler.
 */
function validateStudentRegistration(formData) {
  const results = {};
  let isAllValid = true;

  for (const field of Object.keys(VALIDATION_RULES)) {
    const value = String(formData[field] ?? "").trim();
    const rule = VALIDATION_RULES[field];
    const isValid = rule.regex.test(value);

    if (!isValid) isAllValid = false;

    results[field] = {
      valid: isValid,
      borderColor: isValid ? "green" : "red",
      message: isValid ? "Looks good!" : rule.errorMsg,
    };
  }

  return { isAllValid, fields: results };
}

// ---------------------------------------------------------------------------
// Browser DOM Integration (Runs automatically when loaded in an HTML page)
// ---------------------------------------------------------------------------
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("studentForm");
    if (!form) return;

    const statusBanner = document.getElementById("formStatus");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        password: document.getElementById("password").value,
      };

      const evaluation = validateStudentRegistration(data);

      // Update input borders (red/green) and inline error messages
      for (const [field, res] of Object.entries(evaluation.fields)) {
        const inputEl = document.getElementById(field);
        const errorEl = document.getElementById(`${field}Error`);

        inputEl.style.border = `2px solid ${res.borderColor}`;
        errorEl.textContent = res.valid ? "" : res.message;
        errorEl.style.color = res.valid ? "green" : "red";
      }

      statusBanner.textContent = evaluation.isAllValid
        ? "Registration Validated Successfully!"
        : "Please fix the highlighted errors above.";
      statusBanner.style.color = evaluation.isAllValid ? "green" : "red";
    });
  });
}

// ---------------------------------------------------------------------------
// Node.js Console Execution & Verification
// ---------------------------------------------------------------------------
if (typeof document === "undefined") {
  console.log("=== Assignment 4 - Q2: Student Form Validator (RegExp) ===");

  const testCases = [
    {
      label: "Valid Student Input",
      data: {
        name: "Ritu Raj",
        email: "ritu.raj@example.com",
        phone: "9876543210",
        password: "Pass@123",
      },
    },
    {
      label: "Invalid Name, Phone & Weak Password",
      data: {
        name: "Ritu123",
        email: "invalid-email",
        phone: "12345",
        password: "weak",
      },
    },
  ];

  testCases.forEach((tc) => {
    console.log(`\n--- Test Case: ${tc.label} ---`);
    const outcome = validateStudentRegistration(tc.data);
    console.log("Overall Valid:", outcome.isAllValid);
    console.table(outcome.fields);
  });
}
