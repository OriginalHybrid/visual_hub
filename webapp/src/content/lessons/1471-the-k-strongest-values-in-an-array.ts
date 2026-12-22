import type { Lesson } from "../../lib/types";

export const theKStrongestValuesInAnArray: Lesson = {
  question: 1471,
  statement:
    "Given an integer array `arr` and an integer `k`, a value `arr[i]` is stronger than `arr[j]` if `|arr[i] - m| > |arr[j] - m|`, or if the distances are equal and `arr[i] > arr[j]`, where `m` is the median of `arr`. Return the `k` strongest values in any order.",
  example: {
    input: "arr = [1,2,3,4,5], k = 2",
    output: "[5,1]",
    explanation:
      "The median is 3. Distances: |1-3| = 2, |2-3| = 1, |3-3| = 0, |4-3| = 1, |5-3| = 2 - so 5 and 1 are the strongest.",
  },
  tags: ["Array", "Two Pointers", "Sorting"],
  approaches: [
    {
      id: "sort-by-strength",
      name: "Sort by strength",
      tagline: "Find the median, score every value by its distance to it, then sort by that score and take k.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "sort arr ascending",
        "m = arr[(n - 1) // 2]              # median",
        "sort arr by key (-|x - m|, -x)",
        "return arr[:k]",
      ],
      code: `def get_strongest(arr, k):
    arr.sort()
    m = arr[(len(arr) - 1) // 2]
    arr.sort(key=lambda x: (-abs(x - m), -x))
    return arr[:k]`,
      steps: [
        {
          title: "Sort the array first",
          body:
            "Everything is measured against the median, and the median is defined by position - so put the values in ascending order first.\n\nWith `n = 5`, the median sits at index `(5 - 1) // 2 = 2`: the third smallest value. For `[1,2,3,4,5]` that is 3.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              caption: "already sorted in this example - sorting is what makes the middle element the median",
            },
          ],
        },
        {
          title: "Locate the median m = 3",
          body:
            "Compute the median index, then read the value stored there. `m` is the reference point that defines strength: the farther a value is from `m`, the stronger it is.\n\n`n - 1 = 4`, and `4 // 2 = 2`, so `m = arr[2] = 3`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 2: "found" },
              pointers: [{ name: "m", index: 2 }],
            },
            { kind: "calc", label: "median index", left: "4", op: "//", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3", state: "found" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Score every value by distance",
          body:
            "For each value compute `|x - m|`. The distance appears under its cell: 5 and 1 are both 2 away from 3, 4 and 2 are 1 away, and 3 is 0 away.\n\nThese scores are exactly the strength ranking, so the array can now be sorted by them.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 0: "compare", 4: "compare" },
              indexLabels: ["2", "1", "0", "1", "2"],
              caption: "|x − m| under each value",
            },
            {
              kind: "vars",
              label: "strength scores",
              items: [
                { name: "|5 − 3|", value: "2", state: "found" },
                { name: "|1 − 3|", value: "2", state: "found" },
                { name: "|4 − 3|", value: "1" },
                { name: "|2 − 3|", value: "1" },
                { name: "|3 − 3|", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Sort by (-distance, -value)",
          body:
            "The sort key is `(-|x - m|, -x)`: farthest first, and when two distances tie the larger value comes first - exactly the second half of the strength definition.\n\n5 and 1 both score 2, but `5 > 1`, so 5 leads. The reordered array is `[5, 1, 4, 2, 3]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr sorted by strength",
              values: [5, 1, 4, 2, 3],
              states: { 0: "active", 1: "active" },
              caption: "strongest → weakest",
            },
            {
              kind: "calc",
              label: "equal distance",
              left: "|5 − 3|",
              op: "=",
              right: "|1 − 3|",
              result: "2",
              verdict: "match",
              verdictText: "tie on distance",
            },
            { kind: "calc", label: "tie-break", left: "5", op: ">", right: "1", result: "true" },
          ],
        },
        {
          title: "Take the first k = 2",
          body:
            "Slice the sorted list at `k`: `[5, 1]`. LeetCode accepts the answer in any order, so this is a valid output.\n\nSorting dominates the cost: O(n log n) time.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr sorted by strength",
              values: [5, 1, 4, 2, 3],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "answer", label: "return", value: "[5, 1]", sub: "the k = 2 strongest values" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers from the ends",
      tagline: "After sorting, the strongest candidate is always at one of the two ends - compare and take.",
      time: "O(n log n)",
      space: "O(k)",
      pseudocode: [
        "sort arr ascending",
        "m = arr[(n - 1) // 2]",
        "left, right = 0, n - 1",
        "while len(result) < k:",
        "    d_left  = m - arr[left]",
        "    d_right = arr[right] - m",
        "    if d_left > d_right:          # left strictly stronger",
        "        result.append(arr[left]); left += 1",
        "    else:                         # right wins, ties included",
        "        result.append(arr[right]); right -= 1",
        "return result",
      ],
      code: `def get_strongest(arr, k):
    arr.sort()
    m = arr[(len(arr) - 1) // 2]
    result = []
    left, right = 0, len(arr) - 1
    while len(result) < k:
        if m - arr[left] > arr[right] - m:
            result.append(arr[left])
            left += 1
        else:
            result.append(arr[right])
            right -= 1
    return result`,
      steps: [
        {
          title: "Sort the values",
          body:
            "Same starting point as before: sort so that the smallest value is at the left end and the largest at the right end.\n\nSorted order is what makes the end comparisons meaningful.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 4, 5], caption: "ascending order" },
          ],
        },
        {
          title: "Median m = 3",
          body:
            "The median is the middle element, `arr[(n - 1) // 2] = arr[2] = 3`.\n\nEvery strength comparison is a distance to this one value, so it is computed once and reused.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 2: "found" },
              pointers: [{ name: "m", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3", state: "found" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Pointers on both ends",
          body:
            "`left` starts at the smallest value and `right` at the largest. The strongest value must be one of the two ends - nothing in the middle can be farther from `m` than the extremes.\n\n`result` collects the winners.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Measure both candidates",
          body:
            "Compute the two distances - nothing is decided yet. On the left: `m - arr[left] = 3 - 1 = 2`. On the right: `arr[right] - m = 5 - 3 = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active", 4: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 4, label: "distance?", tone: "amber" }],
            },
            { kind: "calc", label: "m − arr[left]", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "arr[right] − m", left: "5", op: "−", right: "3", result: "2" },
          ],
        },
        {
          title: "2 > 2 is false → else branch",
          body:
            "The distances tie. The condition is strict (`>`), so it is false and the `else` branch runs - and on a tie the larger value is stronger. In sorted order the right end is always the larger one.\n\nSo the tie-break rule and the right pointer agree.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active", 4: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: ">", right: "2", result: "false" },
            { kind: "vars", items: [{ name: "tie-break", value: "larger value wins" }] },
          ],
        },
        {
          title: "Take 5, move right inward",
          body:
            "Append `arr[right] = 5` to `result` and decrement `right` to 3. The discarded end can never be needed again - anything it pairs with is even weaker.\n\n`result` is `[5]`, one more to go.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 4: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[5]", state: "new" }] },
          ],
        },
        {
          title: "Next pair: 1 vs 4",
          body:
            "Compute again before deciding: `m - arr[left] = 3 - 1 = 2` and `arr[right] - m = 4 - 3 = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active", 3: "compare", 4: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "distance?", tone: "amber" }],
            },
            { kind: "calc", label: "m − arr[left]", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "arr[right] − m", left: "4", op: "−", right: "3", result: "1" },
          ],
        },
        {
          title: "2 > 1 is true → take 1",
          body:
            "This time the left distance is strictly larger, so `arr[left] = 1` is appended and `left` moves to 1.\n\n`result` is now `[5, 1]` - length 2 equals `k`, so the loop stops.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 4: "found", 2: "muted", 3: "muted" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "true" },
            { kind: "vars", items: [{ name: "result", value: "[5, 1]", state: "found" }] },
          ],
        },
        {
          title: "Return the result",
          body:
            "Two values collected, so return `[5, 1]`.\n\nEach comparison permanently discarded one end, so the loop does at most `n` iterations - the sort is the only O(n log n) part.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 4: "found", 1: "muted", 2: "muted", 3: "muted" },
            },
            { kind: "answer", label: "return", value: "[5, 1]", sub: "O(n log n) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
