import type { Lesson } from "../../lib/types";

export const findPeakElement: Lesson = {
  question: 162,
  statement:
    "A peak element is an element strictly greater than its neighbors. Given a 0-indexed integer array `nums`, return the index of any peak element. Imagine `nums[-1] = nums[n] = -∞`, so an edge element only has to beat its one real neighbor. The algorithm must run in O(log n) time.",
  example: {
    input: "nums = [1, 2, 3, 1]",
    output: "2",
    explanation: "3 at index 2 is greater than both neighbors (2 and 1), so index 2 is a peak.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Test every index against its two neighbors, with -∞ standing in at the edges.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i in 0..n-1:",
        "    left  = nums[i-1], or -inf at the edge",
        "    right = nums[i+1], or -inf at the edge",
        "    if nums[i] > left and nums[i] > right:",
        "        return i",
      ],
      code: `def find_peak_element(nums):
    n = len(nums)
    for i in range(n):
        left = nums[i - 1] if i > 0 else float("-inf")
        right = nums[i + 1] if i + 1 < n else float("-inf")
        if nums[i] > left and nums[i] > right:
            return i`,
      steps: [
        {
          title: "Give every index two neighbors",
          body:
            "A peak must beat its left **and** right neighbor, but index 0 has no left neighbor and index 3 has no right one. The problem lets us imagine `-∞` outside the array, so every index can be tested the same way.\n\nStart at `i = 0`: `left = -∞`, `right = nums[1] = 2`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "-∞ (edge)" },
                { name: "right", value: "nums[1] = 2" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 1 > -∞, but 1 > 2?",
          body:
            "The left check is trivially True: `1 > -∞`. So the right neighbor decides: `1 > 2` is False.\n\nIndex 0 is not a peak - the slope rises to the right.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "nums[0] = 1", op: ">", right: "nums[1] = 2", result: "False" },
          ],
        },
        {
          title: "i = 1: 2 > 1, but 2 > 3?",
          body:
            "At `i = 1` both neighbors are real: `left = 1`, `right = 3`. The left half passes (`2 > 1` is True) but the right half fails: `2 > 3` is False.\n\nStill climbing - not a peak.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "nums[1] = 2", op: ">", right: "nums[2] = 3", result: "False" },
          ],
        },
        {
          title: "i = 2: left check 3 > 2",
          body:
            "Now `nums[2] = 3` with `left = 2` and `right = 1`. Python evaluates the `and` left to right, so the left comparison comes first: `3 > 2` is True.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "nums[2] = 3", op: ">", right: "nums[1] = 2", result: "True" },
          ],
        },
        {
          title: "i = 2: right check 3 > 1",
          body:
            "Because the first half was True, the second half is evaluated too: `3 > 1` is True. Both neighbors are smaller.\n\nIndex 2 is a peak.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "nums[2] = 3",
              op: ">",
              right: "nums[3] = 1",
              result: "True",
              verdict: "match",
              verdictText: "both neighbors beaten",
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "The condition held, so `return i` gives `2`. A peak always exists thanks to the `-∞` sentinels, so the function never falls through.\n\nThe scan stops at the first peak it meets, but a long ascending array would touch every index - O(n) worst case.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 2: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "nums[2] = 3 · O(n) time" },
          ],
        },
      ],
    },
    {
      id: "climb-slope",
      name: "Climb the slope",
      tagline: "Always step to the taller neighbor - you can only get stuck on a peak.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "i = 0",
        "while i + 1 < n and nums[i+1] > nums[i]:",
        "    i += 1",
        "return i",
      ],
      code: `def find_peak_element(nums):
    i = 0
    while i + 1 < len(nums) and nums[i + 1] > nums[i]:
        i += 1
    return i`,
      steps: [
        {
          title: "Follow the uphill",
          body:
            "A peak is where the ground stops rising. Start at `i = 0` and keep stepping right while the next value is larger. The virtual `-∞` after the last element guarantees the walk stops somewhere - and it can only stop on a peak.\n\nRight now `i = 0`, `nums[0] = 1`, `nums[1] = 2`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[i]", value: "1" },
                { name: "nums[i+1]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "2 > 1 → step uphill",
          body: "Compute the comparison: `nums[1] = 2 > nums[0] = 1` is True, so index 1 is higher ground.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "nums[1] = 2", op: ">", right: "nums[0] = 1", result: "True" },
          ],
        },
        {
          title: "Move to i = 1",
          body: "The while condition held, so `i += 1`. Index 0 is behind us now.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "i", value: "1", state: "active" }] },
          ],
        },
        {
          title: "3 > 2 → climb again",
          body: "`nums[2] = 3 > nums[1] = 2` is True - still going up.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "nums[2] = 3", op: ">", right: "nums[1] = 2", result: "True" },
          ],
        },
        {
          title: "Move to i = 2",
          body: "`i += 1` again. `nums[2] = 3` is the highest value seen so far.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "i", value: "2", state: "active" }] },
          ],
        },
        {
          title: "1 > 3? No → stop",
          body:
            "`nums[3] = 1 > nums[2] = 3` is False. The ground drops, so index 2 is a local maximum and the while loop exits.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "nums[3] = 1",
              op: ">",
              right: "nums[2] = 3",
              result: "False",
              verdict: "too-small",
              verdictText: "downhill - stop climbing",
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "The loop ended at `i = 2`, so `return i` gives 2.\n\nOn a strictly ascending array the walk visits every index - O(n) worst case. The next approach turns the same slope idea into a halving search.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 2: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "nums[2] = 3 · O(n) worst case" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search",
      tagline: "The slope at mid tells you which half still contains a peak - discard the other half.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, n - 1",
        "while left < right:",
        "    mid = left + (right - left) // 2",
        "    if nums[mid] > nums[mid + 1]:",
        "        right = mid        # peak at mid or to the left",
        "    else:",
        "        left = mid + 1     # peak strictly to the right",
        "return left",
      ],
      code: `def find_peak_element(nums):
    left, right = 0, len(nums) - 1
    while left < right:
        mid = left + (right - left) // 2
        if nums[mid] > nums[mid + 1]:
            right = mid
        else:
            left = mid + 1
    return left`,
      steps: [
        {
          title: "Keep a window that hides a peak",
          body:
            "Invariant: a peak always lies inside `[left..right]`. Start with the whole array, `left = 0`, `right = 3`.\n\nAt each probe the slope at `mid` decides which half to keep: rising (`nums[mid] < nums[mid+1]`) means a peak is to the right, falling means `mid` or the left half holds one. The `-∞` at both ends keeps the invariant true.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "mid = 0 + (3 - 0) // 2 = 1",
          body: "Probe the middle of the window: `mid = 1`, so `nums[mid] = 2` and `nums[mid+1] = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 1: "compare", 2: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "mid", left: "0 + 3", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "nums[1] = 2 > nums[2] = 3?",
          body:
            "Compute the slope before moving anything: `2 > 3` is False - the array rises from index 1 to index 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 1: "compare", 2: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "nums[mid] = 2",
              op: ">",
              right: "nums[mid+1] = 3",
              result: "False",
              verdict: "too-small",
              verdictText: "rising slope → peak is to the right",
            },
          ],
        },
        {
          title: "False → discard the left half",
          body:
            "Since the slope rises, `mid` cannot be a peak and neither can anything left of it. Move the wall: `left = mid + 1 = 2`.\n\nThe window shrinks to `[2..3]` - half the array gone.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "out", 1: "out", 2: "active", 3: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "mid = 2 + (3 - 2) // 2 = 2",
          body: "Probe again inside `[2..3]`: `mid = 2`, so `nums[mid] = 3` and `nums[mid+1] = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "out", 1: "out", 2: "compare", 3: "compare" },
              pointers: [
                { name: "left", index: 2 },
                { name: "mid", index: 2 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "mid", left: "2 + 3", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "nums[2] = 3 > nums[3] = 1?",
          body: "Now `3 > 1` is True - the slope falls after `mid`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "out", 1: "out", 2: "compare", 3: "compare" },
              pointers: [
                { name: "left", index: 2 },
                { name: "mid", index: 2 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "nums[mid] = 3",
              op: ">",
              right: "nums[mid+1] = 1",
              result: "True",
              verdict: "too-big",
              verdictText: "falling slope → peak at mid or left",
            },
          ],
        },
        {
          title: "True → keep mid: right = 2",
          body:
            "The slope falls, so a peak is at `mid` or to its left - `mid` stays a candidate: `right = mid = 2`.\n\nNow `left == right == 2`, so the loop ends.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "out", 1: "out", 2: "found", 3: "out" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "One index remains, so it must be a peak: `nums[2] = 3` beats 2 and 1.\n\nEvery probe halved the window - O(log n) time and O(1) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 2: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "nums[2] = 3 · O(log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
