import type { Lesson } from "../../lib/types";

export const findTheDistanceValueBetweenTwoArrays: Lesson = {
  question: 1385,
  statement:
    "Given two integer arrays `arr1` and `arr2` and an integer `d`, return the number of elements `x` in `arr1` such that `|x - y| > d` for **every** element `y` in `arr2`.",
  example: {
    input: "arr1 = [4, 5, 8], arr2 = [10, 9, 1, 8], d = 2",
    output: "2",
    explanation:
      "4 and 5 are farther than d = 2 from every value of arr2; 8 is too close to 8, 9 and 10.",
  },
  tags: ["Array", "Two Pointers", "Binary Search", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every x, compare it with every y and count the survivors.",
      time: "O(n·m)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for x in arr1:",
        "    ok = True",
        "    for y in arr2:",
        "        if |x − y| <= d:",
        "            ok = False",
        "            break",
        "    if ok: count += 1",
        "return count",
      ],
      code: `def find_the_distance_value(arr1, arr2, d):
    count = 0
    for x in arr1:
        ok = True
        for y in arr2:
            if abs(x - y) <= d:
                ok = False
                break
        if ok:
            count += 1
    return count`,
      steps: [
        {
          title: "The rule: every distance > d",
          body:
            "An element `x` of `arr1` counts only if it is farther than `d` from **every** element of `arr2` - a single close `y` disqualifies it.\n\nSo the literal solution is two nested loops: take each `x`, walk all of `arr2`, and keep a flag `ok` that flips to `False` on the first close value.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [4, 5, 8],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [10, 9, 1, 8],
              states: { 0: "compare" },
              pointers: [{ name: "y", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "2" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 4 meets y = 10",
          body:
            "Start with `x = 4` and `y = 10`, both highlighted.\n\nThe distance is `|4 − 10| = 6`. Since 6 > d = 2, this `y` is far enough away and `ok` stays `True` - move on to the next `y`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [4, 5, 8],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [10, 9, 1, 8],
              states: { 0: "compare" },
              pointers: [{ name: "y", index: 0 }],
            },
            {
              kind: "calc",
              label: "distance |x − y|",
              left: "10",
              op: "−",
              right: "4",
              result: "6",
              verdictText: "6 > d = 2 → y = 10 does not disqualify x",
            },
          ],
        },
        {
          title: "Finish x = 4: 5, 3, 4",
          body:
            "Compare 4 with every remaining value: `|4 − 9| = 5`, `|4 − 1| = 3`, `|4 − 8| = 4`.\n\nAll three are above 2 as well, so nothing in `arr2` is within `d` of 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [4, 5, 8],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [10, 9, 1, 8],
              states: { 0: "visited", 1: "compare", 2: "compare", 3: "compare" },
              caption: "the remaining y values",
            },
            {
              kind: "vars",
              items: [
                { name: "|4−9|", value: "5" },
                { name: "|4−1|", value: "3" },
                { name: "|4−8|", value: "4" },
              ],
            },
          ],
        },
        {
          title: "4 survives → count = 1",
          body:
            "The closest value was 3, still greater than `d = 2`, so `ok` stayed `True` and 4 is counted.\n\nNow move to `x = 5`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [4, 5, 8],
              states: { 0: "found" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "calc",
              left: "min 3",
              op: ">",
              right: "d = 2",
              result: "True",
              verdict: "match",
              verdictText: "x = 4 survives",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "x = 5: nearest y is 8",
          body:
            "Repeat for `x = 5`: the distances are `|5 − 10| = 5`, `|5 − 9| = 4`, `|5 − 1| = 4`, `|5 − 8| = 3`.\n\nThe smallest one is 3, against `y = 8`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [4, 5, 8],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [10, 9, 1, 8],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
            },
            { kind: "vars", items: [{ name: "distances", value: "5 · 4 · 4 · 3" }] },
            { kind: "calc", label: "nearest y", left: "8", op: "−", right: "5", result: "3" },
          ],
        },
        {
          title: "3 > 2 → count = 2",
          body:
            "Even the nearest `y` is 3 away, so 5 survives too.\n\nTwo elements counted - and one left to check.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [4, 5, 8],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "calc",
              left: "min 3",
              op: ">",
              right: "d = 2",
              result: "True",
              verdict: "match",
              verdictText: "x = 5 survives",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "x = 8 meets y = 10: 2 ≤ d",
          body:
            "For `x = 8` the very first comparison gives `|8 − 10| = 2`.\n\nThis time 2 is **not** greater than `d = 2`, so `ok` becomes `False`, the inner loop breaks, and 8 is skipped - the remaining `y` values are never even looked at.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [4, 5, 8],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [10, 9, 1, 8],
              states: { 0: "compare" },
              pointers: [{ name: "y", index: 0 }],
            },
            {
              kind: "calc",
              label: "distance |x − y|",
              left: "10",
              op: "−",
              right: "8",
              result: "2",
              verdict: "too-small",
              verdictText: "2 ≤ d = 2 → x = 8 is disqualified, break",
            },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "Every `x` has been checked: 4 and 5 survived, 8 did not. `return count` gives **2**.\n\nCost: up to `n · m` comparisons - fine for small inputs, but each `x` re-scans the whole of `arr2`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [4, 5, 8],
              states: { 0: "found", 1: "found", 2: "out" },
            },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "only 4 and 5 are farther than d from every y",
            },
          ],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Sort both arrays, then sweep: push y right while it is too small, count x when y is too far.",
      time: "O(n log n + m log m)",
      space: "O(1) extra",
      pseudocode: [
        "sort arr1 and arr2",
        "count, i, j = 0, 0, 0",
        "while i < len(arr1) and j < len(arr2):",
        "    if arr1[i] − arr2[j] > d:      # y is too far left",
        "        j += 1",
        "        continue",
        "    if arr2[j] − arr1[i] > d:      # nearest y is too far right",
        "        count += 1",
        "    i += 1",
        "return count + len(arr1) − i",
      ],
      code: `def find_the_distance_value(arr1, arr2, d):
    arr1.sort()
    arr2.sort()
    count, i, j = 0, 0, 0
    while i < len(arr1) and j < len(arr2):
        if arr1[i] - arr2[j] > d:
            j += 1
            continue
        if arr2[j] - arr1[i] > d:
            count += 1
        i += 1
    return count + len(arr1) - i`,
      steps: [
        {
          title: "Sort both arrays first",
          body:
            "Once both arrays are sorted, small values sit left and large values sit right - so each pointer only ever moves forward, never back.\n\n`i` walks `arr1`, `j` walks `arr2`, and `count` collects the valid elements.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr1 sorted",
              values: [4, 5, 8],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "arr2 sorted",
              values: [1, 8, 9, 10],
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "2" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "4 − 1 = 3 > d → move j",
          body:
            "For `x = 4`, the first `y` is 1. Compute `arr1[i] − arr2[j] = 4 − 1 = 3`.\n\n3 > d, so `y = 1` lies to the **left** of x's window - it can never be within `d` of 4 (or of any later, larger `x`). Advance `j`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr1 sorted",
              values: [4, 5, 8],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "arr2 sorted",
              values: [1, 8, 9, 10],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "−",
              right: "1",
              result: "3",
              verdictText: "3 > d → y = 1 is too far left of x = 4",
            },
          ],
        },
        {
          title: "Now y = 8: 8 − 4 = 4",
          body:
            "`j` now points at 8, the first value that is not smaller than `x − d`. Compute the right-hand gap: `arr2[j] − arr1[i] = 8 − 4 = 4`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr1 sorted",
              values: [4, 5, 8],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "arr2 sorted",
              values: [1, 8, 9, 10],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "8", op: "−", right: "4", result: "4" },
          ],
        },
        {
          title: "4 > d → x = 4 counts",
          body:
            "The gap to the nearest `y` on the right is 4 > 2, and every `y` on the left is even farther. No `y` is within `d`, so `count += 1` and `i` moves on.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr1 sorted",
              values: [4, 5, 8],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "4",
              op: ">",
              right: "d = 2",
              result: "True",
              verdict: "match",
              verdictText: "no y within 2 of 4 → count = 1",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "x = 5: 8 − 5 = 3 > d",
          body:
            "With `j` still on 8: `8 − 5 = 3 > d`, so 5 is valid as well - `count = 2`.\n\nAdvance `i` to 8.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr1 sorted",
              values: [4, 5, 8],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "arr2 sorted",
              values: [1, 8, 9, 10],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "calc",
              left: "8",
              op: "−",
              right: "5",
              result: "3",
              verdict: "match",
              verdictText: "3 > d → count = 2",
            },
          ],
        },
        {
          title: "x = 8: 8 − 8 = 0 ≤ d",
          body:
            "Now `x = 8` and `y = 8`: the gap `arr2[j] − arr1[i]` is 0, not greater than `d` - this `y` is within the window, so 8 is **not** counted.\n\nEither way `i` advances; here it reaches the end of `arr1`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr1 sorted",
              values: [4, 5, 8],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "arr2 sorted",
              values: [1, 8, 9, 10],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "calc",
              left: "8",
              op: "−",
              right: "8",
              result: "0",
              verdict: "too-small",
              verdictText: "0 ≤ d → x = 8 is not counted",
            },
          ],
        },
        {
          title: "Return 2 + (3 − 3) = 2",
          body:
            "The loop stops when one array runs out. Any `x` never reached is automatically valid (all remaining `y` are smaller than `x − d`), so the answer is `count + len(arr1) − i`.\n\nHere `i = 3`, so nothing is left over: **2**.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr1 sorted",
              values: [4, 5, 8],
              states: { 0: "found", 1: "found", 2: "out" },
            },
            { kind: "calc", label: "leftovers", left: "2", op: "+", right: "(3 − 3)", result: "2" },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "count plus every x the loop never reached",
            },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Sort + binary search",
      tagline: "In the sorted arr2 only the two neighbours of x can be closest - find them with bisect.",
      time: "O((n + m) log m)",
      space: "O(1) extra",
      pseudocode: [
        "sort arr2",
        "count = 0",
        "for x in arr1:",
        "    j = first index with arr2[j] >= x",
        "    left = arr2[j − 1] if j > 0 else −inf",
        "    right = arr2[j] if j < len(arr2) else +inf",
        "    if x − left > d and right − x > d:",
        "        count += 1",
        "return count",
      ],
      code: `from bisect import bisect_left

def find_the_distance_value(arr1, arr2, d):
    arr2.sort()
    count = 0
    for x in arr1:
        j = bisect_left(arr2, x)
        left = arr2[j - 1] if j > 0 else float("-inf")
        right = arr2[j] if j < len(arr2) else float("inf")
        if x - left > d and right - x > d:
            count += 1
    return count`,
      steps: [
        {
          title: "Sort only arr2",
          body:
            "`arr1` can stay in its original order - we only need fast searching inside `arr2`, so sort just that one.\n\nFor a given `x`, the closest values in a sorted array are the two neighbours around its insertion point.",
          pseudoLine: 1,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Edge guards",
            text: "If j = 0 there is no left neighbour, and if j = len(arr2) there is no right one; the code substitutes −inf / +inf so the gap test always has two numbers to compare.",
          },
          visual: [
            { kind: "array", label: "arr2 sorted", values: [1, 8, 9, 10] },
            {
              kind: "array",
              label: "arr1 (order kept)",
              values: [4, 5, 8],
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "2" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 4 → insertion point j = 1",
          body:
            "`bisect_left([1, 8, 9, 10], 4)` finds the first index whose value is ≥ 4 - that is index 1 (value 8).\n\nEverything left of `j` is smaller than 4, everything from `j` on is larger: the closest candidates are exactly `arr2[j−1] = 1` and `arr2[j] = 8`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr1 (order kept)",
              values: [4, 5, 8],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "array",
              label: "arr2 sorted",
              values: [1, 8, 9, 10],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
              caption: "first index with arr2[j] ≥ x",
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "1" },
                { name: "left", value: "1" },
                { name: "right", value: "8" },
              ],
            },
          ],
        },
        {
          title: "x = 4: gaps 3 and 4, both > 2",
          body:
            "Left gap: `4 − 1 = 3`. Right gap: `8 − 4 = 4`.\n\nBoth exceed `d = 2`, so no `y` is within 2 of 4 → `count = 1`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr2 sorted",
              values: [1, 8, 9, 10],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "left", index: 0, tone: "mint" },
                { name: "right", index: 1 },
              ],
            },
            { kind: "calc", label: "left gap", left: "4", op: "−", right: "1", result: "3" },
            { kind: "calc", label: "right gap", left: "8", op: "−", right: "4", result: "4" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "x = 5: gaps 4 and 3 → count = 2",
          body:
            "`bisect_left` still returns 1 for 5. Left gap `5 − 1 = 4`, right gap `8 − 5 = 3` - both above 2, so 5 counts too.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr1 (order kept)",
              values: [4, 5, 8],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "array",
              label: "arr2 sorted",
              values: [1, 8, 9, 10],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "left", index: 0, tone: "mint" },
                { name: "right", index: 1 },
              ],
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            { kind: "calc", left: "8", op: "−", right: "5", result: "3" },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "x = 8: right gap 0 → not counted",
          body:
            "For 8 the insertion point is still 1 (`bisect_left` stops before the equal value). Left gap `8 − 1 = 7` passes, but the right gap `8 − 8 = 0` does not.\n\nOne failing gap is enough: 8 is not counted.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr1 (order kept)",
              values: [4, 5, 8],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "array",
              label: "arr2 sorted",
              values: [1, 8, 9, 10],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "left", index: 0, tone: "mint" },
                { name: "right", index: 1 },
              ],
            },
            {
              kind: "calc",
              label: "right gap",
              left: "8",
              op: "−",
              right: "8",
              result: "0",
              verdict: "too-small",
              verdictText: "0 ≤ d → x = 8 is not counted",
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "All of `arr1` processed, `count` is 2.\n\nSorting costs `O(m log m)` and each of the `n` lookups costs `O(log m)` - much better than `n · m` when `arr2` is large.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [4, 5, 8],
              states: { 0: "found", 1: "found", 2: "out" },
            },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "O((n + m) log m) time",
            },
          ],
        },
      ],
    },
  ],
};
