import type { Lesson } from "../../lib/types";

export const checkIfNAndItsDoubleExist: Lesson = {
  question: 1346,
  statement:
    "Given an array `arr` of integers, return `true` if there exist two indices `i` and `j` such that `i != j` and `arr[i] == 2 * arr[j]`, and `false` otherwise.",
  example: {
    input: "arr = [10, 2, 5, 3]",
    output: "true",
    explanation: "arr[0] = 10 = 2 * arr[2] = 2 * 5, and 0 != 2.",
  },
  tags: ["Array", "Hash Table", "Two Pointers", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every ordered pair of indices and compare the values directly.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for i from 0 to n-1:",
        "    for j from 0 to n-1:",
        "        if i != j and arr[i] == 2 * arr[j]:",
        "            return True",
        "return False",
      ],
      code: `def check_if_exist(arr):
    n = len(arr)
    for i in range(n):
        for j in range(n):
            if i != j and arr[i] == 2 * arr[j]:
                return True
    return False`,
      steps: [
        {
          title: "Pin i = 0, start j at 0",
          body:
            "The outer loop fixes `i`; the inner loop tries **every** `j`, including `j = i`. With `n = 4` that is 16 candidate pairs, and each one goes through the same guard: first `i != j`, then `arr[i] == 2 * arr[j]`.\n\nNothing is remembered between pairs - every check starts from scratch.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 2, 5, 3],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "i", value: "0" },
                { name: "j", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Same index → skip",
          body:
            "`i = j = 0`, so the guard `i != j` fails right away - an element may not be paired with itself. No values are compared; `j` simply moves on to 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 2, 5, 3],
              states: { 0: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0 },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "i != j", value: "False", state: "muted" }],
            },
          ],
        },
        {
          title: "Pair (0, 1): double 2",
          body:
            "Now the indices differ. The test needs `2 * arr[j] = 2 * 2 = 4` and compares it with `arr[i] = 10`.\n\nCompute the double first - the comparison comes next.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 2, 5, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "10 vs 2×2", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
          ],
        },
        {
          title: "10 ≠ 4 → advance j",
          body:
            "`10` is not `4`, so this pair is rejected. The inner loop continues: `j` becomes 2 and we try the next partner for the same `i`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 2, 5, 3],
              states: { 0: "active", 1: "out" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "too-small",
              verdictText: "4 does not equal 10",
            },
          ],
        },
        {
          title: "Pair (0, 2): double 5",
          body:
            "`j = 2`, so compute `2 * arr[2] = 2 * 5 = 10` and hold it next to `arr[0] = 10`.\n\nThis time the two numbers look equal.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 2, 5, 3],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "10 vs 2×5", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "×", right: "5", result: "10" },
          ],
        },
        {
          title: "10 == 10 → return True",
          body:
            "Both parts of the guard hold: `i != j` (0 ≠ 2) and `arr[i] == 2 * arr[j]` (10 == 10). Return `True` immediately - the remaining pairs are never checked.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 2, 5, 3],
              states: { 0: "found", 1: "out", 2: "found", 3: "out" },
              pointers: [
                { name: "i", index: 0, tone: "mint" },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "10 = 2 × 5", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "5",
              result: "10",
              verdict: "match",
              verdictText: "equals arr[0] = 10",
            },
            { kind: "answer", label: "return", value: "True", sub: "arr[0] = 2 × arr[2]" },
          ],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Sort once, then chase the double with one pointer that only moves right.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "arr = sorted(arr)",
        "j = 0",
        "for i from 0 to n-1:",
        "    while j < n and arr[j] < 2 * arr[i]:",
        "        j += 1",
        "    if j < n and arr[j] == 2 * arr[i] and j != i:",
        "        return True",
        "return False",
      ],
      code: `def check_if_exist(arr):
    arr = sorted(arr)
    j = 0
    for i in range(len(arr)):
        while j < len(arr) and arr[j] < 2 * arr[i]:
            j += 1
        if j < len(arr) and arr[j] == 2 * arr[i] and j != i:
            return True
    return False`,
      steps: [
        {
          title: "Sort once: [2, 3, 5, 10]",
          body:
            "Sorted order is what makes the pointer trick work: as `i` moves right, `2 * arr[i]` only grows, so `j` never needs to move backwards.\n\n`j` starts at 0 and will only ever move right.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr (sorted)",
              values: [2, 3, 5, 10],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              caption: "was [10, 2, 5, 3] before sorting",
            },
          ],
        },
        {
          title: "i = 0: need 2 × 2 = 4",
          body:
            "For `i = 0` the value we are hunting is `2 * arr[0] = 4`. `j` points at the smallest element, so first ask whether `arr[j]` has grown big enough.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr (sorted)",
              values: [2, 3, 5, 10],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", label: "target for i = 0", left: "2", op: "×", right: "2", result: "4" },
          ],
        },
        {
          title: "Slide j to the first value ≥ 4",
          body:
            "`arr[0] = 2 < 4` → `j = 1`. `arr[1] = 3 < 4` → `j = 2`. `arr[2] = 5 ≥ 4`, so the while loop stops.\n\n`j` never moves back: every value it passes is too small to equal `2 * arr[i]` for this `i` or any later one.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr (sorted)",
              values: [2, 3, 5, 10],
              states: { 0: "muted", 1: "muted", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "5 ≠ 4 → next i",
          body:
            "`arr[2] = 5` is not 4, so `arr[0]` has no double. Advance `i` to 1 - `j` stays at 2 because 5 may still match the next, larger, target.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr (sorted)",
              values: [2, 3, 5, 10],
              states: { 0: "out", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "too-small",
              verdictText: "5 > 4 · no exact match",
            },
          ],
        },
        {
          title: "i = 1: need 2 × 3 = 6",
          body:
            "New target: `2 * 3 = 6`. `j` is still 2, holding 5.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr (sorted)",
              values: [2, 3, 5, 10],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "target for i = 1", left: "2", op: "×", right: "3", result: "6" },
          ],
        },
        {
          title: "5 < 6 → j = 3",
          body:
            "`arr[2] = 5 < 6`, so `j` slides to 3. `arr[3] = 10 ≥ 6` and the while loop stops.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr (sorted)",
              values: [2, 3, 5, 10],
              states: { 2: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "10 ≠ 6 → next i",
          body:
            "`10` is not `6`, so `3` has no double either. Advance `i` to 2; `j` is already at 3 and still valid.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr (sorted)",
              values: [2, 3, 5, 10],
              states: { 1: "out" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "3",
              result: "6",
              verdict: "too-small",
              verdictText: "10 > 6 · no exact match",
            },
          ],
        },
        {
          title: "i = 2: need 2 × 5 = 10",
          body:
            "`2 * 5 = 10`, and `j = 3` already points at 10 - the pointer was left exactly where it was needed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr (sorted)",
              values: [2, 3, 5, 10],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "2 × 5", tone: "amber" }],
            },
            { kind: "calc", label: "target for i = 2", left: "2", op: "×", right: "5", result: "10" },
          ],
        },
        {
          title: "10 == 10 and j ≠ i → True",
          body:
            "`arr[3] = 10 == 2 * arr[2]` and `j = 3 != i = 2`, so the pair is valid. Return `True`.\n\nEach pointer only moves right, so after the sort the scan is linear: O(n log n) overall.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr (sorted)",
              values: [2, 3, 5, 10],
              states: { 2: "found", 3: "found" },
              pointers: [
                { name: "i", index: 2, tone: "mint" },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "5 ↔ 10", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "5",
              result: "10",
              verdict: "match",
              verdictText: "arr[3] = 10",
            },
            { kind: "answer", label: "return", value: "True", sub: "arr[2] = 5 has its double arr[3] = 10" },
          ],
        },
      ],
    },
    {
      id: "hash-set",
      name: "Hash set, one pass",
      tagline: "Remember what you have seen so each new value can check its double and its half instantly.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "seen = set()",
        "for x in arr:",
        "    if 2 * x in seen or (x % 2 == 0 and x // 2 in seen):",
        "        return True",
        "    seen.add(x)",
        "return False",
      ],
      code: `def check_if_exist(arr):
    seen = set()
    for x in arr:
        if 2 * x in seen or (x % 2 == 0 and x // 2 in seen):
            return True
        seen.add(x)
    return False`,
      steps: [
        {
          title: "x = 10: compute both candidates",
          body:
            "For each `x` we ask two questions: has `2 * x` already been seen, or has `x // 2` been seen (only when `x` is even)?\n\nAt `x = 10`: `2 * 10 = 20` and `10 // 2 = 5`. `seen` is still empty.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 2, 5, 3],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing seen yet" },
            { kind: "calc", left: "2", op: "×", right: "10", result: "20" },
            { kind: "calc", left: "10", op: "÷", right: "2", result: "5" },
          ],
        },
        {
          title: "Neither 20 nor 5 is seen → add 10",
          body:
            "Both lookups miss, so nothing pairs with 10 yet. Remember it with `seen.add(10)`.\n\nThe set now holds one value, ready to pair with something later.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 2, 5, 3],
              states: { 0: "visited" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "10", value: "seen", state: "new" }] },
          ],
        },
        {
          title: "x = 2: candidates 4 and 1",
          body:
            "Move to `x = 2`: `2 * 2 = 4` and `2 // 2 = 1`.\n\nTwo lookups in the set `{10}`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 2, 5, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "10", value: "seen" }] },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            { kind: "calc", left: "2", op: "÷", right: "2", result: "1" },
          ],
        },
        {
          title: "Misses again → add 2",
          body:
            "Neither 4 nor 1 is in `{10}`, so add 2. The set grows to `{10, 2}` - every earlier value is now a potential partner for the future.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 2, 5, 3],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "10", value: "seen" },
                { key: "2", value: "seen", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 5: the double is 10",
          body:
            "`x = 5`: `2 * 5 = 10`. The half-check is skipped because 5 is odd (`5 % 2 != 0`).\n\nNow look 10 up in `{10, 2}`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 2, 5, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "10", value: "seen", state: "active" },
                { key: "2", value: "seen" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "5", result: "10" },
          ],
        },
        {
          title: "10 is in seen → return True",
          body:
            "Found it: 10 was added at index 0. Together with the current 5 that gives `10 = 2 * 5` at two different indices, so return `True`.\n\nEach value is inserted once and queried twice - the scan is O(n).",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 2, 5, 3],
              states: { 0: "found", 1: "visited", 2: "found", 3: "out" },
              pointers: [
                { name: "2x", index: 0, tone: "mint" },
                { name: "x", index: 2 },
              ],
              connectors: [{ from: 0, to: 2, label: "10 = 2 × 5", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "10", value: "seen", state: "found" },
                { key: "2", value: "seen" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "5",
              result: "10",
              verdict: "match",
              verdictText: "10 was seen before",
            },
            { kind: "answer", label: "return", value: "True", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
