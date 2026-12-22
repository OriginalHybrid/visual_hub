import type { Lesson } from "../../lib/types";

export const perfectNumber: Lesson = {
  question: 507,
  statement:
    "A perfect number is a positive integer that equals the sum of all its proper positive divisors - every divisor except the number itself. Given an integer `num`, return `true` if it is perfect and `false` otherwise.",
  example: {
    input: "num = 28",
    output: "true",
    explanation:
      "28 = 1 + 2 + 4 + 7 + 14, the sum of its proper divisors. For contrast 7 has only the proper divisor 1, and 1 ≠ 7, so 7 → false.",
  },
  tags: ["Math"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force scan",
      tagline: "Try every d below num and keep the ones that divide it.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for d in 1 .. num-1:",
        "    if num % d == 0:",
        "        total += d",
        "return total == num",
      ],
      code: `def check_perfect_number(num):
    total = 0
    for d in range(1, num):
        if num % d == 0:
            total += d
    return total == num`,
      steps: [
        {
          title: "Try every d below 6",
          body:
            "A proper divisor is any `d` with `1 <= d < num` and `num % d == 0` - so the literal solution is to test them all.\n\nWith `num = 6` the candidates are 1, 2, 3, 4, 5. Keep a running `total` of the ones that divide 6.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "vars", items: [{ name: "num", value: "6" }, { name: "total", value: "0" }] },
            { kind: "hash", label: "proper divisors", entries: [], emptyHint: "nothing added yet" },
          ],
        },
        {
          title: "d = 1: 6 % 1",
          body:
            "Take the first candidate, `d = 1`, and compute the remainder before deciding anything: `6 % 1 = 0`.\n\nRemainder 0 means 1 divides 6 exactly - but nothing has been added yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "d", value: "1", state: "active" }, { name: "total", value: "0" }] },
            { kind: "calc", left: "6", op: "%", right: "1", result: "0", verdict: "match", verdictText: "remainder 0 → 1 divides 6" },
            { kind: "hash", label: "proper divisors", entries: [], emptyHint: "waiting for the decision" },
          ],
        },
        {
          title: "Add 1: total = 1",
          body:
            "Now act on that remainder: `total = 0 + 1 = 1`. The divisor joins the map together with the total it produced.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "hash", label: "proper divisors", entries: [{ key: "1", value: "total 1", state: "new" }] },
            { kind: "vars", items: [{ name: "total", value: "1", state: "new" }] },
          ],
        },
        {
          title: "d = 2: 6 % 2",
          body: "`d = 2`: first the computation - `6 % 2 = 0` - so 2 is a divisor as well.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "d", value: "2", state: "active" }, { name: "total", value: "1" }] },
            { kind: "calc", left: "6", op: "%", right: "2", result: "0", verdict: "match", verdictText: "remainder 0 → 2 divides 6" },
            { kind: "hash", label: "proper divisors", entries: [{ key: "1", value: "total 1" }] },
          ],
        },
        {
          title: "Add 2: total = 3",
          body: "`total = 1 + 2 = 3` - two divisors found so far.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "hash",
              label: "proper divisors",
              entries: [
                { key: "1", value: "total 1" },
                { key: "2", value: "total 3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "3", state: "new" }] },
          ],
        },
        {
          title: "d = 3: 6 % 3",
          body: "`6 % 3 = 0` - the third candidate divides 6 too.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "d", value: "3", state: "active" }, { name: "total", value: "3" }] },
            { kind: "calc", left: "6", op: "%", right: "3", result: "0", verdict: "match", verdictText: "remainder 0 → 3 divides 6" },
            {
              kind: "hash",
              label: "proper divisors",
              entries: [
                { key: "1", value: "total 1" },
                { key: "2", value: "total 3" },
              ],
            },
          ],
        },
        {
          title: "Add 3: total = 6",
          body: "`total = 3 + 3 = 6`. The proper divisors 1 + 2 + 3 already reach 6 - exactly `num`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
            {
              kind: "hash",
              label: "proper divisors",
              entries: [
                { key: "1", value: "total 1" },
                { key: "2", value: "total 3" },
                { key: "3", value: "total 6", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "6", state: "found" }] },
          ],
        },
        {
          title: "d = 4: 6 % 4 = 2 → skip",
          body: "`6 % 4 = 2`, not 0: 4 is not a divisor, so the `if` body is skipped and `total` stays 6.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "d", value: "4", state: "active" }, { name: "total", value: "6" }] },
            { kind: "calc", left: "6", op: "%", right: "4", result: "2", verdictText: "remainder 2 ≠ 0 → skip" },
            {
              kind: "hash",
              label: "proper divisors",
              entries: [
                { key: "1", value: "total 1" },
                { key: "2", value: "total 3" },
                { key: "3", value: "total 6" },
              ],
            },
          ],
        },
        {
          title: "d = 5: 6 % 5 = 1 → skip",
          body:
            "`6 % 5 = 1` - the last candidate fails too. `range(1, 6)` stops before 6, so the loop is over.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "d", value: "5", state: "active" }, { name: "total", value: "6" }] },
            { kind: "calc", left: "6", op: "%", right: "5", result: "1", verdictText: "remainder 1 ≠ 0 → skip" },
            {
              kind: "hash",
              label: "proper divisors",
              entries: [
                { key: "1", value: "total 1" },
                { key: "2", value: "total 3" },
                { key: "3", value: "total 6" },
              ],
            },
          ],
        },
        {
          title: "6 == 6 → true",
          body:
            "Compare total with num: `6 == 6` - 6 is perfect (the smallest one).\n\nFor 7 the same scan ends with `total = 1`, and `1 != 7` → false. Every d below num is tested, which is O(n) work.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "proper divisors of 6",
              entries: [
                { key: "1", value: "total 1", state: "found" },
                { key: "2", value: "total 3", state: "found" },
                { key: "3", value: "total 6", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "6" }, { name: "num", value: "6" }] },
            { kind: "answer", label: "return", value: "true", sub: "6 = 1 + 2 + 3" },
          ],
        },
      ],
    },
    {
      id: "sqrt-set",
      name: "Sqrt pairs into a set",
      tagline: "Scan d only up to √num and collect each divisor with its partner in a set.",
      time: "O(√n)",
      space: "O(√n)",
      pseudocode: [
        "if num <= 1: return False",
        "limit = isqrt(num)",
        "divisors = set()",
        "for d in 1 .. limit:",
        "    if num % d == 0:",
        "        divisors |= {d, num // d}",
        "return sum(divisors) - num == num",
      ],
      code: `from math import isqrt
def check_perfect_number(num):
    if num <= 1:
        return False
    limit = isqrt(num)
    divisors = set()
    for d in range(1, limit + 1):
        if num % d == 0:
            divisors |= {d, num // d}
    return sum(divisors) - num == num`,
      steps: [
        {
          title: "√7 says d only goes to 2",
          body:
            "If `d` divides `num`, so does its partner `num // d`, and one of the pair is at most √num. So a scan up to `isqrt(num)` finds every divisor - as a pair.\n\n`isqrt(7) = 2`, so only d = 1 and d = 2 need testing.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "vars", items: [{ name: "num", value: "7" }, { name: "limit", value: "2", state: "new" }] },
            { kind: "hash", label: "divisors (set)", entries: [], emptyHint: "empty set" },
          ],
        },
        {
          title: "d = 1: 7 % 1",
          body: "Compute the remainder first: `7 % 1 = 0`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "vars", items: [{ name: "d", value: "1", state: "active" }] },
            { kind: "calc", left: "7", op: "%", right: "1", result: "0", verdict: "match", verdictText: "remainder 0 → divides" },
            { kind: "hash", label: "divisors (set)", entries: [], emptyHint: "nothing yet" },
          ],
        },
        {
          title: "Add the pair 1 and 7",
          body:
            "1 divides 7 and its partner is `7 // 1 = 7`, so both enter the set: `{1, 7}`.\n\nThe pair always multiplies back to num: `1 × 7 = 7`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "7", op: "//", right: "1", result: "7", verdictText: "partner of 1" },
            {
              kind: "hash",
              label: "divisors (set)",
              entries: [
                { key: "1", value: "with 7" },
                { key: "7", value: "with 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "d = 2: 7 % 2 = 1 → skip",
          body:
            "`7 % 2 = 1`, so 2 is not a divisor and the set stays `{1, 7}`. d = 2 was the last value, so the loop ends.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "vars", items: [{ name: "d", value: "2", state: "active" }] },
            { kind: "calc", left: "7", op: "%", right: "2", result: "1", verdictText: "remainder 1 ≠ 0 → skip" },
            {
              kind: "hash",
              label: "divisors (set)",
              entries: [
                { key: "1", value: "with 7" },
                { key: "7", value: "with 1" },
              ],
            },
          ],
        },
        {
          title: "Sum the set: 1 + 7 = 8",
          body:
            "The set holds every divisor of 7 including 7 itself: `1 + 7 = 8`.\n\nA set also counts each divisor once - for 16 the pair {4, 4} collapses to a single 4.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "7", result: "8", verdictText: "sum of all divisors" },
            {
              kind: "hash",
              label: "divisors (set)",
              entries: [
                { key: "1", value: "with 7" },
                { key: "7", value: "with 1" },
              ],
            },
          ],
        },
        {
          title: "8 − 7 = 1 ≠ 7 → false",
          body:
            "Subtract num so only proper divisors remain: `8 − 7 = 1`. Since `1 != 7`, 7 is not perfect.\n\nFor 28 the set would be `{1, 28, 2, 14, 4, 7}` with sum 56, and `56 − 28 = 28` → true. The next approach gets there without the set.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "8", op: "−", right: "7", result: "1", verdict: "too-small", verdictText: "1 ≠ 7 → not perfect" },
            { kind: "answer", label: "return", value: "false", sub: "proper divisors of 7: {1}" },
          ],
        },
      ],
    },
    {
      id: "sqrt-pairs",
      name: "Sqrt pairs, running total",
      tagline: "Same √num scan, but add each pair straight into a total - no set needed.",
      time: "O(√n)",
      space: "O(1)",
      pseudocode: [
        "if num <= 1: return False",
        "total, d = 1, 2",
        "while d * d <= num:",
        "    if num % d == 0:",
        "        total += d",
        "        if d != num // d:",
        "            total += num // d",
        "    d += 1",
        "return total == num",
      ],
      code: `def check_perfect_number(num):
    if num <= 1:
        return False
    total, d = 1, 2
    while d * d <= num:
        if num % d == 0:
            total += d
            if d != num // d:
                total += num // d
        d += 1
    return total == num`,
      steps: [
        {
          title: "Start with 1, the free divisor",
          body:
            "1 divides every number, so seed `total = 1` and begin testing at `d = 2`.\n\nThe loop keeps going while `d * d <= num`: here `2 × 2 = 4 ≤ 28`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "num", value: "28" },
                { name: "total", value: "1" },
                { name: "d", value: "2", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4", verdictText: "4 ≤ 28 → enter the loop" },
          ],
        },
        {
          title: "d = 2: 28 % 2",
          body: "Compute the remainder: `28 % 2 = 0` - 2 divides 28.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "d", value: "2", state: "active" }] },
            { kind: "calc", left: "28", op: "%", right: "2", result: "0", verdict: "match", verdictText: "remainder 0 → divisor" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "Add d: total = 3",
          body: "Add the divisor itself: `total = 1 + 2 = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Partner: 28 // 2 = 14",
          body:
            "Every divisor d comes with a partner `num // d`: `28 // 2 = 14`. Now check the guard: `14 != 2`, so the partner is a different divisor and must be added too.\n\n(When d is the square root - 4 for 16 - the partner equals d and would be double-counted, hence this `if`.)",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "28", op: "//", right: "2", result: "14", verdictText: "14 ≠ 2 → partner is distinct" },
            { kind: "vars", items: [{ name: "d", value: "2" }, { name: "partner", value: "14", state: "new" }] },
          ],
        },
        {
          title: "Add 14: total = 17",
          body: "`total = 3 + 14 = 17`. Both members of the pair {2, 14} are now counted.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "14", result: "17" },
            { kind: "vars", items: [{ name: "total", value: "17", state: "new" }] },
          ],
        },
        {
          title: "d = 3: 28 % 3 = 1 → skip",
          body:
            "`3 × 3 = 9 ≤ 28`, so the loop continues. But `28 % 3 = 1` - nothing to add.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "d", value: "3", state: "active" }, { name: "total", value: "17" }] },
            { kind: "calc", left: "28", op: "%", right: "3", result: "1", verdictText: "remainder 1 ≠ 0 → skip" },
          ],
        },
        {
          title: "d = 4: 28 % 4",
          body: "`28 % 4 = 0` - 4 divides 28.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "d", value: "4", state: "active" }, { name: "total", value: "17" }] },
            { kind: "calc", left: "28", op: "%", right: "4", result: "0", verdict: "match", verdictText: "remainder 0 → divisor" },
          ],
        },
        {
          title: "Add 4: total = 21",
          body: "`total = 17 + 4 = 21`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "17", op: "+", right: "4", result: "21" },
            { kind: "vars", items: [{ name: "total", value: "21", state: "new" }] },
          ],
        },
        {
          title: "Partner 28 // 4 = 7 → add",
          body:
            "`28 // 4 = 7`, and `7 != 4`, so add it: `total = 21 + 7 = 28`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "28", op: "//", right: "4", result: "7", verdictText: "7 ≠ 4 → add" },
            { kind: "calc", left: "21", op: "+", right: "7", result: "28" },
            { kind: "vars", items: [{ name: "total", value: "28", state: "found" }] },
          ],
        },
        {
          title: "d = 5: 28 % 5 = 3 → skip",
          body: "`25 ≤ 28`, so d = 5 is still tested; `28 % 5 = 3`, nothing added.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "d", value: "5", state: "active" }, { name: "total", value: "28" }] },
            { kind: "calc", left: "28", op: "%", right: "5", result: "3", verdictText: "remainder 3 ≠ 0 → skip" },
          ],
        },
        {
          title: "d = 6: 36 > 28 → stop",
          body:
            "`6 × 6 = 36` is bigger than 28, so no new pair can start at 6 or beyond - every larger divisor already appeared as a partner. The loop exits.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "6", op: "×", right: "6", result: "36", verdict: "too-big", verdictText: "36 > 28 → exit loop" },
            { kind: "vars", items: [{ name: "d", value: "6" }, { name: "total", value: "28" }] },
          ],
        },
        {
          title: "28 == 28 → true",
          body:
            "`total == num`: `28 == 28`. The proper divisors 1, 2, 4, 7, 14 really do sum to 28.\n\nEach d is tested once up to √num, so this is O(√n) time with O(1) extra space - the `num <= 1` guard matters because for 1 the seeded total would already equal num.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "num", value: "28" }, { name: "total", value: "28", state: "found" }] },
            { kind: "answer", label: "return", value: "true", sub: "28 = 1 + 2 + 4 + 7 + 14" },
          ],
        },
      ],
    },
  ],
};
