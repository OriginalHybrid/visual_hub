import type { Lesson } from "../../lib/types";

export const missingNumberInArithmeticProgression: Lesson = {
  question: 1228,
  statement:
    "A sequence of numbers formed an arithmetic progression - every neighbor differs by the same amount - and exactly one value was removed from the middle. Given the remaining values in order as `arr`, return the removed value. The first and last values were never removed.",
  example: {
    input: "arr = [5,7,11,13]",
    output: "9",
    explanation: "The original progression was [5,7,9,11,13], with common difference 2.",
  },
  tags: ["Array", "Math", "Binary Search"],
  approaches: [
    {
      id: "walk-and-compare",
      name: "Walk and compare",
      tagline: "Derive the true difference once, then return the first value that breaks the pattern.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "d = (arr[-1] - arr[0]) // len(arr)",
        "for i in range(len(arr)):",
        "    expected = arr[0] + d * i",
        "    if arr[i] != expected:",
        "        return expected",
        "return arr[-1] + d",
      ],
      code: `def missing_number(arr):
    d = (arr[-1] - arr[0]) // len(arr)
    for i in range(len(arr)):
        expected = arr[0] + d * i
        if arr[i] != expected:
            return expected
    return arr[-1] + d`,
      steps: [
        {
          title: "The common difference is 2",
          body:
            "The first and last values were never removed, so `arr[0] = 5` and `arr[-1] = 13` are the true ends. The original progression has `len(arr) + 1 = 5` terms, so the span is split into 4 equal gaps.\n\nSpan: 13 − 5 = 8. Gap: 8 // 4 = 2. Every value is now checked against this line.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 7, 11, 13],
              states: { 0: "active", 3: "active" },
              pointers: [
                { name: "first", index: 0 },
                { name: "last", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "span = last − first", left: "13", op: "−", right: "5", result: "8" },
            { kind: "calc", label: "d = span // gaps", left: "8", op: "//", right: "4", result: "2" },
          ],
        },
        {
          title: "i = 0 · expected = 5 + 0 = 5",
          body:
            "Walk from the left. At index 0 the progression should hold `arr[0] + d·0 = 5 + 0 = 5`.\n\nThe cell already contains 5, so it sits on the line and the loop moves on.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 7, 11, 13],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "expected = arr[0] + d·i",
              left: "5",
              op: "+",
              right: "0",
              result: "5",
              verdict: "match",
              verdictText: "arr[0] = 5 → still on the line",
            },
          ],
        },
        {
          title: "i = 1 · expected = 5 + 2 = 7",
          body:
            "One step further: `d·i = 2·1 = 2`, so the expected value is `5 + 2 = 7`.\n\nThe cell holds 7 as well - two down, still on the line.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 7, 11, 13],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "expected = arr[0] + d·i",
              left: "5",
              op: "+",
              right: "2",
              result: "7",
              verdict: "match",
              verdictText: "arr[1] = 7 → still on the line",
            },
          ],
        },
        {
          title: "i = 2 · expected = 5 + 4 = 9",
          body:
            "At index 2 the step is `d·i = 2·2 = 4`, so the line demands `5 + 4 = 9`.\n\nThis step only computes the expected value - the comparison is the next panel.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 7, 11, 13],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "expected = arr[0] + d·i", left: "5", op: "+", right: "4", result: "9" },
          ],
        },
        {
          title: "11 ≠ 9 → return 9",
          body:
            "The cell holds 11, but the progression demands 9. Every later value is shifted by exactly one gap, so 9 is the removed value.\n\nReturn `expected = 9`.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "One full pass",
            text: "This approach is already O(n), but the array is sorted - the next approaches exploit that to do far less work.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 7, 11, 13],
              states: { 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "arr[i] vs expected",
              left: "11",
              op: "≠",
              right: "9",
              result: "mismatch",
              verdict: "too-big",
              verdictText: "first value off the line → the gap is here",
            },
            {
              kind: "array",
              label: "restored progression",
              values: [5, 7, 9, 11, 13],
              states: { 2: "found" },
              caption: "the removed 9 slides back in",
            },
            { kind: "answer", label: "return", value: "9", sub: "arr[0] + d · i = 5 + 2·2" },
          ],
        },
      ],
    },
    {
      id: "sum-formula",
      name: "Sum formula",
      tagline: "The full progression's sum is fixed by its ends - subtract what is actually there.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "n = len(arr)",
        "full = (arr[0] + arr[-1]) * (n + 1) // 2",
        "return full - sum(arr)",
      ],
      code: `def missing_number(arr):
    n = len(arr)
    full = (arr[0] + arr[-1]) * (n + 1) // 2
    return full - sum(arr)`,
      steps: [
        {
          title: "The ends add to 18",
          body:
            "An arithmetic progression is symmetric: `5 + 13`, `7 + 11`, `9 + 9` - every pair taken from the two ends adds to the same number.\n\nSo the complete progression's sum depends only on its ends: `first + last = 18`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 7, 11, 13],
              states: { 0: "active", 3: "active" },
              connectors: [{ from: 0, to: 3, label: "ends", tone: "amber" }],
            },
            { kind: "calc", label: "first + last", left: "5", op: "+", right: "13", result: "18" },
          ],
        },
        {
          title: "18 × 5 terms = 90",
          body:
            "The complete progression has `n + 1 = 5` terms - four present plus the removed one. Adding 18 exactly five times gives `18 × 5 = 90`.\n\nThat double-counts every term, which the next line fixes.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "pairs × terms", left: "18", op: "×", right: "5", result: "90" },
            { kind: "vars", items: [{ name: "terms", value: "n + 1 = 5" }] },
          ],
        },
        {
          title: "Halve: 90 // 2 = 45",
          body:
            "Each term was counted twice - once from each end - so the real sum of the full progression is `90 // 2 = 45`.\n\nThis is the total we would have if nothing were missing.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "calc", label: "full sum", left: "90", op: "//", right: "2", result: "45" }],
        },
        {
          title: "What is actually there: 36",
          body:
            "`sum(arr)` adds the four surviving values: 5 + 7 = 12, then 12 + 11 = 23, then 23 + 13 = 36.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 7, 11, 13],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "calc", label: "running sum", left: "5", op: "+", right: "7", result: "12" },
            { kind: "calc", label: "running sum", left: "12", op: "+", right: "11", result: "23" },
            { kind: "calc", label: "running sum", left: "23", op: "+", right: "13", result: "36" },
          ],
        },
        {
          title: "45 − 36 = 9",
          body:
            "The full sum minus the present sum is exactly the removed value: `45 − 36 = 9`.\n\nOne pass to add the values and a few arithmetic operations - O(n) time and O(1) space.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why it is correct",
            text: "sum(complete) - sum(present) = the single missing term, whatever its position.",
          },
          visual: [
            { kind: "calc", label: "full − present", left: "45", op: "−", right: "36", result: "9", verdict: "match", verdictText: "the removed value" },
            {
              kind: "array",
              label: "restored progression",
              values: [5, 7, 9, 11, 13],
              states: { 2: "found" },
            },
            { kind: "answer", label: "return", value: "9", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search",
      tagline: "All values before the gap sit exactly on the line - binary search for the first one that does not.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "d = (arr[-1] - arr[0]) // len(arr)",
        "left, right = 0, len(arr) - 1",
        "while left <= right:",
        "    mid = (left + right) // 2",
        "    expected = arr[0] + d * mid",
        "    if arr[mid] != expected:",
        "        right = mid - 1",
        "    else:",
        "        left = mid + 1",
        "return arr[0] + d * left",
      ],
      code: `def missing_number(arr):
    d = (arr[-1] - arr[0]) // len(arr)
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        expected = arr[0] + d * mid
        if arr[mid] != expected:
            right = mid - 1
        else:
            left = mid + 1
    return arr[0] + d * left`,
      steps: [
        {
          title: "d = 2, search [0..3]",
          body:
            "The span is 13 − 5 = 8 over 4 gaps, so `d = 2`. The key property: before the gap `arr[i] = arr[0] + d·i` is exact; from the gap onward every value is shifted by one gap.\n\nThat makes the predicate \"is this cell on the line?\" monotone - perfect for binary search.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 7, 11, 13],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "span", left: "13", op: "−", right: "5", result: "8" },
            { kind: "calc", label: "d", left: "8", op: "//", right: "4", result: "2" },
          ],
        },
        {
          title: "mid = (0 + 3) // 2 = 1",
          body: "Check the middle of the current window first: `(0 + 3) // 2 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 7, 11, 13],
              states: { 1: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 1, tone: "mint" },
                { name: "right", index: 3, tone: "muted" },
              ],
            },
            { kind: "calc", label: "mid", left: "0 + 3", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "expected = 5 + 2·1 = 7",
          body:
            "At mid = 1 the progression should hold `arr[0] + d·mid = 5 + 2·1 = 7`.\n\nThe cell contains 7 - first compute the expectation, then compare.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 7, 11, 13],
              states: { 1: "active" },
              pointers: [{ name: "mid", index: 1 }],
            },
            { kind: "calc", label: "expected", left: "5", op: "+", right: "2", result: "7" },
            { kind: "vars", items: [{ name: "arr[mid]", value: "7" }] },
          ],
        },
        {
          title: "7 = 7 → left = 2",
          body:
            "The value is on the line, so the gap must be to the right: `left = mid + 1 = 2`.\n\nIndices 0 and 1 are now known good and can be ignored forever.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 7, 11, 13],
              states: { 0: "visited", 1: "visited" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "arr[mid] = expected", left: "7", op: "=", right: "7", result: "True", verdict: "match", verdictText: "gap is to the right" },
          ],
        },
        {
          title: "mid = (2 + 3) // 2 = 2",
          body: "The window shrank to indices [2..3]. Its middle is `(2 + 3) // 2 = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 7, 11, 13],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "mid", index: 2, tone: "mint" },
                { name: "right", index: 3, tone: "muted" },
              ],
            },
            { kind: "calc", label: "mid", left: "2 + 3", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "expected = 5 + 2·2 = 9",
          body:
            "At mid = 2 the line demands `5 + 2·2 = 9`.\n\nThe cell actually holds 11 - the mismatch is decided in the next panel.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 7, 11, 13],
              states: { 2: "active" },
              pointers: [{ name: "mid", index: 2 }],
            },
            { kind: "calc", label: "expected", left: "5", op: "+", right: "4", result: "9" },
            { kind: "vars", items: [{ name: "arr[mid]", value: "11", state: "active" }] },
          ],
        },
        {
          title: "11 ≠ 9 → right = 1",
          body:
            "The first bad value is at 2 or earlier, so `right = mid − 1 = 1`.\n\nNow left = 2 is greater than right = 1 and the loop stops.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 7, 11, 13],
              states: { 2: "compare" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 1, tone: "muted" },
              ],
            },
            { kind: "calc", label: "arr[mid] ≠ expected", left: "11", op: "≠", right: "9", result: "True", verdict: "too-big", verdictText: "search the left half" },
          ],
        },
        {
          title: "answer = 5 + 2·2 = 9",
          body:
            "When the loop ends, `left` is the first index off the line - exactly where the gap sits. The missing value is `arr[0] + d·left = 5 + 2·2 = 9`.\n\nTwo probes instead of four cells: the sorted array made the search logarithmic.",
          pseudoLine: 10,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why left is the gap",
            text: "Indices before left all satisfied arr[i] = arr[0] + d·i, and left is the first that failed. The removed value is precisely the line's value there.",
          },
          visual: [
            { kind: "calc", label: "arr[0] + d·left", left: "5", op: "+", right: "4", result: "9", verdict: "match", verdictText: "left = 2" },
            {
              kind: "array",
              label: "restored progression",
              values: [5, 7, 9, 11, 13],
              states: { 2: "found" },
            },
            { kind: "answer", label: "return", value: "9", sub: "O(log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
