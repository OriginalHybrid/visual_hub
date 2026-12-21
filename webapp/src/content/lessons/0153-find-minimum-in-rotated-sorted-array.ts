import type { Lesson } from "../../lib/types";

export const findMinimumInRotatedSortedArray: Lesson = {
  question: 153,
  statement:
    "An ascending sorted array of unique integers was rotated between 1 and n times. Given the rotated array `nums`, return its minimum element - and do it in O(log n) time instead of scanning.",
  example: {
    input: "nums = [3, 4, 5, 1, 2]",
    output: "1",
    explanation: "The original array [1, 2, 3, 4, 5] was rotated 3 times, moving the minimum 1 to index 3.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Ignore the rotation completely and take the smallest value you see.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = nums[0]",
        "for x in nums:",
        "    if x < best:",
        "        best = x",
        "return best",
      ],
      code: `def find_min(nums):
    best = nums[0]
    for x in nums:
        if x < best:
            best = x
    return best`,
      steps: [
        {
          title: "The rotation loses nothing",
          body:
            "Rotating only reorders the elements - the minimum is still somewhere in the array. So the most literal solution walks left to right and remembers the smallest value seen.\n\nStart with `best = nums[0] = 3`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "x = 4: 4 < 3?",
          body: "Compare the next element with the record: `4 < 3` is False, so `best` stays 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "4", op: "<", right: "3", result: "False" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "x = 5: 5 < 3?",
          body: "Still inside the first ascending run: `5 < 3` is False, `best` stays 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "5", op: "<", right: "3", result: "False" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "x = 1: 1 < 3?",
          body: "Here is the drop. `1 < 3` is True, so the record must be replaced.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "1", op: "<", right: "3", result: "True", verdict: "match", verdictText: "new minimum" },
          ],
        },
        {
          title: "best = 1",
          body: "Assign the smaller value: `best = 1`. One index left to check.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "x = 2: 2 < 1?",
          body: "`2 < 1` is False - the record survives the last element.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "2", op: "<", right: "1", result: "False" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Return 1",
          body:
            "Every element was examined once: correct, but O(n). The scan never uses the fact that the array is sorted - the next approaches halve the window instead.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 3: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "binary-search-last",
      name: "Find the drop (vs last element)",
      tagline: "The last element is the array's maximum, so the minimum is the first value that is ≤ it.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, n - 1",
        "target = nums[-1]",
        "while left < right:",
        "    mid = (left + right) // 2",
        "    if nums[mid] <= target:",
        "        right = mid",
        "    else:",
        "        left = mid + 1",
        "return nums[left]",
      ],
      code: `def find_min(nums):
    left, right = 0, len(nums) - 1
    target = nums[-1]
    while left < right:
        mid = (left + right) // 2
        if nums[mid] <= target:
            right = mid
        else:
            left = mid + 1
    return nums[left]`,
      steps: [
        {
          title: "The last element is the maximum",
          body:
            "A rotation splits the ascending array into two ascending runs; the second run ends at `nums[-1]`, which is the largest value. Every element of the first run is larger than every element of the second run.\n\nSo the minimum is exactly the **first** element `≤ nums[-1] = 2` - an ordinary lower bound. Start with the window `[0..4]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 0: "muted", 4: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
              caption: "first element ≤ 2 is the minimum",
            },
            { kind: "vars", items: [{ name: "target = nums[-1]", value: "2" }] },
          ],
        },
        {
          title: "mid = (0 + 4) // 2 = 2",
          body: "Probe the middle of the window. `nums[2] = 5` is the value we are about to test against `target`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 2: "compare", 4: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", label: "mid", left: "0 + 4", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "nums[2] = 5 ≤ 2?",
          body:
            "Compute the comparison first: `5 ≤ 2` is False. Since 5 is greater than the maximum, it belongs to the first run - the minimum cannot be at or before it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 2: "compare", 4: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", left: "nums[mid] = 5", op: "≤", right: "target = 2", result: "False" },
          ],
        },
        {
          title: "False → discard mid and left: left = 3",
          body:
            "Every index `≤ mid` holds values bigger than `target`, so the first element `≤ target` is strictly to the right.\n\nMove `left = mid + 1 = 3` - the window shrinks to `[3..4]`, half of the array gone.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "active", 4: "active" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
          ],
        },
        {
          title: "mid = (3 + 4) // 2 = 3",
          body: "Probe again inside `[3..4]`: `nums[3] = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare", 4: "compare" },
              pointers: [
                { name: "left", index: 3 },
                { name: "mid", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", label: "mid", left: "3 + 4", op: "//", right: "2", result: "3" },
          ],
        },
        {
          title: "nums[3] = 1 ≤ 2?",
          body: "Now `1 ≤ 2` is True - index 3 could be the first element that fits, but maybe something earlier in the window also fits.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare", 4: "compare" },
              pointers: [
                { name: "left", index: 3 },
                { name: "mid", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", left: "nums[mid] = 1", op: "≤", right: "target = 2", result: "True" },
          ],
        },
        {
          title: "True → keep mid: right = 3",
          body:
            "`right = mid = 3` - mid must stay inside the window as a candidate. Now `left == right == 3` and the loop ends.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "out" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 3, to: 3 },
            },
          ],
        },
        {
          title: "Return nums[3] = 1",
          body:
            "The window collapsed onto one index, so it must hold the minimum: `nums[3] = 1`.\n\nEach probe halves the window - O(log n) probes, O(1) space.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 3: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(log n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "binary-search-right",
      name: "Binary search (vs right end)",
      tagline: "If the middle is greater than the right end, the drop is strictly to its right; otherwise it is at mid or left.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, n - 1",
        "while left < right:",
        "    mid = (left + right) // 2",
        "    if nums[mid] > nums[right]:",
        "        left = mid + 1",
        "    else:",
        "        right = mid",
        "return nums[left]",
      ],
      code: `def find_min(nums):
    left, right = 0, len(nums) - 1
    while left < right:
        mid = (left + right) // 2
        if nums[mid] > nums[right]:
            left = mid + 1
        else:
            right = mid
    return nums[left]`,
      steps: [
        {
          title: "Keep a window [left..right]",
          body:
            "Invariant: the minimum always lies inside `[left..right]`. Start with the whole array, `[0..4]`.\n\nAt each probe we compare the middle with the **right end** - that comparison alone tells us which side still contains the drop.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
          ],
        },
        {
          title: "mid = (0 + 4) // 2 = 2",
          body: "Probe the middle: `nums[2] = 5`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 2: "compare", 4: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", label: "mid", left: "0 + 4", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "nums[2] = 5 > nums[4] = 2?",
          body:
            "Compute the comparison before acting: `5 > 2` is True. A middle larger than the right end means the ascending order breaks somewhere in `(mid..right]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 2: "compare", 4: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", left: "nums[mid] = 5", op: ">", right: "nums[right] = 2", result: "True" },
          ],
        },
        {
          title: "True → drop is right of mid: left = 3",
          body:
            "The minimum sits where the order breaks, which is strictly after `mid`. Discard `[0..2]`: `left = mid + 1 = 3`.\n\nWindow is now `[3..4]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "active", 4: "active" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
          ],
        },
        {
          title: "mid = (3 + 4) // 2 = 3",
          body: "Probe again: `nums[3] = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare", 4: "compare" },
              pointers: [
                { name: "left", index: 3 },
                { name: "mid", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", label: "mid", left: "3 + 4", op: "//", right: "2", result: "3" },
          ],
        },
        {
          title: "nums[3] = 1 > nums[4] = 2?",
          body: "Now `1 > 2` is False - the slice `nums[mid..right] = [1, 2]` is already sorted ascending.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare", 4: "compare" },
              pointers: [
                { name: "left", index: 3 },
                { name: "mid", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", left: "nums[mid] = 1", op: ">", right: "nums[right] = 2", result: "False" },
          ],
        },
        {
          title: "False → keep mid: right = 3",
          body:
            "If `nums[mid] <= nums[right]`, the minimum is at `mid` or to its left - so `right = mid = 3` keeps mid as a candidate.\n\n`left == right == 3`: the loop ends.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "out" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 3, to: 3 },
            },
          ],
        },
        {
          title: "Return nums[3] = 1",
          body:
            "One index left in the window, so it holds the minimum: `nums[3] = 1`.\n\nThe window halved at every probe - O(log n) time and O(1) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 3: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
