import type { Lesson } from "../../lib/types";

export const smallestGoodBase: Lesson = {
  question: 483,
  statement:
    "Given an integer `n` as a string, return the smallest good base of `n`. A base `k ≥ 2` is good when `n` written in base `k` contains only the digit 1 - for example `13 = 111` in base 3, so 3 is a good base of 13.",
  example: {
    input: 'n = "13"',
    output: '"3"',
    explanation:
      "13 = 111 in base 3, and base 2 gives 1101 (a 0 digit), so 3 is the smallest good base.",
  },
  tags: ["Math", "Binary Search"],
  approaches: [
    {
      id: "try-every-base",
      name: "Try every base",
      tagline: "Convert n to each base in turn and stop at the first one whose digits are all 1.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "num = int(n)",
        "for b in 2 .. num-1:",
        "    x = num",
        "    while x > 0:",
        "        if x % b != 1: break      # a digit that is not 1",
        "        x //= b                  # peel the digit off",
        "    if x == 0: return str(b)      # every digit was 1",
        "return str(num - 1)",
      ],
      code: `def smallest_good_base(n):
    num = int(n)
    for b in range(2, num):
        x = num
        while x > 0:
            if x % b != 1:
                break
            x //= b
        if x == 0:
            return str(b)
    return str(num - 1)`,
      steps: [
        {
          title: "Start at the smallest base",
          body:
            "A base is good when the digits of `num` in that base are all 1. The most literal search tries every base from 2 upward and returns the first good one.\n\nSet `b = 2` and `x = 13` - `x` is the number we are about to shred into base-2 digits.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "candidate bases",
              values: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              states: { 0: "active" },
              pointers: [{ name: "b", index: 0 }],
            },
            { kind: "vars", items: [{ name: "num", value: "13" }, { name: "x", value: "13" }] },
          ],
        },
        {
          title: "13 % 2 = 1 → keep dividing",
          body:
            "Peel the lowest digit: `13 % 2 = 1`, so this digit passes. Divide it away: `x = 13 // 2 = 6`, and the loop repeats on the remaining 6.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits of 13 in base 2 (least significant first)",
              values: [1],
              indexLabels: ["2⁰"],
              states: { 0: "found" },
            },
            {
              kind: "calc",
              left: "13",
              op: "%",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "digit 1 → x = 13 // 2 = 6",
            },
            { kind: "vars", items: [{ name: "x", value: "6", state: "active" }] },
          ],
        },
        {
          title: "6 % 2 = 0 → break",
          body:
            "The next digit is `6 % 2 = 0`. A good base may only produce 1s, so `x % b != 1` is true and `break` fires - no more digits are peeled.\n\n`x` stays 6, which matters in the next step.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits of 13 in base 2 (least significant first)",
              values: [1, 0],
              indexLabels: ["2⁰", "2¹"],
              states: { 0: "visited", 1: "out" },
            },
            { kind: "calc", left: "6", op: "%", right: "2", result: "0" },
            {
              kind: "vars",
              items: [{ name: "x", value: "6" }, { name: "digit", value: "0 ≠ 1", state: "muted" }],
            },
          ],
        },
        {
          title: "Base 2 is out → try b = 3",
          body:
            "Because of the break, `x = 6 > 0`, so `if x == 0` is false and base 2 is rejected. The outer loop moves on to `b = 3` and resets `x = 13`.\n\nBase 2 was not wrong as a representation - `13 = 1101` - it just is not made of 1s only.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate bases",
              values: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "b", index: 1 }],
            },
            { kind: "vars", items: [{ name: "x", value: "13 (reset)" }] },
          ],
        },
        {
          title: "Base 3: every remainder is 1",
          body:
            "Divide 13 by 3 repeatedly: `13 % 3 = 1` leaves 4, `4 % 3 = 1` leaves 1, `1 % 3 = 1` leaves 0. All three remainders are 1, so `13 = 111` in base 3.\n\nRead left to right, the digits are worth `1·9 + 1·3 + 1 = 13`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits of 13 in base 3 (least significant first)",
              values: [1, 1, 1],
              indexLabels: ["1", "3", "9"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "13 % 3", value: "1 → 4" },
                { name: "4 % 3", value: "1 → 1" },
                { name: "1 % 3", value: "1 → 0" },
              ],
            },
          ],
        },
        {
          title: 'x = 0 → return "3"',
          body:
            "The while loop ended because `x` reached 0 - not through `break` - so `if x == 0` is true and the function returns `str(3) = \"3\"`.\n\nBase 2 already failed, so 3 is the smallest good base. (Base `num - 1` always works - `13 = 11` in base 12 - which is why the final return is only a safety net.)",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "Why the easy way is too slow",
            text: "n can be up to 10^18. Each base is cheap to check (O(log n) digits), but the outer loop may try ~n bases. The next approaches remove that loop entirely.",
          },
          visual: [
            {
              kind: "array",
              label: "candidate bases",
              values: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              states: { 0: "out", 1: "found" },
              pointers: [{ name: "b", index: 1 }],
            },
            { kind: "answer", label: "return", value: '"3"', sub: "13 = 111 in base 3" },
          ],
        },
      ],
    },
    {
      id: "binary-search-digits",
      name: "Binary search per digit count",
      tagline: "Fix how many digits the all-ones number has, then binary search the base - the sum grows monotonically with it.",
      time: "O(log³ n)",
      space: "O(1)",
      pseudocode: [
        "num = int(n)",
        "for digits = bit_length .. 3:            # longer form → smaller base",
        "    lo, hi = 2, floor(num ** (1/(digits-1))) + 1",
        "    while lo <= hi:",
        "        mid = (lo + hi) // 2",
        "        total = 1 + mid + ... + mid^(digits-1)",
        "        if total == num: return str(mid)",
        "        if total < num: lo = mid + 1",
        "        else: hi = mid - 1",
        "return str(num - 1)                     # two digits: n = 11 in base n-1",
      ],
      code: `def smallest_good_base(n):
    num = int(n)
    for digits in range(num.bit_length(), 2, -1):
        lo, hi = 2, int(num ** (1 / (digits - 1))) + 1
        while lo <= hi:
            mid = (lo + hi) // 2
            total = (mid ** digits - 1) // (mid - 1)
            if total == num:
                return str(mid)
            if total < num:
                lo = mid + 1
            else:
                hi = mid - 1
    return str(num - 1)`,
      steps: [
        {
          title: "Longest form first",
          body:
            "With `digits` digits, a good base satisfies `1 + b + ... + b^(digits-1) = 13`. More digits forces a smaller base, so scan digit counts from the maximum downward - the first hit is the smallest base.\n\nThe maximum is `bit_length(13) = 4`, because `2³ = 8 ≤ 13 < 16 = 2⁴`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "digit counts to try",
              values: [4, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "digits", index: 0 }],
              caption: "the loop tries 4 and 3 · 2 digits is the fallback return",
            },
          ],
        },
        {
          title: "digits = 4: bound hi = 3",
          body:
            "A 4-digit all-ones number is bigger than `b³`, so `b < 13^(1/3) ≈ 2.351` - the base can be at most 2. The code adds 1 for float safety, giving `hi = 3`.\n\nBinary search on `[2, 3]` starts in the middle.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digit counts to try",
              values: [4, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "digits", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "13^(1/3)", value: "≈ 2.351" },
                { name: "lo", value: "2" },
                { name: "hi", value: "⌊2.351⌋ + 1 = 3", state: "active" },
              ],
            },
            { kind: "calc", label: "mid = (2 + 3) // 2", left: "5", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "mid = 2: 1 + 2 + 4 + 8 = 15",
          body:
            "Evaluate the all-ones number for base 2 with 4 digits: `1 + 2 + 4 + 8 = 15`.\n\nOnly the sum is computed here - the next step compares it with `num = 13`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "powers of 2 (4 digits)",
              values: [1, 2, 4, 8],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              caption: "sum = 15",
            },
            { kind: "calc", left: "1 + 2 + 4", op: "+", right: "8", result: "15" },
            { kind: "vars", items: [{ name: "mid", value: "2" }] },
          ],
        },
        {
          title: "15 > 13 → hi = 1, range empty",
          body:
            "The sum overshoots, so base 2 is too big for 4 digits: `hi = mid - 1 = 1`. Now `lo = 2 > hi = 1`, the search ends - no 4-digit good base exists.",
          pseudoLine: 9,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Monotonicity is the whole trick",
            text: "For a fixed digit count, 1 + b + ... + b^(digits-1) strictly grows with b. That is all binary search needs - nothing else about the sum matters.",
          },
          visual: [
            {
              kind: "array",
              label: "powers of 2 (4 digits)",
              values: [1, 2, 4, 8],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
              caption: "sum = 15 ≠ 13",
            },
            {
              kind: "calc",
              left: "15",
              op: ">",
              right: "13",
              result: "true",
              verdict: "too-big",
              verdictText: "hi = 2 − 1 = 1 → empty range",
            },
            {
              kind: "array",
              label: "digit counts to try",
              values: [4, 3, 2],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "digits", index: 1 }],
            },
          ],
        },
        {
          title: "digits = 3: bound hi = 4",
          body:
            "Same bound with 3 digits: `b < 13^(1/2) ≈ 3.606`, so the base is at most 3, and `hi = 4` after the safety +1.\n\nBinary search on `[2, 4]`: `mid = (2 + 4) // 2 = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digit counts to try",
              values: [4, 3, 2],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "digits", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "13^(1/2)", value: "≈ 3.606" },
                { name: "lo", value: "2" },
                { name: "hi", value: "⌊3.606⌋ + 1 = 4", state: "active" },
              ],
            },
            { kind: "calc", label: "mid = (2 + 4) // 2", left: "6", op: "//", right: "2", result: "3" },
          ],
        },
        {
          title: "mid = 3: 1 + 3 + 9 = 13 → return",
          body:
            "Powers of 3 with 3 digits: `1 + 3 + 9 = 13` - exactly `num`. The check `total == num` is true, so the function returns `str(3) = \"3\"` immediately.\n\nHad the sum been smaller, `lo` would move up; had it been larger, `hi` would move down. Either way the range halves on every probe, so all lengths together cost O(log³ n).",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "powers of 3 (3 digits)",
              values: [1, 3, 9],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "sum = 13",
            },
            {
              kind: "calc",
              left: "1 + 3",
              op: "+",
              right: "9",
              result: "13",
              verdict: "match",
              verdictText: "13 = num → return 3",
            },
            { kind: "answer", label: "return", value: '"3"', sub: "longest form first guarantees the smallest base" },
          ],
        },
      ],
    },
    {
      id: "direct-estimate",
      name: "Direct base estimate",
      tagline: "For each length, the base is pinned by n^(1/length) - one power, one check, no search at all.",
      time: "O(log² n)",
      space: "O(1)",
      pseudocode: [
        "num = int(n)",
        "for length = bit_length-1 .. 2:          # digits = length + 1",
        "    b = int(num ** (1 / length))         # floor estimate",
        "    if (b**(length+1) - 1) // (b - 1) == num:",
        "        return str(b)",
        "return str(num - 1)                     # n = 11 in base n-1",
      ],
      code: `def smallest_good_base(n):
    num = int(n)
    for length in range(num.bit_length() - 1, 1, -1):
        b = int(num ** (1 / length))
        if (b ** (length + 1) - 1) // (b - 1) == num:
            return str(b)
    return str(num - 1)`,
      steps: [
        {
          title: "Guess the base, then verify",
          body:
            "For a fixed length `L`, a good base satisfies `b^L < 13`. That pins the base to `⌊13^(1/L)⌋` - one float power instead of a whole search.\n\nStart from the longest form `L = 3` (4 digits): longer forms give smaller bases, so the first verified guess is the smallest.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "exponents to try",
              values: [3, 2],
              states: { 0: "active" },
              pointers: [{ name: "length", index: 0 }],
              caption: "L = 1 is the fallback: 13 = 11 in base 12",
            },
          ],
        },
        {
          title: "L = 3: b = ⌊13^(1/3)⌋ = 2",
          body:
            "`13^(1/3) ≈ 2.351`, and the floor leaves exactly one candidate: `b = 2`.\n\nThe estimate cannot be too small - `b^L < 13` forces `b < 13^(1/L)` - but float rounding can make the floor off by one, which is why the code verifies instead of trusting it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "13^(1/3)", value: "≈ 2.351" },
                { name: "b", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Check 1 + 2 + 4 + 8 = 15 ≠ 13",
          body:
            "A candidate is only accepted after computing the full all-ones number: `1 + 2 + 4 + 8 = 15`.\n\n`15 ≠ 13`, so the if fails and the loop tries a shorter form.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "powers of 2",
              values: [1, 2, 4, 8],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              caption: "sum = 15",
            },
            {
              kind: "calc",
              left: "1 + 2 + 4",
              op: "+",
              right: "8",
              result: "15",
              verdict: "too-big",
              verdictText: "15 > 13 → reject b = 2",
            },
          ],
        },
        {
          title: "L = 2: b = ⌊√13⌋ = 3",
          body:
            "`√13 ≈ 3.606`, so the next candidate is `b = 3`. This is the last exponent to try - `L = 1` would just mean `13 = 11` in base 12.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "exponents to try",
              values: [3, 2],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "length", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "√13", value: "≈ 3.606" },
                { name: "b", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Check 1 + 3 + 9 = 13 → return 3",
          body:
            "`1 + 3 + 9 = 13` - exact. The if succeeds and the function returns `str(3) = \"3\"`.\n\nEach exponent costs one power and one check, and there are only about `log₂ n` of them: O(log² n) time, O(1) space.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "powers of 3",
              values: [1, 3, 9],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "sum = 13",
            },
            {
              kind: "calc",
              left: "1 + 3",
              op: "+",
              right: "9",
              result: "13",
              verdict: "match",
              verdictText: "13 = num → return 3",
            },
            { kind: "answer", label: "return", value: '"3"', sub: "13 = 111 in base 3" },
          ],
        },
      ],
    },
  ],
};
