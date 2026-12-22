import type { Lesson } from "../../lib/types";

export const jumpGameVI: Lesson = {
  question: 1696,
  statement:
    "You are given a 0-indexed integer array `nums` and an integer `k`. You start at index 0, and each move jumps forward by at most `k` indices. Return the maximum score you can collect by reaching the last index - the score is the sum of every `nums[i]` you land on, including the start and the end.",
  example: {
    input: "nums = [1, -1, -2, 4, -7, 3], k = 2",
    output: "7",
    explanation: "Jump 0 → 1 → 3 → 5: 1 + (-1) + 4 + 3 = 7.",
  },
  tags: ["Array", "Dynamic Programming", "Queue", "Monotonic Queue", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "scan-back-dp",
      name: "Scan back DP",
      tagline: "dp[i] = best score ending on i. Try every index at most k behind.",
      time: "O(n·k)",
      space: "O(n)",
      pseudocode: [
        "dp[0] = nums[0]",
        "for i from 1 to n - 1:",
        "    best = max(dp[max(0, i - k) .. i - 1])",
        "    dp[i] = best + nums[i]",
        "return dp[n - 1]",
      ],
      code: `def max_result(nums, k):
    n = len(nums)
    dp = [0] * n
    dp[0] = nums[0]
    for i in range(1, n):
        best = max(dp[max(0, i - k):i])
        dp[i] = best + nums[i]
    return dp[-1]`,
      steps: [
        {
          title: "Anchor: dp[0] = 1",
          body:
            "A path ending on index 0 is just the start, so `dp[0] = nums[0] = 1`. From now on `dp[i]` means *the best score of any path that ends on i*.\n\nEvery other cell is still unknown - the loop fills them left to right.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "·", "·", "·", "·", "·"],
              states: { 0: "found" },
              caption: "dp[i] = best score of a path ending on i",
            },
          ],
        },
        {
          title: "i = 1 · window holds only dp[0]",
          body:
            "From index 1 we could have jumped from any index in `[max(0, 1−2), 0] = [0, 0]` - just 0. The best score in that window is `dp[0] = 1`.\n\nThat single number `best` summarizes the whole past: no need to remember which path produced it.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "·", "·", "·", "·", "·"],
              states: { 0: "compare" },
            },
            { kind: "vars", items: [{ name: "best", value: "max(dp[0]) = 1" }] },
          ],
        },
        {
          title: "dp[1] = 1 + (−1) = 0",
          body:
            "Add the landing value: `dp[1] = best + nums[1] = 1 + (−1) = 0`. The best path to 1 is `0 → 1`.\n\n0 is less than the 1 we already had at index 0 - the negative landing gave back the whole lead.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "0", "·", "·", "·", "·"],
              states: { 0: "visited", 1: "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "−1", result: "0" },
          ],
        },
        {
          title: "i = 2 · best is still 1",
          body:
            "The window `[0, 1]` now holds `dp[0] = 1` and `dp[1] = 0` - the max is 1. So `dp[2] = 1 + (−2) = −1`.\n\nThe jump `0 → 2` is legal (distance 2 = k) and beats `0 → 1 → 2`, which would give −2.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "0", "-1", "·", "·", "·"],
              states: { 0: "compare", 1: "compare", 2: "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "−2", result: "−1" },
          ],
        },
        {
          title: "i = 3 · window [1, 2] peaks at 0",
          body:
            "Index 0 has fallen out of range - jumps longer than k are illegal - so only `dp[1] = 0` and `dp[2] = −1` compete: `max(0, −1) = 0`.\n\n`dp[3] = 0 + 4 = 4`, the new global best.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 1, to: 3 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "0", "-1", "4", "·", "·"],
              states: { 0: "out", 1: "compare", 2: "compare", 3: "found" },
            },
            { kind: "calc", left: "0", op: "+", right: "4", result: "4" },
          ],
        },
        {
          title: "i = 4 · window [2, 3] peaks at 4",
          body:
            "`max(−1, 4) = 4`, so `dp[4] = 4 + (−7) = −3`. Even though −7 is the worst value so far, jumping from 3 keeps the total at −3 - still the best way to land on 4.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "muted", 1: "muted", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 2, to: 4 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "0", "-1", "4", "-3", "·"],
              states: { 1: "out", 2: "compare", 3: "compare", 4: "found" },
            },
            { kind: "calc", left: "4", op: "+", right: "−7", result: "−3" },
          ],
        },
        {
          title: "i = 5 · window [3, 4] peaks at 4",
          body:
            "`max(4, −3) = 4`, so `dp[5] = 4 + 3 = 7`. Index 5 is the last index, so this is the answer.\n\nThe winning path is the one summarized by `dp[3]`: `0 → 1 → 3`, then the final jump `3 → 5`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
              window: { from: 3, to: 5 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "0", "-1", "4", "-3", "7"],
              states: { 2: "out", 3: "compare", 4: "compare", 5: "found" },
            },
            { kind: "calc", left: "4", op: "+", right: "3", result: "7", verdict: "match", verdictText: "last index → final answer" },
          ],
        },
        {
          title: "Return dp[n − 1]",
          body:
            "Every cell was filled once, each time scanning at most k previous cells: O(n·k) time. Return `dp[5] = 7`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["1", "0", "-1", "4", "-3", "7"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
            },
            { kind: "answer", label: "return", value: "7", sub: "path 0 → 1 → 3 → 5 · O(n·k) time" },
          ],
        },
      ],
    },
    {
      id: "max-heap",
      name: "Max-heap",
      tagline: "Keep the reachable dp values in a heap; the top is the best previous jump. Drop stale indices lazily.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "dp[0] = nums[0]",
        "heap = [(-dp[0], 0)]          # max-heap via negation",
        "for i from 1 to n - 1:",
        "    while heap top index < i - k:",
        "        heap.pop()            # too far behind to jump from",
        "    dp[i] = nums[i] - heap[0][0]",
        "    heap.push((-dp[i], i))",
        "return dp[n - 1]",
      ],
      code: `import heapq

def max_result(nums, k):
    dp = [nums[0]]
    heap = [(-nums[0], 0)]
    for i in range(1, len(nums)):
        while heap[0][1] < i - k:
            heapq.heappop(heap)
        dp.append(nums[i] - heap[0][0])
        heapq.heappush(heap, (-dp[i], i))
    return dp[-1]`,
      steps: [
        {
          title: "Seed the heap with dp[0]",
          body:
            "A heap pops its smallest entry in O(log n), so store the **negative** score to fake a max-heap: the pair is `(−dp, index)`.\n\nWith `(−1, 0)` on top, the best score reachable so far is `−(−1) = 1`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "·", "·", "·", "·", "·"],
              states: { 0: "found" },
            },
            {
              kind: "hash",
              label: "max-heap (top row first)",
              entries: [{ key: "i = 0", value: "−dp = −1", state: "active" }],
            },
          ],
        },
        {
          title: "i = 1 · top is still in range",
          body:
            "`i − k = −1`, so no entry is stale. The top `(−1, 0)` gives max dp `1`, so `dp[1] = −1 + 1 = 0`.\n\nThen push `(0, 1)` - the heap now holds both candidates for future windows.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "0", "·", "·", "·", "·"],
              states: { 0: "visited", 1: "found" },
            },
            {
              kind: "hash",
              label: "max-heap (top row first)",
              entries: [
                { key: "i = 0", value: "−dp = −1", state: "active" },
                { key: "i = 1", value: "−dp = 0", state: "new" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "−1", result: "0" },
          ],
        },
        {
          title: "i = 2 · top is still index 0",
          body:
            "`i − k = 0`, and index 0 is not `< 0`, so nothing is evicted. Max dp is still 1: `dp[2] = −2 + 1 = −1`.\n\nPush `(1, 2)`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "0", "-1", "·", "·", "·"],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
            {
              kind: "hash",
              label: "max-heap (top row first)",
              entries: [
                { key: "i = 0", value: "−dp = −1", state: "active" },
                { key: "i = 1", value: "−dp = 0" },
                { key: "i = 2", value: "−dp = 1", state: "new" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "−2", result: "−1" },
          ],
        },
        {
          title: "i = 3 · evict index 0",
          body:
            "`i − k = 1`. The top index 0 is now **less than 1** - it can no longer be jumped from, so pop it.\n\nThe next top is index 1 with `−dp = 0`, i.e. max dp 0. Stale entries deeper in the heap wait until they surface - lazy deletion.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 1, to: 3 },
            },
            {
              kind: "hash",
              label: "max-heap (top row first)",
              entries: [
                { key: "i = 1", value: "−dp = 0", state: "active" },
                { key: "i = 2", value: "−dp = 1" },
              ],
            },
            { kind: "calc", left: "0", op: "<", right: "1", result: "True", verdict: "match", verdictText: "index 0 is out of range → pop" },
          ],
        },
        {
          title: "i = 3 · dp[3] = 4 + 0 = 4",
          body:
            "The valid window `[1, 3]` peaks at `dp[1] = 0`, so `dp[3] = 4 + 0 = 4`.\n\nPush `(−4, 3)`: it becomes the new heap top.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 1, to: 3 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "0", "-1", "4", "·", "·"],
              states: { 1: "visited", 2: "visited", 3: "found" },
            },
            {
              kind: "hash",
              label: "max-heap (top row first)",
              entries: [
                { key: "i = 3", value: "−dp = −4", state: "active" },
                { key: "i = 1", value: "−dp = 0" },
                { key: "i = 2", value: "−dp = 1" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "4", result: "4" },
          ],
        },
        {
          title: "i = 4 · dp[4] = 4 + (−7) = −3",
          body:
            "`i − k = 2`; top index 3 is still valid. Max dp is 4, so `dp[4] = −7 + 4 = −3`.\n\nPush `(3, 4)`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "muted", 1: "muted", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 2, to: 4 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "0", "-1", "4", "-3", "·"],
              states: { 3: "visited", 4: "found" },
            },
            {
              kind: "hash",
              label: "max-heap (top row first)",
              entries: [
                { key: "i = 3", value: "−dp = −4", state: "active" },
                { key: "i = 1", value: "−dp = 0" },
                { key: "i = 2", value: "−dp = 1" },
                { key: "i = 4", value: "−dp = 3", state: "new" },
              ],
            },
            { kind: "calc", left: "4", op: "+", right: "−7", result: "−3" },
          ],
        },
        {
          title: "i = 5 · dp[5] = 4 + 3 = 7",
          body:
            "`i − k = 3`, and index 3 is not `< 3`, so it stays. Max dp is 4: `dp[5] = 3 + 4 = 7`.\n\nEvery index is pushed once and popped at most once, so the heap work is O(n log n).",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
              window: { from: 3, to: 5 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "0", "-1", "4", "-3", "7"],
              states: { 3: "visited", 4: "visited", 5: "found" },
            },
            {
              kind: "hash",
              label: "max-heap (top row first)",
              entries: [
                { key: "i = 3", value: "−dp = −4", state: "active" },
                { key: "i = 2", value: "−dp = 1" },
                { key: "i = 4", value: "−dp = 3" },
              ],
            },
            { kind: "calc", left: "4", op: "+", right: "3", result: "7", verdict: "match", verdictText: "last index → final answer" },
          ],
        },
        {
          title: "Return dp[n − 1]",
          body:
            "The heap tracked the best usable score at every step. Return `dp[5] = 7`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["1", "0", "-1", "4", "-3", "7"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
            },
            { kind: "answer", label: "return", value: "7", sub: "O(n log n) time · O(n) heap" },
          ],
        },
      ],
    },
    {
      id: "monotonic-deque",
      name: "Monotonic deque",
      tagline: "A deque of indices whose dp values decrease - the front is always the window maximum, in O(1).",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "dq = deque()                 # indices, dp values decreasing",
        "for i, num in enumerate(nums):",
        "    if dq and dq[0] < i - k:",
        "        dq.popleft()          # front is out of jump range",
        "    best = dp[dq[0]] if dq else 0",
        "    dp[i] = num + best",
        "    while dq and dp[dq[-1]] <= dp[i]:",
        "        dq.pop()              # back can never win again",
        "    dq.append(i)",
        "return dp[-1]",
      ],
      code: `from collections import deque

def max_result(nums, k):
    dp = [0] * len(nums)
    dq = deque()
    for i, num in enumerate(nums):
        if dq and dq[0] < i - k:
            dq.popleft()
        best = dp[dq[0]] if dq else 0
        dp[i] = num + best
        while dq and dp[dq[-1]] <= dp[i]:
            dq.pop()
        dq.append(i)
    return dp[-1]`,
      steps: [
        {
          title: "i = 0 · first score: dp[0] = 1",
          body:
            "The deque stores **indices**, kept in decreasing order of their `dp` values. The front is therefore always the maximum of the current window.\n\nNo deque yet, so `best = 0` and `dp[0] = 1 + 0 = 1`. Push index 0.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "·", "·", "·", "·", "·"],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "deque",
              values: [0],
              indexLabels: [1],
              pointers: [{ name: "front", index: 0 }, { name: "back", index: 0, tone: "mint" }],
              caption: "cell = index · small label = dp[index]",
            },
          ],
        },
        {
          title: "i = 1 · front gives the best: 1",
          body:
            "Index 0 is still within `k = 2` of index 1, so it stays. `best = dp[0] = 1` and `dp[1] = −1 + 1 = 0`.\n\nThe back has `dp[0] = 1 > 0`, so the decreasing order survives - push 1.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "0", "·", "·", "·", "·"],
              states: { 0: "visited", 1: "found" },
            },
            {
              kind: "array",
              label: "deque",
              values: [0, 1],
              indexLabels: [1, 0],
              pointers: [{ name: "front", index: 0 }, { name: "back", index: 1, tone: "mint" }],
              caption: "cell = index · small label = dp[index]",
            },
            { kind: "calc", left: "1", op: "+", right: "−1", result: "0" },
          ],
        },
        {
          title: "i = 2 · dp[2] = 1 + (−2) = −1",
          body:
            "Front 0 is still valid. `best = dp[0] = 1`, so `dp[2] = −2 + 1 = −1`.\n\nThe deque becomes `[0, 1, 2]` with dp values `1, 0, −1` - still decreasing.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "0", "-1", "·", "·", "·"],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
            {
              kind: "array",
              label: "deque",
              values: [0, 1, 2],
              indexLabels: [1, 0, -1],
              pointers: [{ name: "front", index: 0 }, { name: "back", index: 2, tone: "mint" }],
              caption: "cell = index · small label = dp[index]",
            },
            { kind: "calc", left: "1", op: "+", right: "−2", result: "−1" },
          ],
        },
        {
          title: "i = 3 · pop index 0 from the front",
          body:
            "`i − k = 1`, and the front index 0 is `< 1` - the jump `0 → 3` is too long, so index 0 leaves forever.\n\nThe deque is now `[1, 2]`; the front is index 1 with `dp[1] = 0`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 1, to: 3 },
            },
            {
              kind: "array",
              label: "deque",
              values: [1, 2],
              indexLabels: [0, -1],
              pointers: [{ name: "front", index: 0 }, { name: "back", index: 1, tone: "mint" }],
              caption: "cell = index · small label = dp[index]",
            },
            { kind: "calc", left: "0", op: "<", right: "1", result: "True", verdict: "match", verdictText: "front index expired → popleft" },
          ],
        },
        {
          title: "i = 3 · dp[3] = 0 + 4 = 4",
          body:
            "The new front is index 1, so `best = dp[1] = 0` and `dp[3] = 4 + 0 = 4`.\n\nThis 4 is larger than every dp value still in the deque - the next step cleans it up.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 1, to: 3 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "0", "-1", "4", "·", "·"],
              states: { 1: "visited", 2: "visited", 3: "found" },
            },
            {
              kind: "array",
              label: "deque",
              values: [1, 2],
              indexLabels: [0, -1],
              pointers: [{ name: "front", index: 0 }, { name: "back", index: 1, tone: "mint" }],
              caption: "cell = index · small label = dp[index]",
            },
            { kind: "calc", left: "0", op: "+", right: "4", result: "4" },
          ],
        },
        {
          title: "i = 3 · new max pops 2 and 1",
          body:
            "`dp[2] = −1 ≤ 4` → pop. `dp[1] = 0 ≤ 4` → pop. Neither can ever be the window maximum again while 4 is around, and 4 stays longer.\n\nPush 3: the deque is just `[3]`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["1", "0", "-1", "4", "·", "·"],
              states: { 1: "out", 2: "out", 3: "found" },
            },
            {
              kind: "array",
              label: "deque",
              values: [3],
              indexLabels: [4],
              pointers: [{ name: "front", index: 0 }, { name: "back", index: 0, tone: "mint" }],
              caption: "cell = index · small label = dp[index]",
            },
            { kind: "calc", left: "0", op: "≤", right: "4", result: "True", verdict: "match", verdictText: "back is dominated → pop" },
          ],
        },
        {
          title: "i = 4 · dp[4] = 4 + (−7) = −3",
          body:
            "Front 3 is valid (`3 ≥ 2`). `best = dp[3] = 4`, so `dp[4] = −7 + 4 = −3`.\n\n`dp[3] = 4 > −3`, so nothing is popped; push 4 → deque `[3, 4]`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 2, to: 4 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "0", "-1", "4", "-3", "·"],
              states: { 3: "visited", 4: "found" },
            },
            {
              kind: "array",
              label: "deque",
              values: [3, 4],
              indexLabels: [4, -3],
              pointers: [{ name: "front", index: 0 }, { name: "back", index: 1, tone: "mint" }],
              caption: "cell = index · small label = dp[index]",
            },
            { kind: "calc", left: "4", op: "+", right: "−7", result: "−3" },
          ],
        },
        {
          title: "i = 5 · dp[5] = 4 + 3 = 7",
          body:
            "Front 3 is still valid (`3 ≥ 3`). `best = dp[3] = 4`, so `dp[5] = 3 + 4 = 7`.\n\nThis is the last index, so 7 is the final score.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, -2, 4, -7, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
              window: { from: 3, to: 5 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "0", "-1", "4", "-3", "7"],
              states: { 3: "visited", 4: "visited", 5: "found" },
            },
            {
              kind: "array",
              label: "deque",
              values: [3, 4],
              indexLabels: [4, -3],
              pointers: [{ name: "front", index: 0 }, { name: "back", index: 1, tone: "mint" }],
              caption: "cell = index · small label = dp[index]",
            },
            { kind: "calc", left: "4", op: "+", right: "3", result: "7", verdict: "match", verdictText: "last index → final answer" },
          ],
        },
        {
          title: "i = 5 · 7 dominates the whole deque",
          body:
            "`dp[4] = −3 ≤ 7` → pop, `dp[3] = 4 ≤ 7` → pop, then push 5. The deque is `[5]`.\n\nEvery index enters once and leaves once: the total deque work is O(n).",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "deque",
              values: [5],
              indexLabels: [7],
              pointers: [{ name: "front", index: 0 }, { name: "back", index: 0, tone: "mint" }],
              caption: "cell = index · small label = dp[index]",
            },
            { kind: "calc", left: "4", op: "≤", right: "7", result: "True", verdict: "match", verdictText: "all dominated → popped" },
          ],
        },
        {
          title: "Return dp[n − 1]",
          body:
            "The deque gave the window maximum in O(1) at every step, so the whole scan is O(n). Return `dp[5] = 7`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["1", "0", "-1", "4", "-3", "7"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
            },
            { kind: "answer", label: "return", value: "7", sub: "O(n) time · O(k) deque" },
          ],
        },
      ],
    },
  ],
};
