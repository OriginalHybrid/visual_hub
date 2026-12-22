import type { Lesson } from "../../lib/types";

export const partitionArrayIntoDisjointIntervals: Lesson = {
  question: 915,
  statement:
    "Given an integer array `nums`, partition it into a left part and a right part (both non-empty) so that every element on the left is <= every element on the right. Among all valid partitions, return the length of the smallest possible left part.",
  example: {
    input: "nums = [5,0,3,8,6]",
    output: "3",
    explanation: "Left = [5,0,3], right = [8,6]: 5 <= 6, and no shorter left part is valid.",
  },
  tags: ["Array", "Greedy", "Two Pointers"],
  approaches: [
    {
      id: "try-every-cut",
      name: "Try every cut",
      tagline: "For each cut, compute max(left) and min(right) and keep the first cut that passes.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "for cut in 1 .. n-1:",
        "    left_max = max(nums[:cut])",
        "    right_min = min(nums[cut:])",
        "    if left_max <= right_min:",
        "        return cut",
      ],
      code: `def partition_disjoint(nums):
    n = len(nums)
    for cut in range(1, n):
        left_max = max(nums[:cut])
        right_min = min(nums[cut:])
        if left_max <= right_min:
            return cut
    return n`,
      steps: [
        {
          title: "Try the first cut: cut = 1",
          body:
            "A cut splits `nums` into a left part `nums[:cut]` and a right part `nums[cut:]`, both non-empty. It is valid when every left value is <= every right value - which is exactly `max(left) <= min(right)`.\n\nStart with the shortest possible left part, cut = 1.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "cut", index: 1 }],
              caption: "left = [5] · right = [0,3,8,6]",
            },
          ],
        },
        {
          title: "cut = 1: compute both extremes",
          body:
            "Left is [5] and right is [0, 3, 8, 6]. Compute the two numbers that decide everything: `max(left) = 5` and `min(right) = min(0, 3, 8, 6) = 0`.\n\nThe two highlighted cells are exactly those extremes.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "active", 1: "compare", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "cut", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "max(left)", value: "max(5) = 5" },
                { name: "min(right)", value: "min(0,3,8,6) = 0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "5 > 0 → cut 1 is invalid",
          body:
            "Compare the extremes: `5 > 0`, so a left value is bigger than something on the right. This cut can never be the answer.\n\nMove the cut right: the left part grows, but the right part loses its smallest value.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "active", 1: "compare", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "cut", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "5 > 0", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "5",
              op: ">",
              right: "0",
              result: "True",
              verdict: "too-big",
              verdictText: "left max beats right min",
            },
          ],
        },
        {
          title: "cut = 2: compute both extremes",
          body:
            "Left is [5, 0] and right is [3, 8, 6]. Now `max(5, 0) = 5` and `min(3, 8, 6) = 3`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "active", 1: "active", 2: "compare", 3: "muted", 4: "muted" },
              pointers: [{ name: "cut", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "max(left)", value: "max(5,0) = 5" },
                { name: "min(right)", value: "min(3,8,6) = 3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "5 > 3 → cut 2 is invalid",
          body:
            "`5 > 3` again: the 5 on the left still beats the smallest right value. Move the cut to 3.\n\nAdding 0 to the left did not raise its maximum - that is why max(left) is still 5.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "active", 1: "active", 2: "compare", 3: "muted", 4: "muted" },
              pointers: [{ name: "cut", index: 2 }],
              connectors: [{ from: 0, to: 2, label: "5 > 3", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "5",
              op: ">",
              right: "3",
              result: "True",
              verdict: "too-big",
              verdictText: "still not disjoint",
            },
          ],
        },
        {
          title: "cut = 3: compute both extremes",
          body:
            "Left is [5, 0, 3] and right is [8, 6]. `max(5, 0, 3) = 5` and `min(8, 6) = 6`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "active", 1: "active", 2: "active", 3: "muted", 4: "compare" },
              pointers: [{ name: "cut", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "max(left)", value: "max(5,0,3) = 5" },
                { name: "min(right)", value: "min(8,6) = 6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "5 ≤ 6 → cut 3 works",
          body:
            "This time `5 ≤ 6`. Since max(left) <= min(right), every left value is at most every right value - cut 3 is a valid partition.\n\nIt is also the first valid one we met while scanning cuts upwards, so it is the smallest.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "visited", 4: "visited" },
              pointers: [{ name: "cut", index: 3 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "5",
              op: "≤",
              right: "6",
              result: "True",
              verdict: "match",
              verdictText: "max(left) ≤ min(right)",
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The first passing cut is returned. Left = [5, 0, 3] has length 3, right = [8, 6] holds the rest.\n\nCorrect - but each cut recomputes max and min from scratch: O(n) work per cut, O(n²) total.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "visited", 4: "visited" },
              window: { from: 0, to: 2 },
              caption: "left part in the window",
            },
            { kind: "answer", label: "return", value: "3", sub: "left [5,0,3] · right [8,6]" },
          ],
        },
      ],
    },
    {
      id: "prefix-max-suffix-min",
      name: "Prefix max + suffix min",
      tagline: "Precompute the minimum of every suffix once, then sweep with a running left maximum.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "right_min = nums[:]",
        "for i in n-2 .. 0:",
        "    right_min[i] = min(nums[i], right_min[i+1])",
        "left_max = nums[0]",
        "for cut in 1 .. n-1:",
        "    if left_max <= right_min[cut]:",
        "        return cut",
        "    left_max = max(left_max, nums[cut])",
      ],
      code: `def partition_disjoint(nums):
    n = len(nums)
    right_min = nums[:]
    for i in range(n - 2, -1, -1):
        right_min[i] = min(nums[i], right_min[i + 1])
    left_max = nums[0]
    for cut in range(1, n):
        if left_max <= right_min[cut]:
            return cut
        left_max = max(left_max, nums[cut])
    return n`,
      steps: [
        {
          title: "right_min starts as a copy of nums",
          body:
            "The brute force recomputed `min(right)` for every cut. Instead, precompute it once: `right_min[i]` will hold the smallest value in `nums[i:]`.\n\nWe copy nums and overwrite it from the right. The last cell is already correct - the minimum of a single element is itself.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
            },
            {
              kind: "array",
              label: "right_min",
              values: [5, 0, 3, 8, 6],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "found" },
              caption: "will become suffix minima",
            },
          ],
        },
        {
          title: "i = 3: min(8, 6) = 6",
          body:
            "One step left: `right_min[3] = min(nums[3], right_min[4]) = min(8, 6) = 6`.\n\nEach cell asks: is my value smaller than everything to my right?",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "right_min",
              values: [5, 0, 3, 6, 6],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "right_min[3]", value: "min(8, 6) = 6", state: "active" }] },
          ],
        },
        {
          title: "i = 2: min(3, 6) = 3",
          body:
            "`min(3, 6) = 3`, so `right_min[2] = 3` - the smallest value from index 2 onward is the 3 itself.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "right_min",
              values: [5, 0, 3, 6, 6],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "right_min[2]", value: "min(3, 6) = 3", state: "active" }] },
          ],
        },
        {
          title: "i = 1: min(0, 3) = 0",
          body:
            "`min(0, 3) = 0` - no change here, 0 was already the smallest of everything to its right.\n\nThis is the cell that will matter at cut 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "right_min",
              values: [5, 0, 3, 6, 6],
              states: { 0: "muted", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "right_min[1]", value: "min(0, 3) = 0", state: "active" }] },
          ],
        },
        {
          title: "i = 0: min(5, 0) = 0 → ready",
          body:
            "`min(5, 0) = 0`. The array is complete: `right_min = [0, 0, 3, 6, 6]`.\n\nFrom now on, `min(right)` at any cut is just `right_min[cut]` - an O(1) lookup instead of a scan.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "right_min",
              values: [0, 0, 3, 6, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "right_min[0]", value: "min(5, 0) = 0", state: "active" }] },
          ],
        },
        {
          title: "cut = 1: left_max = nums[0] = 5",
          body:
            "Now sweep the cut. `left_max` starts as `nums[0] = 5` and only ever grows as the cut moves right.\n\nAt cut 1, compare it with `right_min[1] = 0`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "cut", index: 1 }],
            },
            {
              kind: "array",
              label: "right_min",
              values: [0, 0, 3, 6, 6],
              states: { 0: "muted", 1: "compare", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "cut", index: 1 }],
            },
            { kind: "vars", items: [{ name: "left_max", value: "5" }] },
          ],
        },
        {
          title: "5 > right_min[1] = 0 → move on",
          body:
            "`5 > 0`, so cut 1 is invalid. Before the next cut, absorb nums[1] = 0 into the left part: `left_max = max(5, 0) = 5`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "cut", index: 2 }],
            },
            {
              kind: "calc",
              left: "5",
              op: ">",
              right: "0",
              result: "True",
              verdict: "too-big",
              verdictText: "cut 1 invalid",
            },
            { kind: "vars", items: [{ name: "left_max", value: "max(5, 0) = 5" }] },
          ],
        },
        {
          title: "cut = 2: 5 > right_min[2] = 3",
          body:
            "Compare again: `5 > 3`, still invalid. Absorb nums[2] = 3: `left_max = max(5, 3) = 5`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "active", 1: "active", 2: "active", 3: "muted", 4: "muted" },
              pointers: [{ name: "cut", index: 3 }],
            },
            {
              kind: "calc",
              left: "5",
              op: ">",
              right: "3",
              result: "True",
              verdict: "too-big",
              verdictText: "cut 2 invalid",
            },
            { kind: "vars", items: [{ name: "left_max", value: "max(5, 3) = 5" }] },
          ],
        },
        {
          title: "cut = 3: 5 ≤ right_min[3] = 6",
          body:
            "`5 ≤ 6` - the left maximum no longer exceeds the smallest right value. Cut 3 is valid, and it is the first one that passed.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "visited", 4: "visited" },
              pointers: [{ name: "cut", index: 3 }],
            },
            {
              kind: "calc",
              left: "5",
              op: "≤",
              right: "6",
              result: "True",
              verdict: "match",
              verdictText: "cut 3 valid",
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The sweep returns cut = 3. Two linear passes - one to build `right_min`, one to sweep - so O(n) time, at the cost of the O(n) suffix array.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "visited", 4: "visited" },
              window: { from: 0, to: 2 },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "one-pass",
      name: "One pass with running maxima",
      tagline: "Track the left max and the overall max, and stretch the cut whenever a value is too small.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "cut = 0",
        "max_left = max_all = nums[0]",
        "for i in 1 .. n-1:",
        "    max_all = max(max_all, nums[i])",
        "    if nums[i] < max_left:",
        "        cut = i",
        "        max_left = max_all",
        "return cut + 1",
      ],
      code: `def partition_disjoint(nums):
    cut = 0
    max_left = max_all = nums[0]
    for i in range(1, len(nums)):
        max_all = max(max_all, nums[i])
        if nums[i] < max_left:
            cut = i
            max_left = max_all
    return cut + 1`,
      steps: [
        {
          title: "Two running maxima",
          body:
            "One pass, two numbers. `cut` is the last index of the left part (starting at 0), `max_left` is the maximum inside it, and `max_all` is the maximum of everything scanned so far.\n\nThe key rule: if a new value is smaller than `max_left`, it can never sit on the right - the right side must be >= every left value - so the left part must swallow it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "cut", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cut", value: "0" },
                { name: "max_left", value: "5" },
                { name: "max_all", value: "5" },
              ],
            },
          ],
        },
        {
          title: "i = 1: max_all = max(5, 0) = 5",
          body:
            "Read nums[1] = 0 and first update the overall maximum: `max_all = max(5, 0) = 5`.\n\nNothing is decided yet - we just know the biggest value seen so far.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "active", 1: "compare", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "i", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "max_all", value: "max(5, 0) = 5", state: "active" }] },
          ],
        },
        {
          title: "0 < 5 → extend the left to 1",
          body:
            "Compare the new value with the left maximum: `0 < 5` is True. Since 0 is smaller than 5, it cannot belong to the right part.\n\nSo the cut jumps to index 1 and the left maximum becomes `max_all = 5` - the left part is now [5, 0].",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "cut", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "0 < 5", tone: "amber" }],
            },
            { kind: "calc", left: "0", op: "<", right: "5", result: "True", verdict: "match", verdictText: "left must grow" },
            { kind: "vars", items: [{ name: "max_left", value: "max_all = 5", state: "active" }] },
          ],
        },
        {
          title: "i = 2: max_all = max(5, 3) = 5",
          body:
            "Next value 3. `max_all = max(5, 3) = 5` - the overall maximum is unchanged.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "active", 1: "active", 2: "compare", 3: "muted", 4: "muted" },
              pointers: [{ name: "i", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "max_all", value: "max(5, 3) = 5", state: "active" }] },
          ],
        },
        {
          title: "3 < 5 → cut = 2",
          body:
            "`3 < 5` is True, so 3 is also trapped: it is smaller than 5 on its left. The cut moves to 2 and `max_left` stays `max_all = 5`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "active", 1: "active", 2: "active", 3: "muted", 4: "muted" },
              pointers: [{ name: "cut", index: 2 }],
              connectors: [{ from: 0, to: 2, label: "3 < 5", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "<", right: "5", result: "True", verdict: "match", verdictText: "left must grow" },
          ],
        },
        {
          title: "i = 3: max_all = max(5, 8) = 8",
          body:
            "Value 8 arrives: `max_all = max(5, 8) = 8`. The overall maximum finally changes.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "active", 1: "active", 2: "active", 3: "compare", 4: "muted" },
              pointers: [{ name: "i", index: 3, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "max_all", value: "max(5, 8) = 8", state: "active" }] },
          ],
        },
        {
          title: "8 < 5? No → cut stays 2",
          body:
            "`8 < 5` is False. 8 is at least as large as every value on the left, so it is perfectly fine on the right and the cut does not move.\n\nNote max_left is still 5 - it only tracks the left part.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "active", 1: "active", 2: "active", 3: "compare", 4: "muted" },
              pointers: [{ name: "cut", index: 2 }],
            },
            { kind: "calc", left: "8", op: "<", right: "5", result: "False", verdictText: "no reason to extend" },
          ],
        },
        {
          title: "i = 4: max_all = max(8, 6) = 8",
          body:
            "Last value 6: `max_all = max(8, 6) = 8`, still 8.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "active", 1: "active", 2: "active", 3: "visited", 4: "compare" },
              pointers: [{ name: "i", index: 4, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "max_all", value: "max(8, 6) = 8", state: "active" }] },
          ],
        },
        {
          title: "6 < 5? No → cut stays 2",
          body:
            "`6 < 5` is False as well, so the cut stays at 2. The loop ends here.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "active", 1: "active", 2: "active", 3: "visited", 4: "compare" },
              pointers: [{ name: "cut", index: 2 }],
            },
            { kind: "calc", left: "6", op: "<", right: "5", result: "False", verdictText: "no reason to extend" },
          ],
        },
        {
          title: "Return cut + 1 = 3",
          body:
            "The final cut is the 0-based index 2, so the left part has length `cut + 1 = 3`: [5, 0, 3]. Everything after it, [8, 6], is >= max_left = 5.\n\nOne pass, O(1) extra space - the best of the three approaches.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 0, 3, 8, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "visited", 4: "visited" },
              window: { from: 0, to: 2 },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
