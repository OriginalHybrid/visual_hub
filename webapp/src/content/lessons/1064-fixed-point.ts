import type { Lesson } from "../../lib/types";

export const fixedPoint: Lesson = {
  question: 1064,
  statement:
    "Given an array of distinct integers `arr` sorted in ascending order, return the smallest index `i` such that `arr[i] == i`. If no such index exists, return `-1`.",
  example: {
    input: "arr = [-10, -5, 0, 3, 7]",
    output: "3",
    explanation: "arr[3] = 3. On the other example [0, 2, 5, 8, 10] the answer is 0, because arr[0] = 0.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Compare every value with its index, left to right, and return the first match.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i from 0 to n-1:",
        "    if arr[i] == i:",
        "        return i",
        "return -1",
      ],
      code: `def fixed_point(arr):
    for i, value in enumerate(arr):
        if value == i:
            return i
    return -1`,
      steps: [
        {
          title: "Check every index in order",
          body:
            "A **fixed point** is an index that stores its own value: `arr[i] == i`. The most literal search ignores the sorted order and tests the indices one by one.\n\n`arr` has 5 cells, so there are at most 5 comparisons.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [-10, -5, 0, 3, 7],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "i = 0: -10 == 0?",
          body:
            "Compute the comparison first: `arr[0] = -10` is not `0`, so index 0 is not a fixed point and `i` moves on.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [-10, -5, 0, 3, 7],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "-10", op: "==", right: "0", result: "False" },
          ],
        },
        {
          title: "i = 1: -5 == 1?",
          body:
            "Cell 0 is discarded. `arr[1] = -5` is negative, so it cannot equal 1 either.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [-10, -5, 0, 3, 7],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "-5", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "i = 2: 0 == 2?",
          body:
            "`arr[2] = 0`, but the index is 2 - still no match. The value is catching up with the index, one cell at a time.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [-10, -5, 0, 3, 7],
              states: { 0: "out", 1: "out", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "0", op: "==", right: "2", result: "False" },
          ],
        },
        {
          title: "i = 3: 3 == 3 → match",
          body:
            "`arr[3] = 3` equals its index - a fixed point. Because the scan runs left to right, it is also the smallest one, and the function returns immediately.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [-10, -5, 0, 3, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "arr[3] equals its index → return 3",
            },
            { kind: "answer", label: "return", value: "3", sub: "first fixed point · O(n) time" },
          ],
        },
      ],
    },
    {
      id: "early-exit-scan",
      name: "Early-exit scan",
      tagline: "Once a value is bigger than its index, the sorted order proves every later index is hopeless.",
      time: "O(n) worst case",
      space: "O(1)",
      pseudocode: [
        "for i from 0 to n-1:",
        "    if arr[i] == i:",
        "        return i",
        "    if arr[i] > i:",
        "        break        # every later value outruns its index",
        "return -1",
      ],
      code: `def fixed_point(arr):
    for i, value in enumerate(arr):
        if value == i:
            return i
        if value > i:
            break
    return -1`,
      steps: [
        {
          title: "The gap can never shrink",
          body:
            "`arr` is sorted **and** distinct, so each cell is at least 1 bigger than the previous one: `arr[i+1] >= arr[i] + 1`. The index grows by exactly 1. So the gap `arr[i] - i` never decreases - once it is positive it stays positive.\n\nThat means at the first index where `arr[i] > i` we can stop. This trace uses `[-10, -5, 0, 4, 7]`, which has no fixed point, so the break is what saves work. (On the canonical `[-10, -5, 0, 3, 7]` the match at 3 returns before the break ever fires.)",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [-10, -5, 0, 4, 7],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "arr[i] − i", value: "−10, −6, −2, 1, 3" },
                { name: "positive from", value: "i = 3" },
              ],
            },
          ],
        },
        {
          title: "i = 0: -10 vs 0",
          body:
            "Two checks per index: equality first, then the ordering test. `-10` is neither equal to `0` nor greater than it, so the loop continues.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [-10, -5, 0, 4, 7],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "equality", left: "-10", op: "==", right: "0", result: "False" },
            { kind: "calc", label: "ordering", left: "-10", op: ">", right: "0", result: "False" },
          ],
        },
        {
          title: "i = 1: -5 vs 1",
          body:
            "`arr[1] = -5` is still below its index - both checks are false, keep going.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [-10, -5, 0, 4, 7],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "equality", left: "-5", op: "==", right: "1", result: "False" },
            { kind: "calc", label: "ordering", left: "-5", op: ">", right: "1", result: "False" },
          ],
        },
        {
          title: "i = 2: 0 vs 2",
          body:
            "`arr[2] = 0` is two below its index. The gap is `-2`, still not positive, so the scan continues to i = 3.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [-10, -5, 0, 4, 7],
              states: { 0: "out", 1: "out", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "equality", left: "0", op: "==", right: "2", result: "False" },
            { kind: "calc", label: "ordering", left: "0", op: ">", right: "2", result: "False" },
          ],
        },
        {
          title: "i = 3: 4 > 3 → break",
          body:
            "Equality fails, but now the ordering test is true: `4 > 3`. Since the gap never shrinks, every later cell satisfies `arr[j] > j` - no fixed point can remain, so break out of the loop.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why this is safe",
            text: "arr[j] >= arr[i] + (j - i) > i + (j - i) = j for every j > i. Sorted and distinct is all it takes.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [-10, -5, 0, 4, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare", 4: "muted" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "equality", left: "4", op: "==", right: "3", result: "False" },
            {
              kind: "calc",
              label: "ordering",
              left: "4",
              op: ">",
              right: "3",
              result: "True",
              verdict: "too-big",
              verdictText: "gap is positive → no later fixed point → break",
            },
          ],
        },
        {
          title: "Return -1",
          body:
            "The loop ended without a match, so return `-1`.\n\nOn `[1, 2, 3, 4, 5]` the break fires on the very first index - one comparison instead of five. Worst case is still O(n), but the sorted order is no longer ignored.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [-10, -5, 0, 4, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out" },
            },
            { kind: "answer", label: "return", value: "-1", sub: "no index i with arr[i] = i" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search",
      tagline: "The gap arr[i] - i is non-decreasing, so find the first crossing with the index and check it.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, n - 1",
        "while left <= right:",
        "    mid = left + (right - left) // 2",
        "    if arr[mid] >= mid:",
        "        right = mid - 1      # crossing is mid or earlier",
        "    else:",
        "        left = mid + 1       # arr[mid] < mid → crossing is later",
        "if left < n and arr[left] == left:",
        "    return left",
        "return -1",
      ],
      code: `def fixed_point(arr):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if arr[mid] >= mid:
            right = mid - 1
        else:
            left = mid + 1
    if left < len(arr) and arr[left] == left:
        return left
    return -1`,
      steps: [
        {
          title: "A monotone predicate",
          body:
            "Let `d(i) = arr[i] - i`. Because the array is strictly increasing with integer values, `d(i+1) - d(i) = arr[i+1] - arr[i] - 1 >= 0` - so `d` never decreases.\n\nThat makes `arr[i] >= i` a **monotone** test: false for a while, then true forever. Binary search finds the first index `c` where it flips. Every fixed point lies at or after `c`, and if `arr[c] > c` then none exists at all - so `c` is the only index worth checking.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [-10, -5, 0, 3, 7],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "arr[i] − i", value: "−10, −6, −2, 1, 3" },
                { name: "arr[i] >= i?", value: "no, no, no, yes, yes" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 4) // 2 = 2",
          body:
            "Compute the middle index **before** comparing anything: `mid = left + (right - left) // 2 = (0 + 4) // 2 = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [-10, -5, 0, 3, 7],
              states: { 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 2, tone: "mint" },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", label: "mid", left: "(0 + 4)", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "arr[2] = 0 vs mid = 2",
          body:
            "Compare the value with the index: `0 >= 2` is false. So index 2 is left of the crossing - the first index with `arr[i] >= i` must be **after** mid.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [-10, -5, 0, 3, 7],
              states: { 2: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 2, tone: "mint" },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "0",
              op: ">=",
              right: "2",
              result: "False",
              verdict: "too-small",
              verdictText: "arr[mid] < mid → crossing is to the right",
            },
          ],
        },
        {
          title: "Discard the left half: left = 3",
          body:
            "Set `left = mid + 1 = 3`. Indices 0..2 can no longer contain the crossing - the array cells go grey.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [-10, -5, 0, 3, 7],
              states: { 0: "out", 1: "out", 2: "out" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3", state: "active" },
                { name: "right", value: "4" },
                { name: "range size", value: "2" },
              ],
            },
          ],
        },
        {
          title: "mid = (3 + 4) // 2 = 3",
          body:
            "The remaining range is `[3, 4]`; its middle is `(3 + 4) // 2 = 3`, holding `arr[3] = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [-10, -5, 0, 3, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
              pointers: [
                { name: "left", index: 3 },
                { name: "mid", index: 3, tone: "mint" },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", label: "mid", left: "(3 + 4)", op: "//", right: "2", result: "3" },
          ],
        },
        {
          title: "arr[3] = 3 >= mid = 3 → True",
          body:
            "This time `3 >= 3` is true. The crossing is at mid **or earlier**, so the right half is the part to discard: `right = mid - 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [-10, -5, 0, 3, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare" },
              pointers: [
                { name: "left", index: 3 },
                { name: "mid", index: 3, tone: "mint" },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: ">=",
              right: "3",
              result: "True",
              verdict: "too-big",
              verdictText: "arr[mid] >= mid → crossing is mid or earlier",
            },
          ],
        },
        {
          title: "right = 2 - pointers cross",
          body:
            "Set `right = mid - 1 = 2`. Now `left = 3 > right = 2`, so the while loop ends - the search range is empty, and `left` sits exactly on the first crossing.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [-10, -5, 0, 3, 7],
              states: { 0: "out", 1: "out", 2: "out", 4: "out" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 2, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3", state: "active" },
                { name: "right", value: "2", state: "muted" },
                { name: "left <= right", value: "False → stop" },
              ],
            },
          ],
        },
        {
          title: "Verify: arr[3] == 3?",
          body:
            "The crossing is not automatically a fixed point - `arr[i] >= i` may be strict. So check the two conditions: `left < n` (3 < 5) and `arr[3] == 3`. Both are true.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [-10, -5, 0, 3, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "out" },
              pointers: [{ name: "left", index: 3, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "left < n", value: "True" }] },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "arr[left] equals left",
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Return `left = 3`.\n\nOnly 2 probes covered 5 cells - the range halves each time, so 10,000 cells need about 14 probes. If the check failed - say `arr = [-1, 0]`, where `left` ends at 2 = n - the guard `left < n` returns `-1`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
