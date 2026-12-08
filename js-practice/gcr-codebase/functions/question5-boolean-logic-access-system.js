/**
 * ============================================================================
 * JavaScript Assignment 2 - Question 5: Boolean Logic Access System
 * ============================================================================
 * Problem Statement:
 * A smart home security system evaluates multiple boolean sensor conditions
 * to determine whether the premises are Secure or Unsafe.
 *
 * Requirements:
 * 1. Variables: isDoorLocked, isWindowClosed, isAlarmOn, isOwnerInside.
 * 2. Access/Secure status is granted only if:
 *    - Alarm is on
 *    - Door and window are closed
 *    - Owner is inside
 * 3. Use Boolean logic (&&, ||, !) to print "Secure" or "Unsafe".
 * 4. Change values and test multiple outcomes.
 * ============================================================================
 */

/**
 * Evaluates smart home security state using Boolean operators (&&, ||, !).
 */
function checkHomeSecurity(isDoorLocked, isWindowClosed, isAlarmOn, isOwnerInside) {
  // All four conditions must be true simultaneously using logical AND (&&)
  const isAllClear = isAlarmOn && isDoorLocked && isWindowClosed && isOwnerInside;

  // Use logical NOT (!) and logical OR (||) to diagnose why a state is unsafe
  const hasEntryBreach = !isDoorLocked || !isWindowClosed;
  const securityStatus = isAllClear ? "Secure" : "Unsafe";

  let diagnosticNote = "All sensors verified: Alarm active, entries sealed, owner inside.";
  if (!isAllClear) {
    const issues = [];
    if (!isAlarmOn) issues.push("Alarm is OFF");
    if (hasEntryBreach) {
      if (!isDoorLocked) issues.push("Door is UNLOCKED");
      if (!isWindowClosed) issues.push("Window is OPEN");
    }
    if (!isOwnerInside) issues.push("Owner is NOT inside");
    diagnosticNote = `Alert: ${issues.join(", ")}`;
  }

  return {
    isDoorLocked,
    isWindowClosed,
    isAlarmOn,
    isOwnerInside,
    securityStatus,
    diagnosticNote,
  };
}

// ---------------------------------------------------------------------------
// Primary Test Variables
// ---------------------------------------------------------------------------
let isDoorLocked = true;
let isWindowClosed = true;
let isAlarmOn = true;
let isOwnerInside = true;

console.log("=== Question 5: Boolean Logic Access System ===");

const initialCheck = checkHomeSecurity(isDoorLocked, isWindowClosed, isAlarmOn, isOwnerInside);
console.log(`\nInitial Sensor Check -> Status: ${initialCheck.securityStatus}`);
console.log(`Details: ${initialCheck.diagnosticNote}`);

// ---------------------------------------------------------------------------
// Change Values and Test Multiple Outcomes
// ---------------------------------------------------------------------------
console.log("\n--- Multi-Scenario Sensor Verification ---");

// Mutating individual sensor values to verify different states
const scenarios = [
  { label: "1. Normal Night Mode", door: true, window: true, alarm: true, owner: true },
  { label: "2. Window Left Open", door: true, window: false, alarm: true, owner: true },
  { label: "3. Alarm Disabled", door: true, window: true, alarm: false, owner: true },
  { label: "4. Owner Away", door: true, window: true, alarm: true, owner: false },
  { label: "5. Door Unlocked & Alarm Off", door: false, window: true, alarm: false, owner: true },
];

const resultsTable = scenarios.map((s) => {
  const res = checkHomeSecurity(s.door, s.window, s.alarm, s.owner);
  return {
    Scenario: s.label,
    DoorLocked: s.door,
    WindowClosed: s.window,
    AlarmOn: s.alarm,
    OwnerInside: s.owner,
    Result: res.securityStatus,
    Reason: res.diagnosticNote,
  };
});

console.table(resultsTable);
