import type { Lesson } from "../../lib/types";

export const constrainedSubsequenceSum: Lesson = {
  question: 1425,
  statement:
    "Given an integer array `nums` and an integer `k`, return the maximum sum of a non-empty subsequence of `nums` such that for every two consecutive indices `i < j` in the subsequence, `j - i <= k`.",
  example: {
    input: "nums = [10,2,-10,5,20], k = 2",
    output: "37",
    explanation:
      "The subsequence [10, 2, 5, 20] uses indices 0, 1, 3, 4 - consecutive gaps 1, 2, 1 are all at most k = 2.",
  },
  tags: ["Array", "Dynamic Programming", "Monotonic Queue"],
  approaches: [
    {
      id: "quadratic-dp",
      name: "DP with a window scan",
      tagline: "dp[i] = nums[i] + best dp in the last k indices. Rescan that window for every i.",
      time: "O(n·k)",
      space: "O(n)",
      pseudocode: [
        "dp = [0] * n; best = -inf",
        "for i in range(n):",
        "    window_best = 0            # 0 = start a fresh subsequence at i",
        "    for j in range(max(0, i - k), i):",
        "        window_best = max(window_best, dp[j])",
        "    dp[i] = nums[i] + window_best",
        "    best = max(best, dp[i])",
        "return best",
      ],
      code: `def constrained_subset_sum(nums, k):
    n = len(nums)
    dp = [0] * n
    best = float("-inf")
    for i in range(n):
        window_best = 0
        for j in range(max(0, i - k), i):
            window_best = max(window_best, dp[j])
        dp[i] = nums[i] + window_best
        best = max(best, dp[i])
    return best`,
      steps: [
        {
          title: "dp[i] = best sum ending at i",
          body:
            "`dp[i]` is the best sum of a valid subsequence that **ends exactly at i**. The one rule: the previous chosen index `j` must satisfy `i - k <= j < i` - any gap of at most k is allowed.\n\nSo we take the best `dp[j]` in that window, add `nums[i]`, and remember the overall maximum. Starting a fresh subsequence at i is the same as taking 0 from the window.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 2, -10, 5, 20],
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 1 },
              caption: "at i = 2 the predecessor j must satisfy 2 − k ≤ j < 2",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "dp[i]", value: "best sum ending at i" },
              ],
            },
          ],
        },
        {
          title: "i = 0: no predecessor, dp[0] = 10",
          body:
            "`i = 0` has no predecessor - the window is empty, so `window_best = 0`.\n\n`dp[0] = 10 + 0 = 10`, and `best` starts at 10.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 2, -10, 5, 20],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["10", "?", "?", "?", "?"],
              states: { 0: "found" },
            },
            { kind: "calc", left: "10", op: "+", right: "0", result: "10", verdictText: "best = 10" },
          ],
        },
        {
          title: "i = 1: window [0..0] gives 10",
          body:
            "For `i = 1` the window is just `[0]`: the only candidate is `dp[0] = 10`, so `window_best = max(0, 10) = 10`.\n\n`dp[1] = 2 + 10 = 12` - extend the subsequence ending at 0 with the 2.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 2, -10, 5, 20],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["10", "?", "?", "?", "?"],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "2", op: "+", right: "10", result: "12", verdict: "match", verdictText: "new best 12" },
          ],
        },
        {
          title: "i = 2: −10 + 12 = 2",
          body:
            "The window is `[0..1]`, so `window_best = max(10, 12) = 12`.\n\n`dp[2] = -10 + 12 = 2`. It is a valid sum, but 2 does not beat `best = 12`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 2, -10, 5, 20],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["10", "12", "?", "?", "?"],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "−10", op: "+", right: "12", result: "2", verdictText: "2 < 12 → best unchanged" },
          ],
        },
        {
          title: "i = 3: the window slides to [1..2]",
          body:
            "For `i = 3`, `j` runs from `max(0, 3 - 2) = 1` to 2. Index 0 is now too far away - the gap would be 3 > k.\n\n`window_best = max(12, 2) = 12`, so `dp[3] = 5 + 12 = 17` - a new best.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 2, -10, 5, 20],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              caption: "index 0 has left the k-window",
            },
            {
              kind: "array",
              label: "dp",
              values: ["10", "12", "2", "?", "?"],
              window: { from: 1, to: 2 },
              states: { 0: "out" },
            },
            { kind: "calc", left: "5", op: "+", right: "12", result: "17", verdict: "match", verdictText: "new best 17" },
          ],
        },
        {
          title: "i = 4: 20 + 17 = 37",
          body:
            "Window `[2..3]`: `max(2, 17) = 17`.\n\n`dp[4] = 20 + 17 = 37` - take the best subsequence ending at index 3 and add 20.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 2, -10, 5, 20],
              states: { 0: "muted", 1: "muted", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["10", "12", "2", "17", "?"],
              window: { from: 2, to: 3 },
              states: { 0: "muted", 1: "muted" },
            },
            { kind: "calc", left: "20", op: "+", right: "17", result: "37", verdict: "match", verdictText: "new best 37" },
          ],
        },
        {
          title: "The best over all dp is 37",
          body:
            "The answer is the largest `dp[i]`, not necessarily the last one - but here the last is also the best: 37.\n\nFollowing the chain back: `dp[4] ← dp[3] ← dp[1] ← dp[0]`, i.e. indices 0, 1, 3, 4. Each `i` rescanned up to k entries, so this costs O(n·k).",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 2, -10, 5, 20],
              states: { 0: "found", 1: "found", 2: "muted", 3: "found", 4: "found" },
              caption: "chosen indices 0, 1, 3, 4 · gaps 1, 2, 1 ≤ k",
            },
            { kind: "answer", label: "return", value: "37", sub: "[10, 2, 5, 20]" },
          ],
        },
      ],
    },
    {
      id: "heap",
      name: "Heap of candidates",
      tagline: "Keep every dp in a max-heap and pop expired indices lazily when they reach the top.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "heap = []                        # (-dp[j], j)",
        "best = -inf",
        "for i, num in enumerate(nums):",
        "    while heap and heap[0][1] < i - k:",
        "        heappop(heap)            # expired predecessor",
        "    prev = -heap[0][0] if heap else 0",
        "    cur = num + max(0, prev)",
        "    heappush(heap, (-cur, i))",
        "    best = max(best, cur)",
        "return best",
      ],
      code: `from heapq import heappush, heappop
def constrained_subset_sum(nums, k):
    heap = []
    best = float("-inf")
    for i, num in enumerate(nums):
        while heap and heap[0][1] < i - k:
            heappop(heap)
        prev = -heap[0][0] if heap else 0
        cur = num + max(0, prev)
        heappush(heap, (-cur, i))
        best = max(best, cur)
    return best`,
      steps: [
        {
          title: "A max-heap of predecessor sums",
          body:
            "The heap keeps candidates as `(-dp[j], j)`. The smallest first element - the **top** - is the largest `dp`, so `heap[0]` is all we need to read `prev`.\n\nExpired entries are removed lazily: only when an old index reaches the top do we pop it.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 2, -10, 5, 20],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "heap", value: "[]" },
                { name: "entry", value: "(−dp, index)" },
              ],
            },
          ],
        },
        {
          title: "i = 0: heap empty, cur = 10",
          body:
            "Nothing to consider yet: `prev = 0`. `cur = 10 + 0 = 10`, push `(-10, 0)`, and `best = 10`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 2, -10, 5, 20],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "10", op: "+", right: "0", result: "10" },
            {
              kind: "vars",
              items: [
                { name: "heap top", value: "(−10, 0) → 10" },
                { name: "heap size", value: "1" },
                { name: "best", value: "10", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 2 + 10 = 12",
          body:
            "Top is `(-10, 0)`, so `prev = 10`. `cur = 2 + 10 = 12`; pushing `(-12, 1)` makes it the new top because −12 < −10.\n\n`best = 12`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 2, -10, 5, 20],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: "+", right: "10", result: "12", verdict: "match", verdictText: "new best 12" },
            {
              kind: "vars",
              items: [
                { name: "heap top", value: "(−12, 1) → 12", state: "found" },
                { name: "heap size", value: "2" },
                { name: "best", value: "12", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: −10 + 12 = 2",
          body:
            "Top is still `(-12, 1)` → `prev = 12`, so `cur = -10 + 12 = 2`.\n\nPush `(-2, 2)`. It cannot beat −12, so the top does not change and `best` stays 12.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 2, -10, 5, 20],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "−10", op: "+", right: "12", result: "2", verdictText: "2 < 12 → best unchanged" },
            {
              kind: "vars",
              items: [
                { name: "heap top", value: "(−12, 1) → 12" },
                { name: "heap size", value: "3" },
                { name: "best", value: "12" },
              ],
            },
          ],
        },
        {
          title: "i = 3: is the top still in range?",
          body:
            "The window for `i = 3` starts at `3 - 2 = 1`. The top has index 1, and `1 < 1` is false - so it is kept.\n\nHad the top been index 0, the while loop would pop it first. Other expired entries may still hide below the top: that is the lazy part.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "window start", left: "3", op: "−", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "top index", value: "1" },
                { name: "1 < 1?", value: "no → keep", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 5 + 12 = 17",
          body:
            "`prev = 12`, so `cur = 5 + 12 = 17`. Push `(-17, 3)` - it becomes the top.\n\n`best = 17`. Note `(-10, 0)` is expired now, but it sits below the top, so it is never popped in this run.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 2, -10, 5, 20],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              caption: "index 0 is expired but still buried in the heap",
            },
            { kind: "calc", left: "5", op: "+", right: "12", result: "17", verdict: "match", verdictText: "new best 17" },
            {
              kind: "vars",
              items: [
                { name: "heap top", value: "(−17, 3) → 17", state: "found" },
                { name: "heap size", value: "4" },
                { name: "best", value: "17", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 4: top is fresh, 20 + 17 = 37",
          body:
            "Window start is `4 - 2 = 2`; the top has index 3 ≥ 2, so keep it. `prev = 17`.\n\n`cur = 20 + 17 = 37`, pushed as `(-37, 4)`. `best = 37`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 2, -10, 5, 20],
              states: { 0: "muted", 1: "muted", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "20", op: "+", right: "17", result: "37", verdict: "match", verdictText: "new best 37" },
            {
              kind: "vars",
              items: [
                { name: "heap top", value: "(−37, 4) → 37", state: "found" },
                { name: "heap size", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Return the best seen: 37",
          body:
            "Every index was pushed once and each stale entry is popped at most once, so the heap work is O(n log n) overall.\n\nThe extra log factor buys us an O(1) window maximum - the deque approach will remove it.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 2, -10, 5, 20],
              states: { 0: "found", 1: "found", 2: "muted", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "37", sub: "[10, 2, 5, 20]" },
          ],
        },
      ],
    },
    {
      id: "monotonic-deque",
      name: "Monotonic deque",
      tagline: "Keep candidate indices in a deque with decreasing dp, so the window maximum is always at the front.",
      time: "O(n)",
      space: "O(n) dp + O(k) deque",
      pseudocode: [
        "dp = [0] * n; dq = deque()      # indices, dp decreasing",
        "best = -inf",
        "for i, num in enumerate(nums):",
        "    while dq and dq[0] < i - k:",
        "        dq.popleft()             # left the window",
        "    prev = dp[dq[0]] if dq else 0",
        "    dp[i] = num + max(0, prev)",
        "    while dq and dp[dq[-1]] <= dp[i]:",
        "        dq.pop()                 # dominated forever",
        "    dq.append(i)",
        "    best = max(best, dp[i])",
        "return best",
      ],
      code: `from collections import deque
def constrained_subset_sum(nums, k):
    n = len(nums)
    dp = [0] * n
    dq = deque()
    best = float("-inf")
    for i in range(n):
        while dq and dq[0] < i - k:
            dq.popleft()
        prev = dp[dq[0]] if dq else 0
        dp[i] = nums[i] + max(0, prev)
        while dq and dp[dq[-1]] <= dp[i]:
            dq.pop()
        dq.append(i)
        best = max(best, dp[i])
    return best`,
      steps: [
        {
          title: "A deque with decreasing dp",
          body:
            "The deque stores **indices**, and their dp values strictly decrease from front to back. That invariant makes the front the largest dp in the window - exactly what `prev` needs.\n\nBefore reading the front, drop indices that fell out of the window; after computing `dp[i]`, drop indices that it dominates.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 2, -10, 5, 20],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "deque", entries: [], emptyHint: "front → back" },
            { kind: "vars", items: [{ name: "k", value: "2" }] },
          ],
        },
        {
          title: "i = 0: dp[0] = 10, deque [0]",
          body:
            "Deque empty → `prev = 0`. `dp[0] = 10 + 0 = 10`; nothing to pop, append index 0.\n\n`best = 10`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "10", op: "+", right: "0", result: "10" },
            { kind: "hash", label: "deque", entries: [{ key: "0", value: "dp 10", state: "new" }] },
            { kind: "vars", items: [{ name: "best", value: "10", state: "found" }] },
          ],
        },
        {
          title: "i = 1: 12 dominates 10 → pop 0",
          body:
            "Front gives `prev = 10`, so `dp[1] = 2 + 10 = 12`. Before appending, drop the back while `dp[back] <= dp[1]`: `10 <= 12`, so index 0 is popped - it can never beat 12 again.\n\nDeque is now `[1]`, and `best = 12`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "10", result: "12", verdict: "match", verdictText: "new best 12" },
            { kind: "hash", label: "deque", entries: [{ key: "1", value: "dp 12", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "back", value: "0 · dp 10" },
                { name: "10 ≤ 12?", value: "yes → pop", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 2 does not dominate 12",
          body:
            "Front is index 1 → `prev = 12`; `dp[2] = -10 + 12 = 2`. The back has dp 12, and `12 <= 2` is false, so nothing is popped; append 2.\n\nDeque `[1, 2]` - values 12, 2 decrease front → back.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "−10", op: "+", right: "12", result: "2", verdictText: "2 < 12 → best unchanged" },
            {
              kind: "hash",
              label: "deque",
              entries: [
                { key: "1", value: "dp 12", state: "active" },
                { key: "2", value: "dp 2", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "back", value: "1 · dp 12" },
                { name: "12 ≤ 2?", value: "no → keep" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 17 dominates 2 and 12 → pop both",
          body:
            "Front 1 is still inside the window (`1 >= 3 - 2`), so `prev = 12` and `dp[3] = 5 + 12 = 17`. Now 17 dominates the back twice: pop 2 (`2 <= 17`), then 1 (`12 <= 17`).\n\nDeque `[3]`, and `best = 17`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "5", op: "+", right: "12", result: "17", verdict: "match", verdictText: "new best 17" },
            { kind: "hash", label: "deque", entries: [{ key: "3", value: "dp 17", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "2, then 1" },
                { name: "front check", value: "1 ≥ 3 − 2 → fresh" },
              ],
            },
          ],
        },
        {
          title: "i = 4: 20 + 17 = 37",
          body:
            "Front is 3 and fresh (`3 >= 4 - 2`), so `prev = 17` and `dp[4] = 20 + 17 = 37`. Pop 3 - dominated - and append 4.\n\n`best = 37`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "20", op: "+", right: "17", result: "37", verdict: "match", verdictText: "new best 37" },
            { kind: "hash", label: "deque", entries: [{ key: "4", value: "dp 37", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "front check", value: "3 ≥ 4 − 2 → fresh" },
                { name: "popped", value: "3" },
              ],
            },
          ],
        },
        {
          title: "O(n) - return 37",
          body:
            "The answer is the largest dp: 37, from `[10, 2, 5, 20]`.\n\nEvery index enters and leaves the deque at most once, so the scan is O(n) time; the deque holds at most k + 1 indices.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [10, 12, 2, 17, 37],
              states: { 0: "found", 1: "found", 2: "muted", 3: "found", 4: "found" },
              caption: "dp[i] = best valid sum ending exactly at i",
            },
            { kind: "answer", label: "return", value: "37", sub: "[10, 2, 5, 20] · O(n) time" },
          ],
        },
      ],
    },
  ],
};
