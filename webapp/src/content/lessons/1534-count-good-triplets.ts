import type { Lesson } from "../../lib/types";

export const countGoodTriplets: Lesson = {
  question: 1534,
  statement:
    "Given an integer array `arr` and three integers `a`, `b` and `c`, count the triplets `(i, j, k)` with `i < j < k` such that `|arr[i] - arr[j]| <= a`, `|arr[j] - arr[k]| <= b` and `|arr[i] - arr[k]| <= c`.",
  example: {
    input: "arr = [3, 0, 1, 1, 9, 7], a = 7, b = 2, c = 3",
    output: "4",
    explanation: "The good triplets are (0, 1, 2), (0, 1, 3), (0, 2, 3) and (1, 2, 3).",
  },
  tags: ["Array", "Enumeration"],
  approaches: [
    {
      id: "triple-loop",
      name: "Triple loop",
      tagline: "Enumerate every index triplet and test all three conditions.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in range(n - 2):",
        "    for j in range(i + 1, n - 1):",
        "        for k in range(j + 1, n):",
        "            if |arr[i]-arr[j]| <= a and |arr[j]-arr[k]| <= b and |arr[i]-arr[k]| <= c:",
        "                count += 1",
        "return count",
      ],
      code: `def count_good_triplets(arr, a, b, c):
    count = 0
    n = len(arr)
    for i in range(n - 2):
        for j in range(i + 1, n - 1):
            for k in range(j + 1, n):
                if (abs(arr[i] - arr[j]) <= a and
                        abs(arr[j] - arr[k]) <= b and
                        abs(arr[i] - arr[k]) <= c):
                    count += 1
    return count`,
      steps: [
        {
          title: "Three nested loops",
          body:
            "A triplet needs three distinct positions in increasing order, so `j` starts after `i` and `k` starts after `j`. With `n = 6` there are C(6, 3) = **20 triplets** to test.\n\nWe trace the canonical example: `arr = [3, 0, 1, 1, 9, 7]`, `a = 7`, `b = 2`, `c = 3`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "7" },
                { name: "b", value: "2" },
                { name: "c", value: "3" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Test (0, 1, 2): the gaps",
          body:
            "The pointers select the values 3, 0 and 1. Compute the three absolute differences first - pure arithmetic, no verdict yet.\n\n`|3 − 0| = 3`, `|0 − 1| = 1`, `|3 − 1| = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2 },
              ],
            },
            { kind: "calc", label: "|arr[i] − arr[j]|", left: "3", op: "−", right: "0", result: "3" },
            { kind: "calc", label: "|arr[j] − arr[k]|", left: "0", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "|arr[i] − arr[k]|", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "All three fit → count = 1",
          body:
            "Compare each gap with its bound: `3 ≤ a = 7`, `1 ≤ b = 2`, `2 ≤ c = 3`. All three are true, so the triplet is good and the counter grows to 1.\n\nOne triplet down - the loops keep going.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2 },
              ],
            },
            { kind: "calc", label: "a = 7", left: "3", op: "≤", right: "7", result: "True" },
            { kind: "calc", label: "b = 2", left: "1", op: "≤", right: "2", result: "True" },
            { kind: "calc", label: "c = 3", left: "2", op: "≤", right: "3", result: "True" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "k = 3 also passes → count = 2",
          body:
            "`k` moves to index 3, another 1, so the three gaps are exactly the same and every bound still holds. The counter reaches 2.\n\nFrom here on we only look at the interesting triplets - most of the 20 fail at least one check.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 0: "found", 1: "found", 2: "visited", 3: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 3 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "gaps", value: "3, 1, 2" },
                { name: "count", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(0, 1, 4): compute the gaps",
          body:
            "Now `k` reaches the 9. Compute again: `|3 − 0| = 3`, `|0 − 9| = 9`, `|3 − 9| = 6`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 0: "active", 1: "compare", 4: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 4 },
              ],
            },
            { kind: "calc", label: "|arr[i] − arr[j]|", left: "3", op: "−", right: "0", result: "3" },
            { kind: "calc", label: "|arr[j] − arr[k]|", left: "0", op: "−", right: "9", result: "9" },
            { kind: "calc", label: "|arr[i] − arr[k]|", left: "3", op: "−", right: "9", result: "6" },
          ],
        },
        {
          title: "9 > b = 2 → rejected",
          body:
            "The first gap passes (`3 ≤ 7`), but the second fails: `9 > b = 2`. Python's `and` short-circuits, so the third gap is never even compared.\n\nThe counter stays at 2.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 0: "active", 1: "compare", 4: "out" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 4 },
              ],
            },
            { kind: "calc", label: "a = 7", left: "3", op: "≤", right: "7", result: "True" },
            {
              kind: "calc",
              label: "b = 2",
              left: "9",
              op: "≤",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "9 > 2 → fail",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "muted" }] },
          ],
        },
        {
          title: "(0, 2, 3) passes → count = 3",
          body:
            "`k = 5` fails the same way, so `j` advances to 2. Now the triplet is (0, 2, 3) with values 3, 1, 1: the gaps are `2, 0, 2`, and `2 ≤ 7`, `0 ≤ 2`, `2 ≤ 3` all hold.\n\nCount: 3.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 0: "found", 1: "visited", 2: "found", 3: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2 },
                { name: "k", index: 3 },
              ],
            },
            { kind: "calc", label: "a = 7", left: "2", op: "≤", right: "7", result: "True" },
            { kind: "calc", label: "b = 2", left: "0", op: "≤", right: "2", result: "True" },
            { kind: "calc", label: "c = 3", left: "2", op: "≤", right: "3", result: "True" },
            { kind: "vars", items: [{ name: "count", value: "3", state: "new" }] },
          ],
        },
        {
          title: "(0, 4, 5): compute the gaps",
          body:
            "The next triplets all fail, until `j = 4` and `k = 5`: values 3, 9, 7. Compute: `|3 − 9| = 6`, `|9 − 7| = 2`, `|3 − 7| = 4`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 0: "active", 4: "compare", 5: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4 },
                { name: "k", index: 5 },
              ],
            },
            { kind: "calc", label: "|arr[i] − arr[j]|", left: "3", op: "−", right: "9", result: "6" },
            { kind: "calc", label: "|arr[j] − arr[k]|", left: "9", op: "−", right: "7", result: "2" },
            { kind: "calc", label: "|arr[i] − arr[k]|", left: "3", op: "−", right: "7", result: "4" },
          ],
        },
        {
          title: "6 ≤ 7 and 2 ≤ 2, but 4 > c",
          body:
            "Two checks pass - and the last one fails: `|3 − 7| = 4` is greater than `c = 3`. So close, yet not a good triplet; the counter stays at 3.\n\nThis is exactly why all three conditions must be checked.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 0: "active", 4: "compare", 5: "out" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4 },
                { name: "k", index: 5 },
              ],
            },
            { kind: "calc", label: "a = 7", left: "6", op: "≤", right: "7", result: "True" },
            { kind: "calc", label: "b = 2", left: "2", op: "≤", right: "2", result: "True" },
            {
              kind: "calc",
              label: "c = 3",
              left: "4",
              op: "≤",
              right: "3",
              result: "False",
              verdict: "too-big",
              verdictText: "4 > 3 → fail",
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "muted" }] },
          ],
        },
        {
          title: "(1, 2, 3) is the fourth",
          body:
            "The very next triplet is the last good one: (1, 2, 3) with values 0, 1, 1 gives gaps `1, 0, 1`, all within bounds. After it, every remaining triplet fails at least one check.\n\nThe count finishes at **4**.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 0: "visited", 1: "found", 2: "found", 3: "found", 4: "out", 5: "out" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2 },
                { name: "k", index: 3 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "gaps", value: "1, 0, 1" },
                { name: "count", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return count = 4",
          body:
            "All three loops are exhausted, so the function returns the counter: `4`.\n\nAll C(6, 3) = 20 triplets were checked - that is the price of the brute-force approach.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out", 5: "out" },
            },
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "good triplets: (0,1,2), (0,1,3), (0,2,3), (1,2,3)",
            },
          ],
        },
      ],
    },
    {
      id: "pruned-checks",
      name: "Prune the checks",
      tagline: "Reject a pair once, before the inner loop, and short-circuit the rest.",
      time: "O(n³) worst case, far fewer checks in practice",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in range(n - 2):",
        "    for j in range(i + 1, n - 1):",
        "        if |arr[i]-arr[j]| > a: continue",
        "        for k in range(j + 1, n):",
        "            if |arr[j]-arr[k]| > b: continue",
        "            if |arr[i]-arr[k]| <= c: count += 1",
        "return count",
      ],
      code: `def count_good_triplets(arr, a, b, c):
    count = 0
    n = len(arr)
    for i in range(n - 2):
        for j in range(i + 1, n - 1):
            if abs(arr[i] - arr[j]) > a:
                continue
            for k in range(j + 1, n):
                if abs(arr[j] - arr[k]) > b:
                    continue
                if abs(arr[i] - arr[k]) <= c:
                    count += 1
    return count`,
      steps: [
        {
          title: "Filter the pair before the k loop",
          body:
            "Same three loops, but each pair `(i, j)` is tested once, up front: if `|arr[i] − arr[j]| > a`, no choice of `k` can rescue the triplet, so `continue` skips the whole k loop.\n\nInside, the b check also comes before the c check - a failing test stops the work early.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "7" },
                { name: "b", value: "2" },
                { name: "c", value: "3" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pair (0, 1): 3 ≤ 7 → enter",
          body:
            "First pair: `|arr[0] − arr[1]| = |3 − 0| = 3`, and `3 ≤ a = 7`, so we do not continue - the k loop runs.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
              ],
            },
            { kind: "calc", label: "a = 7", left: "3", op: "≤", right: "7", result: "True" },
          ],
        },
        {
          title: "k = 2: b ✓ then c ✓ → count = 1",
          body:
            "Inside the k loop the checks are ordered. First `|arr[j] − arr[k]| = |0 − 1| = 1 ≤ b = 2`, and only then `|arr[i] − arr[k]| = |3 − 1| = 2 ≤ c = 3`.\n\nBoth pass, so count = 1.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2 },
              ],
            },
            { kind: "calc", label: "b = 2", left: "1", op: "≤", right: "2", result: "True" },
            { kind: "calc", label: "c = 3", left: "2", op: "≤", right: "3", result: "True" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "k = 3: same gaps → count = 2",
          body:
            "Index 3 also holds 1, so both checks pass again and the counter reaches 2.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 0: "active", 1: "compare", 2: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 3 },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "new" }] },
          ],
        },
        {
          title: "k = 4, 5: b fails → continue",
          body:
            "With the 9 at `k = 4`: `|0 − 9| = 9 > 2`, so `continue` moves to the next k without testing c. At `k = 5`: `|0 − 7| = 7 > 2` - same story.\n\nCount stays 2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 0: "active", 1: "compare", 4: "out", 5: "out" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 5 },
              ],
            },
            {
              kind: "calc",
              left: "9",
              op: "≤",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "9 > b → skip k = 4",
            },
            {
              kind: "calc",
              left: "7",
              op: "≤",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "7 > b → skip k = 5",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "muted" }] },
          ],
        },
        {
          title: "(0, 2, 3) passes → count = 3",
          body:
            "`j` becomes 2: the pair `|3 − 1| = 2 ≤ 7` passes, and for `k = 3` we get `|1 − 1| = 0 ≤ 2` and `|3 − 1| = 2 ≤ 3`.\n\nCount: 3.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 0: "active", 2: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2 },
                { name: "k", index: 3 },
              ],
            },
            { kind: "calc", label: "b = 2", left: "0", op: "≤", right: "2", result: "True" },
            { kind: "calc", label: "c = 3", left: "2", op: "≤", right: "3", result: "True" },
            { kind: "vars", items: [{ name: "count", value: "3", state: "new" }] },
          ],
        },
        {
          title: "(0, 4, 5): b passes, c fails",
          body:
            "The pair `|3 − 9| = 6 ≤ 7` enters the loop. At `k = 5`: `|9 − 7| = 2 ≤ 2` clears b - but `|3 − 7| = 4 > c = 3`, so nothing is counted.\n\nSame triplet the brute force rejected, now with the c check reached only when b passed.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 0: "active", 4: "compare", 5: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4 },
                { name: "k", index: 5 },
              ],
            },
            { kind: "calc", label: "b = 2", left: "2", op: "≤", right: "2", result: "True" },
            {
              kind: "calc",
              label: "c = 3",
              left: "4",
              op: "≤",
              right: "3",
              result: "False",
              verdict: "too-big",
              verdictText: "4 > 3 → no count",
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "muted" }] },
          ],
        },
        {
          title: "(1, 2, 3) is the fourth",
          body:
            "Next pair is (1, 2). Its `k = 3` triplet gives `|0 − 1| = 1 ≤ 7`, `|1 − 1| = 0 ≤ 2` and `|0 − 1| = 1 ≤ 3` - the fourth good one.\n\nCount: 4.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 1: "found", 2: "found", 3: "found", 4: "out", 5: "out" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2 },
                { name: "k", index: 3 },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Pair (1, 4) fails a → skip k",
          body:
            "`|arr[1] − arr[4]| = |0 − 9| = 9 > a = 7`, so `continue` throws away the entire k loop for this pair - the triplet (1, 4, 5) is never even examined.\n\nAfter it, every remaining pair either fails a or fails b for all its k values, so the count stays 4.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 1: "active", 4: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 4 },
              ],
            },
            {
              kind: "calc",
              left: "9",
              op: "≤",
              right: "7",
              result: "False",
              verdict: "too-big",
              verdictText: "9 > a → skip the whole k loop",
            },
          ],
        },
        {
          title: "Return count = 4",
          body:
            "The loops end and the counter is returned: `4`.\n\nThe answer is the same as the brute force - but failing pairs never pay for their k loops, and failing checks never pay for the next one.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 0, 1, 1, 9, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out", 5: "out" },
            },
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "same count, fewer comparisons",
            },
          ],
        },
      ],
    },
  ],
};
