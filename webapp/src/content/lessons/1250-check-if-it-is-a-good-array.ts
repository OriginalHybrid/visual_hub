import type { Lesson } from "../../lib/types";

export const checkIfItIsAGoodArray: Lesson = {
  question: 1250,
  statement:
    "Given an array `nums` of positive integers, decide whether it is **good**: pick any subset of its elements, multiply each picked element by any integer (positive, negative or zero), and add the results. The array is good when some choice gives a sum of exactly `1`.",
  example: {
    input: "nums = [12, 5, 7, 23]",
    output: "true",
    explanation:
      "gcd(12, 5, 7, 23) = 1, so Bézout's identity guarantees integer multipliers that combine the values into 1.",
  },
  tags: ["Array", "Math", "Number Theory"],
  approaches: [
    {
      id: "divisor-scan",
      name: "Divisor scan",
      tagline: "The most literal search: try every candidate divisor from min(nums) down to 1.",
      time: "O(n · max(nums))",
      space: "O(1)",
      pseudocode: [
        "g = min(nums)              # gcd can never exceed the smallest value",
        "while g > 1:",
        "    if every x % g == 0:",
        "        return False       # all elements share factor g",
        "    g -= 1",
        "return True                # only 1 divides everything",
      ],
      code: `def is_good_array(nums):
    g = min(nums)
    while g > 1:
        if all(x % g == 0 for x in nums):
            return False
        g -= 1
    return True`,
      steps: [
        {
          title: "Start at g = 5",
          body:
            "The gcd of all elements divides every element, so it can never exceed the smallest one. The literal search starts at `g = min(nums) = 5` and walks downward until some `g` divides everything.\n\nThat first hit is exactly the gcd - if it is 1, the array is good.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 5, 7, 23],
              states: { 1: "active" },
              pointers: [{ name: "min", index: 1 }],
              caption: "the smallest value bounds the gcd",
            },
            { kind: "vars", items: [{ name: "g", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Test 5 against 12",
          body:
            "Check the first element: is 12 divisible by 5? Compute `12 % 5` - the remainder is the whole answer to that question.\n\nNothing is decided yet; the remainder decides it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 5, 7, 23],
              states: { 0: "compare", 1: "active" },
            },
            { kind: "calc", left: "12", op: "mod", right: "5", result: "2" },
          ],
        },
        {
          title: "Remainder 2 → try g = 4",
          body:
            "`2 ≠ 0`, so 5 does not divide 12 and cannot be the gcd. Decrement the candidate: `g = 4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "g", value: "4", state: "active" },
                { name: "12 % 5", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Test g = 4",
          body:
            "Now check 4 against both elements: `12 % 4 = 0` passes, but `5 % 4 = 1` fails. One failing element is enough - 4 is rejected too.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 5, 7, 23],
              states: { 0: "found", 1: "compare" },
            },
            { kind: "calc", left: "12", op: "mod", right: "4", result: "0", verdict: "match", verdictText: "4 divides 12" },
            { kind: "calc", left: "5", op: "mod", right: "4", result: "1" },
          ],
        },
        {
          title: "4, 3 and 2 are hopeless",
          body:
            "The key observation: 5 is prime, so its only divisors above 1 are 5 itself. No candidate 4, 3 or 2 can divide every element. The loop still checks them literally: `5 % 3 = 2` and `5 % 2 = 1` - both fail.\n\nThat is the waste this approach pays for: it tests values that reasoning could already rule out.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "5", op: "mod", right: "3", result: "2" },
            { kind: "calc", left: "5", op: "mod", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "g", value: "1", state: "active" }] },
          ],
        },
        {
          title: "g = 1 → return True",
          body:
            "The loop ends when `g` reaches 1. No candidate above 1 divided every element, so the gcd is exactly 1 - by Bézout the array is good.\n\nHad some `g > 1` divided everything, the function would have returned `False` right there.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 5, 7, 23],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "answer", label: "return", value: "true", sub: "gcd = 1 → good array" },
          ],
        },
      ],
    },
    {
      id: "common-prime-factor",
      name: "Common prime factor",
      tagline: "gcd > 1 exactly when some prime divides every element - and any such prime divides nums[0].",
      time: "O(n · √max(nums))",
      space: "O(1)",
      pseudocode: [
        "x = nums[0]                 # any common prime divides x",
        "p = 2",
        "while p * p <= x:",
        "    if x % p == 0:",
        "        if every v % p == 0: return False",
        "        while x % p == 0: x //= p",
        "    p += 1",
        "if x > 1 and every v % x == 0: return False",
        "return True",
      ],
      code: `def is_good_array(nums):
    x = nums[0]
    p = 2
    while p * p <= x:
        if x % p == 0:
            if all(v % p == 0 for v in nums):
                return False
            while x % p == 0:
                x //= p
        p += 1
    if x > 1 and all(v % x == 0 for v in nums):
        return False
    return True`,
      steps: [
        {
          title: "Factor nums[0] instead",
          body:
            "A gcd larger than 1 means some prime divides **every** element. Such a prime must also divide `nums[0]`, so it is enough to factor `x = nums[0] = 12` by trial division.\n\nStart the divisor at `p = 2`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 5, 7, 23],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "12", state: "active" },
                { name: "p", value: "2" },
              ],
            },
          ],
        },
        {
          title: "12 % 2 = 0 → 2 is a factor",
          body: "`p = 2` divides `x = 12`, so 2 is a prime factor of the first element. That makes it a candidate for a common prime.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "12", op: "mod", right: "2", result: "0", verdict: "match", verdictText: "2 divides 12" },
            {
              kind: "array",
              label: "nums",
              values: [12, 5, 7, 23],
              states: { 0: "compare" },
            },
          ],
        },
        {
          title: "Does 2 divide everything? 5 % 2 = 1",
          body:
            "Check the other elements against 2: `5 % 2 = 1`. Since 5 is odd, 2 is **not** a common prime factor - the `all(...)` check fails.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "5", op: "mod", right: "2", result: "1" },
            {
              kind: "array",
              label: "nums",
              values: [12, 5, 7, 23],
              states: { 0: "muted", 1: "compare" },
            },
          ],
        },
        {
          title: "Strip the 2s out of x",
          body:
            "12 still hides more 2s, and they cannot teach us anything new. Divide them out: `12 ÷ 2 = 6`, then `6 ÷ 2 = 3`.\n\nNow `x = 3` is odd.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "12", op: "÷", right: "2", result: "6" },
            { kind: "calc", left: "6", op: "÷", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "x", value: "3", state: "new" }] },
          ],
        },
        {
          title: "p = 3: 3 × 3 = 9 > 3 → stop",
          body:
            "`p` increments to 3. The loop keeps going only while `p * p <= x`, so compute `3 × 3 = 9` and compare it with `x = 3`.\n\n9 is bigger, so no further trial division is needed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "3", result: "9", verdict: "too-big", verdictText: "9 > x = 3" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "p", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Leftover 3: 5 % 3 = 2 → not common",
          body:
            "After the loop, `x = 3 > 1` is itself prime and must be checked too: `12 % 3 = 0`, but `5 % 3 = 2`.\n\nSo 3 is not common either, and no prime divides every element.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "5", op: "mod", right: "3", result: "2" },
            {
              kind: "array",
              label: "nums",
              values: [12, 5, 7, 23],
              states: { 0: "muted", 1: "compare" },
            },
          ],
        },
        {
          title: "No common prime → True",
          body:
            "Every prime factor of `nums[0]` was ruled out, so no prime divides all elements - the gcd is 1 and the array is good.\n\nCost: only O(√max · n) work, because trial division stops at the square root.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 5, 7, 23],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "answer", label: "return", value: "true", sub: "no prime divides all elements" },
          ],
        },
      ],
    },
    {
      id: "euclidean-fold",
      name: "Euclidean gcd fold",
      tagline: "Fold the array into one running gcd with Euclid's algorithm, and stop the moment it hits 1.",
      time: "O(n log max(nums))",
      space: "O(1)",
      pseudocode: [
        "g = 0                      # gcd(0, x) = x",
        "for x in nums:",
        "    a, b = g, x",
        "    while b:",
        "        a, b = b, a % b    # Euclid step",
        "    g = a",
        "    if g == 1:",
        "        return True        # Bézout: 1 is reachable",
        "return g == 1",
      ],
      code: `def is_good_array(nums):
    g = 0
    for x in nums:
        a, b = g, x
        while b:
            a, b = b, a % b
        g = a
        if g == 1:
            return True
    return g == 1`,
      steps: [
        {
          title: "g = 0 is the neutral start",
          body:
            "Euclid's algorithm reduces a pair `(a, b)` to `(b, a % b)` until `b` is 0; the leftover `a` is the gcd.\n\nThe fold starts at `g = 0`, because `gcd(0, x) = x` - the first element simply loads itself.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 5, 7, 23],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "vars", items: [{ name: "g", value: "0", state: "active" }] },
          ],
        },
        {
          title: "First fold: 0 mod 12 = 0",
          body:
            "Pair `(a, b) = (0, 12)`. Since `b = 12 ≠ 0`, replace it with `(12, 0 mod 12) = (12, 0)`.\n\nNow `b = 0`, so the gcd is `a = 12` and `g` becomes 12.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "0", op: "mod", right: "12", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "12" },
                { name: "b", value: "0" },
                { name: "g", value: "12", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Fold in 5: 12 mod 5 = 2",
          body:
            "Next element is 5, so the pair is `(12, 5)`. Compute `12 % 5` - the pair becomes `(5, 2)`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 5, 7, 23],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "12", op: "mod", right: "5", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "5" },
                { name: "b", value: "2" },
              ],
            },
          ],
        },
        {
          title: "5 mod 2 = 1",
          body: "`b = 2 ≠ 0`, so keep going: the pair `(5, 2)` becomes `(2, 5 % 2) = (2, 1)`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "5", op: "mod", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "1" },
              ],
            },
          ],
        },
        {
          title: "2 mod 1 = 0 → b is 0",
          body:
            "One more step: `(2, 1)` becomes `(1, 2 % 1) = (1, 0)`. Now `b = 0`, so the gcd is `a = 1` and `g` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "mod", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "0" },
                { name: "g", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "g = 1 → return True",
          body:
            "The moment the running gcd reaches 1, the check `g == 1` fires and we return `True` - the remaining elements cannot undo it.\n\nWhy does gcd = 1 mean good? Bézout's identity: the integers you can build from `nums` are exactly the multiples of their gcd, so 1 is reachable exactly when the gcd is 1.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why the array is good",
            text: "If gcd(nums) = 1 there are integers m₁ … mₖ with m₁·nums[0] + … + mₖ·nums[k-1] = 1. Negative multipliers are allowed, so a signed subset sum can hit exactly 1.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [12, 5, 7, 23],
              states: { 0: "visited", 1: "found", 2: "muted", 3: "muted" },
              caption: "only the first two elements were needed",
            },
            { kind: "answer", label: "return", value: "true", sub: "gcd(12, 5) = 1" },
          ],
        },
      ],
    },
  ],
};
