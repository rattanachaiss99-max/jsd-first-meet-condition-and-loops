// Exercise 04 — for loop
// ----------------------
// Implement sumTo(n): return the sum of all whole numbers from 1 up to and
// including n. For example sumTo(5) is 1 + 2 + 3 + 4 + 5 = 15.
// If n is less than 1, return 0.
//
// Use a classic for loop: for (let i = 1; i <= n; i++) { ... }

function sumTo(n) {
    // Accumulator starts at 0 so that n < 1 (loop never runs) naturally returns 0.
  let total = 0;
  // Start at 1, keep going while i <= n, step up by 1 each pass.
  for (let i = 1; i <= n; i++) {
    total += i; // add the current number onto the running total
  }
  return total;
}

// --- Tests (do not edit) ---
import { strictEqual } from "node:assert";

strictEqual(sumTo(5), 15);
strictEqual(sumTo(1), 1);
strictEqual(sumTo(10), 55);
strictEqual(sumTo(0), 0);
strictEqual(sumTo(-3), 0);

console.log("All tests passed ✅");
