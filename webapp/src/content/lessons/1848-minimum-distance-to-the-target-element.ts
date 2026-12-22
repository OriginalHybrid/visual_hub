import type { Lesson } from "../../lib/types";

export const minimumDistanceToTheTargetElement: Lesson = {
  question: 1848,
  statement:
    "Given an integer array `nums`, a `target` value and a `start` index, return the minimum `abs(i - start)` over all indices `i` where `nums[i] == target`. The target is guaranteed to appear in `nums`.",
  example: {
    input: "nums = [1,2,3,4,5], target = 5, start = 3",
    output: "1",
    explanation: "nums[4] = 5 is the only 5, and |4 - 3| = 1.",
  },
  tags: ["Array", "Linear Scan"],
  approaches: [
    {
      id: "scan-all",
      name: "Scan every index",
      tagline:
        "Check each element; whenever it equals the target, update the best distance seen so far.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = n",
        "for i, num in enumerate(nums):",
        "    if num == target:",
        "        best = min(best, abs(i - start))",
        "return best",
      ],
      code: `def get_min_distance(nums, target, start):
    best = len(nums)
    for i, num in enumerate(nums):
        if num == target:
            best = min(best, abs(i - start))
    return best`,
      steps: [
        {
          title: "Track the best distance",
          body:
            "`best` starts at `n` - larger than any real distance, so the first match always replaces it.\n\nWe trace `nums = [1,2,3,4,5]`, `target = 5`, `start = 3`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              pointers: [{ name: "start", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "5", state: "new" },
                { name: "target", value: "5" },
                { name: "start", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 1 is not 5",
          body:
            "Compare the current value with the target. No match, so `best` is untouched.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[i]", value: "1" },
                { name: "match", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 1..3: still no 5",
          body:
            "The scan continues through `2`, `3` and `4` - none equals 5. Each checked cell is left marked as visited while `i` moves on.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "best", value: "5" }] },
          ],
        },
        {
          title: "i = 4: 5 matches",
          body:
            "`nums[4] = 5` equals the target. This is the only 5, so it decides the answer.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
          ],
        },
        {
          title: "Distance |4 − 3| = 1",
          body:
            "The distance is `abs(i - start) = abs(4 - 3) = 1`. Update `best = min(5, 1) = 1` - it can only get smaller from here.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 3: "compare", 4: "found" },
              pointers: [
                { name: "start", index: 3, tone: "muted" },
                { name: "i", index: 4 },
              ],
              connectors: [{ from: 3, to: 4, label: "|4 − 3|", tone: "amber" }],
            },
            { kind: "calc", label: "abs(i − start)", left: "4", op: "−", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Return 1",
          body:
            "The loop ends and `best = 1` is returned. Every index was checked once: O(n) time, O(1) space.\n\nIt always scans the whole array, even when the target sits right next to `start` - the next approach fixes that.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 4: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "nums[4] = 5, |4 − 3| = 1" },
          ],
        },
      ],
    },
    {
      id: "expand-from-start",
      name: "Expand from start",
      tagline:
        "Check indices in order of distance from start: the first hit is automatically the closest one.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for d from 0 to n-1:",
        "    left = start - d",
        "    right = start + d",
        "    if left >= 0 and nums[left] == target:",
        "        return d",
        "    if right < n and nums[right] == target:",
        "        return d",
        "return -1",
      ],
      code: `def get_min_distance(nums, target, start):
    for d in range(len(nums)):
        left = start - d
        right = start + d
        if left >= 0 and nums[left] == target:
            return d
        if right < len(nums) and nums[right] == target:
            return d
    return -1`,
      steps: [
        {
          title: "Grow a ring around start",
          body:
            "Indices closer to `start` have smaller distance, so check distance `d = 0, 1, 2, ...` in order - the first hit is the answer.\n\nAt each `d` we probe `start - d` and then `start + d`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              pointers: [{ name: "start", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "0", state: "new" },
                { name: "target", value: "5" },
                { name: "start", value: "3" },
              ],
            },
          ],
        },
        {
          title: "d = 0: probe index 3",
          body:
            "Both sides collapse onto `start` itself: `left = right = 3`, and `nums[3] = 4 ≠ 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 3: "compare" },
              pointers: [{ name: "probe", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3" },
                { name: "right", value: "3" },
                { name: "nums[3]", value: "4 ≠ 5", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "d = 1: left = 2 misses",
          body:
            "`left = start - d = 2`. `nums[2] = 3`, not the target - so try the right side of the same ring.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 3: "visited", 2: "compare" },
              pointers: [{ name: "left", index: 2 }],
            },
            { kind: "vars", items: [{ name: "nums[left]", value: "3 ≠ 5", state: "muted" }] },
          ],
        },
        {
          title: "d = 1: right = 4 hits",
          body:
            "`right = start + d = 4` and `nums[4] = 5`. The index is in range and the value matches - stop here.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 2: "out", 3: "visited", 4: "found" },
              pointers: [{ name: "right", index: 4 }],
            },
            { kind: "vars", items: [{ name: "nums[right]", value: "5 = 5", state: "found" }] },
          ],
        },
        {
          title: "Return d = 1",
          body:
            "The first matching ring returns immediately - any index further away would have a larger distance.\n\nIn the worst case (target at the far end) this is still O(n), but it stops as soon as it can.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 4: "found" },
              pointers: [{ name: "start", index: 3, tone: "muted" }],
            },
            { kind: "answer", label: "return", value: "1", sub: "first hit while expanding from start" },
          ],
        },
      ],
    },
  ],
};
