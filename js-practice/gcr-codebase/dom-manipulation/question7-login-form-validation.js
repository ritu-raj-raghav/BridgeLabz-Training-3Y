/**
 * ============================================================================
 * JavaScript Assignment 4 - Q7: Login Form Validation using RegExp
 * ============================================================================
 * Requirements:
 * 1. Create a login form with username & password.
 * 2. Use RegExp to check:
 *    - Username: at least 5 characters (/^.{5,}$/ and no whitespace)
 *    - Password: at least 8 characters, must include:
 *      - a number (?=.*\d)
 *      - an uppercase letter (?=.*[A-Z])
 *      - a lowercase letter (?=.*[a-z])
 *      - a special character (?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?])
 * 3. If validation passes -> show success message; else -> show specific error messages.
 * ============================================================================
 */

const LOGIN_PATTERNS = {
  usernameMinLength: /^[^\s]{5,}$/,
  passwordMinLength: /^.{8,}$/,
  passwordHasNumber: /\d/,
  passwordHasUpper: /[A-Z]/,
  passwordHasLower: /[a-z]/,
  passwordHasSpecial: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/,
};

/**
 * Validates login credentials and returns granular error feedback.
 */
function validateLoginCredentials(username, password) {
  const errors = [];
  const trimmedUser = String(username ?? "").trim();
  const rawPassword = String(password ?? "");

  if (!LOGIN_PATTERNS.usernameMinLength.test(trimmedUser)) {
    errors.push("Username must be at least 5 non-space characters.");
  }

  if (!LOGIN_PATTERNS.passwordMinLength.test(rawPassword)) {
    errors.push("Password must be at least 8 characters long.");
  }
  if (!LOGIN_PATTERNS.passwordHasNumber.test(rawPassword)) {
    errors.push("Password must include at least one number (0–9).");
  }
  if (!LOGIN_PATTERNS.passwordHasUpper.test(rawPassword)) {
    errors.push("Password must include at least one uppercase letter (A–Z).");
  }
  if (!LOGIN_PATTERNS.passwordHasLower.test(rawPassword)) {
    errors.push("Password must include at least one lowercase letter (a–z).");
  }
  if (!LOGIN_PATTERNS.passwordHasSpecial.test(rawPassword)) {
    errors.push("Password must include at least one special character (e.g., !@#$%).");
  }

  return {
    isValid: errors.length === 0,
    message: errors.length === 0 ? "Login validation passed! Welcome back." : "Validation failed:",
    errors,
  };
}

// Browser DOM Integration
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");
    if (!form) return;

    const feedbackEl = document.getElementById("loginFeedback");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const userVal = document.getElementById("username").value;
      const passVal = document.getElementById("password").value;

      const res = validateLoginCredentials(userVal, passVal);

      if (res.isValid) {
        feedbackEl.innerHTML = `<p style="color:#047857;font-weight:bold;">${res.message}</p>`;
      } else {
        feedbackEl.innerHTML = `<div style="color:#dc2626;"><strong>${res.message}</strong><ul>${res.errors
          .map((err) => `<li>${err}</li>`)
          .join("")}</ul></div>`;
      }
    });
  });
}

// Node.js Verification
if (typeof document === "undefined") {
  console.log("=== Assignment 4 - Q7: Login Form Validation (RegExp) ===");

  const loginAttempts = [
    { user: "ritu_dev", pass: "StrongPass#99" },
    { user: "abc", pass: "weak" },
    { user: "alex_01", pass: "alllowercase1!" },
    { user: "maya_k", pass: "NoNumberOrSpecial" },
  ];

  loginAttempts.forEach((attempt, idx) => {
    const result = validateLoginCredentials(attempt.user, attempt.pass);
    console.log(`\nAttempt #${idx + 1} (user: "${attempt.user}"):`);
    console.log("  Status :", result.isValid ? "SUCCESS" : "FAILED");
    console.log("  Details:", result.isValid ? result.message : result.errors.join(" | "));
  });
}
