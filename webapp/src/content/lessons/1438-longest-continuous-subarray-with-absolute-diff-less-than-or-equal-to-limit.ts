import type { Lesson } from "../../lib/types";

export const longestContinuousSubarrayWithAbsoluteDiffLessThanOrEqualToLimit: Lesson = {
  question: 1438,
  statement:
    "Given an integer array `nums` and an integer `limit`, return the length of the longest non-empty subarray in which the absolute difference between any two elements is at most `limit`.",
  example: {
    input: "nums = [8, 2, 4, 7], limit = 4",
    output: "2",
    explanation:
      "[2, 4] and [4, 7] are the longest valid subarrays - in each one max − min ≤ 4, so every pair differs by at most 4.",
  },
  tags: ["Array", "Sliding Window", "Monotonic Queue", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "expand-every-start",
      name: "Brute force",
      tagline: "For every left end, grow right and track the window minimum and maximum.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for left in range(n):",
        "    lo = hi = nums[left]",
        "    for right in range(left, n):",
        "        lo = min(lo, nums[right])",
        "        hi = max(hi, nums[right])",
        "        if hi - lo <= limit:",
        "            best = max(best, right - left + 1)",
        "        else:",
        "            break",
        "return best",
      ],
      code: `def longest_subarray(nums, limit):
    best = 0
    for left in range(len(nums)):
        lo = hi = nums[left]
        for right in range(left, len(nums)):
            lo = min(lo, nums[right])
            hi = max(hi, nums[right])
            if hi - lo <= limit:
                best = max(best, right - left + 1)
            else:
                break
    return best`,
      steps: [
        {
          title: "left = 0: seed the window",
          body:
            "A window is valid when its largest and smallest values differ by at most `limit` - that is exactly the biggest absolute difference inside it.\n\nPin `left = 0`: the window is just `[8]`, so `lo = hi = 8`. `right` will sweep right from `left`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "active" },
              pointers: [{ name: "left", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              label: "window stats",
              items: [
                { name: "lo", value: "8" },
                { name: "hi", value: "8" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 0: 8 − 8 = 0 ≤ 4",
          body:
            "Include `nums[0]` - already the only element. The extremes stay 8 and 8, so the spread is `8 - 8 = 0`.\n\n`0 <= limit` → the window is valid and `best` becomes 1.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why max − min is enough",
            text: "For any pair a ≤ b in the window, |a − b| ≤ max − min. Checking the two extremes checks every pair at once.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "active" },
              pointers: [{ name: "left", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "8", op: "−", right: "8", result: "0", verdict: "match", verdictText: "0 ≤ limit 4" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "right = 1: extend with 2",
          body:
            "The window grows to `[8, 2]`. Update the extremes: `lo = min(8, 2) = 2`, while `hi` stays 8.\n\nThe smallest value is now 2 and the largest is still 8.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2", state: "new" },
                { name: "hi", value: "8" },
              ],
            },
          ],
        },
        {
          title: "8 − 2 = 6 > 4 → stop",
          body:
            "Compare the extremes: `8 - 2 = 6`, more than `limit = 4`. The window `[8, 2]` is invalid.\n\nAdding elements can only push `lo` down or `hi` up, so every longer window starting at 0 is invalid too - `break` immediately.",
          pseudoLine: 10,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "Why break is safe",
            text: "Extending a window never narrows its extremes, so max − min can only stay or grow. Once it is over the limit it can never come back.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "compare", 1: "compare" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "8", op: "−", right: "2", result: "6", verdict: "too-big", verdictText: "6 > limit 4" },
          ],
        },
        {
          title: "left = 1: restart from 2",
          body:
            "Move `left` one to the right. The window restarts as `[2]`: `lo = hi = 2`, and `right` sweeps again from `left`.\n\n`best` stays 1 - nothing longer has been found yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "left", index: 1 }],
              window: { from: 1, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2" },
                { name: "hi", value: "2" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "right = 2: 4 − 2 = 2 ≤ 4",
          body:
            "Extend to `[2, 4]`: `hi` becomes 4, `lo` stays 2, and the spread is 2 - within the limit.\n\nThis window has length 2, so `best` updates to 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "muted", 1: "active", 2: "compare" },
              pointers: [{ name: "left", index: 1 }, { name: "right", index: 2, tone: "mint" }],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2", verdict: "match", verdictText: "2 ≤ limit 4" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "right = 3: 7 − 2 = 5 > 4",
          body:
            "Extend to `[2, 4, 7]`: the extremes are 2 and 7, spread 5 - too big.\n\n`break` again: no longer window starting at 1 can be valid.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "muted", 1: "compare", 2: "compare", 3: "compare" },
              pointers: [{ name: "left", index: 1 }, { name: "right", index: 3, tone: "mint" }],
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "7", op: "−", right: "2", result: "5", verdict: "too-big", verdictText: "5 > limit 4" },
          ],
        },
        {
          title: "left = 2: [4], then [4, 7]",
          body:
            "Fresh window at `left = 2`: `[4]` is valid. Extending with 7 gives `[4, 7]`, spread `7 - 4 = 3` - valid, length 2, but it only ties `best = 2`.\n\nFinally `left = 3` leaves `[7]`, length 1. Every start has been tried.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "compare" },
              pointers: [{ name: "left", index: 2 }, { name: "right", index: 3, tone: "mint" }],
              window: { from: 2, to: 3 },
            },
            { kind: "calc", left: "7", op: "−", right: "4", result: "3", verdict: "match", verdictText: "3 ≤ limit 4" },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "The longest valid windows have length 2 - for example `[2, 4]` or `[4, 7]`.\n\nBrute force works, but each of the `n` starts can scan up to `n` elements: O(n²). The next approach keeps a single window and never restarts.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "muted", 1: "found", 2: "found", 3: "muted" },
              caption: "one of the longest valid windows",
            },
            { kind: "answer", label: "return", value: "2", sub: "longest valid window length" },
          ],
        },
      ],
    },
    {
      id: "heaps-lazy",
      name: "Sliding window + heaps",
      tagline: "One window that only moves forward, with a max-heap and min-heap for the extremes.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "left, best = 0, 0",
        "max_heap, min_heap = [], []        # (-value, index) / (value, index)",
        "for right, num in enumerate(nums):",
        "    heappush(max_heap, (-num, right))",
        "    heappush(min_heap, (num, right))",
        "    while -max_heap[0][0] - min_heap[0][0] > limit:",
        "        left += 1",
        "        drop max_heap tops with index < left",
        "        drop min_heap tops with index < left",
        "    best = max(best, right - left + 1)",
        "return best",
      ],
      code: `import heapq

def longest_subarray(nums, limit):
    left, best = 0, 0
    max_heap, min_heap = [], []
    for right, num in enumerate(nums):
        heapq.heappush(max_heap, (-num, right))
        heapq.heappush(min_heap, (num, right))
        while -max_heap[0][0] - min_heap[0][0] > limit:
            left += 1
            while max_heap[0][1] < left:
                heapq.heappop(max_heap)
            while min_heap[0][1] < left:
                heapq.heappop(min_heap)
        best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "right = 0: push 8 into both heaps",
          body:
            "Both heaps store `(value, index)` pairs; the max-heap stores `-value` so Python's min-heap behaves as a max-heap. The index is kept so entries that leave the window can be discarded later.\n\nAfter pushing 8 the largest value is 8 and the smallest is 8.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "max top", value: "8 (i=0)" },
                { name: "min top", value: "8 (i=0)" },
                { name: "left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "spread 0 ≤ 4 → best = 1",
          body:
            "Compute the window spread from the two heap tops: `8 - 8 = 0`. It is within the limit, so the window `[8]` is valid and `best` becomes 1.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "8", op: "−", right: "8", result: "0", verdict: "match", verdictText: "0 ≤ limit 4" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "right = 1: push 2",
          body:
            "The window becomes `[8, 2]`. The max-heap top is still 8 and the min-heap top is 2.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "active", 1: "compare" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "max top", value: "8 (i=0)" },
                { name: "min top", value: "2 (i=1)" },
                { name: "left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "8 − 2 = 6 > 4",
          body:
            "The spread is `8 - 2 = 6`, over the limit - the window is invalid and must shrink from the left.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "compare", 1: "compare" },
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "8", op: "−", right: "2", result: "6", verdict: "too-big", verdictText: "6 > limit 4" },
          ],
        },
        {
          title: "left = 1: drop stale 8",
          body:
            "Move `left` to 1. The 8 at index 0 is outside the window now, so the lazy cleanup pops it from the max-heap.\n\nBoth tops are 2 - spread 0, valid again. `best` stays 1.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "out", 1: "active" },
              window: { from: 1, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "max top", value: "2 (i=1)", state: "new" },
                { name: "min top", value: "2 (i=1)" },
                { name: "left", value: "1" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "right = 2: push 4 → spread 2",
          body:
            "Push 4: the tops are 4 and 2, so the spread is `4 - 2 = 2`, within the limit. The window `[2, 4]` has length 2 and `best` becomes 2.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "out", 1: "active", 2: "compare" },
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2", verdict: "match", verdictText: "2 ≤ limit 4" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "right = 3: 7 − 2 = 5 > 4",
          body:
            "Push 7: the tops are 7 and 2, spread 5 - too big again. Shrink.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "out", 1: "compare", 2: "compare", 3: "compare" },
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "7", op: "−", right: "2", result: "5", verdict: "too-big", verdictText: "5 > limit 4" },
          ],
        },
        {
          title: "left = 2: drop stale 2",
          body:
            "`left` moves to 2 and the 2 at index 1 leaves the window, so it is popped from the min-heap. New tops: 7 and 4, spread `7 - 4 = 3` - valid, but length 2 does not beat `best = 2`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "out", 1: "out", 2: "active", 3: "compare" },
              window: { from: 2, to: 3 },
            },
            { kind: "calc", left: "7", op: "−", right: "4", result: "3", verdict: "match", verdictText: "3 ≤ limit 4" },
            {
              kind: "vars",
              items: [
                { name: "max top", value: "7 (i=3)" },
                { name: "min top", value: "4 (i=2)", state: "new" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "Each index is pushed twice and popped at most twice, and every heap operation is O(log n): O(n log n) overall.\n\nThe answer is 2.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "muted", 1: "found", 2: "found", 3: "muted" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "monotonic-deques",
      name: "Monotonic deques",
      tagline: "Two deques keep the window maximum and minimum at their fronts in O(1).",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "max_dq, min_dq = deque(), deque()",
        "left, best = 0, 0",
        "for right, num in enumerate(nums):",
        "    while max_dq and nums[max_dq[-1]] <= num:",
        "        max_dq.pop()",
        "    max_dq.append(right)",
        "    while min_dq and nums[min_dq[-1]] >= num:",
        "        min_dq.pop()",
        "    min_dq.append(right)",
        "    while nums[max_dq[0]] - nums[min_dq[0]] > limit:",
        "        if max_dq[0] == left:",
        "            max_dq.popleft()",
        "        if min_dq[0] == left:",
        "            min_dq.popleft()",
        "        left += 1",
        "    best = max(best, right - left + 1)",
        "return best",
      ],
      code: `from collections import deque

