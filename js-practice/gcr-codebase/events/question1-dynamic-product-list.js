/**
 * ============================================================================
 * JavaScript Assignment 7 - Q1: Dynamic Product List Manager (Event Delegation)
 * ============================================================================
 * Requirements:
 * 1. User can add new products using an input box.
 * 2. Each product appears with Edit and Delete buttons.
 * 3. Editing allows inline text editing.
 * 4. Use event delegation on parent <ul> to handle Edit / Delete clicks.
 * 5. Clicking outside an active edited item auto-saves the updated product name.
 * ============================================================================
 */

// Pure list state helper (supports both Browser DOM and Node.js testing)
function createProductStore(initialProducts = []) {
  let nextId = initialProducts.length + 1;
  const products = initialProducts.map((name, idx) => ({ id: idx + 1, name }));

  return {
    add(name) {
      const trimmed = String(name).trim();
      if (!trimmed) return null;
      const item = { id: nextId++, name: trimmed };
      products.push(item);
      return item;
    },
    update(id, newName) {
      const target = products.find((p) => p.id === id);
      const trimmed = String(newName).trim();
      if (!target || !trimmed) return false;
      target.name = trimmed;
      return true;
    },
    remove(id) {
      const index = products.findIndex((p) => p.id === id);
      if (index === -1) return false;
      products.splice(index, 1);
      return true;
    },
    getAll() {
      return [...products];
    },
  };
}

// Browser DOM + Event Delegation Implementation
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const productInput = document.getElementById("productInput");
    const addBtn = document.getElementById("addProductBtn");
    const productListEl = document.getElementById("productList");

    if (!productInput || !addBtn || !productListEl) return;

    const store = createProductStore(["Wireless Keyboard", "Ergonomic Mouse"]);
    let activeEditLi = null;

    function createListItem(product) {
      const li = document.createElement("li");
      li.dataset.id = String(product.id);
      li.className = "product-item";
      li.innerHTML = `
        <span class="product-name">${product.name}</span>
        <div class="actions">
          <button type="button" class="btn-edit" data-action="edit">Edit</button>
          <button type="button" class="btn-delete" data-action="delete">Delete</button>
        </div>
      `;
      return li;
    }

    function renderAll() {
      productListEl.innerHTML = "";
      store.getAll().forEach((item) => productListEl.appendChild(createListItem(item)));
    }

    // Auto-save currently edited <li> item
    function saveActiveEdit() {
      if (!activeEditLi) return;
      const id = Number(activeEditLi.dataset.id);
      const editInput = activeEditLi.querySelector(".inline-edit-input");
      if (editInput) {
        const updatedText = editInput.value.trim();
        if (updatedText) {
          store.update(id, updatedText);
        }
        const span = document.createElement("span");
        span.className = "product-name";
        span.textContent = updatedText || store.getAll().find((p) => p.id === id)?.name || "";
        editInput.replaceWith(span);
        const editBtn = activeEditLi.querySelector('[data-action="edit"]');
        if (editBtn) editBtn.textContent = "Edit";
      }
      activeEditLi = null;
    }

    addBtn.addEventListener("click", () => {
      const added = store.add(productInput.value);
      if (added) {
        productListEl.appendChild(createListItem(added));
        productInput.value = "";
      }
    });

    // Event Delegation on parent <ul> for Edit and Delete buttons
    productListEl.addEventListener("click", (event) => {
      const actionBtn = event.target.closest("button[data-action]");
      if (!actionBtn) return;

      const li = actionBtn.closest("li");
      const id = Number(li.dataset.id);
      const action = actionBtn.dataset.action;

      if (action === "delete") {
        if (activeEditLi === li) activeEditLi = null;
        store.remove(id);
        li.remove();
      } else if (action === "edit") {
        // Save previous edited item if clicking Edit on another item
        if (activeEditLi && activeEditLi !== li) {
          saveActiveEdit();
        }

        if (activeEditLi === li) {
          saveActiveEdit();
        } else {
          const nameSpan = li.querySelector(".product-name");
          const input = document.createElement("input");
          input.type = "text";
          input.className = "inline-edit-input";
          input.value = nameSpan.textContent;
          nameSpan.replaceWith(input);
          input.focus();
          actionBtn.textContent = "Save";
          activeEditLi = li;
        }
      }
    });

    // Click outside active edited item -> auto-save edit mode
    document.addEventListener("click", (event) => {
      if (activeEditLi && !activeEditLi.contains(event.target)) {
        saveActiveEdit();
      }
    });

    renderAll();
  });
}

// Node.js Console Simulation
if (typeof document === "undefined") {
  console.log("=== Assignment 7 - Q1: Dynamic Product List Manager ===");
  const store = createProductStore(["Wireless Keyboard", "Ergonomic Mouse"]);
  console.log("Initial list:", store.getAll());
  store.add("USB-C Docking Station");
  store.update(2, "Vertical Ergonomic Mouse");
  store.remove(1);
  console.log("After Add, Edit & Delete operations:", store.getAll());
}
