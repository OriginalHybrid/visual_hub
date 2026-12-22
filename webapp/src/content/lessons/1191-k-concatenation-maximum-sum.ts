import type { Lesson } from "../../lib/types";

export const kConcatenationMaximumSum: Lesson = {
  question: 1191,
  statement:
    "Given an integer array `arr` and an integer `k`, imagine repeating `arr` exactly `k` times. Return the maximum subarray sum of that long array, modulo `10^9 + 7`. An empty subarray is allowed, so the answer is never negative.",
  example: {
    input: "arr = [1, 2], k = 3",
    output: "9",
    explanation:
      "The repeated array is [1,2,1,2,1,2], and taking all six elements gives 1+2+1+2+1+2 = 9 - the largest subarray sum possible.",
  },
  tags: ["Array", "Dynamic Programming", "Kadane's Algorithm"],
  approaches: [
    {
      id: "every-subarray",
      name: "Every subarray",
      tagline: "Build the long array and add up all of its subarrays, keeping the biggest total.",
      time: "O((n·k)²)",
      space: "O(n·k)",
      pseudocode: [
        "best = 0",
        "long = arr repeated k times",
        "for i in range(len(long)):",
        "    total = 0",
        "    for j in range(i, len(long)):",
        "        total += long[j]",
        "        best = max(best, total)",
        "return best",
      ],
      code: `def k_concat_max_sum(arr, k):
    best = 0
    long = arr * k
    for i in range(len(long)):
        total = 0
        for j in range(i, len(long)):
            total += long[j]
            best = max(best, total)
    return best`,
      steps: [
        {
          title: "Expand arr three times",
          body:
            "`arr * k` glues `k` copies together: `[1, 2]` becomes `[1, 2, 1, 2, 1, 2]` - six cells.\n\nEvery contiguous piece of this long array is a candidate. Since an empty subarray is allowed, `best` starts at 0: an all-negative array would simply return 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "array",
              label: "long",
              values: [1, 2, 1, 2, 1, 2],
              caption: "three copies · 6 cells",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "k", value: "3" },
                { name: "cells", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Pin i = 0, reset total",
          body:
            "The outer loop chooses where the subarray starts. At `i = 0`, `total` is reset to 0 and `j` will sweep right, growing one subarray cell by cell.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "long",
              values: [1, 2, 1, 2, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "total", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 1: total = 1 + 2 = 3",
          body:
            "`j = 0` added the first cell, so `best` was already 1. Now `j = 1` adds the second: `total = 1 + 2 = 3`, and `best` rises to 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "long",
              values: [1, 2, 1, 2, 1, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "total += long[1]", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "3" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "j = 5: total = 7 + 2 = 9",
          body:
            "The sweep keeps adding: 1, 3, 4, 6, 7, and finally `7 + 2 = 9` at the last cell.\n\nThe best subarray is the whole run, so `best = 9`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "long",
              values: [1, 2, 1, 2, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 5, tone: "mint" },
              ],
              window: { from: 0, to: 5 },
              caption: "prefix totals from i = 0: 1 3 4 6 7 9",
            },
            { kind: "calc", label: "total += long[5]", left: "7", op: "+", right: "2", result: "9", verdict: "match", verdictText: "new best 9" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "9" },
                { name: "best", value: "9", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1: the best from here is 8",
          body:
            "Move the start to 1 and sweep again: totals 2, 3, 5, 6, 8. The largest is 8, which does not beat 9.\n\nStarts 2 to 5 are even shorter, so none of them can beat 9 either.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "long",
              values: [1, 2, 1, 2, 1, 2],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 5, tone: "mint" },
              ],
              window: { from: 1, to: 5 },
              caption: "prefix totals from i = 1: 2 3 5 6 8",
            },
            { kind: "calc", label: "best candidate", left: "8", op: "<", right: "9", result: "true", verdict: "too-small", verdictText: "cannot beat best 9" },
          ],
        },
        {
          title: "Return best = 9",
          body:
            "Every subarray has been tried and the winner is the full run `[1,2,1,2,1,2]`.\n\nCorrect but expensive: the long array has `n·k` cells and there are about `(n·k)² / 2` subarrays.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "long",
              values: [1, 2, 1, 2, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              window: { from: 0, to: 5 },
            },
            { kind: "answer", label: "return", value: "9", sub: "the whole repeated array" },
          ],
        },
      ],
    },
    {
      id: "kadane-expanded",
      name: "Kadane on the long array",
      tagline: "One pass over the repeated array: extend the current run or restart at the current cell.",
      time: "O(n·k)",
      space: "O(1)",
      pseudocode: [
        "curr = best = 0",
        "for x in arr repeated k times:",
        "    curr = max(curr + x, x)",
        "    best = max(best, curr)",
        "return best",
      ],
      code: `def k_concat_max_sum(arr, k):
    curr = best = 0
    for x in arr * k:
        curr = max(curr + x, x)
        best = max(best, curr)
    return best`,
      steps: [
        {
          title: "Kadane: extend or restart",
          body:
            "Kadane walks the long array once. `curr` is the best sum **ending at the current cell**; `best` is the best seen anywhere. Both start at 0 so an empty subarray is allowed.\n\nAt every cell there are only two choices: extend the previous run, or start a new one here.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "long",
              values: [1, 2, 1, 2, 1, 2],
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 1: max(0 + 1, 1) = 1",
          body:
            "Two candidates: extend (`curr + x = 0 + 1 = 1`) or restart at `x = 1`. The max is 1, so `curr = 1` and `best = max(0, 1) = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "long",
              values: [1, 2, 1, 2, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "extend", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "max(1, 1)", value: "curr = 1" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 2: max(1 + 2, 2) = 3",
          body:
            "`1 + 2 = 3` beats a fresh start at 2, so `curr = 3` and `best = 3`. The run `[1,2]` is the best so far.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "long",
              values: [1, 2, 1, 2, 1, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "extend", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "3" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 1: max(3 + 1, 1) = 4",
          body:
            "Extending still wins: `3 + 1 = 4`, so `curr = 4` and `best = 4`. The run now reaches into the second copy.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "long",
              values: [1, 2, 1, 2, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "extend", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "4" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 2: max(4 + 2, 2) = 6",
          body:
            "`4 + 2 = 6`, so `curr = best = 6`. The best subarray now spans two whole copies - exactly the case the final approach exploits.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "long",
              values: [1, 2, 1, 2, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", label: "extend", left: "4", op: "+", right: "2", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "6" },
                { name: "best", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 1: max(6 + 1, 1) = 7",
          body:
            "`6 + 1 = 7` - the third copy starts contributing. `curr = 7`, and `best` follows to 7.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "long",
              values: [1, 2, 1, 2, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", label: "extend", left: "6", op: "+", right: "1", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "7" },
                { name: "best", value: "7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 2: max(7 + 2, 2) = 9",
          body:
            "The last cell: `7 + 2 = 9`, so `curr = 9`, and `best = max(7, 9) = 9` - the entire array.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "long",
              values: [1, 2, 1, 2, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "x", index: 5 }],
              window: { from: 0, to: 5 },
            },
            { kind: "calc", label: "extend", left: "7", op: "+", right: "2", result: "9", verdict: "match", verdictText: "new best 9" },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "9" },
                { name: "best", value: "9", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 9",
          body:
            "Only `n·k` cells were visited - linear, but in the length of an array we never actually want to build. With `n = 100000` and `k = 100000` that is 10^10 cells.\n\nThe last approach avoids expanding the array at all.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "cells visited", value: "6" },
                { name: "best", value: "9", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "9", sub: "O(n·k) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "kadane-twice",
      name: "Kadane on 1 and 2 copies",
      tagline: "The best sum over k copies is the best sum over 2 copies plus (k-2) whole copies - if their total is positive.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = sum(arr)",
        "best1 = kadane(arr)",
        "if k == 1:",
        "    return best1",
        "best2 = kadane(arr + arr)",
        "return max(best2, 0) + (k - 2) * max(total, 0)",
      ],
      code: `def kadane(nums):
    curr = best = 0
    for x in nums:
        curr = max(curr + x, x)
        best = max(best, curr)
    return best

def k_concat_max_sum(arr, k):
    total = sum(arr)
    best1 = kadane(arr)
    if k == 1:
        return best1
    best2 = kadane(arr + arr)
    return max(best2, 0) + (k - 2) * max(total, 0)`,
      steps: [
        {
          title: "total = 1 + 2 = 3",
          body:
            "First measure one copy: `total = sum(arr)`. Every full copy that a longer subarray is forced to cross contributes exactly this much.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2],
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", label: "total", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "best1 = Kadane([1,2]) = 3",
          body:
            "Run Kadane on a single copy: `curr` goes 1 → 3, so `best1 = 3`. This is the best subarray that stays inside one copy.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2],
              states: { 0: "visited", 1: "active" },
              window: { from: 0, to: 1 },
              caption: "curr: 1 → 1 + 2 = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "best1", value: "3", state: "found" },
                { name: "curr", value: "3" },
              ],
            },
          ],
        },
        {
          title: "k = 3, so no early exit",
          body:
            "If `k == 1` the array is just `arr` and `best1` is the answer. Check it: `3 == 1` is false, so continue to the two-copy case.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "if k == 1", left: "3", op: "==", right: "1", result: "false" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "best1", value: "3" },
              ],
            },
          ],
        },
        {
          title: "best2 = Kadane([1,2,1,2]) = 6",
          body:
            "Two copies is the magic length: every subarray that crosses **one** boundary fits inside it. Kadane gives 1 → 3 → 4 → 6, so `best2 = 6`.\n\nAny subarray spanning more copies must contain whole copies in the middle - and a whole copy is worth `total`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr + arr",
              values: [1, 2, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              window: { from: 0, to: 3 },
              caption: "curr: 1 → 3 → 4 → 6",
            },
            { kind: "calc", label: "last extend", left: "4", op: "+", right: "2", result: "6", verdict: "match", verdictText: "best2 = 6" },
            { kind: "vars", items: [{ name: "best2", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Middle copies: (k-2) × total = 1 × 3 = 3",
          body:
            "With `k = 3` there is `k - 2 = 1` middle copy that any longer subarray crosses entirely: `1 × 3 = 3`.\n\nIf `total` were negative, crossing a middle copy would only hurt - that is why the formula uses `max(total, 0)` and simply drops them.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "middle contribution", left: "1", op: "×", right: "3", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "k - 2", value: "1" },
                { name: "max(total, 0)", value: "3" },
                { name: "middle", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Combine: 6 + 3 = 9",
          body:
            "`best2` covers the two boundary copies, then each middle copy adds its total: `6 + 3 = 9`.\n\nSame answer as the long array - but only `n` cells were ever touched, whatever `k` is.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "answer", left: "6", op: "+", right: "3", result: "9", verdict: "match", verdictText: "best2 + middle = 9" },
            { kind: "answer", label: "return", value: "9", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
