import type { Lesson } from "../../lib/types";

export const countGoodNumbers: Lesson = {
  question: 1922,
  statement:
    "A digit string of length `n` is good if every digit at an even index is even and every digit at an odd index is prime. Return the number of good digit strings of length `n`, modulo `10^9 + 7`. Leading zeros are allowed, since the string is built digit by digit.",
  example: {
    input: "n = 1",
    output: "5",
    explanation: "Only index 0 exists and it must hold an even digit: 0, 2, 4, 6 or 8.",
  },
  tags: ["Math", "Recursion"],
  approaches: [
    {
      id: "multiply-per-position",
      name: "Multiply position by position",
      tagline: "Walk the indices and multiply 5 for even ones, 4 for odd ones.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "MOD = 10**9 + 7",
        "result = 1",
        "for i in range(n):",
        "    if i % 2 == 0:",
        "        result = result * 5 % MOD",
        "    else:",
        "        result = result * 4 % MOD",
        "return result",
      ],
      code: `def count_good_numbers(n):
    MOD = 10**9 + 7
    result = 1
    for i in range(n):
        if i % 2 == 0:
            result = result * 5 % MOD
        else:
            result = result * 4 % MOD
    return result`,
      steps: [
        {
          title: "One factor per position",
          body:
            "Even indices accept 5 digits (0, 2, 4, 6, 8); odd indices accept 4 (2, 3, 5, 7). Since positions are independent, the answer is a product of 5s and 4s.\n\nFor the canonical `n = 1` there is a single even slot, so the answer is just 5. We trace `n = 4` to watch the alternation: 5 · 4 · 5 · 4.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "choices at index",
              values: [5, 4, 5, 4],
              indexLabels: [0, 1, 2, 3],
              caption: "even index → 5 · odd index → 4",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "result", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 0 % 2 = 0",
          body:
            "Before picking a branch, compute the parity: `0 % 2 = 0`, so index 0 is even and the `if` branch applies.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "choices at index",
              values: [5, 4, 5, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "0", op: "%", right: "2", result: "0" },
          ],
        },
        {
          title: "Even → result = 1 × 5",
          body: "Five even digits fit at index 0, so multiply: `result = 1 × 5 = 5`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "choices at index",
              values: [5, 4, 5, 4],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "1", op: "×", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "result", value: "5", state: "found" }] },
          ],
        },
        {
          title: "i = 1: odd → 5 × 4 = 20",
          body:
            "`1 % 2 = 1` → the `else` branch. Four prime digits fit here, so `result = 5 × 4 = 20`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "choices at index",
              values: [5, 4, 5, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: "%", right: "2", result: "1" },
            { kind: "calc", left: "5", op: "×", right: "4", result: "20" },
            { kind: "vars", items: [{ name: "result", value: "20", state: "found" }] },
          ],
        },
        {
          title: "i = 2: even → 20 × 5 = 100",
          body: "`2 % 2 = 0` → multiply by 5 again: `result = 20 × 5 = 100`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "choices at index",
              values: [5, 4, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2", op: "%", right: "2", result: "0" },
            { kind: "calc", left: "20", op: "×", right: "5", result: "100" },
            { kind: "vars", items: [{ name: "result", value: "100", state: "found" }] },
          ],
        },
        {
          title: "i = 3: odd → 100 × 4 = 400",
          body:
            "`3 % 2 = 1` → multiply by 4: `result = 100 × 4 = 400`. The loop is done.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "choices at index",
              values: [5, 4, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "3", op: "%", right: "2", result: "1" },
            { kind: "calc", left: "100", op: "×", right: "4", result: "400" },
            { kind: "vars", items: [{ name: "result", value: "400", state: "found" }] },
          ],
        },
        {
          title: "Return 400",
          body:
            "`return result` gives 400 = 5² · 4².\n\nThis loop does one multiplication per position - for `n = 50` that is 50 of them. The next approaches get the same answer in a handful of squarings.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "400", sub: "5² · 4² for n = 4" }],
        },
      ],
    },
    {
      id: "binary-exponentiation",
      name: "Binary exponentiation",
      tagline: "Compute 5^even and 4^odd by squaring, using the binary digits of the exponent.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "def powmod(a, b):",
        "    result = 1",
        "    while b > 0:",
        "        if b % 2 == 1:",
        "            result = result * a % MOD",
        "        a = a * a % MOD",
        "        b = b // 2",
        "    return result",
        "even = (n + 1) // 2",
        "odd = n // 2",
        "return powmod(5, even) * powmod(4, odd) % MOD",
      ],
      code: `def count_good_numbers(n):
    MOD = 10**9 + 7
    def powmod(a, b):
        result = 1
        while b:
            if b & 1:
                result = result * a % MOD
            a = a * a % MOD
            b >>= 1
        return result
    even = (n + 1) // 2
    odd = n // 2
    return powmod(5, even) * powmod(4, odd) % MOD`,
      steps: [
        {
          title: "Split the n positions",
          body:
            "For `n = 4`: indices 0, 2 are even (5 choices each) and 1, 3 are odd (4 choices each), so the answer is `5² · 4²`.\n\nIn general there are `(n + 1) // 2` even indices and `n // 2` odd ones - exactly the exponents we need.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "choices at index",
              values: [5, 4, 5, 4],
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "vars",
              items: [
                { name: "even", value: "2" },
                { name: "odd", value: "2" },
                { name: "answer", value: "5² · 4²", state: "active" },
              ],
            },
          ],
        },
        {
          title: "powmod(5, 2): a = 5, b = 2",
          body:
            "Binary exponentiation keeps `result = 1` and looks at the bits of `b` from the bottom. Each bit says whether the current power `a` belongs in the product; after every bit, `a` is squared and `b` is halved.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "5" },
                { name: "b", value: "2 (10₂)" },
                { name: "result", value: "1" },
              ],
            },
          ],
        },
        {
          title: "b = 2: bit 0 → skip result",
          body:
            "`2 % 2 = 0`, so the `if` is skipped - this bit contributes nothing to `result`. Then square and halve: `a = 5² = 25`, `b = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "%", right: "2", result: "0" },
            { kind: "calc", left: "5", op: "×", right: "5", result: "25" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "25", state: "new" },
                { name: "b", value: "1" },
                { name: "result", value: "1" },
              ],
            },
          ],
        },
        {
          title: "b = 1: bit 1 → result = 25",
          body:
            "`1 % 2 = 1`, so fold the current power in: `result = 1 × 25 = 25`. Square once more (`a = 625`) and halve (`b = 0`).",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "25", result: "25" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "625" },
                { name: "b", value: "0" },
                { name: "result", value: "25", state: "found" },
              ],
            },
          ],
        },
        {
          title: "b = 0 → 5² = 25",
          body:
            "The loop stops and the helper returns 25. Two squarings replaced two multiplications by 5 - for huge exponents the saving is enormous.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [{ kind: "vars", items: [{ name: "5²", value: "25", state: "found" }] }],
        },
        {
          title: "powmod(4, 2): b = 2 → a = 16",
          body:
            "Same procedure with base 4: bit 0 is skipped, then `a = 4² = 16` and `b = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "4", op: "×", right: "4", result: "16" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "16", state: "new" },
                { name: "b", value: "1" },
                { name: "result", value: "1" },
              ],
            },
          ],
        },
        {
          title: "b = 1 → 4² = 16",
          body:
            "`1 % 2 = 1` → `result = 1 × 16 = 16`; `b` becomes 0 and the helper returns 16.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "16", result: "16" },
            { kind: "vars", items: [{ name: "4²", value: "16", state: "found" }] },
          ],
        },
        {
          title: "25 × 16 = 400",
          body: "Combine the two halves: `25 × 16 = 400`, already below the modulus.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "25", op: "×", right: "16", result: "400" },
            { kind: "answer", label: "return", value: "400", sub: "O(log n) squarings instead of n multiplications" },
          ],
        },
      ],
    },
    {
      id: "builtin-pow",
      name: "Python's pow with a modulus",
      tagline: "The standard library already implements modular exponentiation.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "MOD = 10**9 + 7",
        "even = (n + 1) // 2",
        "odd = n // 2",
        "return pow(5, even, MOD) * pow(4, odd, MOD) % MOD",
      ],
      code: `def count_good_numbers(n):
    MOD = 10**9 + 7
    even = (n + 1) // 2
    odd = n // 2
    return pow(5, even, MOD) * pow(4, odd, MOD) % MOD`,
      steps: [
        {
          title: "n = 50: alternate the choices",
          body:
            "Positions 0, 1, 2, 3, ... alternate 5, 4, 5, 4. With `n = 50` that is 25 full pairs - 25 even slots and 25 odd slots.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "choices at index",
              values: [5, 4, 5, 4, 5, 4, 5, 4],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              caption: "the pattern repeats every two positions",
            },
            { kind: "vars", items: [{ name: "n", value: "50" }] },
          ],
        },
        {
          title: "Exponent of 5: (50 + 1) // 2",
          body: "There are `(n + 1) // 2` even indices: `(50 + 1) // 2 = 25`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "(50 + 1)", op: "//", right: "2", result: "25" },
            { kind: "vars", items: [{ name: "even", value: "25", state: "found" }] },
          ],
        },
        {
          title: "Exponent of 4: 50 // 2",
          body: "And `n // 2` odd indices: `50 // 2 = 25`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "50", op: "//", right: "2", result: "25" },
            { kind: "vars", items: [{ name: "odd", value: "25", state: "found" }] },
          ],
        },
        {
          title: "pow(5, 25, MOD)",
          body:
            "The three-argument `pow` does modular exponentiation in `O(log n)` - the same squaring trick as before, implemented in C. `25 = 16 + 8 + 1` in binary, so it only needs five squarings.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [{ name: "pow(5, 25, MOD)", value: "790790578", state: "found" }],
            },
          ],
        },
        {
          title: "pow(4, 25, MOD)",
          body: "Same for the odd positions: `4^25 mod (10⁹ + 7) = 898961331`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [{ name: "pow(4, 25, MOD)", value: "898961331", state: "found" }],
            },
          ],
        },
        {
          title: "Multiply and reduce",
          body:
            "The exact product is `710890150541139318`; reducing it modulo `10⁹ + 7` gives the official answer for `n = 50`: 564908303.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "790790578",
              op: "×",
              right: "898961331",
              result: "710890150541139318",
            },
            { kind: "vars", items: [{ name: "mod 10⁹ + 7", value: "564908303", state: "found" }] },
          ],
        },
        {
          title: "Return 564908303",
          body:
            "One line of real code, logarithmic work. The catch: an interviewer may want the squaring loop written out - that is the previous approach.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [{ kind: "answer", label: "return", value: "564908303", sub: "n = 50 · pow handles the squaring" }],
        },
      ],
    },
  ],
};
