import type { Lesson } from "../../lib/types";

export const numberOfValidSubarrays: Lesson = {
  question: 1063,
  statement:
    "Given an integer array `nums`, return the number of **valid subarrays**. A subarray `nums[i..j]` is valid when `nums[i]` is not larger than every other element in it - in other words, `nums[i]` is the minimum of the subarray (ties allowed).",
  example: {
    input: "nums = [1, 4, 2, 5, 3]",
    output: "11",
    explanation: "The valid starts per index are 5, 1, 3, 1, 1 - and 5 + 1 + 3 + 1 + 1 = 11.",
  },
  tags: ["Array", "Stack", "Monotonic Stack"],
  approaches: [
    {
      id: "check-every-subarray",
      name: "Brute force",
      tagline: "Enumerate every subarray, take its minimum, and compare it with the leftmost element.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in 0..n-1:",
        "    for j in i..n-1:",
        "        if min(nums[i..j]) == nums[i]:",
        "            count += 1",
        "return count",
      ],
      code: `def valid_subarrays(nums):
    count = 0
    for i in range(len(nums)):
        for j in range(i, len(nums)):
            if min(nums[i:j + 1]) == nums[i]:
                count += 1
    return count`,
      steps: [
        {
          title: "Every subarray, one by one",
          body:
            "A subarray is **valid** when its leftmost element is the smallest in it. The most literal solution enumerates every subarray `[i..j]`, computes its minimum, and compares that with `nums[i]`.\n\n`[1, 4, 2, 5, 3]` has 5 + 4 + 3 + 2 + 1 = 15 subarrays to check.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 4, 2, 5, 3] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "subarrays", value: "15" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: all five subarrays count",
          body:
            "Fix `i = 0`, value 1 - the global minimum. For every `j`, `min(nums[0..j]) = 1 = nums[0]`, so all 5 subarrays starting at 0 are valid.\n\n`count` jumps to 5.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 5, 3],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              window: { from: 0, to: 4 },
            },
            {
              kind: "vars",
              items: [
                { name: "min", value: "1" },
                { name: "nums[0]", value: "1" },
                { name: "count", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1: [4] counts, [4, 2] fails",
          body:
            "`min([4]) = 4 = nums[1]` → `count = 6`. Next `j = 2`: `min([4, 2]) = 2`, which is **not** 4, so `[4, 2]` is invalid.\n\nAdding more elements can only keep the minimum at 2 or lower - start 1 is done after exactly one hit.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 5, 3],
              states: { 1: "active", 2: "compare" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "min([4, 2])", value: "2" },
                { name: "nums[1]", value: "4" },
                { name: "equal?", value: "no", state: "muted" },
                { name: "count", value: "6" },
              ],
            },
          ],
        },
        {
          title: "i = 2: three subarrays count",
          body:
            "Start 2 has value 2, and 5 and 3 are both ≥ 2: `[2]`, `[2, 5]`, `[2, 5, 3]` all have minimum 2.\n\nThree hits → `count = 9`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 5, 3],
              states: { 2: "found", 3: "visited", 4: "visited" },
              window: { from: 2, to: 4 },
            },
            {
              kind: "vars",
              items: [
                { name: "min", value: "2" },
                { name: "count", value: "9", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: [5] counts, [5, 3] fails",
          body: "`min([5]) = 5` → `count = 10`. Then `min([5, 3]) = 3 ≠ 5` → rejected.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 5, 3],
              states: { 3: "active", 4: "compare" },
              window: { from: 3, to: 4 },
            },
            {
              kind: "vars",
              items: [
                { name: "min([5, 3])", value: "3" },
                { name: "nums[3]", value: "5" },
                { name: "equal?", value: "no", state: "muted" },
                { name: "count", value: "10" },
              ],
            },
          ],
        },
        {
          title: "i = 4: [3] is valid",
          body: "The last subarray is `[3]` - trivially valid. `count = 11`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 5, 3],
              states: { 4: "active" },
              window: { from: 4, to: 4 },
            },
            { kind: "vars", items: [{ name: "count", value: "11", state: "found" }] },
          ],
        },
        {
          title: "Return count = 11",
          body:
            "Per start the hits were 5, 1, 3, 1, 1 - they add up to 11.\n\nEach of the ~n²/2 subarrays re-scans up to n elements for its minimum: O(n³).",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              label: "valid subarrays per start",
              items: [
                { name: "i = 0", value: "5" },
                { name: "i = 1", value: "1" },
                { name: "i = 2", value: "3" },
                { name: "i = 3", value: "1" },
                { name: "i = 4", value: "1" },
                { name: "total", value: "11", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "11", sub: "O(n³) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "extend-until-smaller",
      name: "Extend until a smaller element",
      tagline: "Fix the left end, then walk right while every element stays ≥ it - the first smaller element ends the run.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in 0..n-1:",
        "    j = i",
        "    while j < n and nums[j] >= nums[i]:",
        "        count += 1",
        "        j += 1",
        "return count",
      ],
      code: `def valid_subarrays(nums):
    count = 0
    for i in range(len(nums)):
        j = i
        while j < len(nums) and nums[j] >= nums[i]:
            count += 1
            j += 1
    return count`,
      steps: [
        {
          title: "Count from each left end",
          body:
            "Instead of testing every subarray's minimum from scratch, fix `i` and extend `j` while `nums[j] >= nums[i]`. Every extension is valid **by construction** - the leftmost element is still the minimum.\n\nThe first smaller element kills the run forever: it stays inside every longer subarray too.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 4, 2, 5, 3] },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "i = 0: 1 survives everything",
          body:
            "`nums[0] = 1` is the smallest value, so 1, 4, 2, 5, 3 are all ≥ 1. The run reaches the end of the array: 5 extensions → `count = 5`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 5, 3],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              window: { from: 0, to: 4 },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "5", state: "found" }] },
          ],
        },
        {
          title: "i = 1: stop at 2 < 4",
          body:
            "`nums[1] = 4`: `j = 1` gives `4 >= 4` → `count = 6`. Before counting `j = 2`, compare `nums[2] = 2` with 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 5, 3],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: ">=", right: "4", result: "False", verdict: "too-small", verdictText: "2 is smaller - stop the run" },
            { kind: "vars", items: [{ name: "count", value: "6" }] },
          ],
        },
        {
          title: "i = 2: 2 survives 5 and 3",
          body: "`nums[2] = 2`: 2 ≥ 2, then 5 ≥ 2, then 3 ≥ 2 - three extensions → `count = 9`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 5, 3],
              states: { 2: "found", 3: "visited", 4: "visited" },
              window: { from: 2, to: 4 },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "9", state: "found" }] },
          ],
        },
        {
          title: "i = 3: stop at 3 < 5",
          body: "`nums[3] = 5`: `[5]` counts → 10. Then `nums[4] = 3` is smaller than 5 → stop.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 5, 3],
              states: { 3: "active", 4: "compare" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: ">=", right: "5", result: "False", verdict: "too-small", verdictText: "stop" },
            { kind: "vars", items: [{ name: "count", value: "10" }] },
          ],
        },
        {
          title: "i = 4: the last element",
          body: "`[3]` alone: `3 >= 3` → `count = 11`. No more elements to extend to.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 5, 3],
              states: { 4: "active" },
              pointers: [
                { name: "i", index: 4 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "11", state: "found" }] },
          ],
        },
        {
          title: "Return count = 11",
          body:
            "Same answer, fewer wasted checks - but still O(n²): every start may scan the whole tail. The stack approach reuses that scanning work across starts.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "11", sub: "still 5 + 1 + 3 + 1 + 1" }],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack",
      tagline: "After each element the stack holds exactly the left ends that are still minimums - its size is the count for that ending.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result = 0",
        "stack = []",
        "for num in nums:",
        "    while stack and stack[-1] > num:",
        "        stack.pop()",
        "    stack.append(num)",
        "    result += len(stack)",
        "return result",
      ],
      code: `def valid_subarrays(nums):
    result = 0
    stack = []
    for num in nums:
        while stack and stack[-1] > num:
            stack.pop()
        stack.append(num)
        result += len(stack)
    return result`,
      steps: [
        {
          title: "Count subarrays by their end",
          body:
            "Flip the counting: for each ending index, ask **how many valid subarrays end here**. A start `i` works exactly when `nums[i]` is ≤ every element between `i` and the end.\n\nThose candidates form an increasing sequence, so keep them on a stack. After each element, `len(stack)` is the count for that ending.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Why len(stack) is the answer",
            text: "After processing index j, the stack holds one entry per start i that is still ≤ everything from i to j - exactly the valid subarrays ending at j.",
          },
          visual: [
            { kind: "array", label: "nums", values: [1, 4, 2, 5, 3] },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "num = 1: push, size 1",
          body:
            "The stack is empty - nothing to pop. Push 1.\n\n`len(stack) = 1` → one valid subarray ends here (`[1]`) → `result = 0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 5, 3],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
            { kind: "calc", label: "add the stack size", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "num = 4: 1 ≤ 4, no pop",
          body:
            "Check the top before pushing: `1 > 4` is false, so 1 keeps its place. Push 4.\n\n`len(stack) = 2` → `[4]` and `[1, 4]` end here → `result = 1 + 2 = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "1", op: ">", right: "4", result: "False", verdictText: "keep 1 on the stack" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "4", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", label: "add the stack size", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "num = 2: pop 4, keep 1",
          body:
            "`4 > 2` → pop 4. Now the top is 1 and `1 > 2` is false → stop popping. Push 2.\n\n`len(stack) = 2` → `result = 3 + 2 = 5`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "compare", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "4", op: ">", right: "2", result: "True", verdictText: "pop 4" },
            { kind: "calc", left: "1", op: ">", right: "2", result: "False", verdictText: "stop popping" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", label: "add the stack size", left: "3", op: "+", right: "2", result: "5" },
          ],
        },
        {
          title: "num = 5: push, size 3",
          body:
            "`2 > 5` is false → push 5. `len(stack) = 3` → `result = 5 + 3 = 8`.\n\nEnding at index 3, the valid starts are 0 (`[1, 4, 2, 5]`), 2 (`[2, 5]`) and 3 (`[5]`).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2" }, { value: "5", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", label: "add the stack size", left: "5", op: "+", right: "3", result: "8" },
          ],
        },
        {
          title: "num = 3: pop 5, keep 2",
          body:
            "`5 > 3` → pop 5. `2 > 3` is false → stop. Push 3.\n\n`len(stack) = 3` → `result = 8 + 3 = 11`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 5, 3],
              states: { 3: "compare", 4: "active" },
              pointers: [{ name: "j", index: 4 }],
            },
            { kind: "calc", left: "5", op: ">", right: "3", result: "True", verdictText: "pop 5" },
            { kind: "calc", left: "2", op: ">", right: "3", result: "False", verdictText: "stop popping" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2" }, { value: "3", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", label: "add the stack size", left: "8", op: "+", right: "3", result: "11" },
          ],
        },
        {
          title: "Return result = 11",
          body:
            "Per ending index the stack sizes were 1, 2, 2, 3, 3 - and `1 + 2 + 2 + 3 + 3 = 11`.\n\nEvery element is pushed once and popped at most once: **O(n)** time, O(n) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "11", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};
