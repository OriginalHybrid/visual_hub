import type { Lesson } from "../../lib/types";

export const simplifiedFractions: Lesson = {
  question: 1447,
  statement:
    "Given an integer `n`, return every fraction strictly between 0 and 1 whose denominator is at most `n`, each written as `\"a/b\"` in lowest terms. Each simplified fraction appears exactly once; the order does not matter.",
  example: {
    input: "n = 4",
    output: '["1/2", "1/3", "1/4", "2/3", "3/4"]',
    explanation: "2/4 is not listed because it simplifies to 1/2.",
  },
  tags: ["Math", "String", "Enumeration"],
  approaches: [
    {
      id: "normalize-into-set",
      name: "Normalize into a set",
      tagline: "Enumerate every a/b, reduce it by its gcd, and let a set remove the duplicates.",
      time: "O(n² log n)",
      space: "O(n²)",
      pseudocode: [
        "seen = set()",
        "for b in range(2, n + 1):",
        "    for a in range(1, b):",
        "        g = gcd(a, b)",
        "        seen.add((a // g, b // g))",
        'return [f"{a}/{b}" for a, b in seen]',
      ],
      code: `from math import gcd


def simplified_fractions(n):
    seen = set()
    for b in range(2, n + 1):
        for a in range(1, b):
            g = gcd(a, b)
            seen.add((a // g, b // g))
    return [f"{a}/{b}" for a, b in seen]`,
      steps: [
        {
          title: "Try every a/b with b ≤ n",
          body:
            "For `n = 4` there are 6 pairs with `1 ≤ a < b ≤ 4`: `1/2`, `1/3`, `2/3`, `1/4`, `2/4`, `3/4`.\n\nSome of them are the same fraction in disguise (`2/4` is `1/2`). We reduce each pair to lowest terms and store it in a set, which keeps only one copy of each.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidate pairs",
              values: ["1/2", "1/3", "2/3", "1/4", "2/4", "3/4"],
              pointers: [{ name: "next", index: 0 }],
              caption: "every a/b with 1 ≤ a < b ≤ 4",
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "empty set" },
            { kind: "vars", items: [{ name: "n", value: "4" }, { name: "pairs", value: "6" }] },
          ],
        },
        {
          title: "gcd(1, 2) = 1",
          body:
            "Take the first pair, `a = 1`, `b = 2`. The gcd is the largest number dividing both - here `gcd(1, 2) = 1`.\n\nDividing by `g` will produce the lowest-terms version of the fraction.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidate pairs",
              values: ["1/2", "1/3", "2/3", "1/4", "2/4", "3/4"],
              states: { 0: "active" },
              pointers: [{ name: "next", index: 0 }],
            },
            { kind: "calc", left: "1", op: "gcd", right: "2", result: "1" },
          ],
        },
        {
          title: "Store (1, 2) as 1/2",
          body:
            "Divide both parts by `g = 1`: `1 // 1 = 1` and `2 // 1 = 2`. The set gains the reduced pair `(1, 2)`.\n\nNothing was simplified here - `1/2` was already in lowest terms.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate pairs",
              values: ["1/2", "1/3", "2/3", "1/4", "2/4", "3/4"],
              states: { 0: "visited" },
              pointers: [{ name: "next", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "1/2", value: "(1, 2)", state: "new" }] },
            { kind: "vars", items: [{ name: "a // g", value: "1" }, { name: "b // g", value: "2" }] },
          ],
        },
        {
          title: "b = 3: gcd(1, 3) and gcd(2, 3)",
          body:
            "Move to denominator `b = 3`, which has two numerators. Both `gcd(1, 3) = 1` and `gcd(2, 3) = 1` - a prime denominator shares no factor with anything smaller than it.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidate pairs",
              values: ["1/2", "1/3", "2/3", "1/4", "2/4", "3/4"],
              states: { 0: "visited", 1: "compare", 2: "compare" },
            },
            { kind: "calc", left: "1", op: "gcd", right: "3", result: "1" },
            { kind: "calc", left: "2", op: "gcd", right: "3", result: "1" },
          ],
        },
        {
          title: "Store 1/3 and 2/3",
          body:
            "Each pair is already reduced, so the set grows by two rows: `1/3` and `2/3`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate pairs",
              values: ["1/2", "1/3", "2/3", "1/4", "2/4", "3/4"],
              states: { 1: "found", 2: "found" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1/2", value: "(1, 2)" },
                { key: "1/3", value: "(1, 3)", state: "new" },
                { key: "2/3", value: "(2, 3)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "b = 4, a = 2: gcd(2, 4) = 2",
          body:
            "Now the interesting case: `a = 2`, `b = 4`. Both are even, so `gcd(2, 4) = 2` - this fraction can be simplified.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidate pairs",
              values: ["1/2", "1/3", "2/3", "1/4", "2/4", "3/4"],
              states: { 4: "active" },
              pointers: [{ name: "next", index: 4 }],
            },
            { kind: "calc", left: "2", op: "gcd", right: "4", result: "2" },
          ],
        },
        {
          title: "2/4 reduces to (1, 2) - already there",
          body:
            "Divide by 2: `2 // 2 = 1` and `4 // 2 = 2`, so `2/4` is really `1/2`.\n\nThe set already contains `(1, 2)` from earlier, so adding it changes nothing. This is exactly why we use a set instead of a list.",
          pseudoLine: 5,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why a set of tuples",
            text: "Two fractions are equal exactly when their reduced (numerator, denominator) pairs are equal - so the pair is a perfect identity for the fraction.",
          },
          visual: [
            {
              kind: "array",
              label: "candidate pairs",
              values: ["1/2", "1/3", "2/3", "1/4", "2/4", "3/4"],
              states: { 4: "out" },
              pointers: [{ name: "next", index: 4 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1/2", value: "(1, 2)", state: "found" },
                { key: "1/3", value: "(1, 3)" },
                { key: "2/3", value: "(2, 3)" },
              ],
            },
            { kind: "vars", items: [{ name: "a // g", value: "1" }, { name: "b // g", value: "2" }] },
          ],
        },
        {
          title: "Store 1/4 and 3/4",
          body:
            "The two remaining pairs are coprime (`gcd(1, 4) = 1`, `gcd(3, 4) = 1`), so they enter the set unchanged. The enumeration is complete.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate pairs",
              values: ["1/2", "1/3", "2/3", "1/4", "2/4", "3/4"],
              states: { 1: "found", 2: "found", 3: "found", 4: "out", 5: "found" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1/2", value: "(1, 2)" },
                { key: "1/3", value: "(1, 3)" },
                { key: "2/3", value: "(2, 3)" },
                { key: "1/4", value: "(1, 4)", state: "new" },
                { key: "3/4", value: "(3, 4)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the five fractions",
          body:
            "The set holds 5 reduced pairs, so the list comprehension formats them as strings.\n\nSet order is arbitrary - LeetCode accepts any order.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "seen (final)",
              entries: [
                { key: "1/2", value: "(1, 2)" },
                { key: "1/3", value: "(1, 3)" },
                { key: "2/3", value: "(2, 3)" },
                { key: "1/4", value: "(1, 4)" },
                { key: "3/4", value: "(3, 4)" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '["1/2", "1/3", "2/3", "1/4", "3/4"]',
              sub: "one possible order - any order is accepted",
            },
          ],
        },
      ],
    },
    {
      id: "gcd-check",
      name: "GCD check",
      tagline: "Skip the set: a fraction is already simplified exactly when gcd(a, b) == 1.",
      time: "O(n² log n)",
      space: "O(n²) for the output",
      pseudocode: [
        "result = []",
        "for b in range(2, n + 1):",
        "    for a in range(1, b):",
        "        if gcd(a, b) == 1:",
        '            result.append(f"{a}/{b}")',
        "return result",
      ],
      code: `from math import gcd


def simplified_fractions(n):
    result = []
    for b in range(2, n + 1):
        for a in range(1, b):
            if gcd(a, b) == 1:
                result.append(f"{a}/{b}")
    return result`,
      steps: [
        {
          title: "No set - test each pair",
          body:
            "A fraction `a/b` is in lowest terms exactly when `a` and `b` share no common factor, i.e. `gcd(a, b) == 1`.\n\nSo instead of reducing and deduplicating, just keep the pairs that pass the test. `result` starts empty.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidate pairs",
              values: ["1/2", "1/3", "2/3", "1/4", "2/4", "3/4"],
              pointers: [{ name: "next", index: 0 }],
              caption: "every a/b with 1 ≤ a < b ≤ 4",
            },
            { kind: "array", label: "result", values: [] },
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "gcd(1, 2) = 1",
          body: "Compute the gcd of the first pair: `gcd(1, 2) = 1`. That is the whole test.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidate pairs",
              values: ["1/2", "1/3", "2/3", "1/4", "2/4", "3/4"],
              states: { 0: "compare" },
              pointers: [{ name: "next", index: 0 }],
            },
            { kind: "calc", left: "1", op: "gcd", right: "2", result: "1", verdict: "match", verdictText: "coprime" },
          ],
        },
        {
          title: "Append 1/2",
          body: "The condition is true, so `1/2` is appended to `result`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate pairs",
              values: ["1/2", "1/3", "2/3", "1/4", "2/4", "3/4"],
              states: { 0: "found" },
              pointers: [{ name: "next", index: 0 }],
            },
            { kind: "array", label: "result", values: ["1/2"] },
          ],
        },
        {
          title: "b = 3: two gcds, both 1",
          body:
            "For denominator 3: `gcd(1, 3) = 1` and `gcd(2, 3) = 1`. Both pairs pass.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidate pairs",
              values: ["1/2", "1/3", "2/3", "1/4", "2/4", "3/4"],
              states: { 0: "found", 1: "compare", 2: "compare" },
            },
            { kind: "calc", left: "1", op: "gcd", right: "3", result: "1", verdict: "match", verdictText: "coprime" },
            { kind: "calc", left: "2", op: "gcd", right: "3", result: "1", verdict: "match", verdictText: "coprime" },
          ],
        },
        {
          title: "Append 1/3 and 2/3",
          body: "`result` grows to three fractions.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate pairs",
              values: ["1/2", "1/3", "2/3", "1/4", "2/4", "3/4"],
              states: { 1: "found", 2: "found" },
            },
            { kind: "array", label: "result", values: ["1/2", "1/3", "2/3"] },
          ],
        },
        {
          title: "gcd(1, 4) = 1",
          body: "Denominator 4 starts with `a = 1`: `gcd(1, 4) = 1`, so `1/4` will be kept.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidate pairs",
              values: ["1/2", "1/3", "2/3", "1/4", "2/4", "3/4"],
              states: { 3: "compare" },
            },
            { kind: "calc", left: "1", op: "gcd", right: "4", result: "1", verdict: "match", verdictText: "coprime" },
          ],
        },
        {
          title: "Append 1/4",
          body: "`result` becomes `1/2, 1/3, 2/3, 1/4`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate pairs",
              values: ["1/2", "1/3", "2/3", "1/4", "2/4", "3/4"],
              states: { 3: "found" },
            },
            { kind: "array", label: "result", values: ["1/2", "1/3", "2/3", "1/4"] },
          ],
        },
        {
          title: "gcd(2, 4) = 2",
          body:
            "Next pair `2/4`: both numbers are even, so `gcd(2, 4) = 2` - not 1.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidate pairs",
              values: ["1/2", "1/3", "2/3", "1/4", "2/4", "3/4"],
              states: { 4: "active" },
              pointers: [{ name: "next", index: 4 }],
            },
            { kind: "calc", left: "2", op: "gcd", right: "4", result: "2" },
          ],
        },
        {
          title: "Not coprime → skip 2/4",
          body:
            "`gcd(2, 4) == 1` is false, so the `if` body never runs and `2/4` is skipped. It is just `1/2` with both parts doubled - and `1/2` is already in `result`.",
          pseudoLine: 4,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why gcd == 1 means lowest terms",
            text: "If g = gcd(a, b) > 1, both parts could be divided by g - not reduced. If g = 1, no number above 1 divides both, so nothing can be cancelled.",
          },
          visual: [
            {
              kind: "array",
              label: "candidate pairs",
              values: ["1/2", "1/3", "2/3", "1/4", "2/4", "3/4"],
              states: { 4: "out" },
              pointers: [{ name: "next", index: 4 }],
            },
            { kind: "vars", items: [{ name: "gcd == 1?", value: "False", state: "muted" }] },
            { kind: "array", label: "result (unchanged)", values: ["1/2", "1/3", "2/3", "1/4"] },
          ],
        },
        {
          title: "gcd(3, 4) = 1",
          body: "The last pair: `gcd(3, 4) = 1`, so `3/4` passes too.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidate pairs",
              values: ["1/2", "1/3", "2/3", "1/4", "2/4", "3/4"],
              states: { 5: "compare" },
            },
            { kind: "calc", left: "3", op: "gcd", right: "4", result: "1", verdict: "match", verdictText: "coprime" },
          ],
        },
        {
          title: "Append 3/4",
          body: "`result` ends with all five simplified fractions.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate pairs",
              values: ["1/2", "1/3", "2/3", "1/4", "2/4", "3/4"],
              states: { 5: "found" },
            },
            { kind: "array", label: "result", values: ["1/2", "1/3", "2/3", "1/4", "3/4"] },
          ],
        },
        {
          title: "Return five fractions",
          body:
            "Both loops are exhausted, so return `result`.\n\nOne gcd per candidate pair - no set, no string parsing, no duplicates by construction.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["1/2", "1/3", "2/3", "1/4", "3/4"]',
              sub: "O(n² log n) time",
            },
          ],
        },
      ],
    },
    {
      id: "farey-neighbours",
      name: "Farey neighbours",
      tagline: "Consecutive reduced fractions satisfy bc − ad = 1, so the next one can be computed - no gcd per pair.",
      time: "O(R), R = number of fractions",
      space: "O(R) for the output, O(1) extra",
      pseudocode: [
        "result = []",
        "a, b, c, d = 0, 1, 1, n",
        "while d > 1:",
        '    result.append(f"{c}/{d}")',
        "    k = (n + b) // d",
        "    a, b, c, d = c, d, k * c - a, k * d - b",
        "return result",
      ],
      code: `def simplified_fractions(n):
    result = []
    a, b, c, d = 0, 1, 1, n
    while d > 1:
        result.append(f"{c}/{d}")
        k = (n + b) // d
        a, b, c, d = c, d, k * c - a, k * d - b
    return result`,
      steps: [
        {
          title: "Seed two Farey neighbours",
          body:
            "The reduced fractions with denominator ≤ n, sorted, form the Farey sequence. Two neighbours `a/b < c/d` in it always satisfy `b·c − a·d = 1`.\n\nStart with `0/1` and `1/n` - nothing can sit between them, because any fraction there would need a denominator larger than n.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "No gcd anywhere",
            text: "The recurrence uses only +, -, * and //, and it always lands on a reduced fraction: a common divisor of k·c − a and k·d − b would have to divide bc − ad = 1.",
          },
          visual: [
            {
              kind: "vars",
              label: "neighbours",
              items: [
                { name: "a/b", value: "0/1" },
                { name: "c/d", value: "1/4", state: "active" },
                { name: "n", value: "4" },
              ],
            },
            { kind: "array", label: "result", values: [] },
          ],
        },
        {
          title: "Append 1/4",
          body:
            "`c/d` is always the next fraction in order, so append it. The first fraction after 0 is `1/4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "result", values: ["1/4"] },
            { kind: "vars", items: [{ name: "c/d", value: "1/4", state: "new" }] },
          ],
        },
        {
          title: "k = (4 + 1) // 4 = 1",
          body:
            "To find the fraction after `c/d`, the Farey recurrence needs `k = (n + b) // d` - how many times `c/d` fits before overshooting.\n\nWith `b = 1`, `d = 4`, `n = 4`: `k = 5 // 4 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "k = (n + b) // d",
              left: "(4 + 1)",
              op: "//",
              right: "4",
              result: "1",
            },
            { kind: "vars", items: [{ name: "a/b", value: "0/1" }, { name: "c/d", value: "1/4" }] },
          ],
        },
        {
          title: "Next numerator 1·1 − 0, denominator 1·4 − 1",
          body:
            "The next fraction is `(k·c − a) / (k·d − b)`. Numerator: `1·1 − 0 = 1`. Denominator: `1·4 − 1 = 3`.\n\nSo the next fraction is `1/3`, and `1/4` becomes the left neighbour.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "numerator", left: "1 × 1", op: "−", right: "0", result: "1" },
            { kind: "calc", label: "denominator", left: "1 × 4", op: "−", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "a/b", value: "1/4", state: "muted" },
                { name: "c/d", value: "1/3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Append 1/3",
          body: "The new `c/d` is appended: `result` is now `[1/4, 1/3]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "result", values: ["1/4", "1/3"] },
            { kind: "vars", items: [{ name: "c/d", value: "1/3", state: "new" }] },
          ],
        },
        {
          title: "k = (4 + 4) // 3 = 2",
          body:
            "Again: `b = 4`, `d = 3`, so `k = 8 // 3 = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "k = (n + b) // d",
              left: "(4 + 4)",
              op: "//",
              right: "3",
              result: "2",
            },
            { kind: "vars", items: [{ name: "a/b", value: "1/4" }, { name: "c/d", value: "1/3" }] },
          ],
        },
        {
          title: "Next: 2·1 − 1 over 2·3 − 4",
          body:
            "Numerator: `2·1 − 1 = 1`. Denominator: `2·3 − 4 = 2`. The next fraction is `1/2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "numerator", left: "2 × 1", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "denominator", left: "2 × 3", op: "−", right: "4", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "a/b", value: "1/3", state: "muted" },
                { name: "c/d", value: "1/2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Keep going: 2/3 then 3/4",
          body:
            "The same two lines repeat. From `1/2`: `k = (4 + 3) // 2 = 3` gives `(3·1 − 1)/(3·2 − 3) = 2/3`. From `2/3`: `k = (4 + 2) // 3 = 2` gives `(2·2 − 1)/(2·3 − 2) = 3/4`.\n\nEach step appends one fraction, already in order and already reduced.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "result", values: ["1/4", "1/3", "1/2", "2/3", "3/4"] },
            { kind: "vars", items: [{ name: "a/b", value: "2/3" }, { name: "c/d", value: "3/4", state: "new" }] },
          ],
        },
        {
          title: "d = 1 → stop",
          body:
            "From `3/4`: `k = (4 + 3) // 4 = 1` gives `(1·3 − 2)/(1·4 − 3) = 1/1`.\n\nNow `d = 1`, so the while condition `d > 1` fails - we reached the right end of the interval and the loop stops.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "a/b", value: "3/4" }, { name: "c/d", value: "1/1", state: "muted" }] },
            { kind: "vars", items: [{ name: "d > 1?", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Return the sorted list",
          body:
            "Unlike the other approaches, the fractions come out already sorted by value and already reduced - neither property needed a sort or a gcd.\n\nTotal work is proportional to the number of answers R ≈ 3n²/π².",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["1/4", "1/3", "1/2", "2/3", "3/4"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["1/4", "1/3", "1/2", "2/3", "3/4"]',
              sub: "O(R) time · no gcd calls",
            },
          ],
        },
      ],
    },
  ],
};
