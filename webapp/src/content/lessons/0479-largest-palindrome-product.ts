import type { Lesson } from "../../lib/types";

export const largestPalindromeProduct: Lesson = {
  question: 479,
  statement:
    "Given an integer `n`, return the largest palindromic integer that can be written as the product of two `n`-digit integers. Because the answer can be very large, return it modulo `1337`.",
  example: {
    input: "n = 2",
    output: "987",
    explanation: "99 × 91 = 9009 is the largest palindrome made from two 2-digit numbers, and 9009 % 1337 = 987.",
  },
  tags: ["Math", "Enumeration"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Multiply every pair of n-digit numbers and keep the biggest palindrome.",
      time: "O(10^(2n))",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for a from 10^n - 1 down to 10^(n-1):",
        "    for b from a down to 10^(n-1):",
        "        p = a * b",
        "        if p is a palindrome and p > best:",
        "            best = p",
        "return best % 1337",
      ],
      code: `def largest_palindrome(n):
    best = 0
    for a in range(10**n - 1, 10**(n - 1) - 1, -1):
        for b in range(a, 10**(n - 1) - 1, -1):
            p = a * b
            if p > best and str(p) == str(p)[::-1]:
                best = p
    return best % 1337`,
      steps: [
        {
          title: "Start with the biggest pair",
          body:
            "For `n = 2` both factors range over the 2-digit numbers 10..99. Start at the top - `a = 99`, `b = 99` - and walk down, remembering the best palindrome seen so far in `best`.\n\nNothing is skipped: this version literally tries every pair.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "99" },
                { name: "b", value: "99" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compute 99 × 99",
          body:
            "Multiply the current pair before judging it: `99 × 99 = 9801`. Nothing has been compared yet - `p` is just the number on the table.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "99", op: "×", right: "99", result: "9801" },
            { kind: "vars", items: [{ name: "p", value: "9801" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "Check 9801 from both ends",
          body:
            "A palindrome reads the same backwards. Compare the outer digits first: 9 vs 1 - they differ, so 9801 is not a palindrome and `best` stays 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits of 9801",
              values: [9, 8, 0, 1],
              states: { 0: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Next b: 99 × 98 = 9702",
          body:
            "`b` drops to 98 and the product is recomputed. The outer digits are 9 and 2 - another mismatch, so again nothing is kept.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "99", op: "×", right: "98", result: "9702" },
            {
              kind: "array",
              label: "digits of 9702",
              values: [9, 7, 0, 2],
              states: { 0: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "b = 91: 99 × 91",
          body:
            "Every product for `b` between 98 and 92 also fails the mirror test, so none of them was kept. At `b = 91` the product is `99 × 91 = 9009`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "99", op: "×", right: "91", result: "9009" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "99" },
                { name: "b", value: "91" },
                { name: "p", value: "9009" },
              ],
            },
          ],
        },
        {
          title: "9009 is a palindrome → best = 9009",
          body:
            "Outer digits: 9 = 9. Inner digits: 0 = 0. All four mirror - and `9009 > best (0)`, so `best` becomes 9009.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits of 9009",
              values: [9, 0, 0, 9],
              states: { 0: "found", 3: "found", 1: "compare", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "9009", state: "found" }] },
          ],
        },
        {
          title: "a = 98 caps the rest",
          body:
            "The loops keep running, but the largest possible remaining product is `98 × 98 = 9604`. That is below 9009, so no later pair can change `best`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              left: "98",
              op: "×",
              right: "98",
              result: "9604",
              verdict: "too-small",
              verdictText: "9604 < best 9009",
            },
            { kind: "vars", items: [{ name: "best", value: "9009", state: "found" }] },
          ],
        },
        {
          title: "Return best % 1337",
          body:
            "The true answer 9009 is large, so the problem asks for it modulo 1337: `9009 % 1337 = 987`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "9009",
              op: "%",
              right: "1337",
              result: "987",
              verdict: "match",
              verdictText: "9009 = 6 × 1337 + 987",
            },
            { kind: "answer", label: "return", value: "987", sub: "9009 % 1337" },
          ],
        },
      ],
    },
    {
      id: "mirror-half",
      name: "Mirror the half",
      tagline: "Every 2n-digit palindrome is a half plus its mirror - try halves from the top down and factor each one.",
      time: "O(10^(2n)) worst case",
      space: "O(n)",
      pseudocode: [
        "if n == 1: return 9",
        "for half from 10^n - 1 down to 10^(n-1):",
        "    p = mirror(half)              # 90 -> 9009",
        "    f = largest multiple of 11 <= 10^n - 1",
        "    while f >= 10^(n-1):",
        "        if p // f > 10^n - 1: break",
        "        if p % f == 0: return p % 1337",
        "        f -= 11",
        "return -1",
      ],
      code: `def largest_palindrome(n):
    if n == 1:
        return 9
    upper, lower = 10**n - 1, 10**(n - 1)
    for half in range(upper, lower - 1, -1):
        p = int(str(half) + str(half)[::-1])
        f = (upper // 11) * 11
        while f >= lower:
            if p // f > upper:
                break
            if p % f == 0:
                return p % 1337
            f -= 11
    return -1`,
      steps: [
        {
          title: "half = 99 → 9999",
          body:
            "A 2n-digit palindrome is decided by its first n digits: mirror the half and the result is automatically a palindrome. Start from the biggest half, 99.\n\nThe arcs show each digit copied to its mirror position.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "half", values: [9, 9], states: { 0: "active", 1: "active" } },
            {
              kind: "array",
              label: "p = mirror(half)",
              values: [9, 9, 9, 9],
              states: { 0: "active", 1: "active", 2: "visited", 3: "visited" },
              connectors: [
                { from: 0, to: 3, label: "mirror", tone: "amber" },
                { from: 1, to: 2, label: "mirror", tone: "amber" },
              ],
            },
          ],
        },
        {
          title: "Only multiples of 11 can be the factor",
          body:
            "Every even-length palindrome is divisible by 11 - for 9999, `9999 = 11 × 909`. If `p = f × g`, then 11 divides `f` or `g`, so scanning `f` over multiples of 11 still finds every factor pair.\n\nThe largest 2-digit multiple is `99`.",
          pseudoLine: 4,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why 11?",
            text: "In a palindrome the first and last digits match, so the alternating digit sum is 0 - and that is exactly the divisibility test for 11.",
          },
          visual: [
            {
              kind: "array",
              label: "multiples of 11 to try",
              values: [99, 88, 77, 66, 55, 44, 33, 22, 11],
              states: { 0: "active" },
              pointers: [{ name: "f", index: 0 }],
            },
            { kind: "vars", items: [{ name: "upper", value: "99" }, { name: "lower", value: "10" }] },
          ],
        },
        {
          title: "9999 // 99 = 101 → too big",
          body:
            "99 does divide 9999, but the partner is `9999 // 99 = 101` - three digits. Both factors must be 2-digit, so 9999 is impossible.\n\nDrop the half to 98 and try the next palindrome.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "9999",
              op: "//",
              right: "99",
              result: "101",
              verdict: "too-big",
              verdictText: "101 is not a 2-digit factor",
            },
          ],
        },
        {
          title: "half = 98 → 9889",
          body: "Mirroring 98 gives 9889. The factor scan restarts at 99.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "half", values: [9, 8], states: { 0: "active", 1: "active" } },
            {
              kind: "array",
              label: "p = mirror(half)",
              values: [9, 8, 8, 9],
              states: { 0: "active", 1: "active", 2: "visited", 3: "visited" },
              connectors: [
                { from: 0, to: 3, label: "mirror", tone: "amber" },
                { from: 1, to: 2, label: "mirror", tone: "amber" },
              ],
            },
          ],
        },
        {
          title: "f = 99 doesn't divide 9889",
          body:
            "`9889 % 99 = 88`, so 99 is not a factor. Step down to 88: `9889 // 88 = 112` is already above 99, and smaller `f` only makes the quotient bigger - so break.\n\nThe same rejection repeats for every half from 98 down to 91.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "9889", op: "%", right: "99", result: "88" },
            {
              kind: "calc",
              left: "9889",
              op: "//",
              right: "88",
              result: "112",
              verdict: "too-big",
              verdictText: "112 > 99 → break",
            },
          ],
        },
        {
          title: "half = 90 → 9009",
          body: "The half reaches 90 and its mirror is 9009 - the palindrome we already know factors nicely.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "half", values: [9, 0], states: { 0: "active", 1: "active" } },
            {
              kind: "array",
              label: "p = mirror(half)",
              values: [9, 0, 0, 9],
              states: { 0: "active", 1: "active", 2: "visited", 3: "visited" },
              connectors: [
                { from: 0, to: 3, label: "mirror", tone: "amber" },
                { from: 1, to: 2, label: "mirror", tone: "amber" },
              ],
            },
          ],
        },
        {
          title: "f = 99: quotient 91 fits",
          body:
            "At `f = 99` the quotient is first computed: `9009 // 99 = 91`, which is within 10..99 - so the pair is worth checking. Then the divisibility: `9009 % 99 = 0`.\n\nBoth conditions hold.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "9009",
              op: "//",
              right: "99",
              result: "91",
              verdict: "match",
              verdictText: "91 is a 2-digit factor",
            },
            { kind: "calc", left: "9009", op: "%", right: "99", result: "0" },
          ],
        },
        {
          title: "Return 9009 % 1337 = 987",
          body:
            "9009 = 99 × 91 is the largest palindromic product, so return it modulo 1337: `9009 % 1337 = 987`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "9009", op: "%", right: "1337", result: "987", verdict: "match" },
            { kind: "answer", label: "return", value: "987", sub: "99 × 91 = 9009 → 987" },
          ],
        },
      ],
    },
    {
      id: "solve-quadratic",
      name: "Solve for the factors",
      tagline: "Write the palindrome as left·10^n + right, then recover the two factors from a quadratic.",
      time: "O(n · 10^n)",
      space: "O(n)",
      pseudocode: [
        "if n == 1: return 9",
        "for k from 2 to 10^n - 1:",
        "    left = 10^n - k",
        "    right = reverse_digits(left)",
        "    d = k*k - 4*right",
        "    if d < 0: continue",
        "    root = isqrt(d)",
        "    if root*root == d and (k - root) is even:",
        "        return (left * 10^n + right) % 1337",
        "return -1",
      ],
      code: `from math import isqrt

def largest_palindrome(n):
    if n == 1:
        return 9
    base = 10**n
    for k in range(2, base):
        left = base - k
        right = int(str(left)[::-1])
        d = k*k - 4*right
        if d < 0:
            continue
        root = isqrt(d)
        if root*root == d and (k - root) % 2 == 0:
            return (left * base + right) % 1337
    return -1`,
      steps: [
        {
          title: "One gap k controls both halves",
          body:
            "Write the factors as `10^n - i` and `10^n - j`, and set `k = i + j`. Multiplying gives `(10^n - k)·10^n + i·j`.\n\nSo the palindrome's left half is `10^n - k`, its right half is `i·j`, and `i, j` are the roots of `t² - k·t + i·j = 0`. Try `k = 2` first - the smaller `k`, the bigger the palindrome.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "base", value: "100" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "k = 2 → left = 98, right = 89",
          body:
            "`left = 100 - 2 = 98` and `right` is its digit reversal, 89. The candidate palindrome is `98·100 + 89 = 9889`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            { kind: "array", label: "left", values: [9, 8], states: { 0: "active", 1: "active" } },
            {
              kind: "array",
              label: "right = reverse(left)",
              values: [8, 9],
              states: { 0: "visited", 1: "visited" },
              connectors: [
                { from: 0, to: 1, label: "swap", tone: "amber" },
              ],
            },
            { kind: "vars", items: [{ name: "candidate", value: "9889" }] },
          ],
        },
        {
          title: "d = 2² - 4·89 = -352",
          body:
            "The discriminant decides whether integer factors exist: `d = k² - 4·right`. A negative `d` means no real roots at all, so skip this `k` immediately.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "2 × 2",
              op: "−",
              right: "4 × 89",
              result: "−352",
              verdict: "too-small",
              verdictText: "negative → no factors",
            },
          ],
        },
        {
          title: "k = 9 → d = 81 - 76 = 5",
          body:
            "Skip the negative cases: k = 9 is the first gap with `d >= 0`. Here `left = 91`, `right = 19` and `d = 81 - 76 = 5`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k", value: "9" },
                { name: "left", value: "91" },
                { name: "right", value: "19" },
              ],
            },
            { kind: "calc", left: "9 × 9", op: "−", right: "4 × 19", result: "5" },
          ],
        },
        {
          title: "isqrt(5) = 2, but 2² = 4 ≠ 5",
          body:
            "5 is not a perfect square, so no integer `i, j` solve the quadratic - reject k = 9 and move on.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "2", result: "4", verdict: "too-small", verdictText: "4 ≠ 5 → not a perfect square" },
          ],
        },
        {
          title: "k = 10 → d = 100 - 36 = 64",
          body: "Next gap: `left = 90`, `right = 9`, so `d = 10² - 4·9 = 64`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k", value: "10" },
                { name: "left", value: "90" },
                { name: "right", value: "9" },
              ],
            },
            { kind: "calc", left: "10 × 10", op: "−", right: "4 × 9", result: "64" },
          ],
        },
        {
          title: "root = 8: square and same parity",
          body:
            "`isqrt(64) = 8` and `8 × 8 = 64` - a perfect square. Also `k - root = 2` is even, so `(k ± root) / 2` are integers: `i = 9` and `j = 1`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "8", op: "×", right: "8", result: "64", verdict: "match", verdictText: "64 = 64" },
            { kind: "vars", items: [{ name: "root", value: "8" }, { name: "i = (k + root) / 2", value: "9" }, { name: "j = (k − root) / 2", value: "1" }] },
          ],
        },
        {
          title: "The factors are 91 and 99",
          body:
            "`x = 100 - 9 = 91` and `y = 100 - 1 = 99`. The product `91 × 99 = 9009` is a palindrome - the first one found, and gaps only shrink it from here.\n\nReturn `9009 % 1337 = 987`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "91", op: "×", right: "99", result: "9009", verdict: "match", verdictText: "9009 is a palindrome" },
            { kind: "answer", label: "return", value: "987", sub: "9009 % 1337" },
          ],
        },
      ],
    },
  ],
};
