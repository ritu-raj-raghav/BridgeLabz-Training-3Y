/**
 * ============================================================================
 * JavaScript Assignment 7 - Q5: Image Gallery with Modal Preview
 * ============================================================================
 * Requirements:
 * 1. Create an image grid (6 images).
 * 2. Clicking any image opens a modal popup showing a larger version.
 * 3. Clicking outside the modal (backdrop) closes the modal.
 * 4. Use event.stopPropagation() so clicking inside the modal does NOT close it.
 * ============================================================================
 */

const GALLERY_IMAGES = [
  { id: 1, title: "Sunrise Peaks", bg: "#0ea5e9", accent: "#fde047" },
  { id: 2, title: "Emerald Forest", bg: "#059669", accent: "#a7f3d0" },
  { id: 3, title: "Crimson Canyon", bg: "#dc2626", accent: "#fed7aa" },
  { id: 4, title: "Violet Nebula", bg: "#7c3aed", accent: "#ddd6fe" },
  { id: 5, title: "Amber Dunes", bg: "#d97706", accent: "#fef08a" },
  { id: 6, title: "Arctic Glacier", bg: "#0284c7", accent: "#e0f2fe" },
];

function createSvgDataUrl(title, bg, accent) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 260'><rect width='400' height='260' fill='${bg}'/><circle cx='300' cy='70' r='35' fill='${accent}'/><polygon points='40,240 160,110 270,240' fill='${accent}' opacity='0.65'/><polygon points='160,240 280,130 380,240' fill='#0f172a' opacity='0.45'/><text x='20' y='242' fill='#ffffff' font-family='Arial' font-size='20' font-weight='bold'>${title}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Browser DOM Integration
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("galleryGrid");
    const modalBackdrop = document.getElementById("modalBackdrop");
    const modalBox = document.getElementById("modalContent");
    const modalImg = document.getElementById("modalImage");
    const modalCaption = document.getElementById("modalCaption");
    const closeBtn = document.getElementById("closeModalBtn");

    if (!grid || !modalBackdrop || !modalBox) return;

    // Render 6 gallery images
    GALLERY_IMAGES.forEach((item) => {
      const img = document.createElement("img");
      img.src = createSvgDataUrl(item.title, item.bg, item.accent);
      img.alt = item.title;
      img.className = "gallery-thumb";

      img.addEventListener("click", () => {
        modalImg.src = img.src;
        modalImg.alt = item.title;
        modalCaption.textContent = item.title;
        modalBackdrop.style.display = "flex";
      });

      grid.appendChild(img);
    });

    // Requirement: stopPropagation() prevents clicks inside modal content from bubbling to backdrop
    modalBox.addEventListener("click", (event) => {
      event.stopPropagation();
    });

    // Clicking outside modal (on backdrop) closes the modal
    modalBackdrop.addEventListener("click", () => {
      modalBackdrop.style.display = "none";
    });

    closeBtn.addEventListener("click", () => {
      modalBackdrop.style.display = "none";
    });
  });
}

// Node.js Verification
if (typeof document === "undefined") {
  console.log("=== Assignment 7 - Q5: Image Gallery Modal Preview ===");
  console.log(`Configured ${GALLERY_IMAGES.length} gallery images with stopPropagation modal logic.`);
  console.table(GALLERY_IMAGES.map((img) => ({ ID: img.id, Title: img.title })));
}
