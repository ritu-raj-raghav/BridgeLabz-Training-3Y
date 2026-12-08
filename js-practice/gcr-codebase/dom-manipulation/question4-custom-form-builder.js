/**
 * ============================================================================
 * JavaScript Assignment 4 - Q4: Custom Form Builder (Forms + Classes)
 * ============================================================================
 * Requirements:
 * 1. Build a dynamic form generator using a `FormBuilder` class that takes
 *    an array of field objects (e.g., { type: 'text', label: 'Username' }).
 * 2. Generate the HTML form dynamically using `innerHTML`.
 * 3. Add a method `getFormData()` that returns all entered values as an object
 *    when the user clicks "Submit".
 * ============================================================================
 */

class FormBuilder {
  constructor(fields, containerId = "dynamicFormContainer") {
    this.fields = fields;
    this.containerId = containerId;
    this.formId = `${containerId}_form`;
  }

  /**
   * Generates the HTML markup string for all configured fields.
   */
  generateMarkup() {
    const fieldsMarkup = this.fields
      .map((field, idx) => {
        const fieldKey = field.name || field.label.toLowerCase().replace(/\s+/g, "_");
        const inputId = `fb_${fieldKey}_${idx}`;
        return `
          <div style="margin-bottom: 1rem;">
            <label for="${inputId}" style="display:block;font-weight:bold;margin-bottom:4px;">${field.label}</label>
            <input
              id="${inputId}"
              name="${fieldKey}"
              type="${field.type || "text"}"
              placeholder="Enter ${field.label}"
              style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:6px;box-sizing:border-box;"
            />
          </div>`;
      })
      .join("");

    return `
      <form id="${this.formId}">
        ${fieldsMarkup}
        <button type="submit" style="padding:10px 16px;background:#0f766e;color:#fff;border:none;border-radius:6px;font-weight:bold;cursor:pointer;">
          Submit
        </button>
      </form>`;
  }

  /**
   * Renders the dynamic form into the target DOM container via innerHTML.
   */
  render(onSubmitCallback) {
    if (typeof document === "undefined") {
      return this.generateMarkup();
    }

    const container = document.getElementById(this.containerId);
    if (!container) return null;

    container.innerHTML = this.generateMarkup();

    const formEl = document.getElementById(this.formId);
    formEl.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = this.getFormData();
      if (typeof onSubmitCallback === "function") {
        onSubmitCallback(formData);
      }
    });

    return formEl;
  }

  /**
   * Collects all entered field values and returns them as a plain object.
   * Supports Browser DOM inputs or an optional mockValues map for Node.js testing.
   */
  getFormData(mockValues = {}) {
    const result = {};

    this.fields.forEach((field) => {
      const fieldKey = field.name || field.label.toLowerCase().replace(/\s+/g, "_");
      if (typeof document !== "undefined") {
        const formEl = document.getElementById(this.formId);
        const input = formEl ? formEl.querySelector(`[name="${fieldKey}"]`) : null;
        result[field.label] = input ? input.value : "";
      } else {
        result[field.label] = mockValues[field.label] ?? mockValues[fieldKey] ?? "";
      }
    });

    return result;
  }
}

const formFieldsConfig = [
  { type: "text", label: "Username" },
  { type: "email", label: "Email Address" },
  { type: "number", label: "Age" },
  { type: "password", label: "Password" },
];

// Browser execution
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const builder = new FormBuilder(formFieldsConfig, "dynamicFormContainer");
    const outputEl = document.getElementById("submittedOutput");

    builder.render((data) => {
      outputEl.textContent = JSON.stringify(data, null, 2);
      console.log("Submitted Form Data:", data);
    });
  });
}

// Node.js execution
if (typeof document === "undefined") {
  console.log("=== Assignment 4 - Q4: Custom Form Builder ===");
  const builder = new FormBuilder(formFieldsConfig, "dynamicFormContainer");

  console.log("\n1. Generated Dynamic Form Markup (innerHTML payload):");
  console.log(builder.generateMarkup().trim());

  const simulatedEntry = builder.getFormData({
    Username: "ritu_raghav",
    "Email Address": "ritu@example.com",
    Age: "22",
    Password: "********",
  });

  console.log("\n2. Extracted Form Data via getFormData():");
  console.log(simulatedEntry);
}
