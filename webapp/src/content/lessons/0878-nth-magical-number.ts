import type { Lesson } from "../../lib/types";

export const nthMagicalNumber: Lesson = {
  question: 878,
  statement:
    "A positive integer is magical if it is divisible by either `a` or `b`. Given the three integers `n`, `a`, and `b`, return the `n`th magical number. Since the answer may be very large, return it modulo `10^9 + 7`.",
  example: {
    input: "n = 1, a = 2, b = 3",
    output: "2",
    explanation: "The magical numbers are 2, 3, 4, 6, 8, ... - the first one is 2.",
  },
  tags: ["Math", "Binary Search"],
  approaches: [
    {
      id: "brute-force-scan",
      name: "Scan every integer",
      tagline: "Count upward from 1, testing each number for divisibility until the count reaches n.",
      time: "O(n · min(a, b))",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "x = 0",
        "while count < n:",
        "    x += 1",
        "    if x % a == 0 or x % b == 0:",
        "        count += 1",
        "return x % (10**9 + 7)",
      ],
      code: `def nth_magical_number(n, a, b):
    count = 0
    x = 0
    while count < n:
        x += 1
        if x % a == 0 or x % b == 0:
            count += 1
    return x % (10**9 + 7)`,
      steps: [
        {
          title: "Test 1, 2, 3, ... in order",
          body:
            "Magical numbers are the integers divisible by 2 or 3: 2, 3, 4, 6, 8, 9, ... The most literal solution tests every positive integer in order and counts how many magical ones have been seen.\n\nWith n = 1 we stop at the first magical number. `count` is how many magical numbers have been found so far.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6],
              caption: "checked from left to right",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1" },
                { name: "a", value: "2" },
                { name: "b", value: "3" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 1: 1 % 2 = 1",
          body:
            "First candidate: x = 1. Check the a = 2 condition first: 1 % 2 leaves remainder 1, not 0. The `or` still has a second chance, so b must be tested too.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "active" },
              caption: "x = 1",
            },
            { kind: "calc", label: "x % a", left: "1", op: "%", right: "2", result: "1" },
          ],
        },
        {
          title: "1 % 3 = 1 too → not magical",
          body:
            "1 % 3 = 1 as well. Neither remainder is 0, so 1 is not magical: `count` stays 0 and the loop moves on to x = 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "out", 1: "active" },
              caption: "1 rejected - checking 2 next",
            },
            { kind: "calc", label: "x % b", left: "1", op: "%", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "x = 2: 2 % 2 = 0 → magical",
          body:
            "Now x = 2. The first test already succeeds: 2 % 2 = 0, and Python short-circuits the `or` - 2 % 3 is never evaluated.\n\nSo `count` becomes 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "out", 1: "active" },
              caption: "x = 2",
            },
            {
              kind: "calc",
              label: "x % a",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "divisible by a = 2",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "count = 1 = n → stop scanning",
          body:
            "Before the next iteration the `while` condition is tested again: `count < n` is 1 < 1 - false. The scan stops immediately, without ever looking at x = 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1", op: "<", right: "1", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "n", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return 2 % (10^9 + 7) = 2",
          body:
            "x = 2 is the first magical number, so it is the answer. The modulo only matters for huge n - here 2 is unchanged.\n\nThe scan tested 2 integers; in the worst case it tests about n · min(a, b) of them, each with up to two divisions - that is the O(n · min(a, b)) cost.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "%", right: "1000000007", result: "2" },
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "out", 1: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "the 1st magical number" },
          ],
        },
      ],
    },
    {
      id: "merge-multiples",
      name: "Merge the two multiple streams",
      tagline: "Magical numbers are two sorted streams of multiples - merge them like merge sort and stop at the n-th.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "pa, pb = a, b            # next unused multiple of a / b",
        "count = 0",
        "while True:",
        "    x = min(pa, pb)",
        "    if pa == x: pa += a",
        "    if pb == x: pb += b",
        "    count += 1",
        "    if count == n:",
        "        return x % (10**9 + 7)",
      ],
      code: `def nth_magical_number(n, a, b):
    pa, pb = a, b
    count = 0
    while True:
        x = min(pa, pb)
        if pa == x:
            pa += a
        if pb == x:
            pb += b
        count += 1
        if count == n:
            return x % (10**9 + 7)`,
      steps: [
        {
          title: "Two sorted streams of multiples",
          body:
            "Magical numbers are exactly the union of the multiples of a and the multiples of b - and each stream is already sorted. So the sequence is just a merge of two sorted lists, like merge sort's combine step.\n\n`pa` and `pb` hold the next unused multiple of each stream.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "multiples of a = 2",
              values: [2, 4, 6, 8, 10],
              pointers: [{ name: "pa", index: 0 }],
            },
            {
              kind: "array",
              label: "multiples of b = 3",
              values: [3, 6, 9, 12],
              pointers: [{ name: "pb", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "x = min(2, 3) = 2",
          body:
            "The smallest unused multiple overall is the smaller of the two stream heads. Compute it first: min(2, 3) = 2 - this is the next magical number.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "multiples of a = 2",
              values: [2, 4, 6, 8, 10],
              states: { 0: "compare" },
              pointers: [{ name: "pa", index: 0 }],
            },
            {
              kind: "array",
              label: "multiples of b = 3",
              values: [3, 6, 9, 12],
              states: { 0: "compare" },
              pointers: [{ name: "pb", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "min(2, 3)", op: "=", right: "2", result: "2" },
          ],
        },
        {
          title: "The 2 came from pa → advance it",
          body:
            "Only the stream that produced x moves forward: `pa == 2`, so pa becomes 2 + 2 = 4. The b stream is untouched.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "multiples of a = 2",
              values: [2, 4, 6, 8, 10],
              states: { 0: "visited" },
              pointers: [{ name: "pa", index: 1 }],
            },
            {
              kind: "array",
              label: "multiples of b = 3",
              values: [3, 6, 9, 12],
              pointers: [{ name: "pb", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
          ],
        },
        {
          title: "pb ≠ 2 → the b stream stays",
          body:
            "The second `if` tests `pb == x`: 3 ≠ 2, so the b stream does not move.\n\nIt is deliberately not an `elif`. When both heads are equal - at 6, the lcm - both streams advance, so the shared value is counted exactly once.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why two ifs instead of if / elif",
            text: "At x = 6 both pa and pb equal 6. Both ifs fire: pa → 8 and pb → 9. With elif one stream would lag behind and 6 would show up again later as a duplicate.",
          },
          visual: [
            {
              kind: "array",
              label: "multiples of b = 3",
              values: [3, 6, 9, 12],
              states: { 0: "muted" },
              pointers: [{ name: "pb", index: 0, tone: "mint" }],
              caption: "3 is still the next multiple of b",
            },
            {
              kind: "vars",
              items: [
                { name: "pa", value: "4" },
                { name: "pb", value: "3" },
              ],
            },
          ],
        },
        {
          title: "count = 1",
          body:
            "One magical number has been consumed, so `count += 1` makes it 1. The next merge round would compare pa = 4 with pb = 3 and produce 3, then 4, then 6.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
            {
              kind: "array",
              label: "merged so far",
              values: [2],
              states: { 0: "found" },
              caption: "one magical number produced",
            },
          ],
        },
        {
          title: "count == n → return 2",
          body:
            "count is 1 and n is 1, so the check fires and x = 2 is returned. The loop generated exactly one magical number - the n-th - without testing any non-magical integer.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "the n-th one is found" },
            { kind: "answer", label: "return", value: "2", sub: "x % (10^9 + 7) = 2" },
          ],
        },
      ],
    },
    {
      id: "binary-search-lcm",
      name: "Binary search + LCM",
      tagline: "Count how many magical numbers are ≤ x with inclusion-exclusion, then binary search the smallest x with count ≥ n.",
      time: "O(log(n · max(a, b)))",
      space: "O(1)",
      pseudocode: [
        "lcm = a * b // gcd(a, b)",
        "lo, hi = min(a, b), max(a, b) * n",
        "while lo <= hi:",
        "    mid = lo + (hi - lo) // 2",
        "    count = mid // a + mid // b - mid // lcm",
        "    if count >= n:",
        "        hi = mid - 1",
        "    else:",
        "        lo = mid + 1",
        "return lo % (10**9 + 7)",
      ],
      code: `from math import gcd

def nth_magical_number(n, a, b):
    lcm = a * b // gcd(a, b)
    lo, hi = min(a, b), max(a, b) * n
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        count = mid // a + mid // b - mid // lcm
        if count >= n:
            hi = mid - 1
        else:
            lo = mid + 1
    return lo % (10**9 + 7)`,
      steps: [
        {
          title: "gcd first, then lcm",
          body:
            "A number divisible by both a and b is exactly a multiple of their least common multiple - so lcm is the key to counting without double-counting.\n\nEuclid: gcd(2, 3) - 3 % 2 = 1, then 2 % 1 = 0, so gcd = 1. Then lcm = a * b // gcd = 2 * 3 // 1 = 6.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "lcm = a · b // gcd(a, b)", left: "2 · 3", op: "//", right: "1", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "3" },
                { name: "gcd", value: "1" },
                { name: "lcm", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Search range [2, 3]",
          body:
            "Nothing below min(a, b) = 2 is magical, so lo starts there. And by x = n · max(a, b) = 3 there are at least n multiples of max alone, so hi = 3 is a safe upper bound.\n\n`count(x)` never decreases as x grows - a monotone predicate is exactly what binary search needs.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2" },
                { name: "hi", value: "3" },
              ],
            },
            {
              kind: "array",
              label: "candidate range",
              values: [2, 3],
              indexLabels: ["lo", "hi"],
              caption: "only two integers to search",
            },
          ],
        },
        {
          title: "mid = 2 + (3 − 2) // 2 = 2",
          body:
            "Probe the middle of the range. Writing `lo + (hi - lo) // 2` instead of `(lo + hi) // 2` avoids integer overflow in languages with fixed-size ints - in Python it is simply (2 + 3) // 2 = 2.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "(3 − 2) // 2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2" },
                { name: "hi", value: "3" },
                { name: "mid", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Count magical numbers ≤ 2",
          body:
            "Inclusion-exclusion: floor(mid / a) multiples of a, plus floor(mid / b) multiples of b, minus floor(mid / lcm) multiples of both that were counted twice.\n\n2 // 2 = 1, 2 // 3 = 0, 2 // 6 = 0 → 1 + 0 − 0 = 1.",
          pseudoLine: 5,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Check the formula at x = 6",
            text: "6 // 2 + 6 // 3 − 6 // 6 = 3 + 2 − 1 = 4 - and the magical numbers ≤ 6 are exactly 2, 3, 4, 6. The lcm term is what stops 6 from being counted twice.",
          },
          visual: [
            {
              kind: "array",
              label: "magical numbers ≤ 2",
              values: [2],
              states: { 0: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "2 // 2", value: "1" },
                { name: "2 // 3", value: "0" },
                { name: "2 // 6", value: "0" },
              ],
            },
            { kind: "calc", left: "1 + 0", op: "−", right: "0", result: "1" },
          ],
        },
        {
          title: "Enough by mid → hi = 1",
          body:
            "count(2) = 1 means at least one magical number is ≤ 2, so the answer is at most 2: hi = mid − 1 = 1 discards everything to the right. If count had been smaller than n, lo would move up instead.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "≥",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "count ≥ n",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2" },
                { name: "hi", value: "1", state: "active" },
                { name: "mid", value: "2" },
              ],
            },
          ],
        },
        {
          title: "lo 2 > hi 1 → return 2",
          body:
            "The range is empty, so the loop ends. `lo` is the smallest x whose count reached n - the 1st magical number, 2.\n\nEvery probe halves the range: for n = 10^9 only about 32 counts are needed - O(log(n · max(a, b))) time, O(1) space.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "magical numbers",
              values: [2, 3, 4, 6, 8, 9],
              states: { 0: "found" },
              caption: "the answer is the first one",
            },
            { kind: "answer", label: "return", value: "2", sub: "2 % (10^9 + 7) = 2" },
          ],
        },
      ],
    },
  ],
};
