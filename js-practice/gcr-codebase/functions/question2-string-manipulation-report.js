/**
 * ============================================================================
 * JavaScript Assignment 2 - Question 2: String Manipulation Report
 * ============================================================================
 * Problem Statement:
 * An e-commerce site wants a script that formats messy product titles
 * consistently before displaying them on product cards.
 *
 * Requirements:
 * 1. Store a product name like " wireless headphones PRO ".
 * 2. Trim extra spaces, convert to lowercase, then capitalize the first letter
 *    of each word.
 * 3. Replace "pro" with "Pro Edition".
 * 4. Display the cleaned title and its length.
 * 5. Use methods: trim(), split(), map(), join(), replace(), and length.
 * ============================================================================
 */

/**
 * Cleans and formats a raw product title string.
 * @param {string} rawTitle - The unformatted product title.
 * @returns {{ rawTitle: string, cleanedTitle: string, titleLength: number }}
 */
function formatProductTitle(rawTitle) {
  // Step 1: Remove leading/trailing whitespace with trim() and normalize casing with toLowerCase()
  const normalized = rawTitle.trim().toLowerCase();

  // Step 2: Split into words, capitalize the first letter of each word with map(), then join()
  const titleCased = normalized
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  // Step 3: Replace "pro" (now capitalized as "Pro") with "Pro Edition" using replace()
  const cleanedTitle = titleCased.replace(/\bPro\b/i, "Pro Edition");

  // Step 4: Measure character count using .length
  const titleLength = cleanedTitle.length;

  return {
    rawTitle,
    cleanedTitle,
    titleLength,
  };
}

// ---------------------------------------------------------------------------
// Execution & Report Output
// ---------------------------------------------------------------------------
console.log("=== Question 2: String Manipulation Report ===");

const productName = " wireless headphones PRO ";
const formattedReport = formatProductTitle(productName);

console.log(`Original Product Title : "${formattedReport.rawTitle}" (length: ${formattedReport.rawTitle.length})`);
console.log(`Cleaned Product Title  : "${formattedReport.cleanedTitle}"`);
console.log(`Cleaned Title Length   : ${formattedReport.titleLength} characters`);

// Additional test cases for verification
console.log("\n--- Additional E-Commerce Catalog Samples ---");
const catalogSamples = [
  " wireless headphones PRO ",
  "  mechanical gaming KEYBOARD pro  ",
  "   ultra HD smart WATCH pro ",
];

const reportTable = catalogSamples.map((item) => {
  const res = formatProductTitle(item);
  return {
    "Raw Input": `"${res.rawTitle}"`,
    "Cleaned Title": res.cleanedTitle,
    Length: res.titleLength,
  };
});

console.table(reportTable);
