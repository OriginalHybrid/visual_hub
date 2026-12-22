import type { Lesson } from "../../lib/types";

export const maximumAscendingSubarraySum: Lesson = {
  question: 1800,
  statement:
    "Given an array of positive integers `nums`, return the maximum possible sum of an ascending subarray in `nums`. A subarray is ascending when `nums[i] < nums[i + 1]` for every adjacent pair inside it; a single element is ascending by definition.",
  example: {
    input: "nums = [10,20,30,5,10,50]",
    output: "65",
    explanation: "The ascending subarray [5,10,50] has the maximum sum: 5 + 10 + 50 = 65.",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "all-subarrays",
      name: "Check every subarray",
      tagline: "For each start, extend the end while the values keep growing and track the best total.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i from 0 to n-1:",
        "    total = 0",
        "    for j from i to n-1:",
        "        if j > i and nums[j] <= nums[j-1]: break",
        "        total += nums[j]",
        "        best = max(best, total)",
        "return best",
      ],
      code: `def max_ascending_sum(nums):
    best = 0
    for i in range(len(nums)):
        total = 0
        for j in range(i, len(nums)):
            if j > i and nums[j] <= nums[j - 1]:
                break
            total += nums[j]
            best = max(best, total)
    return best`,
      steps: [
        {
          title: "Every subarray is a candidate",
          body:
            "An ascending subarray is a contiguous block whose neighbours strictly increase. The brute force tries all of them: fix a start `i`, then push the end `j` right one cell at a time.\n\n`total` is the sum of the current block and `best` remembers the largest sum seen. For `n = 6` there are 21 subarrays to consider.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 30, 5, 10, 50],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 0: total = 10",
          body:
            "For `j = i` the break condition is skipped (`j > i` is false), so the first element always joins: `total = 0 + 10 = 10`.\n\n`best` becomes 10 too - a single element is always a valid ascending block.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 30, 5, 10, 50],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "0", op: "+", right: "10", result: "10" },
            { kind: "vars", items: [{ name: "total", value: "10" }, { name: "best", value: "10" }] },
          ],
        },
        {
          title: "20 > 10 → extend: 10 + 20",
          body:
            "`nums[1] = 20` is bigger than its left neighbour 10, so the run continues. Add it: `10 + 20 = 30`.\n\nNow `best = max(10, 30) = 30`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 30, 5, 10, 50],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              left: "10",
              op: "+",
              right: "20",
              result: "30",
              verdict: "match",
              verdictText: "new best 30",
            },
            { kind: "vars", items: [{ name: "total", value: "30" }, { name: "best", value: "30", state: "found" }] },
          ],
        },
        {
          title: "30 > 20 → extend: 30 + 30",
          body:
            "Again the neighbour is larger, so extend: `30 + 30 = 60`.\n\n`best` climbs to 60, the sum of `[10, 20, 30]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 30, 5, 10, 50],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "30",
              op: "+",
              right: "30",
              result: "60",
              verdict: "match",
              verdictText: "new best 60",
            },
            { kind: "vars", items: [{ name: "total", value: "60" }, { name: "best", value: "60", state: "found" }] },
          ],
        },
        {
          title: "5 ≤ 30 → this run ends",
          body:
            "Now `nums[3] = 5` is **not** larger than `nums[2] = 30`. `[10, 20, 30, 5]` would not be ascending, so the inner loop breaks.\n\nThe start moves to `i = 1`: every subarray beginning at 0 has been seen.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 30, 5, 10, 50],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "5",
              op: "≤",
              right: "30",
              result: "True",
              verdictText: "the run cannot be extended",
            },
            { kind: "vars", items: [{ name: "total", value: "60" }, { name: "best", value: "60" }] },
          ],
        },
        {
          title: "i = 3: a fresh start at 5",
          body:
            "Starts `i = 1` and `i = 2` only re-check suffixes of the first run - their totals peak at 50 and 30, both below 60.\n\nAt `i = 3` a new block begins: `total = 0 + 5 = 5`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 30, 5, 10, 50],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 3, to: 3 },
            },
            { kind: "calc", left: "0", op: "+", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "total", value: "5" }, { name: "best", value: "60" }] },
          ],
        },
        {
          title: "10 > 5 → extend: 5 + 10",
          body:
            "Adjacent values increase again, so the block grows: `5 + 10 = 15`.\n\n`best` stays 60 for now.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 30, 5, 10, 50],
              states: { 3: "visited", 4: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", left: "5", op: "+", right: "10", result: "15", verdictText: "15 < 60 → best unchanged" },
          ],
        },
        {
          title: "50 > 10 → 15 + 50 = 65",
          body:
            "The last extension: `15 + 50 = 65`. That beats 60, so `best` becomes 65.\n\nThe winning block is `[5, 10, 50]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 30, 5, 10, 50],
              states: { 3: "found", 4: "found", 5: "found" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 5, tone: "mint" },
              ],
              window: { from: 3, to: 5 },
            },
            {
              kind: "calc",
              left: "15",
              op: "+",
              right: "50",
              result: "65",
              verdict: "match",
              verdictText: "new best 65",
            },
            { kind: "vars", items: [{ name: "total", value: "65" }, { name: "best", value: "65", state: "found" }] },
          ],
        },
        {
          title: "Return the best: 65",
          body:
            "The remaining starts `i = 4` and `i = 5` produce blocks that peak at 60 and 50, so nothing beats 65.\n\nEvery subarray was examined: O(n²) sums, O(1) extra space.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 30, 5, 10, 50],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found", 5: "found" },
              window: { from: 3, to: 5 },
            },
            { kind: "answer", label: "return", value: "65", sub: "5 + 10 + 50" },
          ],
        },
      ],
    },
    {
      id: "running-counter",
      name: "Running counter",
      tagline: "Keep the sum of the current ascending run; reset it the moment the sequence drops.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "curr = 0                    # sum of the current ascending run",
        "for i, x in enumerate(nums):",
        "    if i > 0 and x <= nums[i-1]:",
        "        curr = 0            # run ended - start over",
        "    curr += x",
        "    best = max(best, curr)",
        "return best",
      ],
      code: `def max_ascending_sum(nums):
    best = 0
    curr = 0
    for i, x in enumerate(nums):
        if i > 0 and x <= nums[i - 1]:
            curr = 0
        curr += x
        best = max(best, curr)
    return best`,
      steps: [
        {
          title: "One running sum instead of all subarrays",
          body:
            "`curr` is the sum of the ascending run that ends at the current index; `best` is the best run sum seen anywhere.\n\nThe only question per element: does the run continue, or does a new one start here?",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 30, 5, 10, 50],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "curr", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: no previous element",
          body:
            "For the first element the reset check is skipped (`i > 0` is false). So `curr = 0 + 10 = 10`, and `best = max(0, 10) = 10`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 30, 5, 10, 50],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "0", op: "+", right: "10", result: "10" },
            { kind: "vars", items: [{ name: "curr", value: "10" }, { name: "best", value: "10" }] },
          ],
        },
        {
          title: "i = 1: 20 > 10 → keep",
          body:
            "`20 ≤ 10` is false, so the run continues. `curr = 10 + 20 = 30` and `best` becomes 30.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 30, 5, 10, 50],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              left: "10",
              op: "+",
              right: "20",
              result: "30",
              verdict: "match",
              verdictText: "new best 30",
            },
            { kind: "vars", items: [{ name: "curr", value: "30" }, { name: "best", value: "30" }] },
          ],
        },
        {
          title: "i = 2: 30 > 20 → curr = 60",
          body:
            "Once more the values ascend: `curr = 30 + 30 = 60`.\n\n`best = max(30, 60) = 60`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 30, 5, 10, 50],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "30", op: "+", right: "30", result: "60", verdict: "match", verdictText: "new best 60" },
            { kind: "vars", items: [{ name: "curr", value: "60" }, { name: "best", value: "60" }] },
          ],
        },
        {
          title: "i = 3: 5 ≤ 30 → run breaks",
          body:
            "Here the sequence drops. The condition `x <= nums[i - 1]` is true, so the ascending run that started at 10 is over.\n\n`curr` is about to be thrown away - but 60 is already safe in `best`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 30, 5, 10, 50],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "5",
              op: "≤",
              right: "30",
              result: "True",
              verdictText: "the run ends here",
            },
            { kind: "vars", items: [{ name: "curr", value: "60" }, { name: "best", value: "60" }] },
          ],
        },
        {
          title: "Reset: curr = 0",
          body:
            "The reset line runs: `curr = 0`. The next addition will start a fresh run at 5.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 30, 5, 10, 50],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 3, to: 3 },
            },
            { kind: "vars", items: [{ name: "curr", value: "0", state: "active" }, { name: "best", value: "60" }] },
          ],
        },
        {
          title: "curr = 0 + 5 = 5",
          body:
            "Add the current value to the fresh run: `curr = 5`.\n\n`best` stays 60.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 30, 5, 10, 50],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 3, to: 3 },
            },
            { kind: "calc", left: "0", op: "+", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "curr", value: "5" }, { name: "best", value: "60" }] },
          ],
        },
        {
          title: "i = 4: 10 > 5 → 5 + 10",
          body:
            "Ascending again: `curr = 5 + 10 = 15`.\n\nStill below 60, so `best` does not move.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 30, 5, 10, 50],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", left: "5", op: "+", right: "10", result: "15", verdictText: "15 < 60 → best unchanged" },
            { kind: "vars", items: [{ name: "curr", value: "15" }, { name: "best", value: "60" }] },
          ],
        },
        {
          title: "i = 5: 50 > 10 → 15 + 50 = 65",
          body:
            "The final element extends the run to `[5, 10, 50]`: `curr = 15 + 50 = 65`.\n\nThat beats 60 - `best = 65`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 30, 5, 10, 50],
              states: { 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "i", index: 5 }],
              window: { from: 3, to: 5 },
            },
            {
              kind: "calc",
              left: "15",
              op: "+",
              right: "50",
              result: "65",
              verdict: "match",
              verdictText: "new best 65",
            },
            { kind: "vars", items: [{ name: "curr", value: "65" }, { name: "best", value: "65", state: "found" }] },
          ],
        },
        {
          title: "Return 65",
          body:
            "Each element was added once and compared once: O(n) time, O(1) space - the optimal solution.\n\nThe maximum ascending subarray sum is 65.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 20, 30, 5, 10, 50],
              states: { 3: "found", 4: "found", 5: "found" },
              window: { from: 3, to: 5 },
            },
            { kind: "answer", label: "return", value: "65", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
