import type { Lesson } from "../../lib/types";

export const threeDivisors: Lesson = {
  question: 1952,
  statement:
    "Given an integer `n`, return `true` if `n` has exactly three positive divisors, and `false` otherwise.",
  example: {
    input: "n = 4",
    output: "true",
    explanation:
      "4 has exactly three divisors: 1, 2 and 4. For n = 2 the answer is false - 2 has only the divisors 1 and 2.",
  },
  tags: ["Math", "Enumeration", "Number Theory"],
  approaches: [
    {
      id: "count-all",
      name: "Count every divisor",
      tagline: "Try every integer up to n and count the ones that divide it.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i from 1 to n:",
        "    if n % i == 0:",
        "        count += 1",
        "return count == 3",
      ],
      code: `def is_three(n):
    count = 0
    for i in range(1, n + 1):
        if n % i == 0:
            count += 1
    return count == 3`,
      steps: [
        {
          title: "Set up the counter",
          body:
            "A divisor of `n` is an integer that leaves remainder 0. The most literal plan: test every integer from 1 to `n` and keep a running count.\n\nFor `n = 4` there are only four candidates - the array shows them all, ready to be tested left to right.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "candidates i",
              values: [1, 2, 3, 4],
              caption: "every integer from 1 to n = 4",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Test i = 1",
          body:
            "`4 % 1` is the remainder of 4 divided by 1, which is 0 - so 1 divides 4.\n\nNothing is counted yet: first the modulo is computed, then we act on it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidates i",
              values: [1, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "n % i",
              left: "4",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → 1 divides 4",
            },
          ],
        },
        {
          title: "1 divides 4 → count = 1",
          body:
            "The remainder was 0, so the `if` body runs: `count += 1`. Cell 1 is marked as a found divisor.\n\n`count = 1` so far.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidates i",
              values: [1, 2, 3, 4],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "divisors", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Test i = 2",
          body:
            "Next candidate: `4 % 2 = 0`, so 2 is also a divisor of 4.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidates i",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "n % i",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → 2 divides 4",
            },
          ],
        },
        {
          title: "2 divides 4 → count = 2",
          body:
            "Increment again: `count = 2`, with divisors 1 and 2 collected so far.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidates i",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2" },
                { name: "divisors", value: "1, 2" },
              ],
            },
          ],
        },
        {
          title: "Test i = 3",
          body:
            "`4 % 3 = 1` - a non-zero remainder. 3 does not divide 4, so the counter stays at 2 and this cell is crossed out.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidates i",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "out" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "n % i",
              left: "4",
              op: "%",
              right: "3",
              result: "1",
            },
            {
              kind: "vars",
              items: [{ name: "count", value: "2" }],
            },
          ],
        },
        {
          title: "Test i = 4",
          body:
            "The last candidate is `n` itself, and every positive number divides itself: `4 % 4 = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidates i",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              label: "n % i",
              left: "4",
              op: "%",
              right: "4",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → 4 divides 4",
            },
          ],
        },
        {
          title: "4 divides 4 → count = 3",
          body:
            "`count = 3`. The loop is finished, so all divisors have been counted: 1, 2 and 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "divisors found",
              values: [1, 2, 4],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [{ name: "count", value: "3" }],
            },
          ],
        },
        {
          title: "Exactly three → true",
          body:
            "Compare the counter with 3: they match, so `is_three(4)` returns `true`.\n\nFor `n = 2` the same loop would count only 2 divisors and return `false`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "true",
              verdict: "match",
              verdictText: "exactly three divisors",
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "1, 2 and 4 divide 4",
            },
          ],
        },
      ],
    },
    {
      id: "sqrt-pairs",
      name: "Count divisor pairs",
      tagline: "Divisors come in pairs i and n/i - so only scan up to √n.",
      time: "O(√n)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "i = 1",
        "while i * i <= n and count <= 3:",
        "    if n % i == 0:",
        "        count += 1 if i * i == n else 2",
        "    i += 1",
        "return count == 3",
      ],
      code: `def is_three(n):
    count = 0
    i = 1
    while i * i <= n and count <= 3:
        if n % i == 0:
            count += 1 if i * i == n else 2
        i += 1
    return count == 3`,
      steps: [
        {
          title: "Only scan up to √n",
          body:
            "Every divisor `i` below √n has a partner `n / i` above it, so all pairs are discovered from the small side alone. For `n = 4`, `i` only needs to reach 2.\n\nStart with `count = 0` and `i = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "i to test",
              values: [1, 2],
              caption: "i·i ≤ 4 → i ≤ 2",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "count", value: "0" },
                { name: "i", value: "1" },
              ],
            },
          ],
        },
        {
          title: "1·1 ≤ 4 → enter loop",
          body:
            "The `while` condition has two parts: `i * i <= n` and `count <= 3`. Compute the first: `1·1 = 1`, and `1 ≤ 4`, so we enter the loop.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "×",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 ≤ 4 → enter",
            },
            {
              kind: "vars",
              items: [{ name: "i", value: "1" }],
            },
          ],
        },
        {
          title: "4 % 1 = 0 → divisor",
          body:
            "The remainder is 0, so `i = 1` divides `n` and the body runs.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "n % i",
              left: "4",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "1 divides 4",
            },
          ],
        },
        {
          title: "1·1 ≠ 4 → add 2",
          body:
            "Is `i` the exact square root? `1·1 = 1 ≠ 4`, so 1 and its partner 4 are two *different* divisors - add both at once with `count += 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "×",
              right: "1",
              result: "1",
              verdictText: "1 ≠ 4 → the pair is 1 and 4",
            },
            {
              kind: "vars",
              items: [{ name: "count", value: "2" }],
            },
          ],
        },
        {
          title: "Advance i to 2",
          body: "One iteration done - move to the next candidate.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "count", value: "2" },
              ],
            },
          ],
        },
        {
          title: "2·2 = 4 ≤ 4 → enter",
          body:
            "Compute the loop test again: `2·2 = 4`, and `4 ≤ 4` still holds (the root itself is allowed). `count = 2 ≤ 3`, so we continue.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "4 ≤ 4 → enter",
            },
          ],
        },
        {
          title: "4 % 2 = 0 → divisor",
          body: "`i = 2` divides 4 with remainder 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "n % i",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "2 divides 4",
            },
          ],
        },
        {
          title: "2·2 = 4 → count it once",
          body:
            "This time `i·i == n`: the partner of 2 is 2 itself, so add only 1 instead of 2. `count` becomes 3 - exactly three divisors found.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "i·i == n → the pair collapsed to one",
            },
            {
              kind: "vars",
              items: [{ name: "count", value: "3" }],
            },
          ],
        },
        {
          title: "Advance i to 3",
          body: "Move past the root.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [{ name: "i", value: "3" }],
            },
          ],
        },
        {
          title: "3·3 = 9 > 4 → stop",
          body:
            "The next square overshoots `n`, so no further divisor pairs exist and the loop exits.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "The other half of the condition",
            text: "`count <= 3` also stops the loop early: once more than three divisors are counted, the answer is already false.",
          },
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "×",
              right: "3",
              result: "9",
              verdict: "too-big",
              verdictText: "9 > 4 → exit",
            },
          ],
        },
        {
          title: "count == 3 → true",
          body:
            "The loop is over with `count = 3`, so `is_three(4)` returns `true`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "divisors found",
              values: [1, 2, 4],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "O(√n) time · O(1) space",
            },
          ],
        },
      ],
    },
    {
      id: "prime-square",
      name: "Perfect square of a prime",
      tagline: "Exactly three divisors forces n = p² with p prime - test the root, not n.",
      time: "O(n^(1/4))",
      space: "O(1)",
      pseudocode: [
        "root = isqrt(n)",
        "if root * root != n:",
        "    return false",
        "for d from 2 to isqrt(root):",
        "    if root % d == 0:",
        "        return false",
        "return root > 1",
      ],
      code: `from math import isqrt

def is_three(n):
    root = isqrt(n)
    if root * root != n:
        return False
    for d in range(2, isqrt(root) + 1):
        if root % d == 0:
            return False
    return root > 1`,
      steps: [
        {
          title: "Take the integer square root",
          body:
            "If `n` has exactly three divisors, they must be `1`, `p` and `p²` - the middle divisor is the square root and the last is `n` itself. So `n = p²`: the root has to be an integer.\n\nStart by computing `root = isqrt(4) = 2`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "root", value: "isqrt(4) = 2" },
              ],
            },
          ],
        },
        {
          title: "2·2 = 4 → perfect square",
          body:
            "Square the root back: `2·2 = 4`, exactly `n`. So `n` is a perfect square and we keep going.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "equals n = 4",
            },
          ],
        },
        {
          title: "Not unequal → no early exit",
          body:
            "The test is `root * root != n`: `4 != 4` is false, so the `return False` on line 6 is skipped.\n\nA non-square such as `n = 12` fails here immediately, because its divisors can never split into a triple `1, p, p²`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "root * root", value: "4" },
                { name: "!= n", value: "false", state: "muted" },
                { name: "decision", value: "continue" },
              ],
            },
          ],
        },
        {
          title: "Check the root is prime",
          body:
            "The remaining risk: `root` could be composite. Test divisors `d` from 2 up to `isqrt(root)`: `isqrt(2) = 1`, so `range(2, 2)` is empty - no `d` is tested and 2 survives as prime.",
          pseudoLine: 4,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "A perfect square alone is not enough",
            text: "n = 16 gives root = 4, and 4 % 2 == 0 would return false. Indeed 16 has five divisors: 1, 2, 4, 8, 16.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "isqrt(root)", value: "isqrt(2) = 1" },
                { name: "d range", value: "2..1 → empty" },
              ],
            },
          ],
        },
        {
          title: "Return root > 1 → true",
          body:
            "With no divisor found, `root = 2` is prime, and `2 > 1` is true. (The `> 1` guard rejects `n = 1`, whose root is 1.)",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "1",
              result: "true",
              verdict: "match",
              verdictText: "prime root → exactly 3 divisors",
            },
          ],
        },
        {
          title: "Cross-check: 1, 2, 4",
          body:
            "`4 = 2²` with 2 prime, so its divisors are exactly `1, 2, 4` - three of them. `is_three(4)` returns `true`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "divisors of 4",
              values: [1, 2, 4],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "n = p² with p prime · O(n^(1/4))",
            },
          ],
        },
      ],
    },
  ],
};
