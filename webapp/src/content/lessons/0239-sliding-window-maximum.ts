import type { Lesson } from "../../lib/types";

export const slidingWindowMaximum: Lesson = {
  question: 239,
  statement:
    "You are given an integer array `nums` and a window size `k`. A window of size `k` slides from the left edge of the array to the right edge, one position at a time. Return the maximum value of each of the `n - k + 1` window positions.",
  example: {
    input: "nums = [1,3,-1,-3,5,3,6,7], k = 3",
    output: "[3,3,5,5,6,7]",
    explanation:
      "[1,3,-1] → 3, [3,-1,-3] → 3, [-1,-3,5] → 5, [-3,5,3] → 5, [5,3,6] → 6, [3,6,7] → 7.",
  },
  tags: ["Array", "Queue", "Sliding Window", "Heap", "Monotonic Queue"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Rebuild each window from scratch and scan all k cells for the maximum.",
      time: "O(n·k)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "for i in range(n - k + 1):",
        "    best = nums[i]",
        "    for j in range(i + 1, i + k):",
        "        best = max(best, nums[j])",
        "    result.append(best)",
        "return result",
      ],
      code: `def max_sliding_window(nums, k):
    result = []
    for i in range(len(nums) - k + 1):
        best = nums[i]
        for j in range(i + 1, i + k):
            best = max(best, nums[j])
        result.append(best)
    return result`,
      steps: [
        {
          title: "Window 0: best starts at 1",
          body:
            "The window is `k = 3` consecutive cells. The literal solution rebuilds the maximum for every window: start `best` at the first cell, then compare every other cell in the window.\n\nAt `i = 0` the window covers indices 0..2 and `j` will scan 1 and 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 0, to: 2 },
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "3 > 1 → best = 3",
          body:
            "Compare the next cell with the running best. `3 > 1`, so `best = max(1, 3) = 3`.\n\nThe comparison is computed first - the update is only its consequence.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 0, to: 2 },
              states: { 0: "visited", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "3 > 1", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: ">", right: "1", result: "True", verdictText: "3 beats the old best 1" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "-1 > 3 is False → keep 3",
          body:
            "The last cell of the window is -1. Compute `-1 > 3`: it is False, so `best` stays 3.\n\nBoth comparisons are done - the window maximum is 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 0, to: 2 },
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "-1", op: ">", right: "3", result: "False" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Record window 0 → 3",
          body:
            "The inner loop is finished, so the window maximum is appended: `result = [3]`.\n\nNext the outer loop slides the window one step right.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 0, to: 2 },
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "result", value: "[3]", state: "new" }] },
          ],
        },
        {
          title: "Window 1: -1 and -3 lose",
          body:
            "Slide to `i = 1`: the window is [3, -1, -3]. `best` restarts at 3, then `-1 > 3` and `-3 > 3` are both False.\n\nSo the second maximum is 3 again: `result = [3, 3]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 1, to: 3 },
              states: { 1: "visited", 2: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "-1", op: ">", right: "3", result: "False" },
            { kind: "vars", items: [{ name: "result", value: "[3, 3]", state: "new" }] },
          ],
        },
        {
          title: "Window 2: 5 beats -1",
          body:
            "`i = 2`, window [-1, -3, 5]. `best` starts at -1, `-3 > -1` is False, but `5 > -1` is True, so `best` becomes 5.\n\n`result = [3, 3, 5]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 2, to: 4 },
              states: { 2: "visited", 3: "visited", 4: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "5", op: ">", right: "-1", result: "True", verdictText: "new window maximum" },
            { kind: "vars", items: [{ name: "result", value: "[3, 3, 5]", state: "new" }] },
          ],
        },
        {
          title: "Window 3: 5 stays on top",
          body:
            "Window [-3, 5, 3]: `best` starts at -3, `5 > -3` lifts it to 5, then `3 > 5` is False.\n\n`result = [3, 3, 5, 5]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 3, to: 5 },
              states: { 3: "visited", 4: "compare", 5: "compare" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: ">", right: "5", result: "False" },
            { kind: "vars", items: [{ name: "result", value: "[3, 3, 5, 5]", state: "new" }] },
          ],
        },
        {
          title: "Window 4: 6 beats 5",
          body:
            "Window [5, 3, 6]: `3 > 5` is False, but `6 > 5` is True → `best = 6`.\n\n`result = [3, 3, 5, 5, 6]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 4, to: 6 },
              states: { 4: "visited", 5: "visited", 6: "compare" },
              pointers: [
                { name: "i", index: 4 },
                { name: "j", index: 6, tone: "mint" },
              ],
            },
            { kind: "calc", left: "6", op: ">", right: "5", result: "True", verdictText: "new window maximum" },
            { kind: "vars", items: [{ name: "result", value: "[3, 3, 5, 5, 6]", state: "new" }] },
          ],
        },
        {
          title: "Window 5: 7 beats 6",
          body:
            "Last window [3, 6, 7]: `6 > 3` → 6, then `7 > 6` → 7.\n\n`result = [3, 3, 5, 5, 6, 7]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 5, to: 7 },
              states: { 5: "visited", 6: "visited", 7: "compare" },
              pointers: [
                { name: "i", index: 5 },
                { name: "j", index: 7, tone: "mint" },
              ],
            },
            { kind: "calc", left: "7", op: ">", right: "6", result: "True", verdictText: "new window maximum" },
            { kind: "vars", items: [{ name: "result", value: "[3, 3, 5, 5, 6, 7]", state: "new" }] },
          ],
        },
        {
          title: "Return the six maxima",
          body:
            "Every window was scanned cell by cell: about `n·k` comparisons. Correct, but for `k` close to `n` that is quadratic - one bad case and it times out.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
              caption: "each window re-scanned its cells from scratch",
            },
            { kind: "answer", label: "return", value: "[3, 3, 5, 5, 6, 7]", sub: "O(n·k) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "max-heap",
      name: "Max-heap with lazy deletion",
      tagline: "Push every value into a heap, let the largest sit on top, and pop stale entries only when they surface.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "import heapq",
        "heap, result = [], []",
        "for i, num in enumerate(nums):",
        "    while heap and heap[0][1] <= i - k:",
        "        heapq.heappop(heap)",
        "    heapq.heappush(heap, (-num, i))",
        "    if i >= k - 1:",
        "        result.append(-heap[0][0])",
        "return result",
      ],
      code: `import heapq

def max_sliding_window(nums, k):
    heap, result = [], []
    for i, num in enumerate(nums):
        while heap and heap[0][1] <= i - k:
            heapq.heappop(heap)
        heapq.heappush(heap, (-num, i))
        if i >= k - 1:
            result.append(-heap[0][0])
    return result`,
      steps: [
        {
          title: "i = 0, 1: push 1 and 3",
          body:
            "A heap ordered by `(-value, index)` puts the largest value on top: Python's heap is a min-heap, so negating the value flips the order.\n\nBefore the window is full (`i < k - 1`) nothing is recorded - we just push (-1, 0) and (-3, 1).",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "stack",
              label: "heap (stored as -value, index)",
              items: [{ value: "1 · i=0" }, { value: "3 · i=1", state: "active" }],
              topLabel: "top = max",
            },
            { kind: "vars", items: [{ name: "heap size", value: "2" }] },
          ],
        },
        {
          title: "i = 2: top index is still inside",
          body:
            "The window is now [0..2]. Before trusting the top, check whether it has left the window: an index is stale once it is `<= i - k`, here `2 - 3 = -1`. The top's index is 1.\n\n`1 <= -1` is False → nothing is popped.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 0, to: 2 },
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "stale check: top index vs i - k", left: "1", op: "<=", right: "-1", result: "False" },
            {
              kind: "stack",
              label: "heap",
              items: [{ value: "1 · i=0" }, { value: "3 · i=1", state: "active" }],
              topLabel: "top = max",
            },
          ],
        },
        {
          title: "i = 2: record the first max",
          body:
            "Push -1 at index 2 - it is smaller than 3, so it sinks below the top. The top is still (-3, 1), and `i = 2 >= k - 1` is True, so the window maximum `-(-3) = 3` is recorded.\n\n`result = [3]`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 0, to: 2 },
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "stack",
              label: "heap",
              items: [{ value: "-1 · i=2" }, { value: "1 · i=0" }, { value: "3 · i=1", state: "active" }],
              topLabel: "top = max",
            },
            { kind: "vars", items: [{ name: "result", value: "[3]", state: "new" }] },
          ],
        },
        {
          title: "i = 3: record 3 again",
          body:
            "The top index 1 is above the stale threshold `i - k = 0`, so no pop happens. Push -3 at index 3 - the top stays 3.\n\n`result = [3, 3]`. Notice the entry for index 0 is already stale, but it sits below the top and costs nothing until it surfaces.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 1, to: 3 },
              states: { 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "stack",
              label: "heap",
              items: [
                { value: "-3 · i=3" },
                { value: "-1 · i=2" },
                { value: "1 · i=0", state: "muted" },
                { value: "3 · i=1", state: "active" },
              ],
              topLabel: "top = max",
            },
            { kind: "vars", items: [{ name: "result", value: "[3, 3]", state: "new" }] },
          ],
        },
        {
          title: "i = 4: stale entries surface",
          body:
            "At `i = 4` the window is [2..4], so any index `<= 4 - 3 = 1` has left it. Check the top: index 1 ≤ 1 → pop 3. New top index 0 ≤ 1 → pop 1. New top index 2 ≤ 1 is False → stop.\n\nTwo stale entries removed in one go - that is the lazy deletion.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 2, to: 4 },
              states: { 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "stale check 1", left: "top index 1", op: "<=", right: "i - k = 1", result: "True", verdictText: "pop 3" },
            { kind: "calc", label: "stale check 2", left: "top index 0", op: "<=", right: "i - k = 1", result: "True", verdictText: "pop 1" },
            { kind: "calc", label: "stale check 3", left: "top index 2", op: "<=", right: "i - k = 1", result: "False", verdictText: "keep -1" },
            {
              kind: "stack",
              label: "heap after the pops",
              items: [{ value: "-1 · i=2", state: "active" }],
              topLabel: "top = max",
            },
          ],
        },
        {
          title: "i = 4: push 5",
          body:
            "Push (-5, 4). It is the smallest tuple in the heap - because 5 is the largest value - so it lands directly on top.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 2, to: 4 },
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "stack",
              label: "heap",
              items: [{ value: "-1 · i=2" }, { value: "5 · i=4", state: "active" }],
              topLabel: "top = max",
            },
            { kind: "vars", items: [{ name: "heap size", value: "2" }] },
          ],
        },
        {
          title: "i = 4: record 5",
          body: "The top value is `-(-5) = 5`, so `result = [3, 3, 5]`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 2, to: 4 },
              states: { 2: "visited", 3: "visited", 4: "visited" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "stack",
              label: "heap",
              items: [{ value: "-1 · i=2" }, { value: "5 · i=4", state: "active" }],
              topLabel: "top = max",
            },
            { kind: "vars", items: [{ name: "result", value: "[3, 3, 5]", state: "new" }] },
          ],
        },
        {
          title: "i = 5, 6, 7: finish",
          body:
            "Each remaining window's maximum is its newest element: 3 does not beat 5, 6 beats everything, 7 beats everything. No staleness check ever fires again on the top.\n\n`result = [3, 3, 5, 5, 6, 7]` - n pushes and pops, each O(log n).",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 5, to: 7 },
              states: { 5: "visited", 6: "visited", 7: "active" },
              pointers: [{ name: "i", index: 7 }],
            },
            {
              kind: "stack",
              label: "heap (top three)",
              items: [{ value: "5 · i=4" }, { value: "6 · i=6" }, { value: "7 · i=7", state: "active" }],
              topLabel: "top = max",
            },
            { kind: "answer", label: "return", value: "[3, 3, 5, 5, 6, 7]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "monotonic-deque",
      name: "Monotonic deque",
      tagline: "Keep only useful indices in a deque: values decrease from front to back, so the front is always the maximum.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "result, dq = [], deque()",
        "for i, num in enumerate(nums):",
        "    if dq and dq[0] == i - k:",
        "        dq.popleft()",
        "    while dq and nums[dq[-1]] <= num:",
        "        dq.pop()",
        "    dq.append(i)",
        "    if i >= k - 1:",
        "        result.append(nums[dq[0]])",
        "return result",
      ],
      code: `from collections import deque

def max_sliding_window(nums, k):
    result, dq = [], deque()
    for i, num in enumerate(nums):
        if dq and dq[0] == i - k:
            dq.popleft()
        while dq and nums[dq[-1]] <= num:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            result.append(nums[dq[0]])
    return result`,
      steps: [
        {
          title: "A deque of indices",
          body:
            "The deque stores indices whose values are decreasing from front to back - so the front is always the current window maximum.\n\nAt `i = 0` it is empty, so index 0 is appended: `dq = [0]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "dq (indices)",
              values: [1],
              indexLabels: ["i=0"],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 0, tone: "mint" },
              ],
              caption: "front → back",
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "i = 1: 1 ≤ 3 → pop 0",
          body:
            "The new value is 3. Compare it with the back's value 1: `1 <= 3` is True.\n\nIndex 0 can never be a maximum while 3 is in the window - 3 is newer and larger - so it is popped. Then index 1 is appended: `dq = [1]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "back vs new", left: "1", op: "<=", right: "3", result: "True", verdictText: "pop index 0" },
            {
              kind: "array",
              label: "dq after",
              values: [3],
              indexLabels: ["i=1"],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 0, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "i = 2: first window max = 3",
          body:
            "Front check: `dq[0] == i - k` → `1 == -1` is False. Back check: `3 <= -1` is False. So index 2 is simply appended: `dq = [1, 2]`.\n\nThe window is full (`i = 2 >= 2`) and the front holds 3 → `result = [3]`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 0, to: 2 },
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "back vs new", left: "3", op: "<=", right: "-1", result: "False" },
            {
              kind: "array",
              label: "dq",
              values: [3, -1],
              indexLabels: ["i=1", "i=2"],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[3]", state: "new" }] },
          ],
        },
        {
          title: "i = 3: nothing expires",
          body:
            "`1 == 0` is False, so the front stays. `-1 <= -3` is False too, so index 3 is appended: `dq = [1, 2, 3]`.\n\nThe front is still 3 → `result = [3, 3]`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 1, to: 3 },
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "back vs new", left: "-1", op: "<=", right: "-3", result: "False" },
            {
              kind: "array",
              label: "dq",
              values: [3, -1, -3],
              indexLabels: ["i=1", "i=2", "i=3"],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[3, 3]", state: "new" }] },
          ],
        },
        {
          title: "i = 4: front index 1 expires",
          body:
            "The window is [2..4], so index `i - k = 4 - 3 = 1` has just left it. The front index is exactly 1: `1 == 1` is True.\n\nIndex 1 is outside the window now - `popleft` removes it: `dq = [2, 3]`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 2, to: 4 },
              states: { 1: "out", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "front expiry: dq[0] == i - k", left: "1", op: "==", right: "1", result: "True", verdictText: "popleft index 1" },
            {
              kind: "array",
              label: "dq after",
              values: [-1, -3],
              indexLabels: ["i=2", "i=3"],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "i = 4: 5 evicts -3 and -1",
          body:
            "Now compare the new value 5 with the back. `-3 <= 5` is True → pop. `-1 <= 5` is True → pop. The deque is empty.\n\nNeither index could ever be a maximum in a window that also contains 5.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 2, to: 4 },
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "back vs new", left: "-3", op: "<=", right: "5", result: "True", verdictText: "pop i=3" },
            { kind: "calc", label: "back vs new", left: "-1", op: "<=", right: "5", result: "True", verdictText: "pop i=2" },
            { kind: "array", label: "dq after", values: [], caption: "empty" },
          ],
        },
        {
          title: "i = 4: append 4, record 5",
          body:
            "Index 4 is appended - `dq = [4]` - and the front value is 5, so `result = [3, 3, 5]`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 2, to: 4 },
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "dq",
              values: [5],
              indexLabels: ["i=4"],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[3, 3, 5]", state: "new" }] },
          ],
        },
        {
          title: "i = 5: 5 stays at the front",
          body:
            "`5 <= 3` is False, so nothing is popped; index 5 joins at the back: `dq = [4, 5]`.\n\nFront is still 5 → `result = [3, 3, 5, 5]`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 3, to: 5 },
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", label: "back vs new", left: "5", op: "<=", right: "3", result: "False" },
            {
              kind: "array",
              label: "dq",
              values: [5, 3],
              indexLabels: ["i=4", "i=5"],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[3, 3, 5, 5]", state: "new" }] },
          ],
        },
        {
          title: "i = 6: 6 clears the deque",
          body:
            "`3 <= 6` is True → pop. `5 <= 6` is True → pop. Empty again, then index 6 is appended.\n\nFront is 6 → `result = [3, 3, 5, 5, 6]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 4, to: 6 },
              states: { 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", label: "back vs new", left: "3", op: "<=", right: "6", result: "True", verdictText: "pop i=5" },
            { kind: "calc", label: "back vs new", left: "5", op: "<=", right: "6", result: "True", verdictText: "pop i=4" },
            {
              kind: "array",
              label: "dq",
              values: [6],
              indexLabels: ["i=6"],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[3, 3, 5, 5, 6]", state: "new" }] },
          ],
        },
        {
          title: "i = 7: last window → 7",
          body:
            "`6 <= 7` is True → pop, then index 7 is appended and recorded: `result = [3, 3, 5, 5, 6, 7]`.\n\nEvery index enters and leaves the deque at most once, so the total work is O(n) - the optimal solution.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              window: { from: 5, to: 7 },
              states: { 7: "active" },
              pointers: [{ name: "i", index: 7 }],
            },
            { kind: "calc", label: "back vs new", left: "6", op: "<=", right: "7", result: "True", verdictText: "pop i=6" },
            {
              kind: "array",
              label: "dq",
              values: [7],
              indexLabels: ["i=7"],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 0, tone: "mint" },
              ],
            },
            { kind: "answer", label: "return", value: "[3, 3, 5, 5, 6, 7]", sub: "O(n) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
