/**
 * ============================================================================
 * JavaScript Assignment 7 - Q9: Form Submit Blocker with preventDefault & Live Errors
 * ============================================================================
 * Requirements:
 * 1. Fields:
 *    - Name (required)
 *    - Email (required, must contain '@')
 *    - Password (minimum 6 characters)
 * 2. On submit: if any field invalid -> show inline errors & block submit via preventDefault().
 * 3. On correcting input -> inline errors disappear automatically.
 * 4. Valid submit -> show "Form Submitted Successfully" message.
 * ============================================================================
 */

function validateField(fieldName, value) {
  const val = String(value ?? "");
  if (fieldName === "name") {
    return val.trim().length > 0 ? "" : "Name is required.";
  }
  if (fieldName === "email") {
    if (val.trim().length === 0) return "Email is required.";
    return val.includes("@") ? "" : "Email must contain '@'.";
  }
  if (fieldName === "password") {
    return val.length >= 6 ? "" : "Password must be at least 6 characters long.";
  }
  return "";
}

function validateSubmissionForm(data) {
  const errors = {
    name: validateField("name", data.name),
    email: validateField("email", data.email),
    password: validateField("password", data.password),
  };
  const isValid = !errors.name && !errors.email && !errors.password;
  return { isValid, errors };
}

// Browser DOM Integration
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("signupForm");
    const nameInput = document.getElementById("nameInput");
    const emailInput = document.getElementById("emailInput");
    const passwordInput = document.getElementById("passwordInput");
    const successEl = document.getElementById("submitSuccess");

    if (!form) return;

    const fieldMap = {
      name: { input: nameInput, errorEl: document.getElementById("nameErr") },
      email: { input: emailInput, errorEl: document.getElementById("emailErr") },
      password: { input: passwordInput, errorEl: document.getElementById("passwordErr") },
    };

    // Live error clearing when user corrects input
    Object.entries(fieldMap).forEach(([fieldName, { input, errorEl }]) => {
      input.addEventListener("input", () => {
        const msg = validateField(fieldName, input.value);
        errorEl.textContent = msg; // Clears automatically once valid!
        input.style.borderColor = msg ? "#dc2626" : "#16a34a";
        successEl.textContent = "";
      });
    });

    // Submit event with preventDefault()
    form.addEventListener("submit", (event) => {
      event.preventDefault(); // Prevent default page reload / submission

      const check = validateSubmissionForm({
        name: nameInput.value,
        email: emailInput.value,
        password: passwordInput.value,
      });

      Object.entries(check.errors).forEach(([fieldName, errMsg]) => {
        const { input, errorEl } = fieldMap[fieldName];
        errorEl.textContent = errMsg;
        input.style.borderColor = errMsg ? "#dc2626" : "#16a34a";
      });

      if (check.isValid) {
        successEl.textContent = "Form Submitted Successfully";
        successEl.style.color = "#16a34a";
      } else {
        successEl.textContent = "";
      }
    });
  });
}

// Node.js Verification
if (typeof document === "undefined") {
  console.log("=== Assignment 7 - Q9: Form Submit Blocker ===");
  console.log("Invalid Submission:", validateSubmissionForm({ name: "", email: "abc", password: "123" }));
  console.log(
    "Corrected Submission:",
    validateSubmissionForm({ name: "Ritu", email: "ritu@mail.com", password: "password123" })
  );
}
