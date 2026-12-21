import type { Lesson } from "../../lib/types";

export const powerOfTwo: Lesson = {
  question: 231,
  statement:
    "Given an integer `n`, return `true` if it is a power of two, otherwise `false`. A power of two is `2^k` for some `k >= 0` - 1, 2, 4, 8, 16, ... - and `n` may be zero or negative.",
  example: {
    input: "n = 16",
    output: "true",
    explanation: "16 = 2⁴. For comparison 1 = 2⁰ is also a power of two, while 3 is not (3 = 1 · 3).",
  },
  tags: ["Math", "Bit Manipulation", "Recursion"],
  approaches: [
    {
      id: "divide-by-two",
      name: "Divide by 2 until odd",
      tagline: "A power of two has nothing but factors of 2 - halve until n turns odd, then see what is left.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "if n <= 0: return False",
        "while n % 2 == 0:",
        "    n = n // 2",
        "return n == 1",
      ],
      code: `def is_power_of_two(n):
    if n <= 0:
        return False
    while n % 2 == 0:
        n //= 2
    return n == 1`,
      steps: [
        {
          title: "Start with n = 16",
          body:
            "Powers of two are positive, so `0` and every negative number are rejected right away: `16 > 0` passes the guard.\n\nIn binary 16 is `10000` - a single 1 followed by four zeros. Remember that shape; the last approach will exploit it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "16 in binary",
              chars: true,
              values: ["1", "0", "0", "0", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "n", value: "16" }] },
          ],
        },
        {
          title: "16 % 2 = 0 → enter the loop",
          body:
            "First compute the loop condition: `16 % 2 = 0`. The remainder is 0, so 16 is even and 2 is one of its factors - the body runs.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "16 in binary",
              chars: true,
              values: ["1", "0", "0", "0", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 4: "active" },
              caption: "the lowest bit decides evenness",
            },
            { kind: "calc", left: "16", op: "%", right: "2", result: "0" },
          ],
        },
        {
          title: "16 // 2 = 8",
          body:
            "Halve it: `16 // 2 = 8`. In binary the lowest bit is dropped - `10000` becomes `1000`.\n\nOne factor of 2 removed; the loop returns to its condition.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "16", op: "//", right: "2", result: "8" },
            {
              kind: "array",
              label: "8 in binary",
              chars: true,
              values: ["1", "0", "0", "0"],
              indexLabels: [3, 2, 1, 0],
            },
            { kind: "vars", items: [{ name: "n", value: "8" }] },
          ],
        },
        {
          title: "8 % 2 = 0 → still even",
          body:
            "`8 % 2 = 0`, so 8 also carries a factor of 2. Nothing is decided beyond that - the loop continues.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "8", op: "%", right: "2", result: "0" },
            {
              kind: "array",
              label: "8 in binary",
              chars: true,
              values: ["1", "0", "0", "0"],
              indexLabels: [3, 2, 1, 0],
              states: { 3: "active" },
            },
            { kind: "vars", items: [{ name: "n", value: "8" }, { name: "halvings", value: "1" }] },
          ],
        },
        {
          title: "8 // 2 = 4",
          body: "`8 // 2 = 4` - another factor removed. n is now `100`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "8", op: "//", right: "2", result: "4" },
            {
              kind: "array",
              label: "4 in binary",
              chars: true,
              values: ["1", "0", "0"],
              indexLabels: [2, 1, 0],
            },
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "The same pattern twice more",
          body:
            "Both 4 and 2 are even (`4 % 2 = 0`, `2 % 2 = 0`), so the loop keeps halving: `4 // 2 = 2`, then `2 // 2 = 1`.\n\nThe chain is 16 → 8 → 4 → 2 → 1: four factors of 2.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "4", op: "//", right: "2", result: "2" },
            { kind: "calc", left: "2", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "n", value: "1" }, { name: "halvings", value: "4", state: "found" }] },
          ],
        },
        {
          title: "1 % 2 = 1 → loop stops",
          body:
            "Now `n = 1`: `1 % 2 = 1`, an odd number, so the while condition fails and no more halving happens.\n\nThat is the point of the method: a power of two leaves exactly 1 behind, because it has no odd factor other than 1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1", op: "%", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "n", value: "1" }] },
          ],
        },
        {
          title: "1 == 1 → return True",
          body:
            "The final check `n == 1` succeeds, so 16 is a power of two.\n\nFor `n = 3` the loop stops immediately (`3 % 2 = 1`) and `3 == 1` is False. For `n = 1` the loop never runs and `1 == 1` is True.",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Same test, other numbers",
            text: "3 leaves 3, so the answer is False. 1 leaves 1, so it is True. Any n with an odd factor > 1 fails.",
          },
          visual: [
            {
              kind: "array",
              label: "16 in binary",
              chars: true,
              values: ["1", "0", "0", "0", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "16 = 2⁴ · four halvings" },
          ],
        },
      ],
    },
    {
      id: "count-one-bits",
      name: "Exactly one 1-bit",
      tagline: "In binary every power of two is a single 1 followed by zeros - count the ones.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        "if n <= 0: return False",
        'bits = format(n, "b")',
        'return bits.count("1") == 1',
      ],
      code: `def is_power_of_two(n):
    if n <= 0:
        return False
    bits = format(n, "b")
    return bits.count("1") == 1`,
      steps: [
        {
          title: "Guard: n must be positive",
          body:
            "`format(-4, 'b')` is `'-100'` and `format(0, 'b')` is `'0'` - neither is a power of two, so the guard handles those cases first.\n\nFor `n = 16` the test `n <= 0` is False and we continue.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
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
          title: "Write 16 in binary",
          body:
            "`format(16, 'b')` produces the binary text `'10000'` - no prefix, no padding.\n\nEach character is one bit, most significant on the left.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: ["1", "0", "0", "0", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              caption: "left: bit 4 · right: bit 0",
            },
          ],
        },
        {
          title: "First character: '1'",
          body:
            "`count('1')` scans left to right and compares every character with `'1'`. The first one matches, so the running count becomes 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: ["1", "0", "0", "0", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Four zeros: count stays 1",
          body:
            "The remaining characters are all `'0'` - each one fails the comparison and adds nothing.\n\nFinal count for 16: exactly 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: ["1", "0", "0", "0", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            {
              kind: "hash",
              label: "tally",
              entries: [
                { key: "'1'", value: "1 match", state: "found" },
                { key: "'0'", value: "4 skipped", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Same test on 3: two 1s",
          body:
            "`3` is `'11'` in binary: two characters are `'1'`, so the count is 2.\n\nMore than one 1-bit means the number is a sum of several powers of two - not a single one.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bits of 3",
              chars: true,
              values: ["1", "1"],
              indexLabels: [1, 0],
              states: { 0: "found", 1: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "active" }] },
          ],
        },
        {
          title: "2 == 1 → False for 3",
          body: "The comparison `2 == 1` is False, so 3 would be rejected.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "2", op: "==", right: "1", result: "False" },
            {
              kind: "array",
              label: "bits of 3",
              chars: true,
              values: ["1", "1"],
              indexLabels: [1, 0],
              states: { 0: "out", 1: "out" },
            },
          ],
        },
        {
          title: "1 == 1 → True for 16",
          body:
            "Back to 16: `1 == 1` is True. A single 1-bit in the binary form is exactly what being a power of two means.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "exactly one 1-bit" },
            { kind: "answer", label: "return", value: "true", sub: "16 = 10000₂" },
          ],
        },
      ],
    },
    {
      id: "clear-lowest-bit",
      name: "Clear the lowest 1-bit",
      tagline: "n & (n - 1) deletes the lowest 1-bit - a power of two has only one, so the result must be 0.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "if n <= 0: return False",
        "cleared = n & (n - 1)     # drop the lowest 1-bit",
        "return cleared == 0",
      ],
      code: `def is_power_of_two(n):
    if n <= 0:
        return False
    cleared = n & (n - 1)
    return cleared == 0`,
      steps: [
        {
          title: "16 has a single 1-bit",
          body:
            "`16 = 10000` in binary. A power of two always has exactly one `1`, so the plan is: clear the lowest 1-bit, and if nothing is left there was only one to begin with.\n\nThe guard rejects 0 and negatives first - `0` has no 1-bit at all and would fool the test.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "16 in binary",
              chars: true,
              values: ["1", "0", "0", "0", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "n", value: "16" }] },
          ],
        },
        {
          title: "n - 1 = 16 - 1 = 15",
          body:
            "Subtract first: `16 - 1 = 15`. Borrowing turns the lowest 1 into 0 and flips every 0 below it to 1 - `10000` becomes `01111`.\n\nNothing is decided yet; we simply have the two bit patterns to AND.",
          pseudoLine: 2,
          codeLine: 4,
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
            "AND keeps a bit only where **both** numbers have a 1. Bit 4 is 1 in n but 0 in n - 1, and every lower bit is 0 in n. No column matches, so the result is 0.\n\n`cleared = 0` - the single 1-bit is gone.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "10000", op: "&", right: "01111", result: "00000" },
            {
              kind: "array",
              label: "cleared",
              chars: true,
              values: ["0", "0", "0", "0", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "vars", items: [{ name: "cleared", value: "0", state: "new" }] },
          ],
        },
        {
          title: "Check n = 1: 1 & 0 = 0",
          body:
            "The smallest power of two: `1 - 1 = 0`, and `1 & 0 = 0` - no 1-bit survives, so 1 passes too.\n\nWatch that 0 itself never reaches this test; the guard sends it straight to False.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", left: "1", op: "&", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "n", value: "1" }, { name: "cleared", value: "0" }] },
          ],
        },
        {
          title: "Check n = 3: 11 & 10 = 10",
          body:
            "3 is not a power of two: `3 - 1 = 2` = `10`, and `11 & 10 = 10` = 2, not 0. One 1-bit was cleared, but another remains.\n\nA non-zero result is exactly the fingerprint of a second 1-bit.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", left: "11", op: "&", right: "10", result: "10" },
            {
              kind: "array",
              label: "3 in binary",
              chars: true,
              values: ["1", "1"],
              indexLabels: [1, 0],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "cleared == 0 decides",
          body:
            "For 16: `0 == 0` is True. For 3: `2 == 0` is False. For 1: `0 == 0` is True.\n\nOnly numbers with a single 1-bit - the powers of two - leave 0 behind. One AND and one comparison: O(1), no loop at all.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0", op: "==", right: "0", result: "True", verdict: "match", verdictText: "16 → power of two" },
            { kind: "calc", left: "2", op: "==", right: "0", result: "False" },
            { kind: "answer", label: "return", value: "true", sub: "n = 16 · O(1) time, O(1) space" },
          ],
        },
      ],
    },
  ],
};
