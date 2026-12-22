import type { Lesson } from "../../lib/types";

export const shortestSubarrayWithSumAtLeastK: Lesson = {
  question: 862,
  statement:
    "Given an integer array `nums` and an integer `k`, return the length of the shortest non-empty subarray whose sum is at least `k`. If no such subarray exists, return `-1`. The numbers may be negative, which is exactly what makes this hard.",
  example: {
    input: "nums = [2, -1, 2], k = 3",
    output: "3",
    explanation:
      "The whole array sums to 3. Every shorter subarray sums to less than 3 ([2] = 2, [2, -1] = 1, [-1, 2] = 1), so the shortest valid one has length 3.",
  },
  tags: ["Array", "Prefix Sum", "Monotonic Queue", "Heap"],
  approaches: [
    {
      id: "every-subarray",
      name: "Check every subarray",
      tagline: "For each start, extend the end and keep the running sum - remember every subarray that reaches k.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = inf",
        "for i in range(n):",
        "    total = 0",
        "    for j in range(i, n):",
        "        total += nums[j]",
        "        if total >= k:",
        "            best = min(best, j - i + 1)",
        "return best if best < inf else -1",
      ],
      code: `def shortest_subarray(nums, k):
    best = float("inf")
    for i in range(len(nums)):
        total = 0
        for j in range(i, len(nums)):
            total += nums[j]
            if total >= k:
                best = min(best, j - i + 1)
    return best if best != float("inf") else -1`,
      steps: [
        {
          title: "Start at i = 0",
          body:
            "Every subarray is fixed by a start `i` and an end `j`. For each start we reset `total` and let `j` sweep right, adding one cell at a time.\n\n`best` starts at infinity because no subarray has reached `k` yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "best", value: "∞" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 0: total = 0 + 2",
          body:
            "Add the first cell to the running sum - nothing is compared yet.\n\n`total = 0 + 2 = 2` over the window `[0..0]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 2],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "2 < 3 → extend to j = 1",
          body:
            "`2` is below `k = 3`, so this subarray does not count. Move `j` right: `total = 2 + (-1) = 1`.\n\nThe sum went **down** - with negative numbers a longer subarray can be smaller, so we can never stop early.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 2],
              states: { 0: "visited", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              left: "2",
              op: ">=",
              right: "3",
              result: "False",
              verdictText: "not k yet - keep going",
            },
            { kind: "calc", left: "2", op: "+", right: "(−1)", result: "1" },
          ],
        },
        {
          title: "j = 2: total = 1 + 2 = 3",
          body:
            "Add the last cell: `1 + 2 = 3`. The comparison now reads `3 >= 3` - the window `[0..2]` reaches `k` exactly.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 2],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "calc",
              left: "3",
              op: ">=",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "reaches k",
            },
          ],
        },
        {
          title: "Record length 3 → best = 3",
          body:
            "The check passed, so this subarray is a candidate: `j - i + 1 = 3 - 0 + 1 = 3`. `best` drops from ∞ to 3.\n\nWe still try the other starts - a shorter one may exist.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 2],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "3 − 0 + 1 = 3" },
                { name: "best", value: "min(∞, 3) = 3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1: total restarts",
          body:
            "A new start means `total = 0` again. At `j = 1` we get `-1`, at `j = 2` we get `-1 + 2 = 1` - never 3.\n\n`best` stays 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 2],
              states: { 0: "out", 1: "visited", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            {
              kind: "calc",
              left: "(−1)",
              op: "+",
              right: "2",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < k = 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "i = 2: nothing beats 3",
          body:
            "The last start only has `[2]`: `total = 2 < 3`. Both loops end and the answer is `best = 3`.\n\nWith `nums = [1], k = 1` the first cell alone satisfies `1 >= 1`, so the same code returns 1. If nothing reached `k` (say `nums = [1, 2], k = 4`) it would return -1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 2],
              states: { 0: "out", 1: "out", 2: "active" },
            },
            { kind: "calc", left: "2", op: ">=", right: "3", result: "False" },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "shortest is the whole array [2, -1, 2]",
            },
          ],
        },
      ],
    },
    {
      id: "prefix-heap",
      name: "Prefix sums + min-heap",
      tagline: "A subarray sum is a difference of prefix sums. Keep unused starts in a min-heap keyed by prefix value.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "prefix = [0] + running sums",
        "best = inf",
        "heap = []                     # (prefix value, index)",
        "for i, curr in enumerate(prefix):",
        "    need = curr - k",
        "    while heap and heap[0][0] <= need:",
        "        value, j = heappop(heap)",
        "        best = min(best, i - j)",
        "    heappush(heap, (curr, i))",
        "return best if best < inf else -1",
      ],
      code: `import heapq

def shortest_subarray(nums, k):
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    best = float("inf")
    heap = []
    for i, curr in enumerate(prefix):
        while heap and heap[0][0] <= curr - k:
            value, j = heapq.heappop(heap)
            best = min(best, i - j)
        heapq.heappush(heap, (curr, i))
    return best if best != float("inf") else -1`,
      steps: [
        {
          title: "Build the prefix sums",
          body:
            "`prefix[i]` is the sum of the first `i` numbers: `[0, 2, 1, 3]`. Then the subarray `nums[i..j-1]` has sum `prefix[j] - prefix[i]`.\n\nFor example the whole array is `prefix[3] - prefix[0] = 3 - 0 = 3`. So \"find a subarray with sum ≥ k\" becomes \"find two prefix values at least k apart\".",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 3],
              indexLabels: ["p0", "p1", "p2", "p3"],
              caption: "prefix[i] = sum of the first i numbers",
            },
            { kind: "calc", label: "whole array", left: "3", op: "−", right: "0", result: "3" },
          ],
        },
        {
          title: "i = 0: push (0, 0)",
          body:
            "Sweep the right end `i` over the prefix array. The heap holds `(prefix value, index)` for every start not used yet.\n\nAt `i = 0` the heap is empty, so there is nothing to compare - just push.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 3],
              indexLabels: ["p0", "p1", "p2", "p3"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "heap (prefix, index)",
              entries: [{ key: "(0, 0)", value: "smallest", state: "new" }],
            },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "i = 1: need = 2 − 3",
          body:
            "A start `j` qualifies when `prefix[j] <= curr - k`. Compute the threshold first: `2 - 3 = -1`.\n\nThe smallest value in the heap is 0, and `0 <= -1` is False - no start qualifies. Push `(2, 1)`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 3],
              indexLabels: ["p0", "p1", "p2", "p3"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "need", left: "2", op: "−", right: "3", result: "−1" },
            { kind: "calc", left: "0", op: "<=", right: "−1", result: "False" },
            {
              kind: "hash",
              label: "heap",
              entries: [
                { key: "(0, 0)", value: "prefix 0" },
                { key: "(2, 1)", value: "prefix 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: need = 1 − 3",
          body:
            "`1 - 3 = -2`, and the heap minimum is still 0: `0 <= -2` is False. Push `(1, 2)`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 3],
              indexLabels: ["p0", "p1", "p2", "p3"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "need", left: "1", op: "−", right: "3", result: "−2" },
            { kind: "calc", left: "0", op: "<=", right: "−2", result: "False" },
            {
              kind: "hash",
              label: "heap",
              entries: [
                { key: "(0, 0)", value: "prefix 0" },
                { key: "(2, 1)", value: "prefix 2" },
                { key: "(1, 2)", value: "prefix 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3: need = 3 − 3 = 0",
          body:
            "Now `curr = 3`, so the threshold is `3 - 3 = 0`. The heap minimum is exactly 0, and `0 <= 0` is True - the start at index 0 qualifies!",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 3],
              indexLabels: ["p0", "p1", "p2", "p3"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "need", left: "3", op: "−", right: "3", result: "0" },
            {
              kind: "calc",
              left: "0",
              op: "<=",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "start 0 qualifies",
            },
            {
              kind: "hash",
              label: "heap",
              entries: [
                { key: "(0, 0)", value: "prefix 0", state: "found" },
                { key: "(2, 1)", value: "prefix 2" },
                { key: "(1, 2)", value: "prefix 1" },
              ],
            },
          ],
        },
        {
          title: "Pop (0, 0) → length 3",
          body:
            "Popping the smallest prefix gives the subarray from index 0 to 3: sum `3 - 0 = 3`, length `3 - 0 = 3`. Update `best = min(∞, 3) = 3`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 3],
              indexLabels: ["p0", "p1", "p2", "p3"],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "length = i − j", left: "3", op: "−", right: "0", result: "3" },
            { kind: "vars", items: [{ name: "sum", value: "3 − 0 = 3" }, { name: "best", value: "min(∞, 3) = 3", state: "found" }] },
            {
              kind: "hash",
              label: "heap",
              entries: [
                { key: "(2, 1)", value: "prefix 2" },
                { key: "(1, 2)", value: "prefix 1" },
              ],
            },
          ],
        },
        {
          title: "Next start: 1 <= 0 is False",
          body:
            "The next heap minimum is prefix 1 at index 2: `1 <= 0` is False, so the popping stops. Push `(3, 3)`.\n\nWhy is it safe to have popped index 0 forever? Any later right end would only make that subarray longer.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "1", op: "<=", right: "0", result: "False" },
            {
              kind: "hash",
              label: "heap",
              entries: [
                { key: "(2, 1)", value: "prefix 2" },
                { key: "(1, 2)", value: "prefix 1" },
                { key: "(3, 3)", value: "prefix 3", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 3],
              indexLabels: ["p0", "p1", "p2", "p3"],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Every prefix pair was considered through the heap, and the shortest one that reached `k` had length 3. Each index enters and leaves the heap once: O(n log n).",
          pseudoLine: 10,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "prefix-deque",
      name: "Prefix sums + monotonic deque",
      tagline: "Keep candidate starts in a deque with increasing prefix sums - drop the front once a window is long enough, the back when dominated.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "prefix = [0] + running sums",
        "best = inf",
        "dq = deque()                  # indices, prefix values increasing",
        "for i, curr in enumerate(prefix):",
        "    while dq and curr - prefix[dq[0]] >= k:",
        "        best = min(best, i - dq[0])",
        "        dq.popleft()",
        "    while dq and curr <= prefix[dq[-1]]:",
        "        dq.pop()",
        "    dq.append(i)",
        "return best if best < inf else -1",
      ],
      code: `from collections import deque

def shortest_subarray(nums, k):
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    best = float("inf")
    dq = deque()
    for i, curr in enumerate(prefix):
        while dq and curr - prefix[dq[0]] >= k:
            best = min(best, i - dq[0])
            dq.popleft()
        while dq and curr <= prefix[dq[-1]]:
            dq.pop()
        dq.append(i)
    return best if best != float("inf") else -1`,
      steps: [
        {
          title: "Prefix sums, ordered deque",
          body:
            "Same prefix array `[0, 2, 1, 3]`. The deque holds starting indices kept in **increasing prefix order** - the front has the smallest prefix and the earliest index.\n\nIf a later start has a smaller prefix, it dominates an earlier one: it gives a bigger sum for every future end, and a shorter length. The earlier start can be dropped forever.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 3],
              indexLabels: ["p0", "p1", "p2", "p3"],
              caption: "prefix[i] = sum of the first i numbers",
            },
            { kind: "hash", label: "dq (front → back)", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "i = 0: append 0",
          body:
            "`curr = prefix[0] = 0`. The deque is empty, so neither while loop runs. Append the index: `dq = [0]`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 3],
              indexLabels: ["p0", "p1", "p2", "p3"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "dq (front → back)", entries: [{ key: "dq[0]", value: "idx 0 · p=0", state: "new" }] },
          ],
        },
        {
          title: "i = 1: front check 2 − 0",
          body:
            "The front check asks whether the subarray from the front start to here already reaches `k`: `curr - prefix[front] = 2 - 0 = 2`, and `2 >= 3` is False - no pop, no best update.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 3],
              indexLabels: ["p0", "p1", "p2", "p3"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2" },
            { kind: "calc", left: "2", op: ">=", right: "3", result: "False" },
            { kind: "hash", label: "dq", entries: [{ key: "dq[0]", value: "idx 0 · p=0" }] },
          ],
        },
        {
          title: "i = 1: back check 2 <= 0",
          body:
            "Now prune the back: if the new prefix is smaller than the last one, that start is dominated - a longer subarray with a smaller sum. Here `2 <= 0` is False, so nothing is popped.\n\nAppend 1: `dq = [0, 1]`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 3],
              indexLabels: ["p0", "p1", "p2", "p3"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: "<=", right: "0", result: "False" },
            {
              kind: "hash",
              label: "dq",
              entries: [
                { key: "dq[0]", value: "idx 0 · p=0" },
                { key: "dq[1]", value: "idx 1 · p=2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: front check 1 − 0",
          body:
            "Front first again: `1 - 0 = 1`, and `1 >= 3` is False. Nothing to pop yet.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 3],
              indexLabels: ["p0", "p1", "p2", "p3"],
              states: { 0: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
            { kind: "calc", left: "1", op: ">=", right: "3", result: "False" },
            {
              kind: "hash",
              label: "dq",
              entries: [
                { key: "dq[0]", value: "idx 0 · p=0" },
                { key: "dq[1]", value: "idx 1 · p=2" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 1 <= 2 → pop 1",
          body:
            "Back check: `curr = 1` against the back prefix 2 → `1 <= 2` is True, so pop index 1. Index 1 is later than 2 but its prefix is larger - anything it could complete, index 2 completes shorter.\n\nNext back is 0: `1 <= 0` is False, so stop. Append 2: `dq = [0, 2]`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 3],
              indexLabels: ["p0", "p1", "p2", "p3"],
              states: { 0: "visited", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "1", op: "<=", right: "2", result: "True", verdictText: "dominated - pop" },
            {
              kind: "hash",
              label: "dq",
              entries: [
                { key: "dq[0]", value: "idx 0 · p=0" },
                { key: "dq[1]", value: "idx 2 · p=1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3: front 3 − 0 = 3",
          body:
            "`curr = 3` and the front is index 0: `3 - 0 = 3`, and `3 >= 3` is True - the window from index 0 reaches `k`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 3],
              indexLabels: ["p0", "p1", "p2", "p3"],
              states: { 0: "visited", 1: "out", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "3", op: "−", right: "0", result: "3" },
            {
              kind: "calc",
              left: "3",
              op: ">=",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "reaches k",
            },
            {
              kind: "hash",
              label: "dq",
              entries: [
                { key: "dq[0]", value: "idx 0 · p=0" },
                { key: "dq[1]", value: "idx 2 · p=1" },
              ],
            },
          ],
        },
        {
          title: "Pop the front → best = 3",
          body:
            "Pop index 0 and record the length `3 - 0 = 3`: `best = min(∞, 3) = 3`.\n\nThe start at 0 is used up - for any later right end it would only produce a longer subarray.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "length", left: "3", op: "−", right: "0", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "min(∞, 3) = 3", state: "found" }] },
            { kind: "hash", label: "dq after pop", entries: [{ key: "dq[0]", value: "idx 2 · p=1" }] },
          ],
        },
        {
          title: "Next front 3 − 1 < 3",
          body:
            "The new front is index 2 (prefix 1): `3 - 1 = 2 >= 3` is False, so popping ends. The back check `3 <= 1` is False too; append 3: `dq = [2, 3]`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", left: "2", op: ">=", right: "3", result: "False" },
            {
              kind: "hash",
              label: "dq",
              entries: [
                { key: "dq[0]", value: "idx 2 · p=1" },
                { key: "dq[1]", value: "idx 3 · p=3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The sweep ends with `best = 3`. Every index enters and leaves the deque at most once, so all the while-loop work together is O(n) - this is the optimal solution.\n\n(With `nums = [1], k = 1` the same code sees `1 - 0 >= 1` at i = 1 and returns 1. Testing the front before pruning the back also keeps cases with `k ≤ 0` correct.)",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 3],
              indexLabels: ["p0", "p1", "p2", "p3"],
              states: { 0: "found", 1: "out", 2: "visited", 3: "visited" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
