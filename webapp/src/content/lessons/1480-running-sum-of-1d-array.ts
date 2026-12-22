import type { Lesson } from "../../lib/types";

export const runningSumOf1dArray: Lesson = {
  question: 1480,
  statement:
    "Given an array `nums`, return its running sum: `result[i]` is the sum of `nums[0]` through `nums[i]` (inclusive).",
  example: {
    input: "nums = [1,2,3,4]",
    output: "[1,3,6,10]",
    explanation: "1, then 1 + 2 = 3, then 3 + 3 = 6, then 6 + 4 = 10.",
  },
  tags: ["Array", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every index, re-add its whole prefix from zero.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "result = []",
        "for i in range(n):",
        "    total = 0",
        "    for j in range(i + 1):",
        "        total += nums[j]",
        "    result.append(total)",
        "return result",
      ],
      code: `def running_sum(nums):
    result = []
    for i in range(len(nums)):
        total = 0
        for j in range(i + 1):
            total += nums[j]
        result.append(total)
    return result`,
      steps: [
        {
          title: "i = 0 · start from zero",
          body:
            "For index 0 we need the sum of `nums[0..0]` - a single element. Reset `total = 0` and let the inner loop `j` walk from 0 up to `i`.\n\nEvery `i` restarts the addition from scratch; nothing is carried over from the previous round.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "total", value: "0" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Add nums[0]: 0 + 1",
          body:
            "The inner loop hits `j = 0`: `total = 0 + nums[0] = 0 + 1 = 1`.\n\nThat is the entire prefix sum for `i = 0` - one addition.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "total += nums[j]", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Append 1 to result",
          body:
            "The inner loop is done, so `result.append(1)` - the running sum for index 0 is stored.\n\n`result` now holds `[1]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "result", values: [1], states: { 0: "active" } },
          ],
        },
        {
          title: "i = 1 · reset total",
          body:
            "Next index: `i = 1`. Set `total = 0` **again** and re-add from the start - `j` will visit 0 and 1.\n\nNothing from the previous round is reused; that is exactly what makes this brute force.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "total", value: "0" },
                { name: "result", value: "[1]" },
              ],
            },
          ],
        },
        {
          title: "Re-add: 1 + 2 = 3",
          body:
            "The inner loop first does `0 + 1 = 1`, then `1 + 2 = 3`. The last addition is shown.\n\n`total` ends at 3, which is `nums[0] + nums[1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              label: "last addition: total + nums[j]",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
            },
          ],
        },
        {
          title: "Append 3",
          body: "`result.append(3)` → `result = [1, 3]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "result",
              values: [1, 3],
              states: { 0: "found", 1: "active" },
            },
          ],
        },
        {
          title: "i = 2 · re-add 1 + 2 + 3",
          body:
            "Reset to 0 and add three cells: `0 + 1 = 1`, `1 + 2 = 3`, `3 + 3 = 6`. The last addition is shown.\n\nThe prefix `[1, 2, 3]` is summed again from scratch, so `total = 6`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              label: "last addition: total + nums[j]",
              left: "3",
              op: "+",
              right: "3",
              result: "6",
            },
          ],
        },
        {
          title: "Append 6",
          body: "`result = [1, 3, 6]` - the third prefix sum is stored.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "result",
              values: [1, 3, 6],
              states: { 0: "found", 1: "found", 2: "active" },
            },
          ],
        },
        {
          title: "i = 3 · last sum: 6 + 4",
          body:
            "One more round: re-add 1, 2, 3 (total 6), then add the last cell: `6 + 4 = 10`.\n\nEvery element of the prefix is touched once more.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              label: "last addition: total + nums[j]",
              left: "6",
              op: "+",
              right: "4",
              result: "10",
            },
          ],
        },
        {
          title: "Append 10",
          body:
            "`result.append(10)` gives `[1, 3, 6, 10]` - correct, but count the additions: 1 + 2 + 3 + 4 = **10** additions for only 4 numbers.\n\nEach index re-adds its whole prefix, so the work grows quadratically.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 3, 6, 10],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Return the result",
          body:
            "The outer loop is finished, so return `[1, 3, 6, 10]`.\n\nCorrect - but O(n²) work for a problem that a single pass can solve.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "[1, 3, 6, 10]", sub: "10 additions for n = 4" },
          ],
        },
      ],
    },
    {
      id: "prefix-accumulation",
      name: "Prefix accumulation",
      tagline: "Carry one running total forward - each element is added exactly once.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result = []",
        "running = 0",
        "for num in nums:",
        "    running += num",
        "    result.append(running)",
        "return result",
      ],
      code: `def running_sum(nums):
    result = []
    running = 0
    for num in nums:
        running += num
        result.append(running)
    return result`,
      steps: [
        {
          title: "Keep one running total",
          body:
            "The prefix sum for index `i` is the prefix sum for `i - 1` plus `nums[i]`. So keep a single `running` value and update it as we walk left to right.\n\nStart with `running = 0` and an empty `result`. Each element enters the total exactly once.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4] },
            {
              kind: "vars",
              items: [
                { name: "running", value: "0" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "num = 1: 0 + 1 = 1",
          body: "First element: `running = 0 + 1 = 1`.\n\nThis one value is now the prefix sum of `nums[0]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            { kind: "calc", label: "running += num", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Store 1",
          body: "Append the current total: `result = [1]`.\n\nThe running value stays at 1 for the next iteration - it is not reset.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited" },
            },
            { kind: "array", label: "result", values: [1], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "running", value: "1", state: "active" }] },
          ],
        },
        {
          title: "num = 2: 1 + 2 = 3",
          body: "Reuse the total: `running = 1 + 2 = 3`.\n\nCompare with brute force - it recomputed `0 + 1` to get here; we already had 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
            },
            { kind: "calc", label: "running += num", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "Store 3",
          body: "`result = [1, 3]` - the prefix sum `1 + 2` is saved.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "array",
              label: "result",
              values: [1, 3],
              states: { 0: "found", 1: "active" },
            },
            { kind: "vars", items: [{ name: "running", value: "3", state: "active" }] },
          ],
        },
        {
          title: "num = 3: 3 + 3 = 6",
          body: "`running = 3 + 3 = 6`.\n\nStill a single addition per element.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            { kind: "calc", label: "running += num", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "Store 6",
          body: "`result = [1, 3, 6]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "array",
              label: "result",
              values: [1, 3, 6],
              states: { 0: "found", 1: "found", 2: "active" },
            },
            { kind: "vars", items: [{ name: "running", value: "6", state: "active" }] },
          ],
        },
        {
          title: "num = 4: 6 + 4 = 10",
          body: "Last element: `running = 6 + 4 = 10`.\n\nFour additions total - one per element.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "num", index: 3 }],
            },
            { kind: "calc", label: "running += num", left: "6", op: "+", right: "4", result: "10" },
          ],
        },
        {
          title: "Store 10 and return",
          body:
            "`result = [1, 3, 6, 10]` matches the expected output.\n\nOne pass, one addition per element: this is the linear solution.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 3, 6, 10],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 3, 6, 10]", sub: "O(n) time · 4 additions" },
          ],
        },
      ],
    },
    {
      id: "in-place",
      name: "In-place accumulation",
      tagline: "Reuse the input array: each cell absorbs its left neighbour, which already holds the prefix.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: ["for i in range(1, n):", "    nums[i] += nums[i - 1]", "return nums"],
      code: `def running_sum(nums):
    for i in range(1, len(nums)):
        nums[i] += nums[i - 1]
    return nums`,
      steps: [
        {
          title: "Start at i = 1",
          body:
            "`nums[0]` is already the prefix sum of the first element, so the loop starts at index 1.\n\nInvariant to protect: when we reach `i`, every cell to its left holds a prefix sum.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "i = 1 · read the pair: 2 + 1",
          body:
            "Compute the right-hand side first: `nums[1] + nums[0] = 2 + 1 = 3`.\n\n`nums[0]` is 1 because it was never touched - it is the prefix sum of one element.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "2 + 1", tone: "amber" }],
            },
            { kind: "calc", label: "nums[i] += nums[i-1]", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Write 3 into nums[1]",
          body:
            "Store the result back into the same cell: `nums[1] = 3`.\n\nThe array is now `[1, 3, 3, 4]` - the first two cells are correct prefix sums.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 3, 4],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdict: "match", verdictText: "nums[1] is now 3" },
          ],
        },
        {
          title: "i = 2 · read: 3 + 3",
          body:
            "Now `nums[2] + nums[1] = 3 + 3 = 6`.\n\nNotice the left neighbour already changed from 2 to 3 - we are adding prefixes, not raw values.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 3, 4],
              states: { 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "3 + 3", tone: "amber" }],
            },
            { kind: "calc", label: "nums[i] += nums[i-1]", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "Write 6 into nums[2]",
          body: "`nums[2] = 6`, so `nums = [1, 3, 6, 4]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 6, 4],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdict: "match", verdictText: "nums[2] is now 6" },
          ],
        },
        {
          title: "i = 3 · read: 4 + 6",
          body: "Last round: `nums[3] + nums[2] = 4 + 6 = 10`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 6, 4],
              states: { 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [{ from: 2, to: 3, label: "4 + 6", tone: "amber" }],
            },
            { kind: "calc", label: "nums[i] += nums[i-1]", left: "4", op: "+", right: "6", result: "10" },
          ],
        },
        {
          title: "Write 10 and return",
          body:
            "`nums[3] = 10` gives `[1, 3, 6, 10]`, and the loop ends - return the array itself.\n\nNo result list was allocated: the prefix is written over the input, which is why the extra space is O(1). The tradeoff is that the caller's array is mutated.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why overwriting is safe",
            text: "Cell i only ever reads cell i-1, and cell i-1 is never needed again in its original form - its value already lives inside the prefix.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 6, 10],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 3, 6, 10]", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
