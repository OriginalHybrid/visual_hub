import type { Lesson } from "../../lib/types";

export const maxConsecutiveOnesII: Lesson = {
  question: 487,
  statement:
    "Given a binary array `nums`, return the maximum number of consecutive 1s in the array if you can flip **at most one** 0 to 1.",
  example: {
    input: "nums = [1, 0, 1, 1, 0]",
    output: "4",
    explanation: "Flip the 0 at index 1: [1, 1, 1, 1, 0] has a run of four 1s.",
  },
  tags: ["Array", "Sliding Window"],
  approaches: [
    {
      id: "try-every-flip",
      name: "Try every flip",
      tagline: "Flip each zero once, measure the longest run, keep the best.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = longest run of 1s in nums",
        "for each index i where nums[i] == 0:",
        "    flipped = copy of nums with index i set to 1",
        "    best = max(best, longest run of 1s in flipped)",
        "return best",
      ],
      code: `def find_max_consecutive_ones(nums):
    def longest_run(a):
        best = run = 0
        for x in a:
            run = run + 1 if x == 1 else 0
            best = max(best, run)
        return best

    best = longest_run(nums)
    for i in range(len(nums)):
        if nums[i] == 0:
            flipped = nums[:]
            flipped[i] = 1
            best = max(best, longest_run(flipped))
    return best`,
      steps: [
        {
          title: "Baseline: no flip, run = 2",
          body:
            "At most one flip is allowed, so first score the array as it is. The helper `longest_run` walks left to right: every 1 extends the run, every 0 resets it.\n\nThe runs here are `1`, `11` and `1` - the longest is **2**.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 0],
              states: { 2: "found", 3: "found" },
              caption: "longest run without flipping = 2",
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "i = 1 is a zero → flip it",
          body:
            "Index 1 holds a 0, so try turning it into a 1. We copy the array first so the original stays intact for the next candidate.\n\nThe copy becomes `[1, 1, 1, 1, 0]` - the flipped cell is highlighted.",
          pseudoLine: 3,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 0],
              states: { 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "flipped",
              values: [1, 1, 1, 1, 0],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "Measure the copy: run of 4",
          body:
            "The first four cells are 1s now, so `longest_run(flipped) = 4`. Compare with the old best: `max(2, 4) = 4`.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "flipped",
              values: [1, 1, 1, 1, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out" },
              window: { from: 0, to: 3 },
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "i = 4 is a zero → flip it",
          body: "The other zero sits at index 4. Flip it in a fresh copy: `[1, 0, 1, 1, 1]`.",
          pseudoLine: 3,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 0],
              states: { 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "flipped",
              values: [1, 0, 1, 1, 1],
              states: { 4: "active" },
            },
          ],
        },
        {
          title: "Run of 3 → best stays 4",
          body:
            "This flip gives a run of three 1s at the end: `max(4, 3) = 4`. No zero is left to try.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "flipped",
              values: [1, 0, 1, 1, 1],
              states: { 0: "out", 2: "found", 3: "found", 4: "found" },
              window: { from: 2, to: 4 },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "4" },
                { name: "run", value: "3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "Both candidate flips have been measured. The best one was flipping index 1, so return **4**.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "best: flip index 1",
              values: [1, 1, 1, 1, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out" },
            },
            { kind: "answer", label: "return", value: "4", sub: "one flip at index 1" },
          ],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window (one zero allowed)",
      tagline: "Keep a window with at most one zero; its longest length is the answer.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "left = zeros = best = 0",
        "for right, x in enumerate(nums):",
        "    zeros += (x == 0)",
        "    while zeros > 1:",
        "        zeros -= (nums[left] == 0)",
        "        left += 1",
        "    best = max(best, right - left + 1)",
        "return best",
      ],
      code: `def find_max_consecutive_ones(nums):
    left = zeros = best = 0
    for right, x in enumerate(nums):
        zeros += x == 0
        while zeros > 1:
            zeros -= nums[left] == 0
            left += 1
        best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "right = 0: window [0..0]",
          body:
            "A window with at most one zero is exactly a stretch that one flip can turn all-1. Grow it on the right and shrink from the left only when a **second** zero appears.\n\n`nums[0] = 1`, so `zeros` stays 0; the window has length 1 and `best = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 0],
              states: { 0: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "zeros", value: "0" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "right = 1: zeros = 0 + 1 = 1",
          body:
            "`nums[1] = 0`, so the zero count rises by one: `0 + 1 = 1`.\n\nOne zero is still allowed, so the `while` loop does not run. The window `[0..1]` has length 2 → `best = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "zeros += (x == 0)", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "right = 3: length 4 → best = 4",
          body:
            "Two more 1s enter and the zero count stays 1. The window `[0..3]` is four cells that one flip makes all-1, so `best = 4`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "zeros", value: "1" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "right = 4: zeros = 1 + 1 = 2",
          body:
            "`nums[4] = 0` - a second zero. A window with two zeros would need two flips, which the problem forbids.\n\nCompute the count first: `1 + 1 = 2`. The shrink decision comes next.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 0],
              states: { 1: "compare", 4: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            {
              kind: "calc",
              label: "zeros += (x == 0)",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-big",
              verdictText: "only one zero allowed",
            },
          ],
        },
        {
          title: "2 > 1 → drop nums[0] = 1",
          body:
            "The `while` condition is true. The leftmost cell is a 1, so removing it changes nothing: `2 - 0 = 2`.\n\nEven so, `left` advances to 1 - the window is now `[1..4]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 0],
              states: { 0: "out", 1: "compare", 4: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 4 },
            },
            {
              kind: "calc",
              label: "zeros -= (nums[left] == 0)",
              left: "2",
              op: "−",
              right: "0",
              result: "2",
            },
          ],
        },
        {
          title: "Still 2 > 1 → drop nums[1] = 0",
          body:
            "The new leftmost cell is the first zero: `2 - 1 = 1`. Now the count is legal and the loop stops.\n\n`left` becomes 2, so the window is `[2..4]` = `[1, 1, 0]`, length 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 0],
              states: { 0: "out", 1: "out", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 2, to: 4 },
            },
            {
              kind: "calc",
              label: "zeros -= (nums[left] == 0)",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "one zero → legal",
            },
            { kind: "vars", items: [{ name: "left", value: "2" }] },
          ],
        },
        {
          title: "Length 3 < best 4",
          body:
            "The window is valid but shorter than the best seen earlier: `max(4, 3) = 4`.\n\nThe right end is at the last index, so no later window can be longer.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 0],
              states: { 0: "out", 1: "out", 2: "visited", 3: "visited", 4: "active" },
              window: { from: 2, to: 4 },
            },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "The loop ends and `best` is 4 - the window `[0..3]`, which contains exactly one zero.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "flip the single zero inside the window",
            },
          ],
        },
      ],
    },
    {
      id: "run-tracking",
      name: "Track the last two runs",
      tagline: "One zero can glue the previous run of 1s to the current one - remember both.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = prev = curr = 0",
        "for n in nums:",
        "    if n == 0:",
        "        joined = prev + curr + 1",
        "        result = max(result, joined)",
        "        prev, curr = curr, 0",
        "    else:",
        "        curr += 1",
        "return min(max(result, prev + curr + 1), len(nums))",
      ],
      code: `def find_max_consecutive_ones(nums):
    result, prev, curr = 0, 0, 0
    for n in nums:
        if n == 0:
            joined = prev + curr + 1
            result = max(result, joined)
            prev, curr = curr, 0
        else:
            curr += 1
    return min(max(result, prev + curr + 1), len(nums))`,
      steps: [
        {
          title: "Two runs, one bridge",
          body:
            "Think of the array as runs of 1s separated by zeros. Flipping a zero can only join the run **before** it with the run **after** it - plus the flipped zero itself.\n\nSo keep `prev` (run before the last zero), `curr` (run after it) and `result` (best joined run so far).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 0, 1, 1, 0] },
            {
              kind: "vars",
              items: [
                { name: "result", value: "0" },
                { name: "prev", value: "0" },
                { name: "curr", value: "0" },
              ],
            },
          ],
        },
        {
          title: "n = 1 → curr = 1",
          body: "A 1 extends the current run: `curr = 0 + 1 = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "curr += 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "n = 0 → joined = 0 + 1 + 1",
          body:
            "A zero ends the current run. If this zero were the flipped one, the run would be `prev + curr + 1 = 0 + 1 + 1 = 2`.\n\nCompute it before deciding anything.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "joined = prev + curr + 1",
              left: "0 + 1",
              op: "+",
              right: "1",
              result: "2",
            },
          ],
        },
        {
          title: "result = max(0, 2) = 2",
          body: "The joined run beats the old best, so `result` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "result", value: "2", state: "found" },
                { name: "prev", value: "0" },
                { name: "curr", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Shift: prev = 1, curr = 0",
          body:
            "The run that just ended becomes `prev`, and `curr` restarts at 0 - the zero we passed is the new boundary.\n\nThat is the whole state update: constant memory, no window to maintain.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 0],
              states: { 1: "out" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "2" },
                { name: "prev", value: "1", state: "new" },
                { name: "curr", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Two more 1s → curr = 2",
          body: "Indices 2 and 3 are 1s, so `curr` grows twice: `0 + 1 + 1 = 2`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 0],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "curr += 1 twice", left: "0 + 1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "n = 0 → joined = 1 + 2 + 1",
          body: "The last zero: join `prev = 1`, `curr = 2` and the flipped zero itself: `1 + 2 + 1 = 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 0],
              states: { 1: "compare", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "calc",
              label: "joined = prev + curr + 1",
              left: "1 + 2",
              op: "+",
              right: "1",
              result: "4",
            },
          ],
        },
        {
          title: "result = max(2, 4) = 4",
          body: "A better bridge, so `result` becomes 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "result", value: "4", state: "found" },
                { name: "prev", value: "1" },
                { name: "curr", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Shift: prev = 2, curr = 0",
          body: "Move the finished run into `prev` and reset `curr`, ready for the next segment.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 0, 1, 1, 0], states: { 4: "out" } },
            {
              kind: "vars",
              items: [
                { name: "result", value: "4" },
                { name: "prev", value: "2", state: "new" },
                { name: "curr", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Final join: min(max(4, 3), 5)",
          body:
            "After the loop the last run never met its zero, so join once more: `2 + 0 + 1 = 3`, and `max(4, 3) = 4`.\n\nThe `min(..., len(nums))` only matters when the array is all 1s - then the join counts a zero that is not there.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 0],
              states: { 0: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "4" },
                { name: "prev + curr + 1", value: "3" },
                { name: "len(nums)", value: "5" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
