/**
 * ============================================================================
 * JavaScript Assignment 6 - Q6: E-Commerce Dashboard: Product Card Fetcher
 * ============================================================================
 * Requirements:
 * 1. Fetch products from Fake Store API: https://fakestoreapi.com/products
 * 2. Use async/await with fetch().
 * 3. For each product, log:
 *    Product: <Title>
 *    Price: $<Price>
 *    Image: <Image URL>
 * 4. Bonus: Create HTML product cards dynamically using document.createElement().
 * 5. Handle errors using try/catch and display:
 *    "Failed to load products. Please try again."
 * ============================================================================
 */

const FAKE_STORE_API = "https://fakestoreapi.com/products";

async function loadAndDisplayProducts() {
  console.log("=== Assignment 6 - Q6: Fake Store Product Card Fetcher ===");

  try {
    const response = await fetch(FAKE_STORE_API);
    if (!response.ok) {
      throw new Error(`HTTP Error ${response.status}`);
    }

    const products = await response.json();

    // Log each product in the required console format
    products.forEach((product) => {
      console.log(`Product: ${product.title}`);
      console.log(`Price: $${product.price}`);
      console.log(`Image: ${product.image}\n`);
    });

    // Bonus DOM rendering when executed in a browser page
    if (typeof document !== "undefined") {
      const grid = document.getElementById("productGrid");
      const status = document.getElementById("statusMessage");
      if (grid) {
        grid.innerHTML = "";
        products.forEach((product) => {
          const card = document.createElement("article");
          card.className = "product-card";

          const img = document.createElement("img");
          img.src = product.image;
          img.alt = product.title;

          const title = document.createElement("h3");
          title.textContent = product.title;

          const price = document.createElement("p");
          price.className = "price";
          price.textContent = `$${product.price}`;

          card.appendChild(img);
          card.appendChild(title);
          card.appendChild(price);
          grid.appendChild(card);
        });
        if (status) status.textContent = `Loaded ${products.length} products.`;
      }
    }
  } catch (error) {
    const friendlyError = "Failed to load products. Please try again.";
    console.log(friendlyError);
    console.log(`(Technical detail: ${error.message})`);

    if (typeof document !== "undefined") {
      const status = document.getElementById("statusMessage");
      if (status) {
        status.textContent = friendlyError;
        status.style.color = "red";
      }
    }
  }
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", loadAndDisplayProducts);
} else {
  loadAndDisplayProducts();
}
