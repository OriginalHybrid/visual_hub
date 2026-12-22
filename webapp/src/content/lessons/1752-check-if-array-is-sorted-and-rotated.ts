import type { Lesson } from "../../lib/types";

export const checkIfArrayIsSortedAndRotated: Lesson = {
  question: 1752,
  statement:
    "Given an integer array `nums`, return `true` if it could have been sorted in non-decreasing order and then rotated some number of positions (including zero). Duplicates are allowed. Otherwise return `false`.",
  example: {
    input: "nums = [3,4,5,1,2]",
    output: "true",
    explanation: "[1,2,3,4,5] is sorted, and rotating it left by 2 gives [3,4,5,1,2].",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "all-rotations",
      name: "Try every rotation",
      tagline: "Rotate at every cut and return true as soon as one rotation is non-decreasing.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "for shift in 0..n-1:                # every possible rotation",
        "    rotated = nums[shift:] + nums[:shift]",
        "    if rotated is non-decreasing:",
        "        return True",
        "return False",
      ],
      code: `def check(nums):
    n = len(nums)
    for shift in range(n):
        rotated = nums[shift:] + nums[:shift]
        if all(rotated[i] <= rotated[i + 1] for i in range(n - 1)):
            return True
    return False`,
      steps: [
        {
          title: "Every cut is a rotation",
          body:
            "A rotation picks a cut point and moves the block before it to the back - as if the array were a circle glued at a new spot.\n\nThere are `n` possible cuts (including the trivial one at 0), so the brute force simply tries them all on the canonical example.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              connectors: [{ from: 4, to: 0, label: "wrap", tone: "muted" }],
              caption: "cut anywhere, re-glue, check the order",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "rotations to try", value: "5" },
              ],
            },
          ],
        },
        {
          title: "shift = 0: 5 ≤ 1 fails",
          body:
            "The definition is literal: some rotation of `nums` must be non-decreasing. Rotation 0 is the array itself: `[3,4,5,1,2]`. Walk the adjacent pairs - `3 ≤ 4`, `4 ≤ 5`, then `5 ≤ 1` is false, so `all(...)` stops there.\n\nThis rotation is not sorted; move to the next cut.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "rotated",
              values: [3, 4, 5, 1, 2],
              states: { 2: "active", 3: "compare" },
              connectors: [{ from: 2, to: 3, label: "5 > 1", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "shift", value: "0" },
                { name: "5 ≤ 1", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "shift = 1: [4,5,1,2,3]",
          body:
            "Cut after index 0 and move the front to the back: `[4,5,1,2,3]`. The small labels under the cells show where each value came from.\n\nAgain the wrap pair breaks the order: `5 ≤ 1` is false.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "rotated",
              values: [4, 5, 1, 2, 3],
              indexLabels: [1, 2, 3, 4, 0],
              states: { 1: "active", 2: "compare" },
              connectors: [{ from: 1, to: 2, label: "5 > 1", tone: "amber" }],
              caption: "small labels = original index",
            },
          ],
        },
        {
          title: "shift = 2: [5,1,2,3,4]",
          body:
            "Now 5 leads: `[5,1,2,3,4]`. The very first pair already fails - `5 ≤ 1` is false.\n\nStill no sorted rotation.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "rotated",
              values: [5, 1, 2, 3, 4],
              indexLabels: [2, 3, 4, 0, 1],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "5 > 1", tone: "amber" }],
            },
          ],
        },
        {
          title: "The same drop, moved around",
          body:
            "Every failed rotation broke on the same pair - `5 > 1`. Rotating never changes the values; it only changes where that descent lands.\n\nInside the array it breaks the order. It is harmless only when it falls on the wrap, between the last and first element - which is exactly what the linear check never examines.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 2: "active", 3: "compare" },
              connectors: [{ from: 2, to: 3, label: "the only descent", tone: "amber" }],
              caption: "one descent - sorted iff it sits at the wrap",
            },
          ],
        },
        {
          title: "shift = 3: sorted ✓",
          body:
            "Cut at index 3: `[1,2,3,4,5]`. The `5 > 1` drop now sits at the wrap, so every adjacent pair inside the array is non-decreasing - `all(...)` is true and the function returns `True` immediately.\n\nshift 4 is never tested. Worst case - e.g. `[2,3,4,5,1]` - all n rotations are scanned, each costing O(n).",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "rotated",
              values: [1, 2, 3, 4, 5],
              indexLabels: [3, 4, 0, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "one rotation is sorted" },
          ],
        },
      ],
    },
    {
      id: "count-descents",
      name: "Count descents",
      tagline: "Walk the array as a circle and count how many times the value drops - at most one drop is allowed.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "drops = 0",
        "for i in 0..n-1:                       # the next index wraps around",
        "    if nums[i] > nums[(i + 1) % n]:",
        "        drops += 1",
        "        if drops > 1: return False",
        "return True",
      ],
      code: `def check(nums):
    drops = 0
    for i in range(len(nums)):
        if nums[i] > nums[(i + 1) % len(nums)]:
            drops += 1
            if drops > 1:
                return False
    return True`,
      steps: [
        {
          title: "i = 0: 3 vs 4 - no drop",
          body:
            "Treat the array as a circle: compare every element with its successor, wrapping from the last back to the first. A sorted-rotated array has **at most one** place where the value drops.\n\nStart with `drops = 0`: `3 ≤ 4`, so nothing drops yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "next", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "3 > 4", value: "no" },
                { name: "drops", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 4 vs 5 - no drop",
          body: "`4 ≤ 5`, still non-decreasing. `drops` stays 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "next", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "4 > 5", value: "no" },
                { name: "drops", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 5 vs 1 - a drop",
          body:
            "`5 > 1`, so the sorted order breaks here: `drops = 1`. This position is the rotation point - everything after it should be the sorted tail.\n\n`drops` is still ≤ 1, so the loop continues.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "next", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "5 > 1", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "5 > 1", value: "yes", state: "active" },
                { name: "drops", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 1 vs 2 - no drop",
          body: "Inside the tail the order is fine again: `1 ≤ 2`. `drops` stays 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 3: "active", 4: "compare" },
              pointers: [
                { name: "i", index: 3 },
                { name: "next", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "1 > 2", value: "no" },
                { name: "drops", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 4 wraps: 2 vs 3",
          body:
            "The last element compares with the first via `(i + 1) % n = 0`: `2 ≤ 3`, no drop.\n\nThe loop is done with `drops = 1`: the single descent we found is exactly the rotation point.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 4: "active", 0: "compare" },
              pointers: [
                { name: "i", index: 4 },
                { name: "next", index: 0, tone: "mint" },
              ],
              connectors: [{ from: 4, to: 0, label: "2 vs 3", tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "2 > 3", value: "no" },
                { name: "drops", value: "1" },
              ],
            },
          ],
        },
        {
          title: "One drop → True",
          body:
            "At most one drop means the array is a rotation of a sorted array, so return `True`. Zero drops would also pass - that is just an array that was never rotated.\n\nOne pass over the circle, no extra memory: this is optimal.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why one drop is enough",
            text: "A rotation cuts a sorted array at one point: before the cut values rise, after it they rise again from the smallest. [2,1,3,4] has two drops (2 > 1 and 4 > 2), so it is not a rotation of a sorted array.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 2: "found", 3: "found" },
              connectors: [{ from: 2, to: 3, label: "the one drop", tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "True", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
