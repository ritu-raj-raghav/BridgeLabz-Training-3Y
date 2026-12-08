/**
 * ============================================================================
 * JavaScript Assignment 4 - Q8: Dynamic Object Updater
 * ============================================================================
 * Requirements:
 * 1. Create an object:
 *    user = { name: "John", email: "john@mail.com", age: 21 }
 * 2. Build a form that allows editing these values.
 * 3. On submit, update the `user` object in real time.
 * 4. Show updated object details below the form using DOM.
 * ============================================================================
 */

const user = {
  name: "John",
  email: "john@mail.com",
  age: 21,
};

/**
 * Updates the mutable `user` object in place from form payload values.
 */
function updateUserObject(targetUser, updates) {
  if (updates.name !== undefined && String(updates.name).trim() !== "") {
    targetUser.name = String(updates.name).trim();
  }
  if (updates.email !== undefined && String(updates.email).trim() !== "") {
    targetUser.email = String(updates.email).trim();
  }
  if (updates.age !== undefined && !Number.isNaN(Number(updates.age))) {
    targetUser.age = Number(updates.age);
  }
  return targetUser;
}

// Browser DOM Integration
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("userEditForm");
    const nameInput = document.getElementById("editName");
    const emailInput = document.getElementById("editEmail");
    const ageInput = document.getElementById("editAge");
    const displayContainer = document.getElementById("updatedUserDisplay");

    if (!form) return;

    const renderUserDetails = () => {
      displayContainer.innerHTML = `
        <div style="background:#f8fafc;border:1px solid #cbd5e1;padding:12px;border-radius:8px;">
          <p style="margin:4px 0;"><strong>Name:</strong> ${user.name}</p>
          <p style="margin:4px 0;"><strong>Email:</strong> ${user.email}</p>
          <p style="margin:4px 0;"><strong>Age:</strong> ${user.age}</p>
        </div>`;
    };

    // Pre-populate inputs with initial `user` values & render initial DOM view
    nameInput.value = user.name;
    emailInput.value = user.email;
    ageInput.value = user.age;
    renderUserDetails();

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      updateUserObject(user, {
        name: nameInput.value,
        email: emailInput.value,
        age: ageInput.value,
      });
      renderUserDetails();
    });
  });
}

// Node.js Console Simulation
if (typeof document === "undefined") {
  console.log("=== Assignment 4 - Q8: Dynamic Object Updater ===");
  console.log("Initial `user` object:", { ...user });

  console.log("\nSimulating Form Submit #1...");
  updateUserObject(user, { name: "John Carter", email: "john.carter@mail.com", age: 25 });
  console.log("Updated `user` object:", { ...user });

  console.log("\nSimulating Form Submit #2...");
  updateUserObject(user, { name: "Ritu Raj", email: "ritu@bridgelabz.com", age: 22 });
  console.log("Updated `user` object:", { ...user });
}
