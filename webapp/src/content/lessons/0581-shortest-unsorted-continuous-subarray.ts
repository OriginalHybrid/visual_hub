import type { Lesson } from "../../lib/types";

export const shortestUnsortedContinuousSubarray: Lesson = {
  question: 581,
  statement:
    "Given an integer array `nums`, find the length of the shortest continuous subarray such that sorting just that subarray in ascending order makes the whole array sorted. If `nums` is already sorted, return `0`.",
  example: {
    input: "nums = [2, 6, 4, 8, 10, 9, 15]",
    output: "5",
    explanation:
      "Sorting the subarray [6, 4, 8, 10, 9] (indexes 1-5) gives [2, 4, 6, 8, 9, 10, 15] - the whole array becomes sorted.",
  },
  tags: ["Array", "Two Pointers", "Stack", "Sorting"],
  approaches: [
    {
      id: "every-window",
      name: "Try every window",
      tagline: "For each window, sort it and check whether the whole array becomes sorted.",
      time: "O(n³ log n)",
      space: "O(n)",
      pseudocode: [
        "target = sorted(nums)",
        "best = n + 1",
        "for i in 0..n-1:",
        "    for j in i..n-1:",
        "        window = sorted(nums[i..j])",
        "        if nums[:i] + window + nums[j+1:] == target:",
        "            best = min(best, j - i + 1)",
        "return 0 if best == n + 1 else best",
      ],
      code: `def find_unsorted_subarray(nums):
    n = len(nums)
    target = sorted(nums)
    best = n + 1
    for i in range(n):
        for j in range(i, n):
            window = sorted(nums[i:j + 1])
            if nums[:i] + window + nums[j + 1:] == target:
                best = min(best, j - i + 1)
    return 0 if best == n + 1 else best`,
      steps: [
        {
          title: "The finish line: sorted(nums)",
          body:
            "The answer is some contiguous window `[i..j]`. The test for a candidate is literal: sort only that window and check whether the array equals `target = sorted(nums)`.\n\n`best` starts at `n + 1 = 8` - one more than any window can be, a sentinel meaning \"no working window found yet\". Any accepted window must be shorter than it.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
            },
            {
              kind: "array",
              label: "target",
              values: [2, 4, 6, 8, 9, 10, 15],
              caption: "what nums must look like at the end",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "best", value: "8 (sentinel)" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 0: sort [2]",
          body:
            "Start with the smallest window: a single cell. `sorted([2]) = [2]`, so the candidate array is unchanged. Compute the candidate first - the comparison comes next.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [{ name: "window", value: "[2]", state: "new" }],
            },
          ],
        },
        {
          title: "Still unsorted → reject",
          body:
            "`nums[:0] + [2] + nums[1:]` is just `[2, 6, 4, 8, 10, 9, 15]`. Compare it with `target`: the adjacent pair 6 > 4 breaks ascending order, so this candidate fails and `best` stays 8.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidate",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 0: "found", 1: "compare", 2: "compare" },
              connectors: [{ from: 1, to: 2, label: "6 > 4", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "6",
              op: ">",
              right: "4",
              result: "True",
              verdictText: "not sorted → reject",
            },
            { kind: "vars", items: [{ name: "best", value: "8" }] },
          ],
        },
        {
          title: "i = 1, j = 4: sort [6, 4, 8, 10]",
          body:
            "A wider window: `sorted([6, 4, 8, 10]) = [4, 6, 8, 10]`. The candidate becomes `[2] + [4, 6, 8, 10] + [9, 15]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 1: "active", 2: "active", 3: "active", 4: "active" },
              window: { from: 1, to: 4 },
            },
            {
              kind: "vars",
              items: [{ name: "window", value: "[4, 6, 8, 10]", state: "new" }],
            },
          ],
        },
        {
          title: "10 > 9 → reject again",
          body:
            "The candidate `[2, 4, 6, 8, 10, 9, 15]` looks sorted up to index 4, but then 10 is followed by 9. It does not equal `target`, so `best` stays 8.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidate",
              values: [2, 4, 6, 8, 10, 9, 15],
              states: { 4: "compare", 5: "compare" },
              connectors: [{ from: 4, to: 5, label: "10 > 9", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "10",
              op: ">",
              right: "9",
              result: "True",
              verdictText: "not sorted → reject",
            },
            { kind: "vars", items: [{ name: "best", value: "8" }] },
          ],
        },
        {
          title: "i = 1, j = 5: sort [6, 4, 8, 10, 9]",
          body:
            "Extend the window one cell right: `sorted(...) = [4, 6, 8, 9, 10]`. The candidate is `[2] + [4, 6, 8, 9, 10] + [15]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 1: "active", 2: "active", 3: "active", 4: "active", 5: "active" },
              window: { from: 1, to: 5 },
            },
            {
              kind: "vars",
              items: [{ name: "window", value: "[4, 6, 8, 9, 10]", state: "new" }],
            },
          ],
        },
        {
          title: "Match → best = 5",
          body:
            "`[2, 4, 6, 8, 9, 10, 15]` equals `target` exactly - this window works. Its length is `5 - 1 + 1 = 5`, so `best = min(8, 5) = 5`.\n\nThe loops keep scanning the remaining windows, but a shorter working window would only lower `best` further - and none exists here.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate",
              values: [2, 4, 6, 8, 9, 10, 15],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              window: { from: 1, to: 5 },
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "After all windows are tried, `best = 5` (not the sentinel 8), so return 5. If `nums` had been sorted from the start, no candidate would ever match and the sentinel would return 0.",
          pseudoLine: 8,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "The cost",
            text: "There are O(n²) windows and each check sorts a slice - fine for teaching, far too slow for n = 10,000.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              window: { from: 1, to: 5 },
            },
            { kind: "answer", label: "return", value: "5", sub: "window [1..5]" },
          ],
        },
      ],
    },
    {
      id: "sort-and-compare",
      name: "Sort + compare",
      tagline: "Sort a copy; the first and last positions that differ bound the answer.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "target = sorted(nums)",
        "left = 0",
        "while left < n and nums[left] == target[left]:",
        "    left += 1",
        "if left == n: return 0",
        "right = n - 1",
        "while nums[right] == target[right]:",
        "    right -= 1",
        "return right - left + 1",
      ],
      code: `def find_unsorted_subarray(nums):
    n = len(nums)
    target = sorted(nums)
    left = 0
    while left < n and nums[left] == target[left]:
        left += 1
    if left == n:
        return 0
    right = n - 1
    while nums[right] == target[right]:
        right -= 1
    return right - left + 1`,
      steps: [
        {
          title: "Sort a copy and compare positions",
          body:
            "Wherever `nums` already equals its sorted copy, that element sits in its final place and never needs to move. So the answer is exactly the span from the first mismatch to the last mismatch.\n\nWalk `left` up while the two arrays agree, then walk `right` down.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [2, 6, 4, 8, 10, 9, 15] },
            { kind: "array", label: "target", values: [2, 4, 6, 8, 9, 10, 15] },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "6" },
              ],
            },
          ],
        },
        {
          title: "left: 2 == 2 → advance",
          body:
            "Index 0 agrees in both arrays, so `left` becomes 1. Keep going while the values match.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 0: "found" },
              pointers: [{ name: "left", index: 0 }],
            },
            {
              kind: "array",
              label: "target",
              values: [2, 4, 6, 8, 9, 10, 15],
              states: { 0: "found" },
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "left", value: "1", state: "new" }] },
          ],
        },
        {
          title: "left stops: 6 != 4",
          body:
            "Index 1 differs: `nums[1] = 6` but `target[1] = 4`. This is the first element that must move, so `left = 1` is final.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 1: "compare" },
              pointers: [{ name: "left", index: 1 }],
            },
            {
              kind: "array",
              label: "target",
              values: [2, 4, 6, 8, 9, 10, 15],
              states: { 1: "compare" },
            },
            {
              kind: "calc",
              left: "6",
              op: "!=",
              right: "4",
              result: "True",
              verdictText: "mismatch → stop",
            },
          ],
        },
        {
          title: "right: 15 == 15 → shrink",
          body:
            "The mirror image from the end: index 6 agrees, so `right` moves from 6 to 5.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 6: "found" },
              pointers: [{ name: "right", index: 6, tone: "mint" }],
            },
            {
              kind: "array",
              label: "target",
              values: [2, 4, 6, 8, 9, 10, 15],
              states: { 6: "found" },
            },
            { kind: "calc", left: "15", op: "==", right: "15", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "right", value: "5", state: "new" }] },
          ],
        },
        {
          title: "right stops: 9 != 10",
          body:
            "At index 5, `nums[5] = 9` but `target[5] = 10`. The last element that must move is at 5, so `right = 5`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 5: "compare" },
              pointers: [{ name: "right", index: 5, tone: "mint" }],
            },
            {
              kind: "array",
              label: "target",
              values: [2, 4, 6, 8, 9, 10, 15],
              states: { 5: "compare" },
            },
            {
              kind: "calc",
              left: "9",
              op: "!=",
              right: "10",
              result: "True",
              verdictText: "mismatch → stop",
            },
          ],
        },
        {
          title: "Length: right - left + 1",
          body:
            "The unsorted span is indexes 1 through 5. `5 - 1 = 4` steps between the ends, plus 1 because both ends count: 5 elements.\n\nIf the array were already sorted, `left` would reach `n` and the early return gives 0.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              window: { from: 1, to: 5 },
            },
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "1",
              result: "4",
              verdictText: "distance between the edges",
            },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "1",
              result: "5",
              verdict: "match",
              verdictText: "inclusive length",
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack",
      tagline: "Left edge: pop while a smaller number appears. Right edge: the mirror image.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "left = n",
        "for i in 0..n-1:",
        "    while stack and nums[stack[-1]] > nums[i]:",
        "        left = min(left, stack.pop())",
        "    stack.append(i)",
        "stack = []",
        "right = 0",
        "for i in n-1..0:",
        "    while stack and nums[stack[-1]] < nums[i]:",
        "        right = max(right, stack.pop())",
        "    stack.append(i)",
        "return 0 if right <= left else right - left + 1",
      ],
      code: `def find_unsorted_subarray(nums):
    n = len(nums)
    stack = []
    left = n
    for i in range(n):
        while stack and nums[stack[-1]] > nums[i]:
            left = min(left, stack.pop())
        stack.append(i)
    stack = []
    right = 0
    for i in range(n - 1, -1, -1):
        while stack and nums[stack[-1]] < nums[i]:
            right = max(right, stack.pop())
        stack.append(i)
    return 0 if right <= left else right - left + 1`,
      steps: [
        {
          title: "Left edge: first displaced index",
          body:
            "Scan left to right with a stack of indexes whose values are increasing. When a smaller value arrives, every bigger index on the stack is out of place - pop them and remember the smallest popped index in `left`.\n\nStart: empty stack, `left = n = 7` (sentinel).",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [2, 6, 4, 8, 10, 9, 15] },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "left", value: "7 (sentinel)" }] },
          ],
        },
        {
          title: "i = 0, 1: 2, 6 increasing → push",
          body:
            "For `i = 0` the stack is empty, so 0 is pushed. For `i = 1` compute `nums[0] = 2 > nums[1] = 6`? False - nothing to pop, so push 1.\n\nStack bottom → top: `[0, 1]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0" }, { value: "1", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "2", op: ">", right: "6", result: "False" },
          ],
        },
        {
          title: "i = 2: compute 6 > 4",
          body:
            "The new value is 4. Before touching the stack, compare it with the top: `nums[1] = 6 > 4` is True. Index 1 sits before a smaller value, so its position is wrong.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0" }, { value: "1", state: "compare" }],
              topLabel: "top",
            },
            { kind: "calc", left: "6", op: ">", right: "4", result: "True", verdictText: "pop the top" },
          ],
        },
        {
          title: "Pop 1 → left = 1",
          body:
            "`min(7, 1) = 1`, so `left` becomes 1. Now re-check the new top before popping again: `2 > 4`? False - stop. Push 2.\n\nStack: `[0, 2]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "2", op: ">", right: "4", result: "False", verdictText: "stop popping" },
            { kind: "vars", items: [{ name: "left", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 3, 4: 8, 10 keep growing → push",
          body:
            "`4 > 8` and `8 > 10` are both False, so the stack only grows: `[0, 2, 3, 4]`. A run of increasing values never pops.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0" }, { value: "2" }, { value: "3" }, { value: "4", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "8", op: ">", right: "10", result: "False" },
          ],
        },
        {
          title: "i = 5: compute 10 > 9",
          body:
            "The value 9 is smaller than the top 10. Compare first: `10 > 9` is True, so index 4 must move.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 4: "compare", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0" }, { value: "2" }, { value: "3" }, { value: "4", state: "compare" }],
              topLabel: "top",
            },
            { kind: "calc", left: "10", op: ">", right: "9", result: "True", verdictText: "pop the top" },
          ],
        },
        {
          title: "Pop 4 → left stays 1",
          body:
            "`min(1, 4) = 1` - unchanged, because 1 is already further left. Next compare `8 > 9`: False, so stop and push 5.\n\nStack: `[0, 2, 3, 5]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 4: "out", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0" }, { value: "2" }, { value: "3" }, { value: "5", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "8", op: ">", right: "9", result: "False", verdictText: "stop popping" },
            { kind: "vars", items: [{ name: "left", value: "1" }] },
          ],
        },
        {
          title: "i = 6: push 15 → left pass done",
          body:
            "`9 > 15` is False, so 6 is pushed and the left pass ends with `left = 1`: everything before index 1 is already in order.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 6: "visited" },
              pointers: [{ name: "i", index: 6 }, { name: "left", index: 1, tone: "mint" }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0" }, { value: "2" }, { value: "3" }, { value: "5" }, { value: "6", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "9", op: ">", right: "15", result: "False" },
          ],
        },
        {
          title: "Mirror pass: i = 4, compute 9 < 10",
          body:
            "Reset the stack to `[]` and scan right to left, now popping while the top is smaller than the current value. `right` tracks the largest popped index.\n\nAfter pushing 6 and 5, at `i = 4` compare `nums[5] = 9 < nums[4] = 10` - True.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 5: "compare", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "6" }, { value: "5", state: "compare" }],
              topLabel: "top",
            },
            { kind: "calc", left: "9", op: "<", right: "10", result: "True", verdictText: "pop the top" },
            { kind: "vars", items: [{ name: "right", value: "0" }] },
          ],
        },
        {
          title: "Pop 5 → right = 5",
          body:
            "`max(0, 5) = 5`. Next, `15 < 10` is False, so push 4.\n\nThe scan continues, but later pops only involve indexes below 5 - `max` keeps 5 as the right edge.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 5: "out", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "6" }, { value: "4", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "15", op: "<", right: "10", result: "False", verdictText: "stop popping" },
            { kind: "vars", items: [{ name: "right", value: "5", state: "found" }] },
          ],
        },
        {
          title: "right = 5, left = 1 → 5",
          body:
            "The right edge is the last misplaced element and the left edge is the first. If `right <= left` the array is sorted and we return 0; here `5 > 1`, so return `5 - 1 + 1 = 5`.\n\nO(n) time and O(n) stack space.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              window: { from: 1, to: 5 },
            },
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "1",
              result: "4",
              verdictText: "+ 1 = 5 elements",
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "running-max-min",
      name: "Running max + running min",
      tagline: "The last element below a prefix max, and the first element above a suffix min.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "end = -1",
        "mx = nums[0]",
        "for i in 1..n-1:",
        "    if nums[i] < mx:",
        "        end = i",
        "    mx = max(mx, nums[i])",
        "start = -1",
        "mn = nums[-1]",
        "for i in n-2..0:",
        "    if nums[i] > mn:",
        "        start = i",
        "    mn = min(mn, nums[i])",
        "return 0 if end == -1 else end - start + 1",
      ],
      code: `def find_unsorted_subarray(nums):
    end = -1
    mx = nums[0]
    for i in range(1, len(nums)):
        if nums[i] < mx:
            end = i
        mx = max(mx, nums[i])
    start = -1
    mn = nums[-1]
    for i in range(len(nums) - 2, -1, -1):
        if nums[i] > mn:
            start = i
        mn = min(mn, nums[i])
    return 0 if end == -1 else end - start + 1`,
      steps: [
        {
          title: "One pass from each side",
          body:
            "In a sorted array every element is ≥ everything before it. Scan left to right with a running max: any element smaller than the max is out of place, and the last such index is the right edge `end`.\n\nSymmetrically, scan right to left with a running min to find the first out-of-place index `start`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "mx", value: "2" },
                { name: "end", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "i = 1: compute 6 < 2",
          body:
            "`mx` is the max of everything before index 1, which is just 2. Compare: `6 < 2` is False, so `end` stays -1. Then `mx = max(2, 6) = 6`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "6", op: "<", right: "2", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "mx", value: "6", state: "new" },
                { name: "end", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 4 < 6 → end = 2",
          body:
            "The running max is 6, and 4 arrives below it - 4 is out of place. Record `end = 2`. `mx` stays `max(6, 4) = 6`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "6",
              result: "True",
              verdictText: "out of place",
            },
            {
              kind: "vars",
              items: [
                { name: "end", value: "2", state: "found" },
                { name: "mx", value: "6" },
              ],
            },
          ],
        },
        {
          title: "i = 5: 9 < 10 → end = 5",
          body:
            "After 8 and 10 push `mx` to 10, the value 9 arrives below it. `end` becomes 5 - the last violation wins, which is exactly the right edge.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 4: "muted", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "calc",
              left: "9",
              op: "<",
              right: "10",
              result: "True",
              verdictText: "out of place",
            },
            {
              kind: "vars",
              items: [
                { name: "end", value: "5", state: "found" },
                { name: "mx", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Mirror: i = 4, 10 > 9",
          body:
            "Now `mn` is the min of everything to the right. Start from the end: `start = -1`, `mn = 15`. At `i = 5`, `9 > 15` is False so `mn` becomes 9.\n\nAt `i = 4`, compare `10 > 9` - True, so 10 is out of place and `start = 4`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 4: "active", 5: "visited" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "calc",
              left: "10",
              op: ">",
              right: "9",
              result: "True",
              verdictText: "out of place",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "4", state: "found" },
                { name: "mn", value: "9" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 6 > 4 → start = 1",
          body:
            "As we move left, `mn` has shrunk to 4. Compare `6 > 4` - True, so `start` is overwritten from 4 to 1. Because `i` decreases, the final assignment is the leftmost violation.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 1: "active", 4: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "6",
              op: ">",
              right: "4",
              result: "True",
              verdictText: "out of place",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "1", state: "found" },
                { name: "mn", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Length: end - start + 1",
          body:
            "`end = 5` and `start = 1`, so the window is indexes 1-5: `5 - 1 + 1 = 5`.\n\nIf `nums` were sorted, no violation would ever be recorded and `end` would stay -1 → return 0. O(n) time, O(1) extra space.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 6, 4, 8, 10, 9, 15],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              window: { from: 1, to: 5 },
            },
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "1",
              result: "4",
              verdictText: "distance between the edges",
            },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "1",
              result: "5",
              verdict: "match",
              verdictText: "inclusive length",
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
