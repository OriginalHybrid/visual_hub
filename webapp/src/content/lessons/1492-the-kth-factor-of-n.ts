import type { Lesson } from "../../lib/types";

export const kthFactor: Lesson = {
  question: 1492,
  statement:
    "Given two positive integers `n` and `k`, return the k-th factor of `n` when all factors are listed in ascending order, or `-1` if `n` has fewer than `k` factors. An integer `i` is a factor when `n % i == 0`.",
  example: {
    input: "n = 12, k = 3",
    output: "3",
    explanation: "The factors of 12 are [1, 2, 3, 4, 6, 12]; the 3rd one is 3.",
  },
  tags: ["Math", "Number Theory", "Enumeration"],
  approaches: [
    {
      id: "scan-every-candidate",
      name: "Brute force scan",
      tagline: "Test every i from 1 to n and count factors down from k.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i in 1..n:",
        "    if n % i == 0:",
        "        k -= 1",
        "        if k == 0:",
        "            return i",
        "return -1",
      ],
      code: `def kth_factor(n, k):
    for i in range(1, n + 1):
        if n % i == 0:
            k -= 1
            if k == 0:
                return i
    return -1`,
      steps: [
        {
          title: "Walk i upward from 1",
          body:
            "Factors are exactly the numbers that divide `n`, and scanning `i = 1, 2, 3, ...` meets them in ascending order for free.\n\nCount them down with `k`: when `k` reaches 0, the current `i` is the k-th factor. Start with `n = 12`, `k = 3`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "candidates i",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              states: { 0: "active" },
              pointers: [{ name: "i = 1", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "12" },
                { name: "k", value: "3" },
                { name: "factors found", value: "0" },
              ],
            },
          ],
        },
        {
          title: "12 % 1 = 0 → 1 divides",
          body:
            "Compute the remainder first: 1 goes into 12 twelve times, remainder 0.\n\nA remainder of 0 means `i = 1` is a factor, so the body of the `if` runs.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "candidates i",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              states: { 0: "compare" },
              pointers: [{ name: "i = 1", index: 0 }],
            },
            {
              kind: "calc",
              label: "n % i",
              left: "12",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → 1 is a factor",
            },
          ],
        },
        {
          title: "First factor: k 3 → 2",
          body:
            "One factor down: `3 - 1 = 2`.\n\n`k` is not 0 yet, so 1 is not the 3rd factor. The loop moves on to `i = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidates i",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              states: { 0: "found" },
              pointers: [{ name: "i = 1", index: 0 }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "factors found", value: "1" },
              ],
            },
          ],
        },
        {
          title: "12 % 2 = 0 → 2 divides",
          body: "12 is even, so 2 divides it exactly: `12 % 2 = 0`.\n\nThat is the second factor.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "candidates i",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "i = 2", index: 1 }],
            },
            {
              kind: "calc",
              label: "n % i",
              left: "12",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → 2 is a factor",
            },
          ],
        },
        {
          title: "Second factor: k 2 → 1",
          body:
            "`2 - 1 = 1`, still not 0.\n\nOn to `i = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidates i",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i = 2", index: 1 }],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "factors found", value: "2" },
              ],
            },
          ],
        },
        {
          title: "12 % 3 = 0 → 3 divides",
          body: "3 × 4 = 12, so `12 % 3 = 0` - the third factor.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "candidates i",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              states: { 0: "found", 1: "found", 2: "compare" },
              pointers: [{ name: "i = 3", index: 2 }],
            },
            {
              kind: "calc",
              label: "n % i",
              left: "12",
              op: "%",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → 3 is a factor",
            },
          ],
        },
        {
          title: "Third factor: k 1 → 0",
          body:
            "`1 - 1 = 0`: the counter is exhausted, so the next line returns `i = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidates i",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "i = 3", index: 2, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "k = 0 → 3rd factor found",
            },
            { kind: "vars", items: [{ name: "k", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "The 3rd factor of 12 is 3. The scan stops here even though 4, 6 and 12 also divide 12 - they are factors 4, 5 and 6, beyond what we needed.\n\nWorst case (k bigger than the factor count, for example n prime and k = 3) every candidate up to n is tested, so this is O(n).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidates i",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "muted",
                4: "muted",
                5: "muted",
                6: "muted",
                7: "muted",
                8: "muted",
                9: "muted",
                10: "muted",
                11: "muted",
              },
            },
            { kind: "answer", label: "return", value: "3", sub: "the 3rd factor of 12" },
          ],
        },
      ],
    },
    {
      id: "factor-pairs-sort",
      name: "Factor pairs + sort",
      tagline: "Every factor has a partner around √n, so test only i ≤ √n and sort what you collect.",
      time: "O(√n log n)",
      space: "O(√n)",
      pseudocode: [
        "factors = []",
        "i = 1",
        "while i * i <= n:",
        "    if n % i == 0:",
        "        factors.append(i)",
        "        if i != n // i:",
        "            factors.append(n // i)",
        "    i += 1",
        "factors.sort()",
        "return factors[k - 1] if k <= len(factors) else -1",
      ],
      code: `def kth_factor(n, k):
    factors = []
    i = 1
    while i * i <= n:
        if n % i == 0:
            factors.append(i)
            if i != n // i:
                factors.append(n // i)
        i += 1
    factors.sort()
    return factors[k - 1] if k <= len(factors) else -1`,
      steps: [
        {
          title: "Only i up to √n can be the small half",
          body:
            "√12 ≈ 3.46, so `i * i <= 12` means `i ≤ 3`. Any factor bigger than that is the partner `n // i` of a small divisor we will meet.\n\nOne short loop therefore sees every factor. Start with an empty list and `i = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "i values to test",
              values: [1, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "i = 1", index: 0 }],
              caption: "4 is shown only because the loop checks 4 * 4 before stopping",
            },
            { kind: "hash", label: "factor pairs", entries: [], emptyHint: "nothing collected yet" },
            { kind: "vars", items: [{ name: "n", value: "12" }, { name: "k", value: "3" }] },
          ],
        },
        {
          title: "12 % 1 = 0 → 1 divides",
          body: "Remainder 0, so `i = 1` is a factor - and so is its partner `12 // 1 = 12`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "i values to test",
              values: [1, 2, 3, 4],
              states: { 0: "compare" },
              pointers: [{ name: "i = 1", index: 0 }],
            },
            {
              kind: "calc",
              label: "n % i",
              left: "12",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → factor",
            },
          ],
        },
        {
          title: "Record the pair 1 ↔ 12",
          body:
            "Append the small factor (1) and, because `1 != 12 // 1`, the partner 12 as well.\n\nThe partner check matters for squares: with `n = 4`, `i = 2` gives `2 == 4 // 2`, and 2 must be recorded once, not twice.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why the i != n // i check",
            text: "For a perfect square the two halves are the same number, so appending both would duplicate the square root.",
          },
          visual: [
            {
              kind: "hash",
              label: "factor pairs",
              entries: [{ key: "1", value: "12", state: "new" }],
            },
            {
              kind: "array",
              label: "factors",
              values: [1, 12],
              states: { 0: "found", 1: "found" },
              caption: "unsorted - pairs arrive in order of the small half",
            },
          ],
        },
        {
          title: "12 % 2 = 0 → 2 divides",
          body: "`2 * 2 = 4 ≤ 12` and `12 % 2 = 0`: the pair is `2 ↔ 12 // 2 = 6`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "i values to test",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i = 2", index: 1 }],
            },
            {
              kind: "calc",
              label: "n % i",
              left: "12",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → factor",
            },
          ],
        },
        {
          title: "Record the pair 2 ↔ 6",
          body: "`2 != 6`, so both are appended: the list becomes `[1, 12, 2, 6]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "factor pairs",
              entries: [
                { key: "1", value: "12" },
                { key: "2", value: "6", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "factors",
              values: [1, 12, 2, 6],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "12 % 3 = 0 → 3 divides",
          body: "`3 * 3 = 9 ≤ 12` and `12 % 3 = 0`: the last pair is `3 ↔ 12 // 3 = 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "i values to test",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i = 3", index: 2 }],
            },
            {
              kind: "calc",
              label: "n % i",
              left: "12",
              op: "%",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → factor",
            },
          ],
        },
        {
          title: "Record the pair 3 ↔ 4",
          body: "`3 != 4`, so both are appended: `[1, 12, 2, 6, 3, 4]`. All six factors are now collected.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "factor pairs",
              entries: [
                { key: "1", value: "12" },
                { key: "2", value: "6" },
                { key: "3", value: "4", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "factors",
              values: [1, 12, 2, 6, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "4 * 4 = 16 > 12 → stop",
          body:
            "The next check fails: `4 * 4 = 16` is bigger than 12, so the while loop ends.\n\nGoing past √n would only rediscover factors as partners.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "i values to test",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out" },
              pointers: [{ name: "i = 4", index: 3, tone: "muted" }],
            },
            {
              kind: "calc",
              left: "4",
              op: "×",
              right: "4",
              result: "16",
              verdict: "too-big",
              verdictText: "16 > 12 → loop ends",
            },
          ],
        },
        {
          title: "Sort the collected factors",
          body:
            "Pairs were appended small-then-large, so the list is shuffled: `[1, 12, 2, 6, 3, 4]`.\n\nSorting restores the ascending factor list from the statement: `[1, 2, 3, 4, 6, 12]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "before sort",
              values: [1, 12, 2, 6, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "array",
              label: "after sort",
              values: [1, 2, 3, 4, 6, 12],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
          ],
        },
        {
          title: "Pick factors[k - 1] = factors[2]",
          body:
            "`k = 3` and the list holds 6 entries, so index `k - 1 = 2` exists: `factors[2] = 3`.\n\nIf k were larger than the number of factors the same expression returns -1.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "factors",
              values: [1, 2, 3, 4, 6, 12],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "k - 1 = 2", index: 2, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "3", sub: "factors[3 - 1] of [1, 2, 3, 4, 6, 12]" },
          ],
        },
      ],
    },
    {
      id: "u-shaped-walk",
      name: "Up-and-down walk",
      tagline: "Count small factors upward, then their partners downward - O(√n) time and no list at all.",
      time: "O(√n)",
      space: "O(1)",
      pseudocode: [
        "i = 1",
        "while i * i <= n:",
        "    if n % i == 0:",
        "        k -= 1",
        "        if k == 0: return i",
        "    i += 1",
        "i -= 1",
        "while i >= 1:",
        "    if n % i == 0 and i != n // i:",
        "        k -= 1",
        "        if k == 0: return n // i",
        "    i -= 1",
        "return -1",
      ],
      code: `def kth_factor(n, k):
    i = 1
    while i * i <= n:
        if n % i == 0:
            k -= 1
            if k == 0:
                return i
        i += 1
    i -= 1
    while i >= 1:
        if n % i == 0 and i != n // i:
            k -= 1
            if k == 0:
                return n // i
        i -= 1
    return -1`,
      steps: [
        {
          title: "Count from both ends of the list",
          body:
            "Factors pair up around √n: 1 ↔ 12, 2 ↔ 6, 3 ↔ 4. Climbing i = 1..3 meets the small halves in order; climbing back down meets their partners in order too.\n\nSo the sorted list is walked as a U-shape. Start with `i = 1`, `k = 3`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "factors of 12, in order",
              values: [1, 2, 3, 4, 6, 12],
              caption: "phase 1 counts from the left, phase 2 counts from the right",
            },
            {
              kind: "calc",
              label: "how far phase 1 goes",
              left: "3",
              op: "×",
              right: "3",
              result: "9",
              verdict: "match",
              verdictText: "9 ≤ 12 < 16 → floor(√12) = 3",
            },
            { kind: "vars", items: [{ name: "n", value: "12" }, { name: "k", value: "3" }, { name: "i", value: "1" }] },
          ],
        },
        {
          title: "12 % 1 = 0 → 1 divides",
          body: "Remainder 0, so the countdown runs for `i = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "factors of 12, in order",
              values: [1, 2, 3, 4, 6, 12],
              states: { 0: "compare" },
              pointers: [{ name: "i = 1", index: 0 }],
            },
            {
              kind: "calc",
              label: "n % i",
              left: "12",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → factor",
            },
          ],
        },
        {
          title: "k 3 → 2",
          body: "`3 - 1 = 2`, not 0 yet. `i` becomes 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "factors of 12, in order",
              values: [1, 2, 3, 4, 6, 12],
              states: { 0: "found" },
              pointers: [{ name: "i = 1", index: 0 }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "k", value: "2" }] },
          ],
        },
        {
          title: "12 % 2 = 0 → 2 divides",
          body: "`12 % 2 = 0` - the second small factor.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "factors of 12, in order",
              values: [1, 2, 3, 4, 6, 12],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "i = 2", index: 1 }],
            },
            {
              kind: "calc",
              label: "n % i",
              left: "12",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → factor",
            },
          ],
        },
        {
          title: "k 2 → 1",
          body: "`2 - 1 = 1`, still not 0. `i` becomes 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "factors of 12, in order",
              values: [1, 2, 3, 4, 6, 12],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i = 2", index: 1 }],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "12 % 3 = 0 → 3 divides",
          body: "`12 % 3 = 0` - the third small factor.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "factors of 12, in order",
              values: [1, 2, 3, 4, 6, 12],
              states: { 0: "found", 1: "found", 2: "compare" },
              pointers: [{ name: "i = 3", index: 2 }],
            },
            {
              kind: "calc",
              label: "n % i",
              left: "12",
              op: "%",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → factor",
            },
          ],
        },
        {
          title: "k 1 → 0",
          body:
            "`1 - 1 = 0`, so phase 1 returns immediately with `i = 3`.\n\nOnly three candidates were checked; if `k` were larger, the brute force would keep testing 4, 5, ... up to n, while this walk turns around at √n and visits the partners instead.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "factors of 12, in order",
              values: [1, 2, 3, 4, 6, 12],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "i = 3", index: 2, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "k = 0 → 3rd factor is 3",
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The answer is 3, the 3rd factor of 12.\n\nNo list was ever built and no factor was visited twice - that is O(√n) time and O(1) space.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Where the second loop comes in",
            text: "With k = 5, phase 1 ends with k = 2 (1, 2, 3 counted). Walking i down from 3: the partner of 3 is 4 (k = 1), then the partner of 2 is 6 (k = 0) → return 6. The i != n // i guard skips the square root, which phase 1 already counted.",
          },
          visual: [
            {
              kind: "array",
              label: "factors of 12, in order",
              values: [1, 2, 3, 4, 6, 12],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "returned", index: 2, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(√n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
