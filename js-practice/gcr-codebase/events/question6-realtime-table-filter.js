/**
 * ============================================================================
 * JavaScript Assignment 7 - Q6: Real-Time Table Filter Using input Event
 * ============================================================================
 * Requirements:
 * 1. Table of students (Name, Branch, CGPA).
 * 2. When typing in a search box (`input` event) -> only matching rows remain visible.
 * 3. Searching must be case-insensitive.
 * 4. If no results match -> show "No results found".
 * ============================================================================
 */

const STUDENTS_DATA = [
  { name: "Aarav Sharma", branch: "CSE", cgpa: "9.1" },
  { name: "Priya Nair", branch: "IT", cgpa: "8.8" },
  { name: "Rohan Verma", branch: "ECE", cgpa: "8.4" },
  { name: "Ananya Iyer", branch: "CSE", cgpa: "9.5" },
  { name: "Karan Patel", branch: "Mechanical", cgpa: "7.9" },
  { name: "Sneha Gupta", branch: "IT", cgpa: "9.0" },
];

function filterStudents(students, query) {
  const normalizedQuery = String(query ?? "").trim().toLowerCase();
  if (!normalizedQuery) return students;

  return students.filter(
    (s) =>
      s.name.toLowerCase().includes(normalizedQuery) ||
      s.branch.toLowerCase().includes(normalizedQuery) ||
      s.cgpa.toLowerCase().includes(normalizedQuery)
  );
}

// Browser DOM Integration
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("studentSearch");
    const tbody = document.getElementById("studentsTableBody");
    const emptyMsg = document.getElementById("noResultsMessage");

    if (!searchInput || !tbody || !emptyMsg) return;

    function populateRows() {
      tbody.innerHTML = "";
      STUDENTS_DATA.forEach((student) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td>${student.name}</td><td>${student.branch}</td><td>${student.cgpa}</td>`;
        tbody.appendChild(tr);
      });
    }

    populateRows();

    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim().toLowerCase();
      const rows = Array.from(tbody.querySelectorAll("tr"));
      let visibleCount = 0;

      rows.forEach((row) => {
        const rowText = row.textContent.toLowerCase();
        const isMatch = rowText.includes(query);
        row.style.display = isMatch ? "" : "none";
        if (isMatch) visibleCount++;
      });

      emptyMsg.style.display = visibleCount === 0 ? "block" : "none";
    });
  });
}

// Node.js Verification
if (typeof document === "undefined") {
  console.log("=== Assignment 7 - Q6: Real-Time Table Filter ===");
  console.log("Search 'cse':", filterStudents(STUDENTS_DATA, "cse"));
  console.log("Search 'ananya':", filterStudents(STUDENTS_DATA, "ananya"));
  const noMatch = filterStudents(STUDENTS_DATA, "Civil");
  console.log("Search 'Civil':", noMatch.length === 0 ? "No results found" : noMatch);
}
