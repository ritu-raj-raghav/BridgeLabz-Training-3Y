/**
 * ============================================================================
 * JavaScript Assignment 2 - Question 7: Customer Feedback Processor
 * ============================================================================
 * Problem Statement:
 * Analyze customer review comments for sentiment ("Positive Feedback" vs
 * "Needs Improvement") and compute total word count.
 *
 * Requirements:
 * 1. Store a feedback string like
 *    "Great product! Fast delivery and amazing sound quality!".
 * 2. Use string methods to:
 *    - Count words
 *    - Check if the feedback includes "bad" or "poor"
 *    - If not -> print "Positive Feedback"
 *    - Else -> print "Needs Improvement"
 * 3. Use includes(), split(), and conditional statements.
 * ============================================================================
 */

/**
 * Analyzes customer feedback text for word count and sentiment classification.
 * @param {string} feedbackText - Raw review message from customer.
 */
function processCustomerFeedback(feedbackText) {
  // Trim extra spaces and split on whitespace to count words accurately
  const trimmedText = feedbackText.trim();
  const words = trimmedText.length > 0 ? trimmedText.split(/\s+/) : [];
  const wordCount = words.length;

  // Normalize to lowercase so includes() detects "bad"/"poor" regardless of casing
  const normalizedText = trimmedText.toLowerCase();
  const containsNegativeKeywords =
    normalizedText.includes("bad") || normalizedText.includes("poor");

  // Conditional sentiment classification
  let sentiment = "";
  if (!containsNegativeKeywords) {
    sentiment = "Positive Feedback";
  } else {
    sentiment = "Needs Improvement";
  }

  return {
    feedbackText,
    wordCount,
    containsNegativeKeywords,
    sentiment,
  };
}

// ---------------------------------------------------------------------------
// Execution: Primary Sample & Multi-Review Verification
// ---------------------------------------------------------------------------
console.log("=== Question 7: Customer Feedback Processor ===");

const primaryFeedback = "Great product! Fast delivery and amazing sound quality!";
const primaryResult = processCustomerFeedback(primaryFeedback);

console.log(`\nCustomer Review : "${primaryResult.feedbackText}"`);
console.log(`Word Count      : ${primaryResult.wordCount}`);
console.log(`Classification  : ${primaryResult.sentiment}`);

// Test multiple customer reviews covering positive and negative phrases
console.log("\n--- Verification Across Multiple Customer Reviews ---");
const sampleReviews = [
  "Great product! Fast delivery and amazing sound quality!",
  "The battery life is poor and build feels cheap.",
  "Not a bad design overall, though setup took some effort.",
  "Superb craftsmanship and clear audio performance.",
];

const reviewSummary = sampleReviews.map((review, index) => {
  const analysis = processCustomerFeedback(review);
  return {
    "#": index + 1,
    Review: analysis.feedbackText,
    "Word Count": analysis.wordCount,
    "Flagged (bad/poor)": analysis.containsNegativeKeywords ? "Yes" : "No",
    Outcome: analysis.sentiment,
  };
});

console.table(reviewSummary);
