import type { Lesson } from "../../lib/types";

export const minRemovalsToMakeMountainArray: Lesson = {
  question: 1671,
  statement:
    "A **mountain array** strictly increases up to a peak index and strictly decreases afterwards. It needs at least three elements, and the peak cannot be the first or the last element. Given `nums`, remove the fewest elements so that the remaining array is a mountain array, and return that minimum number of removals.",
  example: {
    input: "nums = [2,1,1,5,6,2,3,1]",
    output: "3",
    explanation:
      "Keep [1,5,6,3,1] (indexes 1, 3, 4, 6, 7): it rises 1 → 5 → 6, then falls 6 → 3 → 1. That is a mountain of length 5, so 8 - 5 = 3 elements are removed. ([1,3,1] is already a mountain and needs 0.)",
  },
  tags: ["Array", "Dynamic Programming", "Binary Search"],
  approaches: [
    {
      id: "dp-quadratic",
      name: "DP from both sides",
      tagline: "Longest increasing run ending at each index, longest decreasing run starting at each, then pick the best peak.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "inc = [1] * n                  # inc[i]: LIS ending at i",
        "for i in range(n):",
        "    for j in range(i):",
        "        if nums[j] < nums[i]: inc[i] = max(inc[i], inc[j] + 1)",
        "dec = [1] * n                  # dec[i]: LDS starting at i",
        "for i in range(n - 1, -1, -1):",
        "    for j in range(i + 1, n):",
        "        if nums[j] < nums[i]: dec[i] = max(dec[i], dec[j] + 1)",
        "best = 0",
        "for i in range(n):",
        "    if inc[i] > 1 and dec[i] > 1: best = max(best, inc[i] + dec[i] - 1)",
        "return n - best",
      ],
      code: `def minimum_mountain_removals(nums):
    n = len(nums)
    inc = [1] * n
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]:
                inc[i] = max(inc[i], inc[j] + 1)
    dec = [1] * n
    for i in range(n - 1, -1, -1):
        for j in range(i + 1, n):
            if nums[j] < nums[i]:
                dec[i] = max(dec[i], dec[j] + 1)
    best = 0
    for i in range(n):
        if inc[i] > 1 and dec[i] > 1:
            best = max(best, inc[i] + dec[i] - 1)
    return n - best`,
      steps: [
        {
          title: "Two tables: inc and dec",
          body:
            "`inc[i]` is the longest strictly increasing subsequence ending at i; `dec[i]` is the longest strictly decreasing subsequence starting at i. A peak i combines them: `inc[i] + dec[i] - 1` (the peak is counted twice).\n\nBoth start as all ones - every element alone is a run of length 1.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "bars", label: "nums", values: [2, 1, 1, 5, 6, 2, 3, 1] },
            { kind: "bars", label: "inc", values: [1, 1, 1, 1, 1, 1, 1, 1], caption: "increasing run ending here" },
            { kind: "bars", label: "dec", values: [1, 1, 1, 1, 1, 1, 1, 1], caption: "decreasing run starting here" },
          ],
        },
        {
          title: "i = 3 (5): all earlier values are smaller",
          body:
            "Only indexes 0…2 exist before 5: values 2, 1, 1. Each passes `nums[j] < 5`, and each `inc[j]` is 1, so every candidate is `1 + 1 = 2`.\n\n`inc[3] = 2` - the best run ending at 5 is `[2, 5]` (or `[1, 5]`).",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [2, 1, 1, 5, 6, 2, 3, 1],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "2", op: "<", right: "5", result: "True", verdict: "match", verdictText: "valid predecessor" },
            { kind: "calc", label: "cand", left: "1", op: "+", right: "1", result: "2" },
            { kind: "bars", label: "inc", values: [1, 1, 1, 2, 1, 1, 1, 1], states: { 3: "found" } },
          ],
        },
        {
          title: "i = 4 (6): extend inc[3] = 2",
          body:
            "Every earlier value is smaller than 6 too, but now the best predecessor is index 3 with `inc[3] = 2`.\n\n`cand = 2 + 1 = 3` → `inc[4] = 3`, the run `[1, 5, 6]`. Each i rescans every j < i - that is the O(n²).",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [2, 1, 1, 5, 6, 2, 3, 1],
              states: { 3: "compare", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 3, to: 4, label: "5 < 6", tone: "amber" }],
            },
            { kind: "calc", label: "cand", left: "2", op: "+", right: "1", result: "3" },
            { kind: "bars", label: "inc", values: [1, 1, 1, 2, 3, 1, 1, 1], states: { 4: "found" } },
          ],
        },
        {
          title: "i = 6 (3): only 2 is a valid predecessor",
          body:
            "Scanning back from 3: `6 < 3` and `5 < 3` both fail. The best smaller predecessor is `nums[5] = 2` with `inc[5] = 2`.\n\n`cand = 2 + 1 = 3` → `inc[6] = 3` (run `[1, 2, 3]`).",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [2, 1, 1, 5, 6, 2, 3, 1],
              states: { 4: "compare", 5: "compare", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", left: "6", op: "<", right: "3", result: "False", verdict: "too-big", verdictText: "6 cannot precede 3" },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdict: "match" },
            { kind: "calc", label: "cand", left: "2", op: "+", right: "1", result: "3" },
            { kind: "bars", label: "inc", values: [1, 1, 1, 2, 3, 2, 3, 1], states: { 6: "found" } },
          ],
        },
        {
          title: "Flip direction: dec from the right",
          body:
            "Now the same DP runs backwards: `dec[i]` is the longest strictly decreasing run starting at i, so it looks at `j > i` with `nums[j] < nums[i]`.\n\nAt `i = 6` (3), only `j = 7` (1) qualifies: `dec[6] = 2`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [2, 1, 1, 5, 6, 2, 3, 1],
              states: { 6: "active", 7: "compare" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", left: "1", op: "<", right: "3", result: "True", verdict: "match" },
            { kind: "calc", label: "cand", left: "1", op: "+", right: "1", result: "2" },
            { kind: "bars", label: "dec", values: [1, 1, 1, 1, 1, 1, 2, 1], states: { 6: "found" } },
          ],
        },
        {
          title: "i = 5 (2): dec[5] = 2",
          body:
            "`nums[6] = 3` is not smaller than 2, but `nums[7] = 1` is: `cand = dec[7] + 1 = 1 + 1 = 2`.\n\nSo `dec[5] = 2`, the run `[2, 1]`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [2, 1, 1, 5, 6, 2, 3, 1],
              states: { 5: "active", 6: "compare", 7: "compare" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "3", op: "<", right: "2", result: "False", verdict: "too-big" },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True", verdict: "match" },
            { kind: "bars", label: "dec", values: [1, 1, 1, 1, 1, 2, 2, 1], states: { 5: "found" } },
          ],
        },
        {
          title: "i = 4 (6): dec[4] = 3",
          body:
            "From 6 the next value can drop to 3 (`dec[6] = 2`) or to 2 (`dec[5] = 2`): `cand = 2 + 1 = 3` either way.\n\n`dec[4] = 3` - the run `[6, 3, 1]`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [2, 1, 1, 5, 6, 2, 3, 1],
              states: { 4: "active", 5: "compare", 6: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "cand", left: "2", op: "+", right: "1", result: "3" },
            { kind: "bars", label: "dec", values: [1, 1, 1, 1, 3, 2, 2, 1], states: { 4: "found" } },
          ],
        },
        {
          title: "i = 3 (5): dec[3] = 3",
          body:
            "5 cannot step up to 6 (`6 < 5` is False), but it can step down to 3 or 2, both with `dec = 2`: `cand = 2 + 1 = 3`.\n\n`dec[3] = 3` - the run `[5, 3, 1]`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [2, 1, 1, 5, 6, 2, 3, 1],
              states: { 3: "active", 4: "compare", 6: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "6", op: "<", right: "5", result: "False", verdict: "too-big" },
            { kind: "calc", label: "cand", left: "2", op: "+", right: "1", result: "3" },
            { kind: "bars", label: "dec", values: [1, 1, 1, 3, 3, 2, 2, 1], states: { 3: "found" } },
          ],
        },
        {
          title: "Only real peaks count",
          body:
            "A peak needs a real increasing side **and** a real decreasing side, so the check is `inc[i] > 1 and dec[i] > 1`. Indexes 0, 1, 2 and 7 fail it - a run of length 1 means there is nothing to climb or nothing to descend.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [2, 1, 1, 5, 6, 2, 3, 1],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare", 4: "compare", 5: "compare", 6: "compare", 7: "out" },
              caption: "amber = valid peak candidate · grey = cannot be a peak",
            },
            {
              kind: "vars",
              items: [
                { name: "inc[3..6]", value: "2, 3, 2, 3" },
                { name: "dec[3..6]", value: "3, 3, 2, 2" },
              ],
            },
          ],
        },
        {
          title: "Peak i = 4: 3 + 3 - 1 = 5",
          body:
            "At `i = 4`, `inc[4] = 3` and `dec[4] = 3`. The mountain length is `3 + 3 - 1 = 5` - subtract one because 6 is counted in both tables.\n\nNo other peak beats it: i = 3 and i = 6 give 4, i = 5 gives 3.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [2, 1, 1, 5, 6, 2, 3, 1],
              states: { 4: "found" },
              pointers: [{ name: "peak", index: 4 }],
            },
            { kind: "calc", label: "mountain length", left: "3 + 3", op: "−", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Answer: 8 - 5 = 3 removals",
          body:
            "The longest mountain we can keep has length 5 - for example `[1, 5, 6, 3, 1]` (indexes 1, 3, 4, 6, 7). Everything else must go: `8 - 5 = 3`.\n\nNote that `[1, 3, 1]` is already a mountain, so it needs 0 removals.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "bars",
              label: "kept mountain",
              values: [1, 5, 6, 3, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "8 elements - 5 kept = 3 removed · O(n²) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "lis-both-sides",
      name: "LIS from both sides (bisect)",
      tagline: "Patience sorting gives every inc and dec length in O(n log n) - one pass left to right, one right to left.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "def lis_lengths(values):              # lengths[i] = LIS ending at i",
        "    tails, lengths = [], [0] * len(values)",
        "    for i, v in enumerate(values):",
        "        pos = bisect_left(tails, v)",
        "        if pos == len(tails): tails.append(v)",
        "        else: tails[pos] = v         # smaller tail, same length",
        "        lengths[i] = pos + 1",
        "    return lengths",
        "inc = lis_lengths(nums)",
        "dec = lis_lengths(nums[::-1])[::-1]    # mirrored",
        "best = max(inc[i] + dec[i] - 1 for valid peaks)",
        "return len(nums) - best",
      ],
      code: `import bisect

def minimum_mountain_removals(nums):
    def lis_lengths(values):
        tails, lengths = [], [0] * len(values)
        for i, v in enumerate(values):
            pos = bisect.bisect_left(tails, v)
            if pos == len(tails):
                tails.append(v)
            else:
                tails[pos] = v
            lengths[i] = pos + 1
        return lengths

    inc = lis_lengths(nums)
    dec = lis_lengths(nums[::-1])[::-1]
    best = 0
    for i in range(1, len(nums) - 1):
        if inc[i] > 1 and dec[i] > 1:
            best = max(best, inc[i] + dec[i] - 1)
    return len(nums) - best`,
      steps: [
        {
          title: "One pass gives every inc length",
          body:
            "Patience sorting keeps `tails[k]`: the smallest possible tail of an increasing run of length `k + 1`. For each value, binary search where it belongs.\n\nRun it left → right for `inc`, then right → left for `dec` - the same function twice.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "bars", label: "nums", values: [2, 1, 1, 5, 6, 2, 3, 1] },
            { kind: "vars", items: [{ name: "tails", value: "[]" }] },
          ],
        },
        {
          title: "v = 2: empty tails → append",
          body:
            "`bisect_left([], 2) = 0`, which equals `len(tails)`, so 2 is appended: `tails = [2]` and `inc[0] = pos + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "bars", label: "nums", values: [2, 1, 1, 5, 6, 2, 3, 1], pointers: [{ name: "i", index: 0 }] },
            { kind: "calc", left: "0", op: "==", right: "0", result: "True", verdict: "match", verdictText: "pos == len → append" },
            { kind: "array", label: "tails", values: [2], states: { 0: "found" }, indexLabels: [1] },
            { kind: "vars", items: [{ name: "inc[0]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "v = 1: replace 2",
          body:
            "`bisect_left([2], 1) = 0` - the first tail ≥ 1 - so index 0 is overwritten: `tails = [1]`. The next 1 repeats the same move.\n\nA length-1 run ending in 1 is at least as extendable as one ending in 2, so nothing is lost: `inc[1] = inc[2] = 1`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "bars", label: "nums", values: [2, 1, 1, 5, 6, 2, 3, 1], pointers: [{ name: "i", index: 1 }] },
            { kind: "calc", left: "2", op: "≥", right: "1", result: "True", verdictText: "first tail ≥ 1 is index 0" },
            { kind: "array", label: "tails", values: [1], states: { 0: "compare" }, indexLabels: [1] },
          ],
        },
        {
          title: "v = 5: nothing ≥ 5 → append",
          body:
            "`bisect_left([1], 5) = 1 = len(tails)`, so append: `tails = [1, 5]` and `inc[3] = 2` - the run `[1, 5]`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "bars", label: "nums", values: [2, 1, 1, 5, 6, 2, 3, 1], pointers: [{ name: "i", index: 3 }] },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "pos == len → append" },
            { kind: "array", label: "tails", values: [1, 5], states: { 1: "found" }, indexLabels: [1, 2] },
          ],
        },
        {
          title: "v = 6: append again → inc[4] = 3",
          body: "6 is bigger than every tail, so `tails = [1, 5, 6]` and `inc[4] = 3` - the run `[1, 5, 6]`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "bars", label: "nums", values: [2, 1, 1, 5, 6, 2, 3, 1], pointers: [{ name: "i", index: 4 }] },
            { kind: "array", label: "tails", values: [1, 5, 6], states: { 2: "found" }, indexLabels: [1, 2, 3] },
            { kind: "vars", items: [{ name: "inc[4]", value: "3", state: "found" }] },
          ],
        },
        {
          title: "v = 2: replace 5 → inc[5] = 2",
          body:
            "`bisect_left([1, 5, 6], 2) = 1`: the first tail ≥ 2 is 5. Overwrite it: `tails = [1, 2, 6]`.\n\n`inc[5] = pos + 1 = 2`. The tails array stays sorted - that is what keeps the binary search legal.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "bars", label: "nums", values: [2, 1, 1, 5, 6, 2, 3, 1], pointers: [{ name: "i", index: 5 }] },
            { kind: "calc", left: "5", op: "≥", right: "2", result: "True", verdictText: "first tail ≥ 2 is index 1" },
            { kind: "array", label: "tails", values: [1, 2, 6], states: { 1: "compare" }, indexLabels: [1, 2, 3] },
            { kind: "vars", items: [{ name: "inc[5]", value: "2", state: "found" }] },
          ],
        },
        {
          title: "v = 3: replace 6 → inc[6] = 3",
          body:
            "`bisect_left([1, 2, 6], 3) = 2`, so 6 becomes 3: `tails = [1, 2, 3]` and `inc[6] = 3`.\n\nFinally v = 1 replaces index 0 once more: `inc[7] = 1`. The inc table is complete.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "bars", label: "nums", values: [2, 1, 1, 5, 6, 2, 3, 1], pointers: [{ name: "i", index: 6 }] },
            { kind: "array", label: "tails", values: [1, 2, 3], states: { 2: "compare" }, indexLabels: [1, 2, 3] },
            { kind: "bars", label: "inc", values: [1, 1, 1, 2, 3, 2, 3, 1], states: { 6: "found" } },
          ],
        },
        {
          title: "Mirror: dec from the right",
          body:
            "The same function on `nums[::-1]` computes decreasing runs starting at each index; reversing the result lines it back up with `nums`.\n\nAt `i = 4` (6): append → `dec[4] = 3`. At `i = 3` (5): replace 6 with 5 → `dec[3] = 3`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "bars", label: "nums", values: [2, 1, 1, 5, 6, 2, 3, 1], states: { 3: "compare", 4: "active" } },
            {
              kind: "array",
              label: "tails (scanning from the right)",
              values: [1, 2, 5],
              states: { 2: "found" },
              indexLabels: [1, 2, 3],
            },
            { kind: "bars", label: "dec", values: [1, 1, 1, 3, 3, 2, 2, 1], states: { 3: "found", 4: "found" }, caption: "indexes 0…2 are not processed yet" },
          ],
        },
        {
          title: "Combine at the peak: 3 + 3 - 1 = 5",
          body:
            "Both passes agree with the O(n²) tables: `inc[4] = 3` and `dec[4] = 3`. The best valid peak is `i = 4` with mountain length 5.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            { kind: "bars", label: "nums", values: [2, 1, 1, 5, 6, 2, 3, 1], states: { 4: "found" }, pointers: [{ name: "peak", index: 4 }] },
            { kind: "calc", label: "mountain length", left: "3 + 3", op: "−", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Answer: 8 - 5 = 3 removals",
          body:
            "Keep the 5-element mountain `[1, 5, 6, 3, 1]` and remove the other 3 elements.\n\nEach pass costs one binary search per value: O(n log n) time, O(n) space.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            { kind: "bars", label: "kept mountain", values: [1, 5, 6, 3, 1], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" } },
            { kind: "answer", label: "return", value: "3", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
