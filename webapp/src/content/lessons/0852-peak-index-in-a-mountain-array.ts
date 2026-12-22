import type { Lesson } from "../../lib/types";

export const peakIndexInMountainArray: Lesson = {
  question: 852,
  statement:
    "You are given an integer **mountain array** `arr`: its values strictly increase up to a peak element, then strictly decrease. Return the index of the peak element. The expected solution runs in `O(log n)` time.",
  example: {
    input: "arr = [0, 1, 0]",
    output: "1",
    explanation: "arr[1] = 1 is the highest value: 0 < 1 > 0.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "scan-max",
      name: "Scan for the maximum",
      tagline: "Ignore the mountain shape: walk the whole array and keep the index of the largest value.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "peak = 0",
        "for i in 1..n-1:",
        "    if arr[i] > arr[peak]:",
        "        peak = i",
        "return peak",
      ],
      code: `def peak_index_in_mountain_array(arr):
    peak = 0
    for i in range(1, len(arr)):
        if arr[i] > arr[peak]:
            peak = i
    return peak`,
      steps: [
        {
          title: "Start with peak = 0",
          body:
            "The most literal reading of the problem: visit every index and remember where the largest value lives so far. `peak` starts at index 0.\n\nEach remaining index `i` will challenge the current champion `arr[peak]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "peak", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "peak", value: "0" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Compare arr[1] with arr[peak]",
          body:
            "`i = 1`: the challenger is `arr[1] = 1`, the champion is `arr[0] = 0`.\n\nCompute the comparison first: `1 > 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "peak", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "1 > 0?", tone: "amber" }],
            },
            { kind: "calc", label: "arr[i] > arr[peak]", left: "1", op: ">", right: "0", result: "True" },
          ],
        },
        {
          title: "True → peak = 1",
          body:
            "The challenger is bigger, so the champion moves: `peak = 1`. Index 0 can be forgotten - it is not the maximum.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "peak", index: 1 }],
            },
            { kind: "vars", items: [{ name: "peak", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Compare arr[2] with arr[peak]",
          body:
            "`i = 2`: `arr[2] = 0` challenges `arr[1] = 1`.\n\nCompute: `0 > 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "peak", index: 1 }],
              connectors: [{ from: 1, to: 2, label: "0 > 1?", tone: "amber" }],
            },
            { kind: "calc", label: "arr[i] > arr[peak]", left: "0", op: ">", right: "1", result: "False" },
          ],
        },
        {
          title: "False → peak stays 1",
          body:
            "0 is not bigger than 1, so `peak` is unchanged. `i = 2` was the last index, so the loop ends.\n\nThe mountain shape was never used - every index was compared once: O(n).",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0],
              states: { 1: "active", 2: "visited" },
              pointers: [{ name: "peak", index: 1 }],
            },
            { kind: "vars", items: [{ name: "peak", value: "1" }] },
          ],
        },
        {
          title: "Return peak = 1",
          body: "`arr[1] = 1` is the largest value, so the function returns `1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0],
              states: { 0: "visited", 1: "found", 2: "visited" },
              pointers: [{ name: "peak", index: 1, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "1", sub: "arr[1] = 1 is the maximum" },
          ],
        },
      ],
    },
    {
      id: "first-descent",
      name: "Scan for the first descent",
      tagline: "The mountain only turns downward once - stop at the first drop.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i in 0..n-2:",
        "    if arr[i] > arr[i+1]:",
        "        return i",
        "return n-1",
      ],
      code: `def peak_index_in_mountain_array(arr):
    for i in range(len(arr) - 1):
        if arr[i] > arr[i + 1]:
            return i
    return len(arr) - 1`,
      steps: [
        {
          title: "Walk adjacent pairs from the left",
          body:
            "In a mountain array the values rise, hit a peak, then fall - so the peak is exactly the index where the **first drop** happens.\n\nStart at `i = 0` and compare each cell with its right neighbour.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bars",
              label: "arr (the mountain)",
              values: [0, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "i", value: "0" }] },
          ],
        },
        {
          title: "Compare 0 > 1",
          body: "The pair at `i = 0` is `arr[0] = 0` and `arr[1] = 1`.\n\nCompute the test `0 > 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [0, 1, 0],
              states: { 0: "compare", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "arr[i] > arr[i+1]", left: "0", op: ">", right: "1", result: "False" },
          ],
        },
        {
          title: "No drop → i = 1",
          body:
            "False means we are still on the rising side, so move one step right. Nothing left of `i` can be the peak - the values were still increasing there.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [0, 1, 0],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "i", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Compare 1 > 0",
          body: "Now the pair is `arr[1] = 1` and `arr[2] = 0`.\n\nCompute `1 > 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [0, 1, 0],
              states: { 1: "compare", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "arr[i] > arr[i+1]", left: "1", op: ">", right: "0", result: "True" },
          ],
        },
        {
          title: "First drop → return i = 1",
          body:
            "True: this is the first index bigger than its right neighbour. Everything before it ascends and everything after it descends, so `arr[1] = 1` is the peak - return `i = 1` immediately.\n\nIn the worst case (peak at the very end) the loop still walks the whole array: O(n).",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why the first drop is the peak",
            text: "Strictly increasing before the peak and strictly decreasing after it means arr[i] > arr[i+1] happens exactly at i = peak.",
          },
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [0, 1, 0],
              states: { 0: "visited", 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 1, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "1", sub: "first descent at index 1" },
          ],
        },
      ],
    },
    {
      id: "binary-search-slope",
      name: "Binary search on the slope",
      tagline: "Compare the middle with its right neighbour: climbing means the peak is right, falling means mid or left.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, n-1",
        "while left < right:",
        "    mid = (left + right) // 2",
        "    if arr[mid] < arr[mid+1]:",
        "        left = mid + 1",
        "    else:",
        "        right = mid",
        "return left",
      ],
      code: `def peak_index_in_mountain_array(arr):
    left, right = 0, len(arr) - 1
    while left < right:
        mid = (left + right) // 2
        if arr[mid] < arr[mid + 1]:
            left = mid + 1
        else:
            right = mid
    return left`,
      steps: [
        {
          title: "Window: left = 0, right = 2",
          body:
            "Binary search keeps a range `[left, right]` that is guaranteed to contain the peak. Start with the whole array.\n\nThe mountain property lets us throw away half of the range at every step.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "2" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 2) // 2 = 1",
          body:
            "Pick the middle index. Integer division floors it: `(0 + 2) // 2 = 1`.\n\nThe next step compares `arr[mid]` with `arr[mid + 1]` - the slope at `mid`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0],
              states: { 1: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "mid", value: "(0 + 2) // 2 = 1", state: "new" }] },
          ],
        },
        {
          title: "Compare arr[1] < arr[2]",
          body:
            "Compute the slope test before deciding anything: `arr[1] = 1`, `arr[2] = 0`.\n\n`1 < 0` is False - at `mid` the mountain is going **down**.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0],
              states: { 1: "compare", 2: "compare" },
              pointers: [
                { name: "mid", index: 1 },
                { name: "mid+1", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "1 < 0?", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "<", right: "0", result: "False" },
          ],
        },
        {
          title: "Descending → right = mid = 1",
          body:
            "Since `arr[mid] >= arr[mid + 1]`, the peak is at `mid` or somewhere to its left - index 2 can be discarded forever.\n\n`right = mid = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0],
              states: { 2: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 1) // 2 = 0",
          body: "The range shrank to `[0, 1]`. Recompute the middle: `(0 + 1) // 2 = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0],
              states: { 0: "active", 2: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "mid", value: "(0 + 1) // 2 = 0", state: "new" }] },
          ],
        },
        {
          title: "Compare arr[0] < arr[1]",
          body:
            "`arr[0] = 0`, `arr[1] = 1`.\n\n`0 < 1` is True - here the mountain is going **up**.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0],
              states: { 0: "compare", 1: "compare", 2: "out" },
              pointers: [
                { name: "mid", index: 0 },
                { name: "mid+1", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "0 < 1?", tone: "amber" }],
            },
            { kind: "calc", left: "0", op: "<", right: "1", result: "True" },
          ],
        },
        {
          title: "Ascending → left = mid + 1 = 1",
          body:
            "The peak cannot be at `mid` (its right neighbour is bigger), so discard `mid` and everything left of it: `left = mid + 1 = 1`.\n\nNow `left == right` and the loop stops.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0],
              states: { 0: "out", 2: "out" },
              pointers: [{ name: "left = right", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1", state: "new" },
                { name: "right", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return left = 1",
          body:
            "The range collapsed onto a single index - the peak. Return `left = 1`.\n\nEach comparison halved the range: O(log n) time, O(1) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0],
              states: { 0: "out", 1: "found", 2: "out" },
              pointers: [{ name: "peak", index: 1, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "1", sub: "O(log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
