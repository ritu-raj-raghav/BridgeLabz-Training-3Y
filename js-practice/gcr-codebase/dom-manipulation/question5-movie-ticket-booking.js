/**
 * ============================================================================
 * JavaScript Assignment 4 - Q5: Movie Ticket Booking (Objects + RegExp)
 * ============================================================================
 * Requirements:
 * 1. Validate user input:
 *    - Name  : Alphabets only (/^[A-Za-z\s]+$/)
 *    - Email : Proper format (/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
 *    - Seats : 1 to 10 only (/^(?:[1-9]|10)$/)
 * 2. After successful validation, store booking info in `{ name, email, seats }`
 *    and display ticket details.
 * ============================================================================
 */

const BOOKING_REGEX = {
  name: /^[A-Za-z\s]+$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  seats: /^(?:[1-9]|10)$/,
};

/**
 * Validates booking fields and returns booking object or list of errors.
 */
function processTicketBooking(nameInput, emailInput, seatsInput) {
  const name = String(nameInput ?? "").trim();
  const email = String(emailInput ?? "").trim();
  const seatsStr = String(seatsInput ?? "").trim();

  const errors = [];

  if (!BOOKING_REGEX.name.test(name)) {
    errors.push("Name must contain alphabets and spaces only.");
  }
  if (!BOOKING_REGEX.email.test(email)) {
    errors.push("Please provide a valid email address.");
  }
  if (!BOOKING_REGEX.seats.test(seatsStr)) {
    errors.push("Seats must be a whole number between 1 and 10.");
  }

  if (errors.length > 0) {
    return { success: false, errors, ticket: null };
  }

  const bookingInfo = {
    name,
    email,
    seats: Number(seatsStr),
  };

  return { success: true, errors: [], ticket: bookingInfo };
}

// Browser DOM wiring
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("bookingForm");
    if (!form) return;

    const outputBox = document.getElementById("ticketDetails");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const res = processTicketBooking(
        document.getElementById("viewerName").value,
        document.getElementById("viewerEmail").value,
        document.getElementById("seatCount").value
      );

      if (!res.success) {
        outputBox.innerHTML = `<div style="color:#b91c1c;"><strong>Booking Failed:</strong><ul>${res.errors
          .map((e) => `<li>${e}</li>`)
          .join("")}</ul></div>`;
      } else {
        const { name, email, seats } = res.ticket;
        outputBox.innerHTML = `
          <div style="background:#ecfdf5;border:1px solid #10b981;padding:12px;border-radius:8px;color:#065f46;">
            <strong>Ticket Confirmed!</strong><br/>
            Passenger: ${name}<br/>
            Email: ${email}<br/>
            Seats Reserved: ${seats}
          </div>`;
      }
    });
  });
}

// Node.js Verification
if (typeof document === "undefined") {
  console.log("=== Assignment 4 - Q5: Movie Ticket Booking ===");

  const samples = [
    { name: "Ananya Verma", email: "ananya@cinema.com", seats: 4 },
    { name: "John123", email: "bad-email", seats: 15 },
    { name: "Kabir Singh", email: "kabir@mail.com", seats: 0 },
  ];

  samples.forEach((s, idx) => {
    console.log(`\nBooking Attempt #${idx + 1}:`);
    const result = processTicketBooking(s.name, s.email, s.seats);
    if (result.success) {
      console.log("  CONFIRMED Ticket Object:", result.ticket);
    } else {
      console.log("  REJECTED Errors:", result.errors);
    }
  });
}