def longest_subarray(nums, limit):
    max_dq, min_dq = deque(), deque()
    left, best = 0, 0
    for right, num in enumerate(nums):
        while max_dq and nums[max_dq[-1]] <= num:
            max_dq.pop()
        max_dq.append(right)
        while min_dq and nums[min_dq[-1]] >= num:
            min_dq.pop()
        min_dq.append(right)
        while nums[max_dq[0]] - nums[min_dq[0]] > limit:
            if max_dq[0] == left:
                max_dq.popleft()
            if min_dq[0] == left:
                min_dq.popleft()
            left += 1
        best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "right = 0: 8 enters both deques",
          body:
            "`max_dq` keeps indexes with decreasing values from front to back - its front is the window maximum. `min_dq` mirrors it: increasing values, front is the window minimum.\n\nNothing to pop yet, so both deques hold index 0 (value 8).",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "max_dq", value: "[8] · i 0" },
                { name: "min_dq", value: "[8] · i 0" },
                { name: "left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "spread 0 ≤ 4 → best = 1",
          body:
            "`8 - 8 = 0` is within the limit, so `best` becomes 1.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "8", op: "−", right: "8", result: "0", verdict: "match", verdictText: "0 ≤ limit 4" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "right = 1: 2 pops the min",
          body:
            "Max deque: back value 8 > 2, so 8 stays, then 2 is appended - `max_dq = [8, 2]`. Min deque: back value 8 ≥ 2, so 8 is useless (2 is smaller and newer) - pop it, then append 2 - `min_dq = [2]`.\n\nFronts: max 8, min 2.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "active", 1: "compare" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "max_dq", value: "[8, 2] · i 0,1" },
                { name: "min_dq", value: "[2] · i 1", state: "new" },
                { name: "left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "8 − 2 = 6 > 4",
          body:
            "The spread of the window is `8 - 2 = 6`, over the limit - shrink from the left.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "compare", 1: "compare" },
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "8", op: "−", right: "2", result: "6", verdict: "too-big", verdictText: "6 > limit 4" },
          ],
        },
        {
          title: "left = 1: evict 8 from max_dq",
          body:
            "The front of `max_dq` is index 0, exactly `left` - so `popleft()` removes it. The front of `min_dq` is index 1, so it stays.\n\n`left` becomes 1. Now both fronts are 2: spread 0.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "out", 1: "active" },
              window: { from: 1, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "max_dq", value: "[2] · i 1", state: "new" },
                { name: "min_dq", value: "[2] · i 1" },
                { name: "left", value: "1" },
              ],
            },
          ],
        },
        {
          title: "right = 2: spread 2 → best = 2",
          body:
            "Max deque: back 2 ≤ 4 → pop, append 4 → `[4]`. Min deque: back 2 < 4 → keep, append 4 → `[2, 4]`.\n\nFronts are 4 and 2: `4 - 2 = 2 <= 4`, and the window `[2, 4]` sets `best = 2`.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "out", 1: "active", 2: "compare" },
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2", verdict: "match", verdictText: "2 ≤ limit 4" },
            {
              kind: "vars",
              items: [
                { name: "max_dq", value: "[4] · i 2" },
                { name: "min_dq", value: "[2, 4] · i 1,2" },
                { name: "best", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "right = 3: 7 − 2 = 5 > 4",
          body:
            "Max deque pops 4 and holds `[7]`; min deque keeps everything: `[2, 4, 7]`. Spread `7 - 2 = 5` - too big.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "out", 1: "compare", 2: "compare", 3: "compare" },
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "7", op: "−", right: "2", result: "5", verdict: "too-big", verdictText: "5 > limit 4" },
            {
              kind: "vars",
              items: [
                { name: "max_dq", value: "[7] · i 3" },
                { name: "min_dq", value: "[2, 4, 7] · i 1,2,3" },
              ],
            },
          ],
        },
        {
          title: "left = 2: evict 2 from min_dq",
          body:
            "`left` moves from 1 to 2. `min_dq`'s front was index 1 = the old left, so it is popped; the new front is 4. `max_dq`'s front is index 3 and stays.\n\nSpread `7 - 4 = 3 <= 4` - the window `[4, 7]` is valid, but length 2 does not beat `best = 2`.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "out", 1: "out", 2: "active", 3: "compare" },
              window: { from: 2, to: 3 },
            },
            { kind: "calc", left: "7", op: "−", right: "4", result: "3", verdict: "match", verdictText: "3 ≤ limit 4" },
            {
              kind: "vars",
              items: [
                { name: "max_dq", value: "[7] · i 3" },
                { name: "min_dq", value: "[4, 7] · i 2,3", state: "new" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "Every index enters and leaves each deque at most once, so the scan is O(n).\n\nThe final answer is 2.",
          pseudoLine: 17,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 2, 4, 7],
              states: { 0: "muted", 1: "found", 2: "found", 3: "muted" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
