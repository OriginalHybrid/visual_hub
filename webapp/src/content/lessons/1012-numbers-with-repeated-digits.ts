import type { Lesson } from "../../lib/types";

export const numbersWithRepeatedDigits: Lesson = {
  question: 1012,
  statement:
    "Given an integer `n`, return the number of positive integers in the range `[1, n]` that have at least one repeated digit.",
  example: {
    input: "n = 20",
    output: "1",
    explanation: "The only number ≤ 20 with a repeated digit is 11, so the answer is 1.",
  },
  tags: ["Math", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Check every number from 1 to n, digit by digit, with a set.",
      time: "O(n · log n)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for x in 1..n:",
        "    seen = set()",
        "    for digit in str(x):",
        "        if digit in seen:",
        "            count += 1",
        "            break",
        "        seen.add(digit)",
        "return count",
      ],
      code: `def num_dup_digits_at_most_n(n):
    count = 0
    for x in range(1, n + 1):
        seen = set()
        for digit in str(x):
            if digit in seen:
                count += 1
                break
            seen.add(digit)
    return count`,
      steps: [
        {
          title: "Check every x from 1 to 20",
          body:
            "The literal approach: for each number `x`, walk its digits and remember them in a set. As soon as a digit appears twice, `x` counts.\n\nStart with `x = 1`, `seen = {}`, `count = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "digits of x = 1", values: ["1"], chars: true, states: { 0: "active" } },
            { kind: "hash", label: "seen", entries: [], emptyHint: "empty" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 1: digit 1 is new",
          body: "`1` is not in `seen`, so add it. Every digit of 1 was unique - nothing to count.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "digits of x = 1", values: ["1"], chars: true, states: { 0: "visited" } },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "added", state: "new" }] },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "x = 10: digits 1 and 0 are new",
          body: "Next number: `1` is added, then `0` is added - no collision. `count` stays 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "digits of x = 10", values: ["1", "0"], chars: true, states: { 0: "visited", 1: "active" } },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "added" },
                { key: "0", value: "added", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "10" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 11: first 1 added",
          body: "Now `x = 11`. The first digit goes into a fresh `seen`. The second digit is the interesting one.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "digits of x = 11", values: ["1", "1"], chars: true, states: { 0: "visited", 1: "active" } },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "added" }] },
            { kind: "vars", items: [{ name: "x", value: "11" }] },
          ],
        },
        {
          title: "Second 1 is already in seen",
          body: "Look up the second `1`: it is already in the set. That is a repeated digit.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "digits of x = 11", values: ["1", "1"], chars: true, states: { 0: "visited", 1: "found" } },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "duplicate!", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "digit", value: "1" },
                { name: "in seen?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "count = 1, stop this x",
          body: "Increment `count` and `break` out of the digit loop - 11 is already counted, so there is no need to look further.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "count", value: "1", state: "found" },
                { name: "x", value: "11" },
              ],
            },
          ],
        },
        {
          title: "x = 20: 2 and 0 are new",
          body:
            "All numbers up to 20 get checked; the last one, `20`, has two distinct digits, so it adds nothing. `count` is still 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "digits of x = 20", values: ["2", "0"], chars: true, states: { 0: "visited", 1: "active" } },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "2", value: "added" },
                { key: "0", value: "added", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Return count = 1",
          body: "Only 11 had a repeated digit in [1, 20], so the function returns 1.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "only 11 repeats a digit" }],
        },
      ],
    },
    {
      id: "digit-dp",
      name: "Digit DP (bitmask)",
      tagline: "Count numbers with all-distinct digits by placing digits left to right, remembering the mask of used digits.",
      time: "O(d · 2¹⁰ · 10)",
      space: "O(d · 2¹⁰)",
      pseudocode: [
        "dp(pos, mask, tight, started):",
        "    if pos == len(digits):",
        "        return 1 if started else 0",
        "    limit = digits[pos] if tight else 9",
        "    total = 0",
        "    for d in 0..limit:",
        "        if not started and d == 0:",
        "            total += dp(pos+1, mask, tight and d == limit, False)",
        "        elif d not in mask:",
        "            total += dp(pos+1, mask | {d}, tight and d == limit, True)",
        "    return total",
        "answer = n - dp(0, 0, True, False)",
      ],
      code: `from functools import lru_cache

def num_dup_digits_at_most_n(n):
    digits = list(map(int, str(n)))

    @lru_cache(maxsize=None)
    def dp(pos, mask, tight, started):
        if pos == len(digits):
            return 1 if started else 0
        limit = digits[pos] if tight else 9
        total = 0
        for d in range(limit + 1):
            if not started and d == 0:
                total += dp(pos + 1, mask, tight and d == limit, False)
            elif not mask >> d & 1:
                total += dp(pos + 1, mask | 1 << d, tight and d == limit, True)
        return total

    return n - dp(0, 0, True, False)`,
      steps: [
        {
          title: "Count the opposite",
          body:
            "Counting repeated-digit numbers directly is messy, so count numbers whose digits are all distinct and subtract: `answer = n - distinct`.\n\n`dp(pos, mask, tight, started)`: `pos` digits placed, `mask` = digits already used, `tight` = still hugging n's prefix, `started` = a non-zero digit appeared. Start with `dp(0, {}, True, False)`.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dp", args: "pos=0 mask={} tight=True started=False", state: "active" }] },
            { kind: "hash", label: "mask", entries: [], emptyHint: "no digits used" },
            { kind: "array", label: "digits of n", values: [2, 0], pointers: [{ name: "pos", index: 0 }] },
          ],
        },
        {
          title: "limit = digits[0] = 2",
          body:
            "`tight` means the digits chosen so far equal n's prefix, so the next digit cannot exceed n's digit at this position. Compute the limit first: `limit = 2`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "array", label: "digits of n", values: [2, 0], pointers: [{ name: "pos", index: 0 }], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "tight", value: "True" },
                { name: "limit", value: "2" },
              ],
            },
          ],
        },
        {
          title: "d = 0 is a leading zero",
          body:
            "Try the smallest digit. `d = 0` while `started` is false just means 'no digit yet': the mask stays empty and `started` stays false.\n\nIs the next call still tight? `tight and (d == limit)` = `True and (0 == 2)` = `False`, so recurse into `dp(1, {}, False, False)`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "d == limit", left: "0", op: "==", right: "2", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp", args: "pos=1 mask={} tight=False started=False", state: "active" },
                { name: "dp", args: "pos=0 mask={} tight=True started=False", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Not tight → limit = 9",
          body:
            "Since the prefix is now smaller than n's prefix, every digit 0-9 is allowed for the rest of the number: `limit = 9`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "array", label: "digits of n", values: [2, 0], pointers: [{ name: "pos", index: 1 }], states: { 0: "visited", 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "tight", value: "False" },
                { name: "limit", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Another leading 0 → base case 0",
          body:
            "`d = 0` is again a leading zero, so we reach `pos == len(digits)` with `started = False`. The base case returns `0` - the all-zero path is not a positive number.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp", args: "pos=2 started=False → 0", state: "returning" },
                { name: "dp", args: "pos=1 mask={} tight=False started=False", state: "waiting" },
                { name: "dp", args: "pos=0 mask={} tight=True started=False", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "d = 1..9: nine 1-digit numbers",
          body:
            "Every other digit at `pos = 1` starts the number: mask `{d}`, `started = True`, then the base case returns 1. Nine choices × 1 completion = 9 numbers (1 through 9).",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "one-digit numbers", left: "9", op: "×", right: "1", result: "9" },
            { kind: "vars", items: [{ name: "subtotal", value: "9" }] },
          ],
        },
        {
          title: "Back at pos 0: d = 1 gives 9 more",
          body:
            "Return to the outer call and try `d = 1`. The mask becomes `{1}` and `tight and (1 == 2)` is `False`, so the second digit can be anything except 1: `0, 2, 3, ..., 9` - 9 numbers (10, 12..19).\n\nRunning total: 9 + 9 = 18.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "mask", entries: [{ key: "1", value: "used", state: "active" }] },
            { kind: "calc", label: "running total", left: "9", op: "+", right: "9", result: "18" },
          ],
        },
        {
          title: "d = 2 stays tight → limit 0",
          body:
            "`d = 2` equals the limit, so `tight` stays `True` and the next limit is n's second digit: `0`. Only `d = 0` fits, the mask becomes `{2, 0}`, and the number 20 is counted.\n\nTotal distinct numbers: 18 + 1 = 19.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "mask",
              entries: [
                { key: "2", value: "used", state: "active" },
                { key: "0", value: "used", state: "new" },
              ],
            },
            { kind: "array", label: "digits of n", values: [2, 0], pointers: [{ name: "pos", index: 1 }], states: { 0: "visited", 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "tight", value: "True" },
                { name: "limit", value: "0" },
                { name: "distinct", value: "19" },
              ],
            },
          ],
        },
        {
          title: "answer = 20 − 19 = 1",
          body:
            "`dp` counted 19 numbers in [1, 20] whose digits are all distinct. Every other number has a repeat: `20 - 19 = 1`.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              left: "20",
              op: "−",
              right: "19",
              result: "1",
              verdict: "match",
              verdictText: "numbers with a repeated digit",
            },
            { kind: "answer", label: "return", value: "1", sub: "only 11 repeats a digit" },
          ],
        },
      ],
    },
    {
      id: "prefix-combinatorics",
      name: "Prefix combinatorics",
      tagline: "Count shorter numbers with permutations, then walk n's prefix and count the smaller branches.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        "distinct = 0",
        "for length in 1..k-1:",
        "    distinct += 9 * perm(9, length - 1)",
        "used = set()",
        "for i, d in enumerate(digits):",
        "    for x in (1 if i == 0 else 0)..d-1:",
        "        if x not in used:",
        "            distinct += perm(9 - i, k - i - 1)",
        "    if d in used:",
        "        return n - distinct",
        "    used.add(d)",
        "distinct += 1    # n itself has distinct digits",
        "return n - distinct",
      ],
      code: `from math import perm

def num_dup_digits_at_most_n(n):
    digits = list(map(int, str(n)))
    k = len(digits)
    distinct = 0
    for length in range(1, k):
        distinct += 9 * perm(9, length - 1)
    used = set()
    for i, d in enumerate(digits):
        for x in range(1 if i == 0 else 0, d):
            if x not in used:
                distinct += perm(9 - i, k - i - 1)
        if d in used:
            return n - distinct
        used.add(d)
    distinct += 1
    return n - distinct`,
      steps: [
        {
          title: "Shorter numbers are always ≤ n",
          body:
            "Every number with fewer digits than n is automatically in range. For a length L: 9 choices for the first digit (1-9), then `perm(9, L-1)` for the rest - 0 plus the 8 unused non-zero digits remain.\n\nWith `n = 20`, `k = 2`, so only L = 1 is counted here.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            { kind: "array", label: "digits of n", values: [2, 0], caption: "k = 2 digits" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "distinct", value: "0" },
              ],
            },
          ],
        },
        {
          title: "L = 1: 9 × perm(9, 0) = 9",
          body:
            "For one-digit numbers the first digit has 9 choices and there is nothing left to fill: `perm(9, 0) = 1`. So 9 numbers (1-9) have distinct digits.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "9", op: "×", right: "1", result: "9" },
            { kind: "vars", items: [{ name: "distinct", value: "9", state: "found" }] },
          ],
        },
        {
          title: "i = 0, d = 2: count smaller first digits",
          body:
            "Now walk n's own digits and count numbers that share the prefix so far but drop below n at position i. At `i = 0`, `x` runs over `1..d-1 = 1..1`, so `x = 1`.\n\n`used` is empty, so 1 is allowed: fix it as the first digit, and the remaining position can take any of the 9 other digits: `perm(9, 1) = 9`. `distinct = 9 + 9 = 18`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "used", entries: [], emptyHint: "nothing fixed yet" },
            { kind: "calc", label: "perm(9, 1)", left: "9", op: "×", right: "1", result: "9" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "distinct", value: "18", state: "found" },
              ],
            },
          ],
        },
        {
          title: "d = 2 is fresh → used = {2}",
          body: "After counting the smaller choices, follow n's actual digit. `2` is not in `used`, so add it and move to the next position.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "array", label: "digits of n", values: [2, 0], pointers: [{ name: "i", index: 0 }], states: { 0: "active" } },
            { kind: "hash", label: "used", entries: [{ key: "2", value: "used", state: "new" }] },
          ],
        },
        {
          title: "i = 1, d = 0: no smaller x",
          body: "At the last position `x` runs over `range(0, 0)` - empty - so this digit adds no numbers. The inner loop body simply never runs.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "array", label: "digits of n", values: [2, 0], pointers: [{ name: "i", index: 1 }], states: { 0: "visited", 1: "active" } },
            { kind: "vars", items: [{ name: "x range", value: "0..-1 (empty)" }] },
          ],
        },
        {
          title: "0 is fresh → used = {2, 0}",
          body: "`0` is not in `used` either, so it joins the set. The whole number 20 has now been matched digit by digit without a repeat.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "2", value: "used" },
                { key: "0", value: "used", state: "new" },
              ],
            },
          ],
        },
        {
          title: "n itself is distinct too",
          body: "The loop never hit a digit already in `used`, so 20 itself also has distinct digits and was not counted yet: `distinct = 18 + 1 = 19`.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "18", op: "+", right: "1", result: "19" },
            { kind: "vars", items: [{ name: "distinct", value: "19", state: "found" }] },
          ],
        },
        {
          title: "Answer: 20 − 19 = 1",
          body: "There are 19 numbers in [1, 20] with distinct digits, so the rest have a repeat: `20 - 19 = 1`.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              left: "20",
              op: "−",
              right: "19",
              result: "1",
              verdict: "match",
              verdictText: "with a repeated digit",
            },
            { kind: "answer", label: "return", value: "1", sub: "only 11 repeats a digit" },
          ],
        },
      ],
    },
  ],
};
