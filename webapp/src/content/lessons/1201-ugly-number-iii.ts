import type { Lesson } from "../../lib/types";

export const uglyNumberIII: Lesson = {
  question: 1201,
  statement:
    "An ugly number is a positive integer that is divisible by `a`, `b`, or `c`. Given four integers `n`, `a`, `b`, `c`, return the n-th ugly number.",
  example: {
    input: "n = 3, a = 2, b = 3, c = 5",
    output: "4",
    explanation: "The ugly numbers are 2, 3, 4, 5, 6, 8, 9, 10, ... - the 3rd is 4.",
  },
  tags: ["Math", "Binary Search", "Number Theory"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Count ugly numbers 1, 2, 3, ... until the counter reaches n.",
      time: "O(answer) - up to ~2·10⁹ checks",
      space: "O(1)",
      pseudocode: [
        "count = 0; x = 0",
        "while count < n:",
        "    x += 1",
        "    if x % a == 0 or x % b == 0 or x % c == 0:",
        "        count += 1",
        "return x",
      ],
      code: `def nth_ugly_number(n, a, b, c):
    count = 0
    x = 0
    while count < n:
        x += 1
        if x % a == 0 or x % b == 0 or x % c == 0:
            count += 1
    return x`,
      steps: [
        {
          title: "Count ugly numbers from 1 upward",
          body:
            "The most literal solution: test every integer `x = 1, 2, 3, ...`, count the ugly ones, and stop when the counter reaches n.\n\nFor `n = 3, a = 2, b = 3, c = 5` we stop early - but for `n = 10⁹` the answer is near 2·10⁹, so this loop could run billions of times.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "a", value: "2" },
                { name: "b", value: "3" },
                { name: "c", value: "5" },
                { name: "count", value: "0" },
                { name: "x", value: "0" },
              ],
            },
            { kind: "array", label: "candidates", values: [1, 2, 3, 4, 5, 6] },
          ],
        },
        {
          title: "x = 1: check divisibility",
          body:
            "First candidate: `x = 1`. Test it against all three divisors - `1 % 2 = 1`, `1 % 3 = 1`, `1 % 5 = 1`.\n\nNo remainder is 0, so 1 is not ugly and `count` stays 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "active" },
            },
            { kind: "calc", label: "x % a", left: "1", op: "%", right: "2", result: "1" },
            { kind: "calc", label: "x % b", left: "1", op: "%", right: "3", result: "1" },
            { kind: "calc", label: "x % c", left: "1", op: "%", right: "5", result: "1" },
          ],
        },
        {
          title: "x = 2: divisible by 2 → count = 1",
          body:
            "`x = 2`: the first test, `2 % 2 = 0`, already succeeds - and `or` short-circuits, so b and c are never tested.\n\n2 is ugly, so `count` becomes 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "out", 1: "active" },
            },
            {
              kind: "calc",
              label: "x % a",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "divisible by 2 → ugly",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "x = 3: 3 % 2 = 1, then 3 % 3 = 0",
          body:
            "`3 % 2 = 1` fails, so the next test runs: `3 % 3 = 0` - ugly. `count` becomes 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "out", 1: "found", 2: "active" },
            },
            { kind: "calc", label: "x % a", left: "3", op: "%", right: "2", result: "1" },
            {
              kind: "calc",
              label: "x % b",
              left: "3",
              op: "%",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "divisible by 3 → ugly",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "active" }] },
          ],
        },
        {
          title: "x = 4: 4 % 2 = 0 → count = 3",
          body:
            "`x = 4` is divisible by 2, so `count` reaches 3 - exactly n.\n\nThe third ugly number is 4.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "out", 1: "found", 2: "found", 3: "active" },
            },
            {
              kind: "calc",
              label: "x % a",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "divisible by 2 → ugly",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "3", state: "found" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "count = 3 is not < 3 → return 4",
          body:
            "The while condition `count < n` is now false, so the loop exits and `x = 4` is returned.\n\nCorrect, but the loop ran once per candidate. The next approach counts a whole prefix at once and binary searches for the answer.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "out", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(answer) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "binary-search-count",
      name: "Binary search + inclusion-exclusion",
      tagline: "count(x) = how many ugly numbers are ≤ x. It never decreases, so binary search the smallest x with count(x) ≥ n.",
      time: "O(log(n · min(a, b, c)))",
      space: "O(1)",
      pseudocode: [
        "ab = lcm(a, b); ac = lcm(a, c); bc = lcm(b, c)",
        "abc = lcm(ab, c)",
        "count(x) = x//a + x//b + x//c - x//ab - x//ac - x//bc + x//abc",
        "lo, hi = 1, n * min(a, b, c)",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    if count(mid) >= n:",
        "        hi = mid",
        "    else:",
        "        lo = mid + 1",
        "return lo",
      ],
      code: `from math import gcd
def nth_ugly_number(n, a, b, c):
    ab = a * b // gcd(a, b)
    ac = a * c // gcd(a, c)
    bc = b * c // gcd(b, c)
    abc = ab * c // gcd(ab, c)
    def count(x):
        return (x // a + x // b + x // c
                - x // ab - x // ac - x // bc + x // abc)
    lo, hi = 1, n * min(a, b, c)
    while lo < hi:
        mid = (lo + hi) // 2
        if count(mid) >= n:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
      steps: [
        {
          title: "Overlaps: lcm(2, 3), lcm(2, 5), lcm(3, 5)",
          body:
            "Multiples of 2 and multiples of 3 overlap at multiples of `lcm(2, 3) = 6`; likewise `lcm(2, 5) = 10` and `lcm(3, 5) = 15`. All three overlap at `lcm(6, 5) = 30`.\n\nThese four numbers are what inclusion-exclusion needs - recall `lcm(x, y) = x * y // gcd(x, y)`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "shared multiples",
              entries: [
                { key: "ab = lcm(2, 3)", value: "6" },
                { key: "ac = lcm(2, 5)", value: "10" },
                { key: "bc = lcm(3, 5)", value: "15" },
                { key: "abc = lcm(6, 5)", value: "30" },
              ],
            },
          ],
        },
        {
          title: "count(x): add singles, fix overlaps",
          body:
            "`count(x)` = how many numbers ≤ x are divisible by a, b or c. Adding `x//a + x//b + x//c` counts numbers divisible by two divisors twice and by three divisors three times - so subtract the pairwise counts and add the triple back.\n\nSanity check at `x = 6`: `3 + 2 + 1 − 1 − 0 − 0 + 0 = 5`, and indeed 2, 3, 4, 5, 6 are the five ugly numbers ≤ 6.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "x = 6",
              entries: [
                { key: "6 // 2", value: "3" },
                { key: "6 // 3", value: "2" },
                { key: "6 // 5", value: "1" },
                { key: "6 // 6", value: "1" },
                { key: "6 // 10", value: "0" },
                { key: "6 // 15", value: "0" },
                { key: "6 // 30", value: "0" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "count(6)", value: "3 + 2 + 1 − 1 − 0 − 0 + 0 = 5", state: "active" }],
            },
          ],
        },
        {
          title: "Search range [1, 6]",
          body:
            "`count(x)` never decreases, so the answer is the smallest x with `count(x) >= n` - a perfect binary search target.\n\nThe upper bound: the n-th ugly number is at most `n * min(a, b, c)` = 6, because min, 2·min, ..., n·min are n ugly numbers.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6],
              pointers: [{ name: "lo", index: 0 }, { name: "hi", index: 5, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "min(a, b, c)", value: "2" },
                { name: "hi", value: "3 · 2 = 6" },
              ],
            },
          ],
          note: {
            kind: "tip",
            title: "The invariant",
            text: "The answer always stays inside [lo, hi]: every x below lo has count(x) < n, and count(hi) >= n.",
          },
        },
        {
          title: "mid = (1 + 6) // 2 = 3",
          body: "Probe the middle of the range. First compute the index - the count comes next.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6],
              states: { 2: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 5, tone: "mint" },
                { name: "mid", index: 2 },
              ],
            },
            { kind: "calc", label: "mid", left: "(1 + 6)", op: "//", right: "2", result: "3" },
          ],
        },
        {
          title: "count(3) = 1 + 1 + 0 = 2",
          body:
            "Multiples ≤ 3: `3//2 = 1` (just 2), `3//3 = 1` (just 3), `3//5 = 0`. Every overlap is 0.\n\nSo `1 + 1 + 0 − 0 − 0 − 0 + 0 = 2` ugly numbers are ≤ 3 - fewer than n = 3.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "x = 3",
              entries: [
                { key: "3 // 2", value: "1" },
                { key: "3 // 3", value: "1" },
                { key: "3 // 5", value: "0" },
                { key: "3 // 6", value: "0" },
                { key: "3 // 10", value: "0" },
                { key: "3 // 15", value: "0" },
                { key: "3 // 30", value: "0" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "count(3)", value: "1 + 1 + 0 − 0 − 0 − 0 + 0 = 2", state: "active" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "2 < 3 → lo = 4",
          body:
            "Too few ugly numbers up to 3, so the answer must be greater than 3: `lo = mid + 1 = 4`. Values 1, 2 and 3 are discarded forever.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "out", 1: "out", 2: "out" },
              pointers: [{ name: "lo", index: 3 }, { name: "hi", index: 5, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "count(3) = 2", value: "< n = 3 → move lo" }] },
          ],
        },
        {
          title: "mid = (4 + 6) // 2 = 5",
          body: "Range [4, 6] → probe `(4 + 6) // 2 = 5`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "out", 1: "out", 2: "out", 4: "compare" },
              pointers: [
                { name: "lo", index: 3 },
                { name: "hi", index: 5, tone: "mint" },
                { name: "mid", index: 4 },
              ],
            },
            { kind: "calc", label: "mid", left: "(4 + 6)", op: "//", right: "2", result: "5" },
          ],
        },
        {
          title: "count(5) = 2 + 1 + 1 = 4",
          body:
            "Multiples ≤ 5: `5//2 = 2` (2, 4), `5//3 = 1` (3), `5//5 = 1` (5). No overlap fits below 5, so all the subtraction terms are 0.\n\n`2 + 1 + 1 − 0 − 0 − 0 + 0 = 4 ≥ 3` - four ugly numbers by 5, more than enough.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "x = 5",
              entries: [
                { key: "5 // 2", value: "2" },
                { key: "5 // 3", value: "1" },
                { key: "5 // 5", value: "1" },
                { key: "5 // 6", value: "0" },
                { key: "5 // 10", value: "0" },
                { key: "5 // 15", value: "0" },
                { key: "5 // 30", value: "0" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "count(5)", value: "2 + 1 + 1 − 0 − 0 − 0 + 0 = 4", state: "active" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "4 ≥ 3 → hi = 5",
          body:
            "The count already reaches n at 5, so the answer is at most 5: `hi = mid = 5`. Value 6 is discarded.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "out", 1: "out", 2: "out", 5: "out" },
              pointers: [{ name: "lo", index: 3 }, { name: "hi", index: 4, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "count(5) = 4", value: "≥ n = 3 → move hi" }] },
          ],
        },
        {
          title: "mid = (4 + 5) // 2 = 4",
          body: "Range [4, 5] → probe `(4 + 5) // 2 = 4`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare", 5: "out" },
              pointers: [
                { name: "lo", index: 3 },
                { name: "hi", index: 4, tone: "mint" },
                { name: "mid", index: 3 },
              ],
            },
            { kind: "calc", label: "mid", left: "(4 + 5)", op: "//", right: "2", result: "4" },
          ],
        },
        {
          title: "count(4) = 2 + 1 + 0 = 3",
          body:
            "`4//2 = 2` (2, 4), `4//3 = 1` (3), `4//5 = 0`; overlaps are 0 again. Total `2 + 1 − 0 = 3`.\n\n3 ≥ 3, so 4 is still a valid upper end.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "x = 4",
              entries: [
                { key: "4 // 2", value: "2" },
                { key: "4 // 3", value: "1" },
                { key: "4 // 5", value: "0" },
                { key: "4 // 6", value: "0" },
                { key: "4 // 10", value: "0" },
                { key: "4 // 15", value: "0" },
                { key: "4 // 30", value: "0" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "count(4)", value: "2 + 1 + 0 − 0 − 0 − 0 + 0 = 3", state: "active" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "lo == hi = 4 → return 4",
          body:
            "`count(4) >= 3` sets `hi = 4`. Now `lo == hi == 4`, so the loop ends and `lo` is returned - it is the smallest x with `count(x) >= n`, exactly the n-th ugly number.\n\nAbout 31 probes replace 2·10⁹ increments.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "out", 5: "out" },
              pointers: [{ name: "lo", index: 3 }, { name: "hi", index: 3, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(log(n · min(a, b, c))) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
