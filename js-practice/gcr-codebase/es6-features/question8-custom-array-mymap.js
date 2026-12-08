/**
 * ============================================================================
 * JavaScript Assignment 5 - Q8: Custom Array Prototype Method (myMap)
 * ============================================================================
 * Requirements:
 * 1. Add a custom prototype method `myMap()` to Array.prototype behaving like
 *    the built-in Array.prototype.map().
 * 2. Example:
 *    [1, 2, 3].myMap(num => num * 2); // [2, 4, 6]
 * ============================================================================
 */

// Define myMap on Array.prototype (non-enumerable via Object.defineProperty is cleanest)
if (!Array.prototype.myMap) {
  Object.defineProperty(Array.prototype, "myMap", {
    value: function (callback, thisArg) {
      if (typeof callback !== "function") {
        throw new TypeError(`${callback} is not a function`);
      }

      const mappedArray = new Array(this.length);
      for (let i = 0; i < this.length; i++) {
        // Preserve sparse array semantics just like native Array.prototype.map
        if (i in this) {
          mappedArray[i] = callback.call(thisArg, this[i], i, this);
        }
      }
      return mappedArray;
    },
    writable: true,
    configurable: true,
    enumerable: false,
  });
}

console.log("=== Assignment 5 - Q8: Custom Array.prototype.myMap ===");

const nums = [1, 2, 3];
const doubled = nums.myMap((num) => num * 2);
console.log("[1, 2, 3].myMap(num => num * 2) ->", doubled);

const withIndex = ["a", "b", "c"].myMap((char, idx) => `${idx}:${char.toUpperCase()}`);
console.log("With index callback ->", withIndex);
