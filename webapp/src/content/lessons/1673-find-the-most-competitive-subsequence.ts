import type { Lesson } from "../../lib/types";

export const findTheMostCompetitiveSubsequence: Lesson = {
  question: 1673,
  statement:
    "Given `nums` and an integer `k`, return the most competitive subsequence of `nums` with exactly `k` elements. Among all size-k subsequences, the most competitive one is the lexicographically smallest: at the first position where two candidates differ, it has the smaller value.",
  example: {
    input: "nums = [3,5,2,6], k = 2",
    output: "[2,6]",
    explanation:
      "The length-2 subsequences are [3,5], [3,2], [3,6], [5,2], [5,6] and [2,6]. [2,6] is the smallest in lexicographic order.",
  },
  tags: ["Array", "Stack", "Greedy", "Monotonic Stack"],
  approaches: [
    {
      id: "brute-combinations",
      name: "All combinations",
      tagline: "Generate every size-k subsequence and keep the smallest one.",
      time: "O(C(n, k) · k)",
      space: "O(k)",
      pseudocode: [
        "best = None",
        "for combo in combinations(nums, k):",
        "    if best is None or combo < best:",
        "        best = combo",
        "return list(best)",
      ],
      code: `from itertools import combinations

def most_competitive(nums, k):
    best = None
    for combo in combinations(nums, k):
        if best is None or combo < best:
            best = combo
    return list(best)`,
      steps: [
        {
          title: "Six candidates to compare",
          body:
            "A size-2 subsequence is any two positions kept in order, so there are C(4, 2) = 6 of them. The plan is the most literal one: generate them all and keep the smallest.\n\n`best` starts as `None` - the first candidate is adopted without a comparison.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [3, 5, 2, 6] },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "candidates", value: "C(4, 2) = 6" },
                { name: "best", value: "None" },
              ],
            },
          ],
        },
        {
          title: "First: [3,5] becomes best",
          body:
            "[3,5] uses indices 0 and 1. Since `best is None`, the `or` short-circuits and the pair is stored as the benchmark.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              states: { 0: "compare", 1: "compare" },
              connectors: [{ from: 0, to: 1, tone: "amber" }],
            },
            {
              kind: "array",
              label: "best",
              values: [3, 5],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "[3,2] vs [3,5]",
          body:
            "Compare left to right: 3 == 3, then 2 < 5. The first differing position decides, so [3,2] is smaller.\n\n`combo < best` is True - the candidate wins.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              states: { 0: "active", 2: "active" },
              connectors: [{ from: 0, to: 2, tone: "amber" }],
            },
            { kind: "array", label: "best", values: [3, 5] },
            {
              kind: "calc",
              left: "[3,2]",
              op: "<",
              right: "[3,5]",
              result: "True",
              verdict: "match",
              verdictText: "2 < 5 at index 1",
            },
          ],
        },
        {
          title: "best = [3,2]",
          body:
            "The condition held, so `best` is replaced. The old [3,5] is gone for good - [3,2] is smaller no matter what comes next.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              states: { 0: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "best",
              values: [3, 2],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "[3,6] vs [3,2]",
          body:
            "3 == 3, then 6 > 2, so [3,6] loses at the second position. `best` stays [3,2].",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              states: { 0: "active", 3: "active" },
              connectors: [{ from: 0, to: 3, tone: "amber" }],
            },
            { kind: "array", label: "best", values: [3, 2] },
            {
              kind: "calc",
              left: "[3,6]",
              op: "<",
              right: "[3,2]",
              result: "False",
              verdictText: "6 > 2 at index 1",
            },
          ],
        },
        {
          title: "[5,2] vs [3,2]",
          body:
            "First element 5 > 3, so the comparison is decided immediately - the rest of the pair never matters.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              states: { 1: "active", 2: "active" },
              connectors: [{ from: 1, to: 2, tone: "amber" }],
            },
            { kind: "array", label: "best", values: [3, 2] },
            {
              kind: "calc",
              left: "[5,2]",
              op: "<",
              right: "[3,2]",
              result: "False",
              verdictText: "5 > 3 at index 0",
            },
          ],
        },
        {
          title: "[5,6] vs [3,2]",
          body: "Again 5 > 3 at position 0. Not competitive.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              states: { 1: "active", 3: "active" },
              connectors: [{ from: 1, to: 3, tone: "amber" }],
            },
            { kind: "array", label: "best", values: [3, 2] },
            {
              kind: "calc",
              left: "[5,6]",
              op: "<",
              right: "[3,2]",
              result: "False",
              verdictText: "5 > 3 at index 0",
            },
          ],
        },
        {
          title: "[2,6] vs [3,2]",
          body:
            "Now the first element is 2 < 3 - smaller at the earliest possible position, so nothing later can save the old best.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              states: { 2: "active", 3: "active" },
              connectors: [{ from: 2, to: 3, tone: "amber" }],
            },
            { kind: "array", label: "best", values: [3, 2] },
            {
              kind: "calc",
              left: "[2,6]",
              op: "<",
              right: "[3,2]",
              result: "True",
              verdict: "match",
              verdictText: "2 < 3 at index 0",
            },
          ],
        },
        {
          title: "best = [2,6]",
          body:
            "The last candidate wins every comparison it had, so it becomes `best`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              states: { 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "best",
              values: [2, 6],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Return [2,6]",
          body:
            "All 6 pairs were checked. `list(best)` turns the winning tuple into the returned list.",
          pseudoLine: 5,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Why not brute force",
            text: "C(n, k) explodes: for n = 100000 and k = 50000 the number of candidates is astronomical. The next approaches avoid listing them.",
          },
          visual: [
            { kind: "answer", label: "return", value: "[2,6]", sub: "checked 6 candidates" },
          ],
        },
      ],
    },
    {
      id: "greedy-window",
      name: "Greedy window",
      tagline: "For each position, take the smallest value that still leaves enough elements behind.",
      time: "O(n·k)",
      space: "O(k)",
      pseudocode: [
        "result = []",
        "start = 0",
        "for pos in range(k):",
        "    end = n - k + pos",
        "    pick = start",
        "    for i in range(start, end + 1):",
        "        if nums[i] < nums[pick]:",
        "            pick = i",
        "    result.append(nums[pick])",
        "    start = pick + 1",
        "return result",
      ],
      code: `def most_competitive(nums, k):
    n = len(nums)
    result = []
    start = 0
    for pos in range(k):
        end = n - k + pos
        pick = start
        for i in range(start, end + 1):
            if nums[i] < nums[pick]:
                pick = i
        result.append(nums[pick])
        start = pick + 1
    return result`,
      steps: [
        {
          title: "Leave room for the rest",
          body:
            "Build the answer position by position. At position `pos` we may only look as far as index `end = n - k + pos`: picking anything later would leave too few elements to fill the remaining positions.\n\nWith n = 4 and k = 2, at pos = 0: `end = 4 - 2 + 0 = 2`, so the window is [0..2]. Index 3 is off-limits.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              window: { from: 0, to: 2 },
              pointers: [{ name: "pick", index: 0 }],
              caption: "window = indices we may still pick from",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "k", value: "2" },
                { name: "pos", value: "0" },
                { name: "end", value: "2" },
                { name: "start", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 5 < 3?",
          body:
            "`pick` starts at `start = 0`. The inner loop compares every index in the window with `nums[pick]`.\n\n5 is not smaller than 3, so `pick` does not move.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              window: { from: 0, to: 2 },
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "pick", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "5", op: "<", right: "3", result: "False" },
          ],
        },
        {
          title: "i = 2: 2 < 3?",
          body:
            "2 is smaller, so `pick` jumps to index 2. The 2 is the best possible first element of the answer.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              window: { from: 0, to: 2 },
              states: { 2: "active" },
              pointers: [
                { name: "pick", index: 2 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "pick = 2",
            },
          ],
        },
        {
          title: "Append 2",
          body:
            "Take the value at `pick` and append it to the result. The stack grows by one.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              window: { from: 0, to: 2 },
              states: { 2: "found" },
              pointers: [{ name: "pick", index: 2 }],
            },
            { kind: "stack", label: "result", items: [{ value: "2", state: "found" }] },
          ],
        },
        {
          title: "start = pick + 1 = 3",
          body:
            "The next position must come after the element we just used, so `start` moves past index 2.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              states: { 2: "found" },
              pointers: [{ name: "start", index: 3 }],
            },
            { kind: "vars", items: [{ name: "start", value: "3", state: "new" }] },
          ],
        },
        {
          title: "pos = 1: window [3..3]",
          body:
            "`end = 4 - 2 + 1 = 3`, so only index 3 is left. `pick` starts there.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              window: { from: 3, to: 3 },
              pointers: [{ name: "pick", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "1" },
                { name: "end", value: "3" },
                { name: "start", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 6 < 6?",
          body:
            "The window has a single element compared with itself - not smaller. `pick` stays 3.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              window: { from: 3, to: 3 },
              states: { 3: "compare" },
              pointers: [{ name: "pick", index: 3 }],
            },
            { kind: "calc", left: "6", op: "<", right: "6", result: "False" },
          ],
        },
        {
          title: "Append 6 → [2,6]",
          body:
            "The result is complete. `start` would move to 4, but the loop over `pos` has finished.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              states: { 2: "found", 3: "found" },
            },
            {
              kind: "stack",
              label: "result",
              items: [
                { value: "2", state: "found" },
                { value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return [2,6]",
          body:
            "Each of the k positions scans at most n elements: O(n·k) time. The monotonic stack does the same job in a single pass.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "[2,6]", sub: "O(n·k) time · O(k) space" }],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack",
      tagline: "Pop anything bigger than the newcomer, but only while k elements can still be built.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "stack = []",
        "for i, x in enumerate(nums):",
        "    while stack and stack[-1] > x and len(stack) + (n - i) > k:",
        "        stack.pop()",
        "    if len(stack) < k:",
        "        stack.append(x)",
        "return stack",
      ],
      code: `def most_competitive(nums, k):
    n = len(nums)
    stack = []
    for i, x in enumerate(nums):
        while stack and stack[-1] > x and len(stack) + (n - i) > k:
            stack.pop()
        if len(stack) < k:
            stack.append(x)
    return stack`,
      steps: [
        {
          title: "A stack that only rises",
          body:
            "The most competitive subsequence wants small numbers as early as possible, so keep a stack whose values never decrease: when a small `x` arrives, a bigger top should be dropped.\n\nThe catch: the answer must have exactly k elements, so a pop is only allowed while `len(stack) + (n - i) > k` - even after losing one, indices i..n-1 can still fill the result.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 0, x = 3: push",
          body:
            "The stack is empty, so the `while` is skipped. `len(stack) = 0 < k = 2`, so 3 is appended.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [3, 5, 2, 6], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "stack", label: "stack", items: [{ value: "3", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 1, x = 5: 3 > 5?",
          body:
            "The top 3 is smaller than 5, so the stack stays increasing. No pop.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "3" }], topLabel: "top" },
            { kind: "calc", left: "3", op: ">", right: "5", result: "False" },
          ],
        },
        {
          title: "Push 5",
          body:
            "`len(stack) = 1 < 2`, so 5 goes on top. The stack now holds [3,5] - full size, but not necessarily final.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "3" }, { value: "5", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "len(stack)", value: "2" }] },
          ],
        },
        {
          title: "i = 2, x = 2: 5 > 2 and room",
          body:
            "A smaller 2 arrives. First check: is 5 > 2? Yes. Second check: after popping, could we still build 2 elements? `len(stack) + (n - i) = 2 + 2 = 4 > 2`. Yes - indices 2 and 3 remain.\n\nBoth checks pass, so the top can go.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "3" }, { value: "5", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "calc",
              left: "5",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "top is larger",
            },
            {
              kind: "vars",
              items: [
                { name: "len(stack) + (n − i)", value: "2 + 2 = 4" },
                { name: "k", value: "2" },
                { name: "can pop?", value: "4 > 2 → yes", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 5",
          body: "Remove the top. The stack becomes [3].",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "3", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Still x = 2: 3 > 2?",
          body:
            "Re-check the `while` with the new top: 3 > 2 is True, and `1 + 2 = 3 > 2` still leaves room. Pop again.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "3", state: "active" }], topLabel: "top" },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "top is larger",
            },
            {
              kind: "vars",
              items: [
                { name: "len(stack) + (n − i)", value: "1 + 2 = 3" },
                { name: "k", value: "2" },
                { name: "can pop?", value: "3 > 2 → yes", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 3",
          body: "The stack is empty now - nothing can block the 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [] },
          ],
        },
        {
          title: "Push 2",
          body:
            "`len(stack) = 0 < 2`, so 2 is appended. We never popped below the guarantee: two indices (2 and 3) were still unread.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "2", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 3, x = 6: 2 > 6?",
          body: "The top 2 is smaller than 6, so no pop. The stack keeps its increasing order.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "2" }], topLabel: "top" },
            { kind: "calc", left: "2", op: ">", right: "6", result: "False" },
          ],
        },
        {
          title: "Push 6",
          body: "`len(stack) = 1 < 2`, so 6 is appended. The stack is [2,6] - exactly k elements.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 2, 6],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2" }, { value: "6", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Return [2,6]",
          body:
            "Every index is pushed once and popped at most once: O(n) time, O(k) space. Same answer as the greedy window, in one pass.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "2", state: "found" },
                { value: "6", state: "found" },
              ],
              topLabel: "top",
            },
            { kind: "answer", label: "return", value: "[2,6]", sub: "O(n) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
