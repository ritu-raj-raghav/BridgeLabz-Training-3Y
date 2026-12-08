/**
 * ============================================================================
 * JavaScript Assignment 7 - Q4: Theme Switcher Using Attribute Manipulation
 * ============================================================================
 * Requirements:
 * 1. Build a theme switcher with 3 themes: Light, Dark, Blue.
 * 2. Clicking a button adds a class to <body> using setAttribute().
 * 3. All themes must be applied via setAttribute().
 * 4. Save the current theme in a custom attribute: data-theme="dark" (etc.).
 * ============================================================================
 */

const ALLOWED_THEMES = ["light", "dark", "blue"];

function buildThemeAttributes(themeName) {
  const normalized = String(themeName).toLowerCase();
  if (!ALLOWED_THEMES.includes(normalized)) {
    throw new Error(`Unsupported theme: ${themeName}`);
  }
  return {
    classAttr: `theme-${normalized}`,
    dataThemeAttr: normalized,
  };
}

// Browser DOM Integration strictly using setAttribute()
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const statusEl = document.getElementById("activeThemeStatus");
    const themeButtons = document.querySelectorAll("[data-select-theme]");

    function applyTheme(themeName) {
      const attrs = buildThemeAttributes(themeName);
      // Requirement: Apply class AND custom data-theme attribute using setAttribute()
      document.body.setAttribute("class", attrs.classAttr);
      document.body.setAttribute("data-theme", attrs.dataThemeAttr);

      if (statusEl) {
        statusEl.textContent = `Current Active Theme: ${attrs.dataThemeAttr.toUpperCase()} (body class="${attrs.classAttr}", data-theme="${attrs.dataThemeAttr}")`;
      }
    }

    themeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(btn.getAttribute("data-select-theme"));
      });
    });

    applyTheme("light");
  });
}

// Node.js Verification
if (typeof document === "undefined") {
  console.log("=== Assignment 7 - Q4: Theme Switcher Attributes ===");
  console.table(ALLOWED_THEMES.map((t) => buildThemeAttributes(t)));
}
