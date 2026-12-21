import type { Lesson } from "../../lib/types";

export const uglyNumber: Lesson = {
  question: 263,
  statement:
    "An ugly number is a positive integer whose prime factors are limited to `2`, `3`, and `5`. Given an integer `n`, return `true` if `n` is an ugly number, `false` otherwise. By convention `1` is ugly, and `0` or any negative number is not.",
  example: {
    input: "n = 6",
    output: "true",
    explanation: "6 = 2 × 3 - both prime factors are allowed. 14 = 2 × 7 is not ugly because of the 7.",
  },
  tags: ["Math"],
  approaches: [
    {
      id: "every-divisor",
      name: "Divide by every integer",
      tagline: "The literal definition: peel off every divisor from 2 upward, and reject as soon as a peeled factor is not 2, 3 or 5.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if n <= 0: return False",
        "d = 2",
        "while d <= n:",
        "    while n % d == 0:",
        "        if d not in (2, 3, 5): return False",
        "        n //= d",
        "    d += 1",
        "return True",
      ],
      code: `def is_ugly(n):
    if n <= 0:
        return False
    d = 2
    while d <= n:
        while n % d == 0:
            if d not in (2, 3, 5):
                return False
            n //= d
        d += 1
    return True`,
      steps: [
        {
          title: "6 > 0 → pass the guard",
          body:
            "Ugly numbers are positive, so 0 and negatives return `False` immediately. For 6 we then start testing divisors at `d = 2`.\n\nFor every `d` that divides `n`, we strip it out - but only if `d` is one of the allowed primes.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "d", value: "2" },
                { name: "n ≤ 0?", value: "no", state: "muted" },
              ],
            },
            { kind: "array", label: "allowed primes", values: [2, 3, 5], states: { 0: "active", 1: "muted", 2: "muted" } },
          ],
        },
        {
          title: "6 % 2 = 0 → d divides n",
          body:
            "First compute the remainder: `6 mod 2 = 0`. Only because it is 0 do we enter the inner loop and strip this factor.\n\nIf the remainder were not 0, `d` would simply move on to 3.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "n % d",
              left: "6",
              op: "mod",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "divides evenly → strip it",
            },
            { kind: "vars", items: [{ name: "n", value: "6" }, { name: "d", value: "2" }] },
          ],
        },
        {
          title: "2 is allowed → 6 // 2 = 3",
          body:
            "`d = 2` is in `(2, 3, 5)`, so no early exit - divide it out: `6 // 2 = 3`.\n\nThe `while` repeats: next it checks `3 % 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "n // d",
              left: "6",
              op: "//",
              right: "2",
              result: "3",
            },
            { kind: "hash", label: "factors removed", entries: [{ key: "2", value: "× 1", state: "new" }] },
            { kind: "vars", items: [{ name: "n", value: "3", state: "active" }] },
          ],
        },
        {
          title: "3 % 2 = 1 → move to d = 3",
          body:
            "Compute `3 mod 2 = 1`. Not divisible, so the inner loop ends and `d` increments to 3.\n\nThe outer condition is `3 <= 3`, still true, so we test the new divisor.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "n % d",
              left: "3",
              op: "mod",
              right: "2",
              result: "1",
              verdictText: "remainder 1 → no more 2s",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "d", value: "3", state: "active" }] },
          ],
        },
        {
          title: "3 % 3 = 0 → d divides n",
          body:
            "Now `3 mod 3 = 0`, so 3 is a factor of what is left. The inner loop runs again.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "n % d",
              left: "3",
              op: "mod",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "divides evenly",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "d", value: "3" }] },
          ],
        },
        {
          title: "3 is allowed → 3 // 3 = 1",
          body:
            "3 is allowed, so divide: `3 // 3 = 1`. The number has been fully factored - only 2s and 3s were removed.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "n // d",
              left: "3",
              op: "//",
              right: "3",
              result: "1",
            },
            {
              kind: "hash",
              label: "factors removed",
              entries: [
                { key: "2", value: "× 1" },
                { key: "3", value: "× 1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "1", state: "found" }] },
          ],
        },
        {
          title: "1 % 3 = 1, and 4 > 1 → loop ends",
          body:
            "`1 mod 3 = 1`, so the inner loop stops; `d` becomes 4. The outer check `4 <= 1` is false, so the whole loop ends with `n = 1`.\n\nNothing is left to divide.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "n % d",
              left: "1",
              op: "mod",
              right: "3",
              result: "1",
              verdictText: "not divisible",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1" },
                { name: "d", value: "4" },
                { name: "d <= n?", value: "no → exit", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "n == 1 → true",
          body:
            "Every factor that was stripped was 2 or 3, and nothing is left except 1, so 6 is ugly: `true`.\n\nWith 14 the same loop reaches `d = 7`: `14 % 7 = 0` but 7 is not allowed → `False`. That is why this version is slow - it tries every integer up to the remaining value.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "==", right: "1", result: "true", verdict: "match", verdictText: "nothing left over" },
            { kind: "answer", label: "return", value: "true", sub: "6 = 2 × 3" },
          ],
        },
      ],
    },
    {
      id: "prime-factorization",
      name: "Full prime factorization",
      tagline: "Factor n completely, stopping at √n, then check that every prime found is 2, 3 or 5.",
      time: "O(√n)",
      space: "O(log n)",
      pseudocode: [
        "if n <= 0: return False",
        "factors = []",
        "d = 2",
        "while d * d <= n:",
        "    while n % d == 0:",
        "        factors.append(d); n //= d",
        "    d += 1",
        "if n > 1: factors.append(n)",
        "return all(f in (2, 3, 5) for f in factors)",
      ],
      code: `def is_ugly(n):
    if n <= 0:
        return False
    factors = []
    d = 2
    while d * d <= n:
        while n % d == 0:
            factors.append(d)
            n //= d
        d += 1
    if n > 1:
        factors.append(n)
    return all(f in (2, 3, 5) for f in factors)`,
      steps: [
        {
          title: "d = 2: 2 × 2 = 4 ≤ 14",
          body:
            "This time we trace `n = 14`. The outer loop only tries divisors up to `√n`: once `d * d > n`, the rest of `n` must be prime.\n\nCompute `2 × 2 = 4`. Since `4 <= 14`, 2 is worth trying.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "d × d",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "too-small",
              verdictText: "4 ≤ 14 → keep scanning",
            },
            { kind: "vars", items: [{ name: "n", value: "14" }, { name: "d", value: "2" }] },
          ],
        },
        {
          title: "14 % 2 = 0 → divide",
          body: "The remainder is 0, so 2 is a factor of 14. Enter the inner loop.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "n % d",
              left: "14",
              op: "mod",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "2 divides 14",
            },
          ],
        },
        {
          title: "Record 2, shrink to 7",
          body:
            "Append 2 to `factors` and divide: `14 // 2 = 7`. The inner loop re-checks `7 % 2`, which is 1, so it ends after this.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "n // d", left: "14", op: "//", right: "2", result: "7" },
            { kind: "hash", label: "factors", entries: [{ key: "2", value: "× 1", state: "new" }] },
            { kind: "vars", items: [{ name: "n", value: "7", state: "active" }] },
          ],
        },
        {
          title: "7 % 2 = 1 → try d = 3",
          body:
            "The inner loop ends because `7 mod 2 = 1`, so `d` increments to 3.\n\nNothing was appended for this failed division.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "n % d",
              left: "7",
              op: "mod",
              right: "2",
              result: "1",
              verdictText: "no more 2s",
            },
            { kind: "vars", items: [{ name: "n", value: "7" }, { name: "d", value: "3", state: "active" }] },
          ],
        },
        {
          title: "3 × 3 = 9 > 7 → stop",
          body:
            "Compute `3 × 3 = 9` and compare with 7: `9 > 7`, so no divisor d ≥ 3 can divide what is left. The outer loop exits.\n\nWhatever remains (7) is guaranteed to be prime.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "d × d",
              left: "3",
              op: "×",
              right: "3",
              result: "9",
              verdict: "too-big",
              verdictText: "9 > 7 → exit the loop",
            },
            { kind: "vars", items: [{ name: "n", value: "7" }] },
          ],
        },
        {
          title: "Leftover 7 > 1 → append it",
          body:
            "After the loop, `n = 7` is still greater than 1, so it is a prime factor too: append it.\n\n`factors` is now `[2, 7]` - the complete factorization `14 = 2 × 7`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "factors",
              entries: [
                { key: "2", value: "× 1" },
                { key: "7", value: "× 1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "7 > 1?", value: "yes → append", state: "found" }] },
          ],
        },
        {
          title: "2 allowed, 7 not → false",
          body:
            "Check each factor against `(2, 3, 5)`: 2 passes, 7 fails, so `all(...)` is `False` - 14 is not ugly.\n\nFor `n = 6` the factors would be `[2, 3]`, both allowed, giving `true`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "factors", values: [2, 7], states: { 0: "found", 1: "out" }, caption: "7 ∉ (2, 3, 5)" },
            { kind: "answer", label: "return", value: "false", sub: "14 = 2 × 7" },
          ],
        },
      ],
    },
    {
      id: "divide-out-235",
      name: "Divide out 2, 3, 5",
      tagline: "Only three primes can ever be factors. Strip all 2s, all 3s and all 5s - an ugly number collapses to exactly 1.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "if n <= 0: return False",
        "for p in (2, 3, 5):",
        "    while n % p == 0:",
        "        n //= p",
        "return n == 1",
      ],
      code: `def is_ugly(n):
    if n <= 0:
        return False
    for p in (2, 3, 5):
        while n % p == 0:
            n //= p
    return n == 1`,
      steps: [
        {
          title: "6 > 0 → first p = 2",
          body:
            "The guard rejects 0 and negatives. Then the loop takes the only possible prime factors in order, starting with `p = 2`.\n\nFor each prime we strip it as often as it divides `n`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "p", value: "2", state: "active" },
              ],
            },
            { kind: "array", label: "primes to try", values: [2, 3, 5], states: { 0: "active", 1: "muted", 2: "muted" } },
          ],
        },
        {
          title: "6 % 2 = 0 → divide",
          body:
            "Compute the remainder first: `6 mod 2 = 0`. Zero means 2 is a factor, so the loop body runs.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "n % p",
              left: "6",
              op: "mod",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "divisible",
            },
          ],
        },
        {
          title: "6 // 2 = 3",
          body: "Divide it out: 6 becomes 3. The while condition is checked again with the smaller value.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "n // p", left: "6", op: "//", right: "2", result: "3" },
            { kind: "hash", label: "factors removed", entries: [{ key: "2", value: "× 1", state: "new" }] },
            { kind: "vars", items: [{ name: "n", value: "3", state: "active" }] },
          ],
        },
        {
          title: "3 % 2 = 1 → next p = 3",
          body:
            "`3 mod 2 = 1`, so the inner loop ends. The `for` loop moves to `p = 3` with `n = 3` untouched.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "n % p",
              left: "3",
              op: "mod",
              right: "2",
              result: "1",
              verdictText: "no more 2s",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "p", value: "3", state: "active" }] },
          ],
        },
        {
          title: "3 % 3 = 0 → divide",
          body: "Now the remainder is 0: 3 divides 3. Enter the loop body once more.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "n % p",
              left: "3",
              op: "mod",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "divisible",
            },
          ],
        },
        {
          title: "3 // 3 = 1",
          body:
            "Divide: `n = 1`. The while check `1 % 3` is 1, so this prime is finished; p = 5 will also find nothing.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "n // p", left: "3", op: "//", right: "3", result: "1" },
            {
              kind: "hash",
              label: "factors removed",
              entries: [
                { key: "2", value: "× 1" },
                { key: "3", value: "× 1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "1", state: "found" }] },
          ],
        },
        {
          title: "1 % 3 = 1, 1 % 5 = 1 → done",
          body:
            "For `p = 3` and then `p = 5`, the remainder of 1 is 1 - neither divides. All three primes are exhausted and `n` is still 1.\n\nNothing but 2s and 3s was ever removed.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "n % 3", left: "1", op: "mod", right: "3", result: "1", verdictText: "not divisible" },
            { kind: "calc", label: "n % 5", left: "1", op: "mod", right: "5", result: "1", verdictText: "not divisible" },
          ],
        },
        {
          title: "n == 1 → true",
          body:
            "`n == 1` means every prime factor was one of 2, 3, 5 - so 6 is ugly: `true`.\n\nFor 14: 2 is stripped once (`14 → 7`), then `7 % 3 = 1` and `7 % 5 = 2` leave `n = 7 ≠ 1` → `false`. Each division shrinks n, so the work is O(log n).",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "==", right: "1", result: "true", verdict: "match", verdictText: "all factors were 2, 3 or 5" },
            { kind: "answer", label: "return", value: "true", sub: "6 = 2 × 3 · O(log n) time" },
          ],
        },
      ],
    },
  ],
};
