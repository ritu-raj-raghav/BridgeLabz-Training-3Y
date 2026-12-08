/**
 * ============================================================================
 * JavaScript Assignment 4 - Q3: Library Management System (Classes + Objects)
 * ============================================================================
 * Requirements:
 * 1. Design a `Book` class with properties: title, author, ISBN, isIssued.
 * 2. Create methods issueBook() and returnBook().
 * 3. Create an array of book objects.
 * 4. Display all available books (not issued).
 * 5. Allow issuing a book by searching its ISBN.
 * ============================================================================
 */

class Book {
  constructor(title, author, ISBN, isIssued = false) {
    this.title = title;
    this.author = author;
    this.ISBN = ISBN;
    this.isIssued = isIssued;
  }

  /**
   * Marks the book as issued if currently available.
   */
  issueBook() {
    if (this.isIssued) {
      console.log(`  [Unavailable] "${this.title}" (ISBN: ${this.ISBN}) is already issued.`);
      return false;
    }
    this.isIssued = true;
    console.log(`  [Issued] "${this.title}" (ISBN: ${this.ISBN}) has been checked out.`);
    return true;
  }

  /**
   * Marks the book as returned if it was issued.
   */
  returnBook() {
    if (!this.isIssued) {
      console.log(`  [Notice] "${this.title}" (ISBN: ${this.ISBN}) was not issued.`);
      return false;
    }
    this.isIssued = false;
    console.log(`  [Returned] "${this.title}" (ISBN: ${this.ISBN}) is now available.`);
    return true;
  }
}

// Library inventory array
const libraryCatalog = [
  new Book("Clean Code", "Robert C. Martin", "978-0132350884", false),
  new Book("You Don't Know JS", "Kyle Simpson", "978-1491904244", false),
  new Book("Eloquent JavaScript", "Marijn Haverbeke", "978-1593279509", true),
  new Book("JavaScript: The Good Parts", "Douglas Crockford", "978-0596517748", false),
];

function displayAvailableBooks(books) {
  const available = books.filter((book) => !book.isIssued);
  console.log(`\nAvailable Books (${available.length}):`);
  console.table(available);
}

function issueBookByISBN(books, isbn) {
  console.log(`\nSearching for ISBN "${isbn}" to issue...`);
  const foundBook = books.find((book) => book.ISBN === isbn);
  if (!foundBook) {
    console.log(`  [Not Found] No book matches ISBN: ${isbn}`);
    return false;
  }
  return foundBook.issueBook();
}

// ---------------------------------------------------------------------------
// Execution Simulation
// ---------------------------------------------------------------------------
console.log("=== Assignment 4 - Q3: Library Management System ===");

displayAvailableBooks(libraryCatalog);

// Issue a book by ISBN
issueBookByISBN(libraryCatalog, "978-0132350884");

// Attempt to re-issue already issued book
issueBookByISBN(libraryCatalog, "978-1593279509");

// Return an issued book and verify availability
console.log("\nReturning 'Eloquent JavaScript'...");
libraryCatalog[2].returnBook();

displayAvailableBooks(libraryCatalog);
