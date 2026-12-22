import type { Lesson } from "../../lib/types";

export const maximumOfMinimumValuesInAllSubarrays: Lesson = {
  question: 1950,
  statement:
    "You are given an integer array `nums`. Return an integer array `ans` of length `n` where `ans[i]` is the maximum of the minimum values of all subarrays of length `i + 1`.",
  example: {
    input: "nums = [3, 1, 2, 4]",
    output: "[4, 2, 1, 1]",
    explanation:
      "Length 1: max(3, 1, 2, 4) = 4 · length 2: max(1, 1, 2) = 2 · length 3: max(1, 1) = 1 · length 4: min(3, 1, 2, 4) = 1.",
  },
  tags: ["Array", "Stack", "Monotonic Stack"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every length, slide a window and recompute its minimum from scratch.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "for k from 1 to n:",
        "    best = 0",
        "    for i from 0 to n-k:",
        "        best = max(best, min(nums[i:i+k]))",
        "    append best to result",
        "return result",
      ],
      code: `def find_maximums(nums):
    n = len(nums)
    result = []
    for k in range(1, n + 1):
        best = 0
        for i in range(n - k + 1):
            best = max(best, min(nums[i:i + k]))
        result.append(best)
    return result`,
      steps: [
        {
          title: "k = 1: windows of one cell",
          body:
            "`ans[k-1]` collects the best minimum among all windows of length `k`, so start with the shortest windows. `best` begins at 0 and the window sits on the first cell.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "best", value: "0" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Window [3] → best 3",
          body:
            "The only value in the window is 3, so its minimum is 3. That beats `best = 0`, so `best` becomes 3.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "min([3])", value: "3" },
                { name: "best", value: "max(0, 3) = 3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Slide: [1] and [2] can't beat 3",
          body:
            "Move the window right. `[1]` has minimum 1 and `[2]` has minimum 2 - both are smaller than 3, so `best` stays 3.\n\nOnly a bigger minimum can improve the answer.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "visited", 1: "active", 2: "compare" },
              window: { from: 1, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "min([1])", value: "1", state: "muted" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "[4] wins → result [4]",
          body:
            "The last length-1 window holds 4, which beats 3: `best = max(3, 4) = 4`. The scan over windows is done, so append it: `result = [4]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              window: { from: 3, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "max(3, 4) = 4", state: "found" },
                { name: "result", value: "[4]" },
              ],
            },
          ],
        },
        {
          title: "k = 2: reset best",
          body:
            "For the next length `best` starts over at 0 and the window restarts at index 0, now covering two cells: `[3, 1]`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "active", 1: "active" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Length-2 minima: 1, 1, 2",
          body:
            "Slide the length-2 window: `[3, 1] → 1`, `[1, 2] → 1`, and the current `[2, 4] → 2`.\n\nThe largest minimum is 2, so `best = 2`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "active" },
              window: { from: 2, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "minima", value: "1, 1, 2" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append 2 → result [4, 2]",
          body:
            "All three windows of length 2 are done, so the best one is appended: `result = [4, 2]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "2" },
                { name: "result", value: "[4, 2]" },
              ],
            },
          ],
        },
        {
          title: "k = 3: every window contains 1",
          body:
            "The two length-3 windows are `[3, 1, 2]` and `[1, 2, 4]` - both contain 1, so both minima are 1. `best = 1` and `result = [4, 2, 1]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "active", 1: "active", 2: "active", 3: "muted" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1" },
                { name: "result", value: "[4, 2, 1]" },
              ],
            },
          ],
        },
        {
          title: "k = 4: the whole array",
          body:
            "The only length-4 window is the entire array, with minimum 1. Append it - the answer is complete.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1" },
                { name: "result", value: "[4, 2, 1, 1]" },
              ],
            },
          ],
        },
        {
          title: "Return [4, 2, 1, 1]",
          body:
            "Every length tries every window and scans it: roughly `n` lengths × `n` windows × `n` work = O(n³).\n\nCorrect, but the same minima are recomputed again and again.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "[4, 2, 1, 1]", sub: "O(n³) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "expand-running-min",
      name: "Expand with a running minimum",
      tagline: "Grow one window to the right from every start and keep its minimum in a variable.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "res = [0] * n",
        "for i from 0 to n-1:",
        "    cur = nums[i]            # min of nums[i..j]",
        "    for j from i to n-1:",
        "        cur = min(cur, nums[j])",
        "        res[j-i] = max(res[j-i], cur)",
        "return res",
      ],
      code: `def find_maximums(nums):
    n = len(nums)
    res = [0] * n
    for i in range(n):
        cur = nums[i]
        for j in range(i, n):
            cur = min(cur, nums[j])
            res[j - i] = max(res[j - i], cur)
    return res`,
      steps: [
        {
          title: "i = 0: cur starts at 3",
          body:
            "Every window that starts at `i` shares a prefix, so instead of recomputing minima we grow one window to the right and keep its minimum in `cur`.\n\nStart at `i = 0`: `cur = nums[0] = 3`, and `res` is all zeros.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "3" },
                { name: "res", value: "[0, 0, 0, 0]" },
              ],
            },
          ],
        },
        {
          title: "j = 0: cur = min(3, 3) = 3",
          body:
            "The window is just `[3]`. Extending by `nums[0]` keeps the minimum 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [{ name: "cur", value: "min(3, 3) = 3" }],
            },
          ],
        },
        {
          title: "Extend: cur drops to 1",
          body:
            "Add 1: `min(3, 1) = 1`. Once the window contains 1, no extension can raise its minimum - adding 2 and 4 keeps `cur = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "visited", 1: "active" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [{ name: "cur", value: "min(3, 1) = 1", state: "found" }],
            },
          ],
        },
        {
          title: "Record every prefix: res = [3, 1, 1, 1]",
          body:
            "After each extension write `cur` at index `j - i`, the window length minus one: `res = [max(0,3), max(0,1), max(0,1), max(0,1)] = [3, 1, 1, 1]`.\n\nEvery window starting at 0 has now contributed.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "res[0]", value: "3", state: "new" },
                { name: "res[1]", value: "1", state: "new" },
                { name: "res[2]", value: "1", state: "new" },
                { name: "res[3]", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: cur = 1, no improvement",
          body:
            "Windows starting at 1 are `[1]`, `[1, 2]`, `[1, 2, 4]` with minima 1, 1, 1. `res` already holds at least these values, so nothing changes.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "visited", 1: "active", 2: "compare", 3: "compare" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "1", state: "muted" },
                { name: "res", value: "[3, 1, 1, 1]", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 2: cur = min(2, 4) = 2",
          body:
            "Start at 2 with `cur = 2`, then extend over 4: `min(2, 4) = 2`. That is the minimum of the length-2 window `[2, 4]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 3 },
            },
            {
              kind: "vars",
              items: [{ name: "cur", value: "min(2, 4) = 2" }],
            },
          ],
        },
        {
          title: "res[1] = max(1, 2) = 2",
          body:
            "The length-2 window starting at 2 has minimum 2, beating the stored 1 at `res[1]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "active" },
              window: { from: 2, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "res[1]", value: "max(1, 2) = 2", state: "found" },
                { name: "res", value: "[3, 2, 1, 1]" },
              ],
            },
          ],
        },
        {
          title: "i = 3: cur = 4",
          body:
            "The last start: `cur = nums[3] = 4`. Only one window begins here - the single cell `[4]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [{ name: "cur", value: "4" }],
            },
          ],
        },
        {
          title: "res[0] = max(3, 4) = 4",
          body:
            "A length-1 window holding 4 beats the stored 3, so `res[0]` becomes 4. The array is complete: `[4, 2, 1, 1]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "res[0]", value: "max(3, 4) = 4", state: "found" },
                { name: "res", value: "[4, 2, 1, 1]" },
              ],
            },
          ],
        },
        {
          title: "Return [4, 2, 1, 1]",
          body:
            "Each start extends once per end, so there are O(n²) extensions in total - no window minimum is ever recomputed from scratch.\n\nStill quadratic. Can each element settle its contribution once?",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "[4, 2, 1, 1]", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack + suffix max",
      tagline: "Each value settles its whole span once: pop when a smaller element arrives, record at the span length.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "res = [0] * n",
        "stack = []                     # indices, values increasing",
        "for i from 0 to n:             # i = n is a sentinel",
        "    cur = nums[i] if i < n else -1",
        "    while stack and nums[stack.top] >= cur:",
        "        j = stack.pop()",
        "        left = stack.top if stack else -1",
        "        res[i - left - 2] = max(res[i - left - 2], nums[j])",
        "    stack.push(i)",
        "for i from n-2 down to 0:",
        "    res[i] = max(res[i], res[i + 1])",
        "return res",
      ],
      code: `def find_maximums(nums):
    n = len(nums)
    res = [0] * n
    stack = []
    for i in range(n + 1):
        cur = nums[i] if i < n else -1
        while stack and nums[stack[-1]] >= cur:
            j = stack.pop()
            left = stack[-1] if stack else -1
            res[i - left - 2] = max(res[i - left - 2], nums[j])
        stack.append(i)
    for i in range(n - 2, -1, -1):
        res[i] = max(res[i], res[i + 1])
    return res`,
      steps: [
        {
          title: "Setup: res zeros, stack empty",
          body:
            "Key fact: a value `nums[j]` is the minimum of every subarray inside its **span** - the stretch between the first smaller element on the left and the first smaller-or-equal element on the right. A monotonic stack finds all spans in one pass.\n\n`res[L-1]` stores the best minimum seen for length `L`; a suffix max pass fills the gaps afterwards.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
            },
            { kind: "stack", label: "stack (indices)", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [{ name: "res", value: "[0, 0, 0, 0]" }],
            },
          ],
        },
        {
          title: "i = 0: push index 0",
          body:
            "`cur = 3`. The stack is empty, so nothing can be settled - just push the index. The stack always holds indices whose values increase from bottom to top.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "stack (indices)", items: [{ value: "0 (3)" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 1: 3 ≥ 1 → pop",
          body:
            "`cur = 1`. The top of the stack holds value 3, and `3 >= 1`: index 0 can no longer be the minimum of anything extending to the right, so the while condition is true and it must leave the stack.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "0 (3)", state: "compare" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "top value", value: "3" },
                { name: "cur", value: "1" },
                { name: "3 ≥ 1?", value: "yes → pop", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pop j = 0 → left = -1",
          body:
            "`j = 0` leaves the stack. Looking below it: the stack is now empty, so there is no smaller element on its left - `left = -1`, the virtual wall before the array.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "out" },
            },
            { kind: "stack", label: "stack (indices)", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "j", value: "0" },
                { name: "left", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "Span: 1 − (−1) − 2 = 0 → res[0] = 3",
          body:
            "The subarrays where 3 is the minimum run from index 0 to index 0 - just one cell. The index into `res` is `i - left - 2 = 1 - (-1) - 2 = 0`.\n\nUpdate: `res[0] = max(0, 3) = 3`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "found" },
            },
            {
              kind: "calc",
              label: "index into res",
              left: "i − left − 2",
              op: "=",
              right: "1 − (−1) − 2",
              result: "0",
            },
            {
              kind: "vars",
              items: [{ name: "res[0]", value: "max(0, 3) = 3", state: "new" }],
            },
          ],
        },
        {
          title: "Push i = 1",
          body:
            "The while loop is finished, so index 1 goes on top. Stack: `[1 (1)]`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "stack", label: "stack (indices)", items: [{ value: "1 (1)" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 2 and i = 3: push both",
          body:
            "`cur = 2`, then `cur = 4` - each is larger than the stack top, so the while loop never runs and both indices are pushed. Stack: `[1 (1), 2 (2), 3 (4)]`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "1 (1)" }, { value: "2 (2)" }, { value: "3 (4)" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Sentinel i = 4: pop 3 → span 1",
          body:
            "Past the end we use `cur = -1`, smaller than everything, so the whole stack unwinds. Pop `j = 3` (value 4): `left = 2`, so the index is `4 - 2 - 2 = 0`.\n\n`res[0] = max(3, 4) = 4`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "found", 3: "compare" },
            },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "1 (1)" }, { value: "2 (2)" }],
              topLabel: "top",
            },
            {
              kind: "calc",
              label: "index into res",
              left: "i − left − 2",
              op: "=",
              right: "4 − 2 − 2",
              result: "0",
            },
            {
              kind: "vars",
              items: [{ name: "res[0]", value: "max(3, 4) = 4", state: "found" }],
            },
          ],
        },
        {
          title: "Pop 2 → span 2 → res[1] = 2",
          body:
            "Pop `j = 2` (value 2): now `left = 1`. The span from index 1 to 3 has length 2, and `4 - 1 - 2 = 1`.\n\n`res[1] = max(0, 2) = 2`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "found", 2: "compare" },
            },
            { kind: "stack", label: "stack (indices)", items: [{ value: "1 (1)" }], topLabel: "top" },
            {
              kind: "calc",
              label: "index into res",
              left: "i − left − 2",
              op: "=",
              right: "4 − 1 − 2",
              result: "1",
            },
            {
              kind: "vars",
              items: [{ name: "res[1]", value: "max(0, 2) = 2", state: "new" }],
            },
          ],
        },
        {
          title: "Pop 1 → span 4 → res[3] = 1",
          body:
            "Pop `j = 1` (value 1): the stack is empty, `left = -1`, and the span is the whole array. `4 - (-1) - 2 = 3`.\n\n`res[3] = max(0, 1) = 1`, leaving `res = [4, 2, 0, 1]` - note the hole at index 2.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "found", 1: "compare", 2: "found", 3: "found" },
            },
            { kind: "stack", label: "stack (indices)", items: [], topLabel: "top" },
            {
              kind: "calc",
              label: "index into res",
              left: "i − left − 2",
              op: "=",
              right: "4 − (−1) − 2",
              result: "3",
            },
            {
              kind: "vars",
              items: [{ name: "res", value: "[4, 2, 0, 1]" }],
            },
          ],
        },
        {
          title: "Suffix max fills the hole",
          body:
            "A minimum that survives in a length-`L` window also survives in every shorter window, so `res` must be non-increasing. Sweep right to left: `res[2] = max(0, 1) = 1`, then `res[1] = max(2, 1) = 2`, then `res[0] = max(4, 2) = 4`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "res[3]", value: "1" },
                { name: "res[2]", value: "max(0, 1) = 1", state: "found" },
                { name: "res[1]", value: "max(2, 1) = 2" },
                { name: "res[0]", value: "max(4, 2) = 4" },
              ],
            },
            {
              kind: "bars",
              label: "res",
              values: [4, 2, 1, 1],
              caption: "best minimum for each length, now non-increasing",
            },
          ],
        },
        {
          title: "Return [4, 2, 1, 1]",
          body:
            "Every index is pushed once and popped once - O(n) for the stack pass - and the suffix pass is another O(n).",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: "[4, 2, 1, 1]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
