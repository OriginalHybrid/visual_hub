import type { Lesson } from "../../lib/types";

export const superPalindromes: Lesson = {
  question: 906,
  statement:
    "A **superpalindrome** is a positive integer that is a palindrome and is also the square of a palindrome. Given `left` and `right` as strings of digits, return how many superpalindromes lie in the inclusive range `[left, right]`.",
  example: {
    input: 'left = "4", right = "1000"',
    output: "4",
    explanation:
      "The superpalindromes in range are 4 = 2², 9 = 3², 121 = 11² and 484 = 22² (1 = 1² is below the range).",
  },
  tags: ["Math", "Enumeration", "String"],
  approaches: [
    {
      id: "check-every-number",
      name: "Check every number",
      tagline: "Test each integer in the range: palindrome first, then a perfect square with a palindromic root.",
      time: "O((R − L) · log R)",
      space: "O(log R)",
      pseudocode: [
        "count = 0",
        "for n in L..R:",
        "    if n is not a palindrome: continue",
        "    root = isqrt(n)",
        "    if root * root != n: continue",
        "    if root is a palindrome:",
        "        count += 1",
        "return count",
      ],
      code: `from math import isqrt

def count_superpalindromes(left, right):
    def is_pal(x):
        return str(x) == str(x)[::-1]

    count = 0
    for n in range(int(left), int(right) + 1):
        if not is_pal(n):
            continue
        root = isqrt(n)
        if root * root == n and is_pal(root):
            count += 1
    return count`,
      steps: [
        {
          title: "Scan every integer in the range",
          body:
            "The literal plan: try every `n` from 4 to 1000 and keep a counter. A number qualifies only if it passes three tests in order - it is a palindrome, it is a perfect square, and its square root is a palindrome.\n\nThat is 997 candidates for this example. `count` starts at 0.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              label: "inputs",
              items: [
                { name: "left", value: "4" },
                { name: "right", value: "1000" },
                { name: "candidates", value: "997" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "n = 4: palindrome check first",
          body:
            "Read `n` as digits and compare the ends inward. `4` is a single digit, so it equals its reverse and survives the first filter.\n\nIf this failed we would `continue` - no square-root work would be wasted.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "n = 4 as digits",
              chars: true,
              values: ["4"],
              states: { 0: "active" },
              caption: '"4" reversed is still "4" - palindrome',
            },
          ],
        },
        {
          title: "Root it, then square back",
          body:
            "`root = isqrt(4) = 2`. Squaring it again gives `2 × 2 = 4`, exactly `n`, so 4 is a perfect square.\n\nAlways compute the square before comparing - `isqrt` alone is not proof: `isqrt(8) = 2` but `2 × 2 = 4 ≠ 8`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "root = isqrt(n)", left: "isqrt(4)", op: "=", right: "root", result: "2" },
            {
              kind: "calc",
              label: "square back",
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
          title: "Root 2 is a palindrome → count = 1",
          body:
            "The last test is on the root, not the square. `2` trivially mirrors, so all three checks passed and `count` becomes 1.\n\n4 is the first superpalindrome in range.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "array", label: "root", chars: true, values: ["2"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "n = 9 and n = 121 also pass",
          body:
            "`9 = 3²` with root 3, and `121 = 11²` with root 11 - both squares, both roots palindromes. `count` climbs to 3.\n\n121 is the first multi-digit case: digits 1 and 1 match, then the middle 2 stands alone.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "3", result: "9", verdict: "match", verdictText: "root 3 is a palindrome" },
            { kind: "calc", left: "11", op: "×", right: "11", result: "121", verdict: "match", verdictText: "root 11 is a palindrome" },
            {
              kind: "array",
              label: "121",
              chars: true,
              values: ["1", "2", "1"],
              states: { 1: "active" },
              connectors: [{ from: 0, to: 2, label: "1 = 1", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "n = 484 = 22² → count = 4",
          body:
            "`isqrt(484) = 22`, `22 × 22 = 484`, and both 484 and 22 read the same in both directions. `count` becomes 4.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "22", op: "×", right: "22", result: "484", verdict: "match", verdictText: "perfect square" },
            {
              kind: "array",
              label: "484",
              chars: true,
              values: ["4", "8", "4"],
              states: { 0: "found", 2: "found" },
              connectors: [{ from: 0, to: 2, label: "4 = 4", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "n = 676 is a trap",
          body:
            "676 is a palindrome and `26 × 26 = 676` - a perfect square. But `26` reversed is `62`, so the root is not a palindrome and the count stays 4.\n\nChecking only the square would wrongly accept it - this is why the root check exists.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "676",
              chars: true,
              values: ["6", "7", "6"],
              states: { 0: "found", 1: "found", 2: "found" },
              connectors: [{ from: 0, to: 2, label: "6 = 6", tone: "mint" }],
            },
            {
              kind: "array",
              label: "root 26",
              chars: true,
              values: ["2", "6"],
              states: { 0: "active", 1: "out" },
              caption: '"26" vs reversed "62" - mismatch',
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "muted" }] },
          ],
        },
        {
          title: "Return count = 4",
          body:
            "All 997 numbers were tested and exactly four passed: 4, 9, 121, 484. The answer is 4.\n\nCorrect but hopeless at the real limit `R = 10^18` - a quintillion iterations.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "4, 9, 121, 484" }],
        },
      ],
    },
    {
      id: "scan-roots",
      name: "Scan the roots",
      tagline: "A superpalindrome is a square, so loop over roots up to isqrt(R) instead of every number.",
      time: "O(sqrt R · log R)",
      space: "O(log R)",
      pseudocode: [
        "count = 0",
        "for root in isqrt(L)..isqrt(R):",
        "    if root is not a palindrome: continue",
        "    square = root * root",
        "    if L <= square <= R and square is a palindrome:",
        "        count += 1",
        "return count",
      ],
      code: `from math import isqrt

def count_superpalindromes(left, right):
    def is_pal(x):
        return str(x) == str(x)[::-1]

    lo, hi = int(left), int(right)
    count = 0
    for root in range(isqrt(lo), isqrt(hi) + 1):
        if not is_pal(root):
            continue
        square = root * root
        if lo <= square <= hi and is_pal(square):
            count += 1
    return count`,
      steps: [
        {
          title: "Flip the loop: try roots",
          body:
            "A superpalindrome is a square, so its root is at most `isqrt(R)`. For R = 1000 that is 31 - enumerate roots 2..31 instead of 997 numbers.\n\nOnly 30 candidates, and each one costs a cheap palindrome check.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "lowest root", left: "isqrt(4)", op: "=", right: "root", result: "2" },
            { kind: "calc", label: "highest root", left: "isqrt(1000)", op: "=", right: "root", result: "31" },
            { kind: "vars", items: [{ name: "candidates", value: "30" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "root = 2: palindrome → square it",
          body:
            "`2` passes the digit check, so only now do we square: `2 × 2 = 4`.\n\nA non-palindromic root would be skipped before any multiplication.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            { kind: "array", label: "root", chars: true, values: ["2"], states: { 0: "found" } },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
          ],
        },
        {
          title: "4 is in range and palindromic → count = 1",
          body: "The square 4 lies inside `[4, 1000]` and mirrors, so `count` becomes 1.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            { kind: "array", label: "square", chars: true, values: ["4"], states: { 0: "found" } },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "4" },
                { name: "hi", value: "1000" },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "root = 4: square 16",
          body: "Root 3 already passed (`9`), so `count` is 2. Root 4 also mirrors, so compute `4 × 4 = 16`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            { kind: "array", label: "root", chars: true, values: ["4"], states: { 0: "found" } },
            { kind: "calc", left: "4", op: "×", right: "4", result: "16" },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "16 is not a palindrome → skip",
          body:
            "`16` reversed is `61`, so nothing is added and `count` stays 2.\n\nMost roots die here - only squares that are palindromes advance.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "16",
              chars: true,
              values: ["1", "6"],
              states: { 0: "compare", 1: "out" },
              caption: '"16" vs reversed "61" - mismatch',
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "muted" }] },
          ],
        },
        {
          title: "root = 11 → 121 → count = 3",
          body:
            "`11` mirrors and `11 × 11 = 121`, whose digits mirror too. `count` becomes 3.\n\nRoots 5 to 9 gave 25, 36, 49, 64, 81 - none palindromic - so jumping here loses nothing.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "11", op: "×", right: "11", result: "121", verdict: "match", verdictText: "palindromic square" },
            {
              kind: "array",
              label: "121",
              chars: true,
              values: ["1", "2", "1"],
              states: { 0: "found", 2: "found" },
              connectors: [{ from: 0, to: 2, label: "1 = 1", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "root = 22 → 484 → count = 4",
          body: "`22` mirrors and `22 × 22 = 484` mirrors. `count` becomes 4.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "22", op: "×", right: "22", result: "484", verdict: "match", verdictText: "palindromic square" },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "root = 26 → rejected before squaring",
          body:
            "`26` reversed is `62`, so `continue` runs and `26 × 26 = 676` is never computed.\n\nThat is the advantage over approach 1: a cheap digit check kills a candidate before the multiplication.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "root 26",
              chars: true,
              values: ["2", "6"],
              states: { 0: "compare", 1: "out" },
              caption: '"26" vs reversed "62" - mismatch',
            },
            { kind: "vars", items: [{ name: "676", value: "never computed", state: "muted" }] },
          ],
        },
        {
          title: "Return count = 4",
          body:
            "Roots 2..31 are exhausted: 4, 9, 121 and 484 survived. The answer is 4.\n\n`O(sqrt R)` roots is much better than `O(R)` numbers - but at R = 10^18 that is still a billion roots.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "30 roots here, ~10^9 at the limit" }],
        },
      ],
    },
    {
      id: "generate-root-palindromes",
      name: "Generate root palindromes",
      tagline: "Build only palindromic roots by mirroring a short prefix, square them, and test the range.",
      time: "O(R^0.25 · log R)",
      space: "O(log R)",
      pseudocode: [
        "max_root = isqrt(R)",
        "limit = 10^((digits(max_root) + 1) // 2)",
        "count = 0",
        "for k in 0..limit-1:",
        "    s = str(k)",
        "    odd  = s + s[-2::-1]",
        "    even = s + s[::-1]",
        "    for t in (odd, even):",
        "        v = int(t) ** 2",
        "        if L <= v <= R and v is a palindrome:",
        "            count += 1",
        "return count",
      ],
      code: `from math import isqrt

def count_superpalindromes(left, right):
    def is_pal(x):
        return str(x) == str(x)[::-1]

    lo, hi = int(left), int(right)
    count = 0
    limit = 10 ** ((len(str(isqrt(hi))) + 1) // 2)
    for k in range(limit):
        s = str(k)
        for t in (s + s[-2::-1], s + s[::-1]):
            v = int(t) ** 2
            if lo <= v <= hi and is_pal(v):
                count += 1
    return count`,
      steps: [
        {
          title: "Build only palindromic roots",
          body:
            "Even better: never test a root that is not a palindrome - construct palindromes directly from a short prefix `k`. Mirroring `s` without its last digit gives an odd-length root, mirroring all of `s` gives an even-length one.\n\n`max_root = isqrt(1000) = 31` has 2 digits, so a prefix of `(2+1)//2 = 1` digit is enough: `limit = 10`, k = 0..9.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "max_root", left: "isqrt(1000)", op: "=", right: "max_root", result: "31" },
            { kind: "calc", label: "prefix limit", left: "10^((2+1)//2)", op: "=", right: "limit", result: "10" },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: 'k = 1: mirror "1" into 1 and 11',
          body:
            '`s = "1"`. Dropping the last digit before mirroring gives the odd root `1`; mirroring everything gives the even root `11`.\n\nEvery palindrome is produced exactly once this way - no duplicates, no gaps.',
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "odd", chars: true, values: ["1"], states: { 0: "active" } },
            {
              kind: "array",
              label: "even",
              chars: true,
              values: ["1", "1"],
              states: { 0: "active", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "mirror", tone: "mint" }],
            },
          ],
        },
        {
          title: "Square the even root: 11 × 11",
          body: "`1² = 1` is below the range, but `11 × 11 = 121`. Compute the square before judging it.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "11", op: "×", right: "11", result: "121" },
            { kind: "vars", items: [{ name: "1²", value: "1 < 4 → skip", state: "muted" }] },
          ],
        },
        {
          title: "121 passes → count = 1",
          body:
            "121 is inside `[4, 1000]` and reads the same both ways, so `count` becomes 1.\n\nThe range check comes first in the `if`, so out-of-range squares are rejected before the palindrome test.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "121",
              chars: true,
              values: ["1", "2", "1"],
              states: { 1: "active" },
              connectors: [{ from: 0, to: 2, label: "1 = 1", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "k = 2: 2² = 4 and 22² = 484",
          body: '`s = "2"` gives roots `2` and `22`. Both squares are computed: `2 × 2 = 4` and `22 × 22 = 484`.',
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            { kind: "calc", left: "22", op: "×", right: "22", result: "484" },
          ],
        },
        {
          title: "Both are palindromes → count = 3",
          body: "4 and 484 are both in range and both palindromes, so the count jumps from 1 to 3.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "array", label: "4", chars: true, values: ["4"], states: { 0: "found" } },
            {
              kind: "array",
              label: "484",
              chars: true,
              values: ["4", "8", "4"],
              states: { 0: "found", 2: "found" },
              connectors: [{ from: 0, to: 2, label: "4 = 4", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "k = 3: 9 counts, 1089 is too big",
          body:
            "`3 × 3 = 9` is palindromic → count 4. But `33 × 33 = 1089` exceeds `right = 1000`, so the range test filters it.\n\n1089 happens to be a palindrome - the bound alone rejects it.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "3", result: "9", verdict: "match", verdictText: "count → 4" },
            { kind: "calc", left: "33", op: "×", right: "33", result: "1089", verdict: "too-big", verdictText: "1089 > right 1000" },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "k = 4: 16 is not a palindrome",
          body:
            "`4 × 4 = 16` is in range, but `16` reversed is `61` - rejected. `44 × 44 = 1936` is already out of range.\n\nThe remaining k values keep generating squares, but none can be a superpalindrome in [4, 1000].",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "16",
              chars: true,
              values: ["1", "6"],
              states: { 0: "compare", 1: "out" },
              caption: '"16" vs reversed "61" - mismatch',
            },
            { kind: "calc", left: "44", op: "×", right: "44", result: "1936", verdict: "too-big", verdictText: "1936 > right 1000" },
          ],
        },
        {
          title: "Return count = 4",
          body:
            "Exactly four superpalindromes: 4, 9, 121, 484. About 20 mirrored roots were squared instead of 997 numbers tested.\n\nAt `R = 10^18` the prefix limit is 10^5, so ~2·10^5 squares replace 10^9 roots - O(R^0.25 · log R).",
          pseudoLine: 12,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(R^0.25 · log R) time" }],
        },
      ],
    },
  ],
};
