import type { Lesson } from "../../lib/types";

export const powerOfFour: Lesson = {
  question: 342,
  statement:
    "Given an integer `n`, return `true` if it is a power of four, otherwise `false`. A power of four is `4^k` for some integer `k >= 0` - 1, 4, 16, 64, ... - and `n` may be zero or negative.",
  example: {
    input: "n = 16",
    output: "true",
    explanation: "16 = 4². For comparison 5 is not a power of four.",
  },
  tags: ["Math", "Bit Manipulation", "Recursion"],
  approaches: [
    {
      id: "divide-by-four",
      name: "Divide by 4",
      tagline:
        "A power of four is nothing but factors of 4 - strip them until n stops dividing, then see what is left.",
      time: "O(log₄ n)",
      space: "O(1)",
      pseudocode: [
        "if n <= 0: return False",
        "while n % 4 == 0:",
        "    n = n // 4",
        "return n == 1",
      ],
      code: `def is_power_of_four(n):
    if n <= 0:
        return False
    while n % 4 == 0:
        n //= 4
    return n == 1`,
      steps: [
        {
          title: "Start with n = 16",
          body:
            "Powers of four are positive, so `0` and every negative number are rejected up front: `16 <= 0` is False and the guard lets 16 through.\n\nIn binary 16 is `10000` - a single 1 followed by four zeros. Keep that shape in mind; the last two approaches use it directly.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "16 in binary",
              chars: true,
              values: ["1", "0", "0", "0", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "16" },
                { name: "n <= 0", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "16 % 4 = 0 → enter the loop",
          body:
            "First compute the loop condition: `16 % 4 = 0`, so 4 divides 16 and the body runs.\n\nOnly the lowest two bits decide divisibility by 4 - here they are `00`, highlighted under the number.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "16",
              op: "%",
              right: "4",
              result: "0",
              verdictText: "remainder 0 → enter the loop",
            },
            {
              kind: "array",
              label: "16 in binary",
              chars: true,
              values: ["1", "0", "0", "0", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 3: "active", 4: "active" },
              caption: "the lowest two bits are 00 → divisible by 4",
            },
          ],
        },
        {
          title: "16 // 4 = 4",
          body:
            "Divide away one factor of 4: `16 // 4 = 4`. In binary the two trailing zeros disappear - `10000` becomes `100`.\n\nOne factor removed; the loop checks the new n.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "16", op: "//", right: "4", result: "4" },
            {
              kind: "array",
              label: "4 in binary",
              chars: true,
              values: ["1", "0", "0"],
              indexLabels: [2, 1, 0],
            },
            { kind: "vars", items: [{ name: "n", value: "4", state: "active" }] },
          ],
        },
        {
          title: "4 % 4 = 0 → still divisible",
          body: "`4 % 4 = 0`, so 4 is still a factor and the body runs again.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "%",
              right: "4",
              result: "0",
              verdictText: "remainder 0 → enter the loop",
            },
            {
              kind: "array",
              label: "4 in binary",
              chars: true,
              values: ["1", "0", "0"],
              indexLabels: [2, 1, 0],
              states: { 1: "active", 2: "active" },
            },
          ],
        },
        {
          title: "4 // 4 = 1",
          body: "`4 // 4 = 1` - every factor is gone and n is exactly 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "4", op: "//", right: "4", result: "1" },
            {
              kind: "array",
              label: "1 in binary",
              chars: true,
              values: ["1"],
              indexLabels: [0],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "n", value: "1", state: "active" }] },
          ],
        },
        {
          title: "1 % 4 = 1 → loop stops",
          body:
            "Now `1 % 4 = 1`: 4 does not divide 1, so the while condition fails and nothing more is divided.\n\nA real power of four always lands exactly on 1. Anything else lands elsewhere - 5 stops immediately, 8 stops at 2.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "%",
              right: "4",
              result: "1",
              verdictText: "remainder 1 → exit the loop",
            },
            { kind: "vars", items: [{ name: "n", value: "1" }] },
          ],
        },
        {
          title: "Return 1 == 1 → True",
          body:
            "The final check `n == 1` succeeds, so 16 is a power of four.\n\nContrast `n = 5`: `5 % 4 = 1`, the loop never runs, and `5 == 1` is False. And `n = 8` - a power of two with an odd exponent - divides once to 2, stops at `2 % 4 = 2`, and returns False.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "16 collapsed to exactly 1",
            },
            { kind: "calc", left: "5", op: "==", right: "1", result: "False" },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "16 = 4² · two divisions",
            },
          ],
        },
      ],
    },
    {
      id: "even-bit-mask",
      name: "Power of two + even-bit mask",
      tagline:
        "First prove there is a single 1-bit, then check that it sits on an even position with a 0101... mask.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "if n <= 0 or n & (n - 1) != 0:",
        "    return False",
        "return n & 0x55555555 == n",
      ],
      code: `def is_power_of_four(n):
    if n <= 0 or n & (n - 1) != 0:
        return False
    return n & 0x55555555 == n`,
      steps: [
        {
          title: "16 has exactly one 1-bit",
          body:
            "A power of four is also a power of two, so its binary form is a single 1. Start with `n = 16` = `10000`.\n\nThe guard has two clauses. The first, `16 <= 0`, is False. The second, `16 & (16 - 1) != 0`, still has to be computed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "16 in binary",
              chars: true,
              values: ["1", "0", "0", "0", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "16" },
                { name: "n <= 0", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "n - 1 = 16 - 1 = 15",
          body:
            "Subtract first: `16 - 1 = 15`, which is `01111` in binary. Borrowing clears the lowest 1 and flips every bit below it.\n\nNothing is decided yet - we simply have the two bit patterns to AND.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "16", op: "−", right: "1", result: "15" },
            {
              kind: "array",
              label: "15 in binary",
              chars: true,
              values: ["0", "1", "1", "1", "1"],
              indexLabels: [4, 3, 2, 1, 0],
              caption: "padded to 5 bits to line up with 16",
            },
          ],
        },
        {
          title: "10000 & 01111 = 00000",
          body:
            "AND keeps a bit only where both patterns have a 1. No column matches, so the result is 0.\n\n`0 != 0` is False - there is exactly one 1-bit, so the guard does not return False and we move on.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "10000", op: "&", right: "01111", result: "00000" },
            {
              kind: "array",
              label: "n & (n - 1)",
              chars: true,
              values: ["0", "0", "0", "0", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "vars", items: [{ name: "n & (n - 1)", value: "0", state: "new" }] },
          ],
        },
        {
          title: "The mask 0x55555555",
          body:
            "The second test uses `0x55555555`, the 32-bit pattern `0101...0101`: a 1 at every even bit position (0, 2, 4, ...).\n\nWhy even positions? `4^k = 2^(2k)` - the only 1-bit of a power of four sits at an even index. A power of two with an odd exponent sits at an odd index and must be rejected.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "mask (low 8 bits)",
              chars: true,
              values: ["0", "1", "0", "1", "0", "1", "0", "1"],
              indexLabels: [7, 6, 5, 4, 3, 2, 1, 0],
              states: { 1: "found", 3: "found", 5: "found", 7: "found" },
              caption: "the 0101 pattern repeats across all 32 bits",
            },
          ],
        },
        {
          title: "16 & mask = 16",
          body:
            "Line up the low five bits. `16 = 10000`; the mask's low five bits are `10101` (bit 4 is even, so the mask has a 1 there).\n\n`10000 & 10101 = 10000` = 16 - the single 1-bit survives.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "10000", op: "&", right: "10101", result: "10000" },
            {
              kind: "array",
              label: "16 in binary",
              chars: true,
              values: ["1", "0", "0", "0", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "16 & mask", value: "16", state: "new" }] },
          ],
        },
        {
          title: "Why 8 fails: 01000 & 10101 = 00000",
          body:
            "8 = `1000` also has exactly one 1-bit, so the first guard passes. But its bit is at position 3 - odd - and the mask has a 0 there.\n\n`01000 & 10101 = 00000`, and `0 != 8`, so the final comparison would return False.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "01000", op: "&", right: "10101", result: "00000" },
            {
              kind: "array",
              label: "8 in binary",
              chars: true,
              values: ["1", "0", "0", "0"],
              indexLabels: [3, 2, 1, 0],
              states: { 0: "out" },
              caption: "bit 3 is odd → the mask blocks it",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "8" },
                { name: "mask bit 3", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "16 == 16 → True",
          body:
            "For 16 the AND gave back 16 itself, so `16 == 16` is True: the single 1-bit sits on an even position.\n\nOne AND and one comparison, no loop - O(1).",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "16",
              op: "==",
              right: "16",
              result: "True",
              verdict: "match",
              verdictText: "1-bit at an even position",
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "16 = 10000₂ · bit 4 is even",
            },
          ],
        },
      ],
    },
    {
      id: "mod-three",
      name: "Power of two + mod 3",
      tagline:
        "4 ≡ 1 (mod 3), while powers of two alternate 1, 2 - so a power of two is a power of four exactly when n % 3 == 1.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "if n <= 0 or n & (n - 1) != 0:",
        "    return False",
        "return n % 3 == 1",
      ],
      code: `def is_power_of_four(n):
    if n <= 0 or n & (n - 1) != 0:
        return False
    return n % 3 == 1`,
      steps: [
        {
          title: "Guard on 16: exactly one 1-bit",
          body:
            "Same first guard. `16 > 0`, and `16 & 15 = 10000 & 01111 = 00000`, so 16 is a power of two and reaches the last line.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "10000", op: "&", right: "01111", result: "00000" },
            {
              kind: "array",
              label: "16 in binary",
              chars: true,
              values: ["1", "0", "0", "0", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "n", value: "16" }] },
          ],
        },
        {
          title: "16 % 3 = 1",
          body:
            "Compute the remainder: `16 = 5 · 3 + 1`, so `16 % 3 = 1`.\n\nThe last line compares this with 1 - but why would a modulo separate powers of four from other powers of two?",
          pseudoLine: 3,
          codeLine: 4,
          visual: [{ kind: "calc", left: "16", op: "%", right: "3", result: "1" }],
        },
        {
          title: "Why: 4 ≡ 1 (mod 3)",
          body:
            "4 leaves remainder 1 when divided by 3, and remainders multiply: `4^k` always leaves `1`.\n\nA power of two alternates instead: `2 % 3 = 2`, `4 % 3 = 1`, `8 % 3 = 2`, `16 % 3 = 1`. Only the even exponents land on 1 - exactly the powers of four.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "2", op: "%", right: "3", result: "2" },
            { kind: "calc", left: "8", op: "%", right: "3", result: "2" },
            {
              kind: "array",
              label: "powers of 2",
              values: [2, 4, 8, 16],
              states: { 0: "compare", 1: "found", 2: "compare", 3: "found" },
              caption: "odd exponent → remainder 2 · even exponent → remainder 1",
            },
          ],
        },
        {
          title: "5 never reaches the modulo",
          body:
            "For `n = 5`: `5 - 1 = 4` = `100`, and `101 & 100 = 100` = 4, not 0 - two 1-bits, so 5 is not even a power of two.\n\nThe guard returns False right there. (The remainder would be `5 % 3 = 2` anyway.)",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            { kind: "calc", left: "101", op: "&", right: "100", result: "100" },
            {
              kind: "array",
              label: "5 in binary",
              chars: true,
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 0: "active", 2: "active" },
              caption: "two 1-bits → guard fails",
            },
          ],
        },
        {
          title: "8 passes the guard but 8 % 3 = 2",
          body:
            "8 = `1000` passes the power-of-two check (`1000 & 0111 = 0`), yet `8 % 3 = 2`, so `2 == 1` is False.\n\nThe modulo catches exactly the powers of two with odd exponents.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "8",
              op: "%",
              right: "3",
              result: "2",
              verdictText: "2 != 1 → False",
            },
            {
              kind: "array",
              label: "8 in binary",
              chars: true,
              values: ["1", "0", "0", "0"],
              indexLabels: [3, 2, 1, 0],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Return 1 == 1 → True",
          body:
            "For 16: `1 == 1` is True.\n\nOne AND, one modulo and one comparison - O(1), with plain decimal arithmetic instead of bit gymnastics.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "16 mod 3 = 1",
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "16 = 4² · 16 mod 3 = 1",
            },
          ],
        },
      ],
    },
  ],
};
