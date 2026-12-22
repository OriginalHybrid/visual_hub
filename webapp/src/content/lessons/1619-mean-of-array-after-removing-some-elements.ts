import type { Lesson } from "../../lib/types";

// Canonical example: n = 20, so 5% is exactly one element at each end.
const arr20 = [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3];
const arr19 = [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3];
const arr18 = [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2];

// A permutation of 0..19 used by the quickselect trace: the trimmed mean is 171 / 18 = 9.5.
const shuffled20 = [9, 1, 8, 2, 7, 3, 6, 4, 5, 0, 19, 11, 18, 12, 17, 13, 16, 14, 15, 10];
const afterFirstPartition = [9, 1, 8, 2, 7, 3, 6, 4, 5, 0, 10, 11, 18, 12, 17, 13, 16, 14, 15, 19];
const afterSecondPartition = [0, 1, 8, 2, 7, 3, 6, 4, 5, 9, 10, 11, 18, 12, 17, 13, 16, 14, 15, 19];

export const meanOfArrayAfterRemovingSomeElements: Lesson = {
  question: 1619,
  statement:
    "Given an integer array `arr`, return the mean of the remaining integers after removing the smallest 5% and the largest 5% of the elements. The length is a multiple of 20, so 5% is always a whole number of elements, and answers within 10⁻⁵ of the true mean are accepted.",
  example: {
    input: "arr = [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3]",
    output: "2.00000",
    explanation:
      "n = 20 → 5% is one element. Drop the 1 and the 3; the eighteen 2s left average to 36 / 18 = 2.",
  },
  tags: ["Array", "Sorting"],
  approaches: [
    {
      id: "remove-extremes",
      name: "Remove min and max repeatedly",
      tagline:
        "Literally delete the smallest and largest 5% one element at a time, then average what is left.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "k = len(arr) // 20",
        "for _ in range(k):",
        "    arr.remove(min(arr))",
        "    arr.remove(max(arr))",
        "return sum(arr) / len(arr)",
      ],
      code: `def trim_mean(arr):
    k = len(arr) // 20
    for _ in range(k):
        arr.remove(min(arr))
        arr.remove(max(arr))
    return sum(arr) / len(arr)`,
      steps: [
        {
          title: "k = 20 // 20 = 1",
          body:
            "`n = 20`, so 5% of the array is exactly `20 / 20 = 1` element at each end. The loop runs once: remove one smallest and one largest value.\n\nNo sorting yet - this approach searches for the extremes every time.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: arr20, caption: "20 elements · 5% = 1" },
            { kind: "calc", label: "k = n // 20", left: "20", op: "÷", right: "20", result: "1" },
          ],
        },
        {
          title: "Smallest is 1",
          body:
            "`min(arr)` scans all 20 cells and finds `1` at index 0 - for this example that is the whole lower tail.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: arr20,
              states: { 0: "active" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "min(arr)", value: "1" }] },
          ],
        },
        {
          title: "Remove the 1 → 19 left",
          body:
            "`arr.remove(1)` deletes the value and shifts everything after it one slot left. The array now has 19 elements, and the 3 sits at the last index, 18.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: arr19,
              caption: "the 1 is gone - index 18 now holds the 3",
            },
            {
              kind: "vars",
              items: [
                { name: "len(arr)", value: "19" },
                { name: "removed", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Largest is now 3",
          body:
            "`max(arr)` scans again - eighteen 2s and one 3 - and returns `3` at index 18.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: arr19,
              states: { 18: "active" },
              pointers: [{ name: "max", index: 18 }],
            },
            { kind: "vars", items: [{ name: "max(arr)", value: "3" }] },
          ],
        },
        {
          title: "Remove the 3 → 18 left",
          body:
            "Both 5% tails are gone. Only the eighteen 2s remain - the array is now shorter than the one we started with, which is the hidden cost of deleting elements in place.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "arr", values: arr18, caption: "only the middle 90% is left" },
            { kind: "vars", items: [{ name: "len(arr)", value: "18" }] },
          ],
        },
        {
          title: "Sum the survivors",
          body: "`sum(arr)` adds the eighteen remaining values: `18 × 2 = 36`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "arr", values: arr18 },
            { kind: "calc", label: "sum(arr)", left: "18", op: "×", right: "2", result: "36" },
          ],
        },
        {
          title: "Mean = 36 / 18",
          body:
            "Divide the sum by the number of survivors: `36 / 18 = 2.0`, printed as `2.00000`.\n\nCorrect, but every removal scans and shifts the array - that is where the O(n²) comes from.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "36", op: "÷", right: "18", result: "2.0" },
            { kind: "answer", label: "return", value: "2.00000", sub: "mean of the middle 90%" },
          ],
        },
      ],
    },
    {
      id: "sort-trim",
      name: "Sort + trim",
      tagline:
        "Sort once: the 5% tails become a prefix and a suffix, so trimming is just slicing.",
      time: "O(n log n)",
      space: "O(n) for the sort buffer",
      pseudocode: [
        "arr.sort()",
        "k = len(arr) // 20",
        "kept = arr[k : len(arr) - k]",
        "return sum(kept) / len(kept)",
      ],
      code: `def trim_mean(arr):
    arr.sort()
    k = len(arr) // 20
    kept = arr[k:len(arr) - k]
    return sum(kept) / len(kept)`,
      steps: [
        {
          title: "Sort once",
          body:
            "After sorting, the smallest 5% are exactly the first `k` cells and the largest 5% are exactly the last `k` cells - no searching needed.\n\nIn the canonical array the extremes sit at the ends: 1 on the left, 3 on the right.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: arr20,
              states: { 0: "active", 19: "active" },
              caption: "sorted",
            },
          ],
        },
        {
          title: "k = 1 → window arr[1:19]",
          body:
            "`k = len(arr) // 20 = 1`, so the kept window is index 1 through index 18 inclusive - the middle 90%.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: arr20,
              window: { from: 1, to: 18 },
              caption: "window = the middle 90%",
            },
            { kind: "calc", label: "k = n // 20", left: "20", op: "÷", right: "20", result: "1" },
          ],
        },
        {
          title: "Drop the left tail",
          body: "`arr[0] = 1` is the smallest element, so it is out of the window.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: arr20,
              states: { 0: "out" },
              window: { from: 1, to: 18 },
            },
          ],
        },
        {
          title: "Drop the right tail",
          body:
            "`arr[19] = 3` is the largest, so it is out too. `kept` now holds the eighteen 2s between the tails.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: arr20,
              states: { 0: "out", 19: "out" },
              window: { from: 1, to: 18 },
            },
            { kind: "vars", items: [{ name: "len(kept)", value: "18" }] },
          ],
        },
        {
          title: "Sum the window",
          body: "`sum(kept)` adds eighteen copies of 2: `18 × 2 = 36`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: arr20,
              states: { 0: "out", 19: "out" },
              window: { from: 1, to: 18 },
            },
            { kind: "calc", label: "sum(kept)", left: "18", op: "×", right: "2", result: "36" },
          ],
        },
        {
          title: "Mean = 36 / 18 = 2",
          body:
            "`len(kept) = 18`, so the mean is `36 / 18 = 2.0`.\n\nOne sort plus one pass over the data - O(n log n) time, and the slice is the only extra memory.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "36", op: "÷", right: "18", result: "2.0" },
            { kind: "answer", label: "return", value: "2.00000", sub: "O(n log n) time" },
          ],
        },
      ],
    },
    {
      id: "quickselect",
      name: "Quickselect (nth element)",
      tagline:
        "We never need the full order - only the two cut positions. Partition until they are found.",
      time: "O(n) average · O(n²) worst",
      space: "O(log n) call stack",
      pseudocode: [
        "k = len(arr) // 20",
        "def select(lo, hi, target):",
        "    pivot = arr[hi]",
        "    i = lo",
        "    for j in range(lo, hi):",
        "        if arr[j] < pivot:",
        "            swap arr[i], arr[j]; i += 1",
        "    swap arr[i], arr[hi]",
        "    if target < i: select(lo, i - 1, target)",
        "    elif target > i: select(i + 1, hi, target)",
        "select(0, len(arr) - 1, k - 1)",
        "select(k, len(arr) - 1, len(arr) - k)",
        "return sum(arr[k:len(arr) - k]) / (len(arr) - 2 * k)",
      ],
      code: `def trim_mean(arr):
    n = len(arr)
    k = n // 20
    def select(lo, hi, target):
        pivot = arr[hi]
        i = lo
        for j in range(lo, hi):
            if arr[j] < pivot:
                arr[i], arr[j] = arr[j], arr[i]
                i += 1
        arr[i], arr[hi] = arr[hi], arr[i]
        if target < i:
            select(lo, i - 1, target)
        elif target > i:
            select(i + 1, hi, target)
    select(0, n - 1, k - 1)
    select(k, n - 1, n - k)
    return sum(arr[k:n - k]) / (n - 2 * k)`,
      steps: [
        {
          title: "k = 1: two cut positions",
          body:
            "With `n = 20` and `k = 1` we must place the smallest value at index 0 and the largest at index 19. Every value in between can stay in any order.\n\nThis trace uses a shuffled 0..19 so the partitions actually move things: the trimmed values are 0 and 19, and the mean of the rest is `171 / 18 = 9.5`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "arr", values: shuffled20, caption: "a permutation of 0..19" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "20" },
                { name: "k", value: "1" },
                { name: "targets", value: "0 and 19" },
              ],
            },
          ],
        },
        {
          title: "select(0, 19, 0): pivot = arr[19] = 10",
          body:
            "The first call only cares about position 0. It takes the last element of the range as the pivot: `arr[19] = 10`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: shuffled20,
              states: { 19: "active" },
              pointers: [{ name: "pivot", index: 19 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "select", args: "lo=0 · hi=19 · target=0", state: "active" }],
            },
          ],
        },
        {
          title: "Partition: 10 lands at index 10",
          body:
            "Every value smaller than 10 is swapped to the front; the pivot is then dropped right after them at index 10. Ten values are smaller, so the pivot gets index 10.\n\nEverything left of 10 is ≤ 10, everything right of it is ≥ 10 - the pivot is exactly where it would be in a sorted array.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: afterFirstPartition,
              states: { 10: "found" },
              pointers: [{ name: "pivot", index: 10, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "smaller than 10", value: "10" },
                { name: "pivot index", value: "10" },
              ],
            },
          ],
        },
        {
          title: "target 0 < 10 → search left",
          body:
            "We wanted position 0, but the pivot occupies 10. Since `0 < 10`, position 0 must be somewhere in the left part.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "array", label: "arr", values: afterFirstPartition, window: { from: 0, to: 9 }, states: { 10: "found" } },
            { kind: "calc", left: "0", op: "<", right: "10", result: "True" },
          ],
        },
        {
          title: "Recurse: select(0, 9, 0)",
          body:
            "Only the left half is still in play. The outer call is paused on the stack while the inner one runs.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "arr", values: afterFirstPartition, window: { from: 0, to: 9 } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "select", args: "lo=0 · hi=9 · target=0", state: "active" },
                { name: "select", args: "lo=0 · hi=19 · target=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Next pivot = arr[9] = 0 → index 0",
          body:
            "Inside the left range the last element is 0, the smallest value possible. Nothing is smaller than it, so the partition puts it at index 0 immediately.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: afterSecondPartition,
              states: { 0: "found" },
              pointers: [{ name: "pivot", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "pivot", value: "0" },
                { name: "pivot index", value: "0" },
              ],
            },
          ],
        },
        {
          title: "target == 0 → first position locked",
          body:
            "The target equals the pivot index, so there is nothing left to recurse into - both calls return. `arr[0] = 0` is final, and the stack is empty again.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "array", label: "arr", values: afterSecondPartition, states: { 0: "found" } },
            { kind: "frames", label: "call stack", frames: [] },
          ],
        },
        {
          title: "Second call: select(1, 19, 19)",
          body:
            "Now lock the top end: find the value that belongs at index 19, searching only from index 1 on. The pivot is `arr[19] = 19`.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            { kind: "array", label: "arr", values: afterSecondPartition, window: { from: 1, to: 19 }, states: { 0: "found", 19: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "select", args: "lo=1 · hi=19 · target=19", state: "active" }],
            },
          ],
        },
        {
          title: "Pivot 19 lands at 19 → done",
          body:
            "Every remaining value is smaller than 19, so the partition leaves the pivot at index 19 and the target matches immediately. Both ends are now fixed: `arr[0] = 0` and `arr[19] = 19`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: afterSecondPartition,
              states: { 0: "found", 19: "found" },
            },
            { kind: "vars", items: [{ name: "pivot index", value: "19 = target" }] },
          ],
        },
        {
          title: "Sum the middle: 171",
          body:
            "Everything between the two fixed positions is exactly the middle 90%, in no particular order. Adding it: `1 + 2 + ... + 18 = 171` over 18 values.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: afterSecondPartition,
              states: { 0: "out", 19: "out" },
              window: { from: 1, to: 18 },
            },
            {
              kind: "vars",
              items: [
                { name: "sum", value: "171" },
                { name: "count", value: "18" },
              ],
            },
          ],
        },
        {
          title: "Mean = 171 / 18 = 9.5",
          body:
            "`171 / 18 = 9.5`.\n\nAverage time is O(n): each partition halves the range it searches, and the work is `n + n/2 + n/4 + ...`. The worst case (a terrible pivot every time) degrades to O(n²), which is why libraries randomize the pivot.",
          pseudoLine: 13,
          codeLine: 18,
          note: {
            kind: "tip",
            title: "Why the sum is 171",
            text: "The middle values are 1..18; their sum is 18·19/2 = 171. The two trimmed values were 0 and 19.",
          },
          visual: [
            { kind: "calc", left: "171", op: "÷", right: "18", result: "9.5" },
            { kind: "answer", label: "return", value: "9.5", sub: "O(n) average · no full sort" },
          ],
        },
      ],
    },
  ],
};
