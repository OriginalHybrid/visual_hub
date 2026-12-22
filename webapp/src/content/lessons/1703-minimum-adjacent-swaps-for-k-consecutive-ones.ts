import type { Lesson } from "../../lib/types";

export const minimumAdjacentSwapsForKConsecutiveOnes: Lesson = {
  question: 1703,
  statement:
    "You are given a binary array `nums` and an integer `k`. In one move you may swap two adjacent elements. Return the minimum number of swaps needed so that `k` 1s appear consecutively somewhere in the array.",
  example: {
    input: "nums = [1,0,0,1,0,1,1,0,1], k = 3",
    output: "1",
    explanation: "The 1s at indices 3, 5 and 6 become the block 4,5,6 after moving the 1 at index 3 to index 4 - one adjacent swap.",
  },
  tags: ["Array", "Sliding Window", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every group of k ones and every block of k slots; align them in order and sum the distances.",
      time: "O(n²·k)",
      space: "O(n)",
      pseudocode: [
        "pos = indices of the 1s",
        "best = infinity",
        "for start in 0..len(pos)-k:",
        "    for left in 0..n-k:",
        "        cost = 0",
        "        for j in 0..k-1:",
        "            cost += abs(pos[start+j] - (left+j))",
        "        best = min(best, cost)",
        "return best",
      ],
      code: `def min_moves(nums, k):
    pos = [i for i, x in enumerate(nums) if x == 1]
    n, best = len(nums), float("inf")
    for start in range(len(pos) - k + 1):
        for left in range(n - k + 1):
            cost = 0
            for j in range(k):
                cost += abs(pos[start + j] - (left + j))
            best = min(best, cost)
    return best`,
      steps: [
        {
          title: "Only the 1s' positions matter",
          body:
            "Swapping a 1 past a 0 costs one move; swapping two 1s past each other is never useful. So the array shrinks to the list of indices that hold a 1.\n\nHere `pos = [0, 3, 5, 6, 8]` - five ones, and we must gather `k = 3` of them into consecutive slots.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 1, 0, 1, 1, 0, 1],
              states: { 0: "active", 3: "active", 5: "active", 6: "active", 8: "active" },
              caption: "every 1 contributes its index",
            },
            { kind: "array", label: "pos", values: [0, 3, 5, 6, 8] },
            { kind: "vars", items: [{ name: "k", value: "3" }, { name: "best", value: "∞" }] },
          ],
        },
        {
          title: "Group [0,3,5] · block at 0",
          body:
            "Take the first three 1s and guess the target block starts at slot 0. Each 1 pays the distance to its assigned slot.\n\n`|0−0| + |3−1| + |5−2| = 0 + 2 + 3 = 5` swaps.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 1, 0, 1, 1, 0, 1],
              states: { 0: "active", 3: "compare", 5: "compare" },
              window: { from: 0, to: 2 },
              caption: "target block 0..2",
            },
            {
              kind: "array",
              label: "pos",
              values: [0, 3, 5, 6, 8],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [
                { name: "start", index: 0 },
                { name: "end", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "5", state: "active" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Best block for this group: 2,3,4",
          body:
            "As the block slides right, each 1 right of its slot gets one move cheaper and each 1 left of its slot gets one move costlier - the cheapest start is where the two counts balance. For this group it is 2:\n\n`|0−2| + |3−3| + |5−4| = 2 + 0 + 1 = 3`, so `best = 3`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 1, 0, 1, 1, 0, 1],
              states: { 0: "compare", 3: "active", 5: "compare" },
              window: { from: 2, to: 4 },
              caption: "target block 2..4",
            },
            {
              kind: "array",
              label: "pos",
              values: [0, 3, 5, 6, 8],
              pointers: [
                { name: "start", index: 0 },
                { name: "end", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "3" },
                { name: "best", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Next group [3,5,6] → 1",
          body:
            "Shift the group one 1 to the right. Its best block is 4,5,6:\n\n`|3−4| + |5−5| + |6−6| = 1 + 0 + 0 = 1`. A new best.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 1, 0, 1, 1, 0, 1],
              states: { 3: "compare", 5: "active", 6: "active" },
              window: { from: 4, to: 6 },
              caption: "target block 4..6",
            },
            {
              kind: "array",
              label: "pos",
              values: [0, 3, 5, 6, 8],
              states: { 1: "active", 2: "active", 3: "active" },
              pointers: [
                { name: "start", index: 1 },
                { name: "end", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "1" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Last group [5,6,8] → 1",
          body:
            "Best block 5,6,7: `|5−5| + |6−6| + |8−7| = 0 + 0 + 1 = 1`. It ties the best, so `best` stays 1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 1, 0, 1, 1, 0, 1],
              states: { 5: "active", 6: "active", 8: "compare" },
              window: { from: 5, to: 7 },
              caption: "target block 5..7",
            },
            {
              kind: "array",
              label: "pos",
              values: [0, 3, 5, 6, 8],
              pointers: [
                { name: "start", index: 2 },
                { name: "end", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "1" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "Every group of `k` ones and every block start was tried, and the smallest cost was 1. That is roughly `#ones × n × k` work - the next approach removes the inner block loop.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 1, 0, 1, 1, 0, 1],
              states: { 5: "found", 6: "found" },
              window: { from: 4, to: 6 },
            },
            { kind: "answer", label: "return", value: "1", sub: "brute force · O(n²·k)" },
          ],
        },
      ],
    },
    {
      id: "median-scan",
      name: "Scan from the median",
      tagline: "For a fixed group the cheapest block centers on the median 1 - sum distances to it, then drop the free slots.",
      time: "O(n·k)",
      space: "O(n)",
      pseudocode: [
        "pos = indices of the 1s",
        "best = infinity",
        "for start in 0..len(pos)-k:",
        "    mid = start + k // 2",
        "    dist = 0",
        "    for j in start..start+k-1:",
        "        dist += abs(pos[j] - pos[mid])",
        "    cost = dist - (k // 2) * ((k + 1) // 2)",
        "    best = min(best, cost)",
        "return best",
      ],
      code: `def min_moves(nums, k):
    pos = [i for i, x in enumerate(nums) if x == 1]
    best = float("inf")
    for start in range(len(pos) - k + 1):
        mid = start + k // 2
        dist = 0
        for j in range(start, start + k):
            dist += abs(pos[j] - pos[mid])
        cost = dist - (k // 2) * ((k + 1) // 2)
        best = min(best, cost)
    return best`,
      steps: [
        {
          title: "The median 1 anchors the block",
          body:
            "For a fixed group the cost is `Σ |pos[j] − (left + j)|` - a sum of distances from `left` to the values `pos[j] − j`. Such a sum is minimized at its **median**, so the cheapest block keeps the median 1 in place.\n\nWith `k = 3`, `mid` is the middle 1 of the group.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "pos",
              values: [0, 3, 5, 6, 8],
              pointers: [
                { name: "start", index: 1 },
                { name: "mid", index: 2 },
                { name: "end", index: 3, tone: "mint" },
              ],
              states: { 2: "active" },
              caption: "group [3,5,6]: the median is 5",
            },
            { kind: "vars", items: [{ name: "k", value: "3" }, { name: "mid", value: "2" }] },
          ],
        },
        {
          title: "Group [3,5,6]: distances to 5",
          body:
            "The median is `pos[2] = 5`. Sum the distance from every 1 in the group to it:\n\n`|3−5| + |5−5| + |6−5| = 2 + 0 + 1 = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "pos",
              values: [0, 3, 5, 6, 8],
              states: { 1: "active", 2: "active", 3: "active" },
              pointers: [{ name: "mid", index: 2 }],
            },
            { kind: "calc", label: "distance sum", left: "2 + 0 + 1", op: "=", right: "dist", result: "3" },
          ],
        },
        {
          title: "Subtract the free slots: 3 − 2 = 1",
          body:
            "The 1s should not all land on 5 - they line up as 4,5,6. Aligning on the median already pays for slots that come free: the left 1 saves 1 move and the right 1 saves 1.\n\nThe offset sum is `(k // 2) × ((k + 1) // 2) = 1 × 2 = 2`, so `cost = 3 − 2 = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pos",
              values: [0, 3, 5, 6, 8],
              states: { 1: "active", 2: "active", 3: "active" },
              pointers: [{ name: "mid", index: 2 }],
            },
            { kind: "calc", label: "offsets", left: "1 × 2", op: "=", right: "saved", result: "2" },
            { kind: "calc", label: "cost", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "First group [0,3,5]: cost 3",
          body:
            "Median 3: distances `3 + 0 + 2 = 5`, minus 2 gives 3.\n\nNot better than 1.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "pos",
              values: [0, 3, 5, 6, 8],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [{ name: "mid", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "3" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Last group [5,6,8]: also 1",
          body:
            "Median 6: `1 + 0 + 2 = 3`, minus 2 gives 1 - it ties the best.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "pos",
              values: [0, 3, 5, 6, 8],
              states: { 2: "active", 3: "active", 4: "active" },
              pointers: [{ name: "mid", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "1" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "Each group now costs `k` distance additions instead of trying every block - `O(#ones × k)` overall. The prefix sums in the next approach turn that inner loop into O(1).",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "median scan · O(n·k)" }],
        },
      ],
    },
    {
      id: "prefix-sums",
      name: "Prefix sums + median",
      tagline: "Precompute position sums so each half-window cost is two subtractions; one pass finds the best group.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "pos = indices of the 1s",
        "pre = prefix sums of pos         # pre[i] = pos[0] + ... + pos[i-1]",
        "best = infinity",
        "half = k // 2",
        "for start in 0..len(pos)-k:",
        "    mid = start + half",
        "    left = pos[mid] * (mid - start) - (pre[mid] - pre[start])",
        "    right = (pre[start + k] - pre[mid + 1]) - pos[mid] * (start + k - mid - 1)",
        "    best = min(best, left + right - half * ((k + 1) // 2))",
        "return best",
      ],
      code: `def min_moves(nums, k):
    pos = [i for i, x in enumerate(nums) if x == 1]
    pre = [0]
    for p in pos:
        pre.append(pre[-1] + p)
    best = float("inf")
    half = k // 2
    for start in range(len(pos) - k + 1):
        mid = start + half
        left = pos[mid] * (mid - start) - (pre[mid] - pre[start])
        right = (pre[start + k] - pre[mid + 1]) - pos[mid] * (start + k - mid - 1)
        best = min(best, left + right - half * ((k + 1) // 2))
    return best`,
      steps: [
        {
          title: "Prefix sums over pos",
          body:
            "`pre[i]` is the sum of the first `i` positions, starting with `pre[0] = 0`. Then any contiguous sum is one subtraction: `pos[a] + ... + pos[b] = pre[b+1] − pre[a]`.\n\nHere `pre = [0, 0, 3, 8, 14, 22]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "pos", values: [0, 3, 5, 6, 8] },
            {
              kind: "array",
              label: "pre",
              values: [0, 0, 3, 8, 14, 22],
              caption: "pre[i] = pos[0] + … + pos[i−1]",
            },
          ],
        },
        {
          title: "Left of the median: 5 × 1 − 3",
          body:
            "`start = 1`, `mid = 2`. The left half is just the 1 at 3. Its cost is `pos[mid] × count − sum = 5 × 1 − 3 = 2`.\n\nEach 1 pays how far it sits below the median.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "pos",
              values: [0, 3, 5, 6, 8],
              states: { 1: "active", 2: "compare" },
              window: { from: 1, to: 1 },
              pointers: [{ name: "mid", index: 2 }],
            },
            { kind: "calc", label: "left cost", left: "5 × 1", op: "−", right: "3", result: "2" },
          ],
        },
        {
          title: "Right of the median: 6 − 5 × 1",
          body:
            "The right half is the 1 at 6: `sum − pos[mid] × count = 6 − 5 × 1 = 1`.\n\nSame idea, mirrored: each 1 pays how far it sits above the median.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "pos",
              values: [0, 3, 5, 6, 8],
              states: { 2: "compare", 3: "active" },
              window: { from: 3, to: 3 },
              pointers: [{ name: "mid", index: 2 }],
            },
            { kind: "calc", label: "right cost", left: "6", op: "−", right: "5 × 1", result: "1" },
          ],
        },
        {
          title: "Total: 2 + 1 − 2 = 1",
          body:
            "Add both halves and subtract the free slots: `2 + 1 − 2 = 1`, so `best = 1`.\n\n`half × ((k + 1) // 2) = 1 × 2 = 2` is the same offset as before.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "cost", left: "2 + 1", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Other windows are no better",
          body:
            "`start = 0`: left `3×1 − 0 = 3`, right `(8 − 3) − 3×1 = 2` → cost 3.\n\n`start = 2`: left `6×1 − 5 = 1`, right `(22 − 14) − 6×1 = 2` → cost 1. Neither beats 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "pos",
              values: [0, 3, 5, 6, 8],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "start 0 → cost", value: "3" },
                { name: "start 2 → cost", value: "1" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "One pass over the groups, each in O(1): `O(n)` time and `O(n)` space for `pos` and `pre` - the expected interview solution.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};
