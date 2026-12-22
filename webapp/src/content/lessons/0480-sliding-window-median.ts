import type { Lesson } from "../../lib/types";

export const slidingWindowMedian: Lesson = {
  question: 480,
  statement:
    "You are given an integer array `nums` and an integer `k`. A window of size `k` slides from the very left of the array to the very right, one position at a time. Return the median of each window as an array of floats.",
  example: {
    input: "nums = [1,3,-1,-3,5,3,6,7], k = 3",
    output: "[1, -1, -1, 3, 5, 6]",
    explanation:
      "The windows are [1,3,-1], [3,-1,-3], [-1,-3,5], [-3,5,3], [5,3,6], [3,6,7] - their medians are 1, -1, -1, 3, 5, 6.",
  },
  tags: ["Array", "Sliding Window", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "resort-window",
      name: "Re-sort every window",
      tagline: "Slide the window and sort its k values from scratch each time.",
      time: "O((n - k + 1) · k log k)",
      space: "O(k)",
      pseudocode: [
        "out = []",
        "for i from 0 to len(nums) - k:",
        "    w = sorted(nums[i : i + k])",
        "    if k is odd:",
        "        out.append(w[k // 2])",
        "    else:",
        "        out.append((w[k//2 - 1] + w[k//2]) / 2)",
        "return out",
      ],
      code: `def median_sliding_window(nums, k):
    out = []
    for i in range(len(nums) - k + 1):
        w = sorted(nums[i:i + k])
        if k % 2:
            out.append(float(w[k // 2]))
        else:
            out.append((w[k // 2 - 1] + w[k // 2]) / 2.0)
    return out`,
      steps: [
        {
          title: "Window 0: nums[0:3]",
          body:
            "The most literal idea: copy the first k values, then find their median. The window covers indices 0, 1 and 2.\n\n`w` is just the raw slice for now - unsorted.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
            },
            { kind: "array", label: "w (raw slice)", values: [1, 3, -1], states: { 0: "visited", 1: "visited", 2: "visited" } },
          ],
        },
        {
          title: "Sort it: [-1, 1, 3]",
          body: "One `sorted()` call puts the window in order. The middle of a sorted array is the median.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "w (sorted)",
              values: [-1, 1, 3],
              states: { 0: "visited", 1: "active", 2: "visited" },
              pointers: [{ name: "mid", index: 1 }],
            },
          ],
        },
        {
          title: "k is odd → median = w[1]",
          body:
            "`k = 3` is odd, so the median sits at index `k // 2 = 1`: `w[1] = 1`.\n\nAppend it: `out = [1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "//", right: "2", result: "1", verdict: "match", verdictText: "middle index" },
            { kind: "vars", items: [{ name: "median", value: "1", state: "found" }, { name: "out", value: "[1]" }] },
          ],
        },
        {
          title: "Slide: window [3, -1, -3]",
          body: "Move the window one to the right - it now covers indices 1..3. The slice is `[3, -1, -3]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, -1, -3, 5, 3, 6, 7],
              states: { 1: "active", 2: "active", 3: "active" },
              window: { from: 1, to: 3 },
            },
            { kind: "array", label: "w (raw slice)", values: [3, -1, -3] },
          ],
        },
        {
          title: "Sorted [-3, -1, 3] → median -1",
          body:
            "Sort again from scratch - 3 is now in the middle: `w[1] = -1`.\n\n`out` grows to `[1, -1]`. Nothing from the previous sort is reused.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "w (sorted)",
              values: [-3, -1, 3],
              states: { 0: "visited", 1: "active", 2: "visited" },
              pointers: [{ name: "mid", index: 1 }],
            },
            { kind: "vars", items: [{ name: "median", value: "-1", state: "found" }, { name: "out", value: "[1, -1]" }] },
          ],
        },
        {
          title: "The repeated work adds up",
          body:
            "Consecutive windows share k - 1 values, yet each one is fully re-sorted. With 6 windows of 3 values that is 6 sorts of 3 elements.\n\nFor large `n` this is O((n - k + 1) · k log k) - the thing the heap approaches fix.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "warn",
            title: "Wasted overlap",
            text: "Only one value leaves and one enters per slide - but the sort throws all of that away and starts over.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "windows", value: "6" },
                { name: "k", value: "3" },
                { name: "work", value: "6 × 3 log 3" },
              ],
            },
          ],
        },
        {
          title: "All medians",
          body: "Windows [−1,−3,5], [−3,5,3], [5,3,6], [3,6,7] continue the same pattern, giving the final output.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "[1, -1, -1, 3, 5, 6]", sub: "one median per window" },
          ],
        },
      ],
    },
    {
      id: "two-heaps",
      name: "Two heaps",
      tagline: "Keep the lower half in a max-heap and the upper half in a min-heap - the median is always at the tops.",
      time: "O(n · k)",
      space: "O(k)",
      pseudocode: [
        "low, high = [], []            # low: max-heap, high: min-heap",
        "for i, num in enumerate(nums):",
        "    push num into low",
        "    move low's max into high",
        "    if high is bigger: move high's min back into low",
        "    if i >= k:",
        "        gone = nums[i - k]",
        "        remove gone from the heap that holds it     # O(k)",
        "        rebalance the halves",
        "    if i >= k - 1:",
        "        out.append(median())",
        "return out",
      ],
      code: `import heapq

def median_sliding_window(nums, k):
    low, high = [], []          # low: max-heap (negated), high: min-heap
    out = []
    for i, num in enumerate(nums):
        heapq.heappush(high, -heapq.heappushpop(low, -num))
        if len(high) > len(low):
            heapq.heappush(low, -heapq.heappop(high))
        if i >= k:
            gone = nums[i - k]
            if gone <= -low[0]:
                low.remove(-gone)
                heapq.heapify(low)
            else:
                high.remove(gone)
                heapq.heapify(high)
            if len(low) > len(high) + 1:
                heapq.heappush(high, -heapq.heappop(low))
            elif len(high) > len(low):
                heapq.heappush(low, -heapq.heappop(high))
        if i >= k - 1:
            out.append(float(-low[0]) if k % 2 else (-low[0] + high[0]) / 2.0)
    return out`,
      steps: [
        {
          title: "First window → median 1",
          body:
            "`low` holds the smaller half as a max-heap (negated, since Python only has a min-heap); `high` holds the larger half as a min-heap. Every insert is pushed through `low` into `high`, and if `high` grows too big its minimum comes back.\n\nAdding 1, 3, -1 leaves `low = [-1, 1]` (top = 1) and `high = [3]`. With `k` odd, the median is `low`'s top: 1.",
          pseudoLine: 11,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "low · max-heap (top = max)",
              values: [-1, 1],
              pointers: [{ name: "top", index: 1 }],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "array",
              label: "high · min-heap (top = min)",
              values: [3],
              pointers: [{ name: "top", index: 0 }],
              states: { 0: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "len(low)", value: "2" },
                { name: "len(high)", value: "1" },
                { name: "median", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: add -3",
          body:
            "Push `-3` into `low`, then hand `low`'s maximum to `high`: `-3` is pushed, and the largest of `{-1, 1, -3}` - which is 1 - moves to `high`.\n\nNow `low = [-3, -1]` and `high = [1, 3]`; the sizes (2 and 2) are balanced.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "low · max-heap",
              values: [-3, -1],
              pointers: [{ name: "top", index: 1 }],
              states: { 0: "compare", 1: "active" },
            },
            {
              kind: "array",
              label: "high · min-heap",
              values: [1, 3],
              pointers: [{ name: "top", index: 0 }],
              states: { 0: "compare", 1: "visited" },
            },
            { kind: "vars", items: [{ name: "added", value: "-3" }] },
          ],
        },
        {
          title: "Remove 1: which heap holds it?",
          body:
            "The outgoing value is `nums[0] = 1`. Compare it with `low`'s top: `1 > max(low) = -1`, so it cannot be in `low` - it lives in `high`.\n\n`high.remove(1)` scans the heap array, then `heapify` restores it: `high = [3]`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "low · max-heap",
              values: [-3, -1],
              pointers: [{ name: "top", index: 1 }],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "array",
              label: "high · min-heap",
              values: [3],
              pointers: [{ name: "top", index: 0 }],
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "gone", value: "1", state: "muted" },
                { name: "max(low)", value: "-1" },
                { name: "median", value: "-1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 4: add 5, remove 3",
          body:
            "5 is the new maximum, so it leaves `low` immediately and joins `high`: `high = [3, 5]`. Then `gone = 3` is compared with `max(low) = -1` - bigger, so it is removed from `high` too: `high = [5]`.\n\nMedian is still `low`'s top: -1.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "array", label: "low · max-heap", values: [-3, -1], pointers: [{ name: "top", index: 1 }], states: { 0: "visited", 1: "active" } },
            { kind: "array", label: "high · min-heap", values: [5], pointers: [{ name: "top", index: 0 }], states: { 0: "found" } },
            {
              kind: "vars",
              items: [
                { name: "added", value: "5" },
                { name: "gone", value: "3", state: "muted" },
                { name: "median", value: "-1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 5: remove the low top, rebalance",
          body:
            "Add 3 (it ends up in `high`), then `gone = -1` equals `max(low)`, so it is removed from `low`: `low = [-3]`.\n\nNow `high` has one extra element, so its minimum 3 moves back: `low = [-3, 3]`, `high = [5]`. Median = 3.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            { kind: "array", label: "low · max-heap", values: [-3, 3], pointers: [{ name: "top", index: 1 }], states: { 0: "visited", 1: "found" } },
            { kind: "array", label: "high · min-heap", values: [5], pointers: [{ name: "top", index: 0 }], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "gone", value: "-1", state: "muted" },
                { name: "moved high → low", value: "3" },
                { name: "median", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 6: remove -3, rebalance",
          body:
            "Add 6 → `high = [5, 6]`. `gone = -3` is at or below `max(low) = 3`, so it is removed from `low`; `high` is bigger again, so 5 moves back.\n\n`low = [3, 5]`, `high = [6]` → median 5.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            { kind: "array", label: "low · max-heap", values: [3, 5], pointers: [{ name: "top", index: 1 }], states: { 0: "visited", 1: "found" } },
            { kind: "array", label: "high · min-heap", values: [6], pointers: [{ name: "top", index: 0 }], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "gone", value: "-3", state: "muted" },
                { name: "moved high → low", value: "5" },
                { name: "median", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 7: last window",
          body:
            "Add 7 → `high = [6, 7]`. `gone = 5` equals `max(low)`, removed from `low`; 6 moves back.\n\n`low = [3, 6]`, `high = [7]` → median 6. Every window is done.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            { kind: "array", label: "low · max-heap", values: [3, 6], pointers: [{ name: "top", index: 1 }], states: { 0: "visited", 1: "found" } },
            { kind: "array", label: "high · min-heap", values: [7], pointers: [{ name: "top", index: 0 }], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "gone", value: "5", state: "muted" },
                { name: "median", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All medians",
          body: "The two heaps produced one median per window. Removal still searched a heap linearly, so the total is O(n · k) - the next approach removes that search.",
          pseudoLine: 12,
          codeLine: 24,
          visual: [
            { kind: "answer", label: "return", value: "[1, -1, -1, 3, 5, 6]", sub: "O(n · k) time · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "lazy-heaps",
      name: "Two heaps + lazy deletion",
      tagline: "Never search a heap for the outgoing value: mark it deleted and clean the tops when they surface.",
      time: "O(n log k)",
      space: "O(k)",
      pseudocode: [
        "low, high = [], []            # low: max-heap, high: min-heap",
        "stale = [{}, {}]              # deleted copies still inside each heap",
        "live = [0, 0]                 # sizes ignoring stale copies",
        "for i, num in enumerate(nums):",
        "    push num into low, then move low's max into high",
        "    fix()                     # prune tops, keep low >= high",
        "    if i >= k:",
        "        gone = nums[i - k]",
        "        side = 0 if gone <= low's top else 1",
        "        live[side] -= 1",
        "        stale[side][gone] += 1",
        "        fix()",
        "    if i >= k - 1: out.append(median())",
        "return out",
      ],
      code: `import heapq
from collections import defaultdict

def median_sliding_window(nums, k):
    low, high, out = [], [], []                   # low: max-heap (negated)
    stale = [defaultdict(int), defaultdict(int)]  # dead copies inside each heap
    live = [0, 0]

    def prune(side):
        heap, sign = (low, -1) if side == 0 else (high, 1)
        while heap and stale[side][sign * heap[0]]:
            stale[side][sign * heap[0]] -= 1
            heapq.heappop(heap)

    def fix():
        prune(0); prune(1)
        if live[0] > live[1] + 1:
            heapq.heappush(high, -heapq.heappop(low))
            live[0] -= 1; live[1] += 1; prune(0)
        elif live[1] > live[0]:
            heapq.heappush(low, -heapq.heappop(high))
            live[1] -= 1; live[0] += 1; prune(1)

    for i, num in enumerate(nums):
        heapq.heappush(high, -heapq.heappushpop(low, -num))
        live[1] += 1
        fix()
        if i >= k:
            gone = nums[i - k]
            side = 0 if gone <= -low[0] else 1
            live[side] -= 1
            stale[side][gone] += 1
            fix()
        if i >= k - 1:
            out.append(float(-low[0]) if k % 2 else (-low[0] + high[0]) / 2.0)
    return out`,
      steps: [
        {
          title: "First window → median 1",
          body:
            "Same two heaps, but now a heap may contain dead copies. `stale[side]` counts deleted values still sitting inside heap `side`, and `live` counts only the real ones.\n\nAfter adding 1, 3, -1: `low = [-1, 1]`, `high = [3]`, `live = [2, 1]`. Median = top of `low` = 1.",
          pseudoLine: 5,
          codeLine: 25,
          visual: [
            { kind: "array", label: "low · max-heap", values: [-1, 1], pointers: [{ name: "top", index: 1 }], states: { 0: "visited", 1: "active" } },
            { kind: "array", label: "high · min-heap", values: [3], pointers: [{ name: "top", index: 0 }], states: { 0: "visited" } },
            { kind: "vars", items: [{ name: "live(low)", value: "2" }, { name: "live(high)", value: "1" }, { name: "median", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 3: add -3",
          body: "Push -3 through `low` into `high` as usual: `low = [-3, -1]`, `high = [1, 3]`, `live = [2, 2]`. Nothing is stale yet.",
          pseudoLine: 5,
          codeLine: 25,
          visual: [
            { kind: "array", label: "low · max-heap", values: [-3, -1], pointers: [{ name: "top", index: 1 }], states: { 0: "compare", 1: "active" } },
            { kind: "array", label: "high · min-heap", values: [1, 3], pointers: [{ name: "top", index: 0 }], states: { 0: "compare", 1: "visited" } },
            { kind: "vars", items: [{ name: "live(low)", value: "2" }, { name: "live(high)", value: "2" }] },
          ],
        },
        {
          title: "Remove 1: mark, don't search",
          body:
            "`gone = nums[0] = 1` and `max(low) = -1`. Since `1 > -1`, the value must be in `high` - so decrement `live(high)` and record `stale(high)[1] += 1`.\n\nNo `list.remove`, no scan: O(1) bookkeeping.",
          pseudoLine: 9,
          codeLine: 30,
          visual: [
            { kind: "array", label: "low · max-heap", values: [-3, -1], pointers: [{ name: "top", index: 1 }], states: { 0: "visited", 1: "active" } },
            { kind: "array", label: "high · min-heap", values: [1, 3], pointers: [{ name: "top", index: 0 }], states: { 0: "out", 1: "visited" } },
            { kind: "hash", label: "stale", entries: [{ key: "1", value: "high ×1", state: "new" }] },
            { kind: "vars", items: [{ name: "gone", value: "1", state: "muted" }, { name: "live(low)", value: "2" }, { name: "live(high)", value: "1" }] },
          ],
        },
        {
          title: "fix() prunes the top",
          body:
            "`prune(high)` looks at the top: it is 1, and `stale(high)[1] = 1` - so pop it and clear the count. `high` becomes `[3]`.\n\nMedian = `low`'s top = -1.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "array", label: "low · max-heap", values: [-3, -1], pointers: [{ name: "top", index: 1 }], states: { 0: "visited", 1: "active" } },
            { kind: "array", label: "high · min-heap", values: [3], pointers: [{ name: "top", index: 0 }], states: { 0: "found" } },
            { kind: "hash", label: "stale", entries: [{ key: "1", value: "consumed → 0", state: "muted" }] },
            { kind: "vars", items: [{ name: "median", value: "-1", state: "found" }] },
          ],
        },
        {
          title: "i = 4: 5 is added, 3 goes stale",
          body:
            "Add 5 → `high = [3, 5]`. Remove 3: it is above `max(low) = -1`, so `stale(high)[3] = 1`. It happens to be the top, and the next `fix()` pops it immediately: `high = [5]`.\n\nMedian = -1.",
          pseudoLine: 12,
          codeLine: 33,
          visual: [
            { kind: "array", label: "low · max-heap", values: [-3, -1], pointers: [{ name: "top", index: 1 }], states: { 0: "visited", 1: "active" } },
            { kind: "array", label: "high · min-heap", values: [5], pointers: [{ name: "top", index: 0 }], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "gone", value: "3", state: "muted" }, { name: "median", value: "-1", state: "found" }] },
          ],
        },
        {
          title: "i = 5: the low top is removed",
          body:
            "Add 3 → `high = [3, 5]`. `gone = -1` equals `max(low)`, so `stale(low)[-1] = 1` and `live(low)` drops to 1.\n\n`fix()` pops -1 from `low`, then `high` is bigger, so 3 moves back: `low = [-3, 3]`, `high = [5]`. Median = 3.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            { kind: "array", label: "low · max-heap", values: [-3, 3], pointers: [{ name: "top", index: 1 }], states: { 0: "visited", 1: "found" } },
            { kind: "array", label: "high · min-heap", values: [5], pointers: [{ name: "top", index: 0 }], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "gone", value: "-1", state: "muted" }, { name: "moved high → low", value: "3" }, { name: "median", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 6: the stale copy never surfaces",
          body:
            "Add 6 → `high = [5, 6]`. `gone = -3` is below `max(low) = 3`, so it is marked stale in `low` - but -3 sits deep inside the heap, not at the top.\n\n`fix()` leaves it there and only moves 5 back. `low = [-3, 3, 5]` where -3 is dead, `live = [2, 1]`. Median = 5. This is the whole point: a deep deletion costs nothing.",
          pseudoLine: 11,
          codeLine: 32,
          note: {
            kind: "tip",
            title: "Why keep dead entries?",
            text: "A heap cannot delete an arbitrary element cheaply. Leaving it and skipping it when it reaches the top is amortized O(log k).",
          },
          visual: [
            {
              kind: "array",
              label: "low · max-heap",
              values: [-3, 3, 5],
              pointers: [{ name: "top", index: 2 }],
              states: { 0: "out", 1: "visited", 2: "found" },
              caption: "-3 is a dead copy - still in the heap, already counted as removed",
            },
            { kind: "array", label: "high · min-heap", values: [6], pointers: [{ name: "top", index: 0 }], states: { 0: "active" } },
            { kind: "hash", label: "stale", entries: [{ key: "-3", value: "low ×1", state: "active" }] },
            { kind: "vars", items: [{ name: "live(low)", value: "2" }, { name: "live(high)", value: "1" }, { name: "median", value: "5", state: "found" }] },
          ],
        },
        {
          title: "i = 7: last window",
          body:
            "Add 7 → `high = [6, 7]`. `gone = 5` is `low`'s top, so the stale count is set and `fix()` pops it right away; then 6 moves back.\n\n`low = [3, 6]`, `high = [7]` → median 6.",
          pseudoLine: 12,
          codeLine: 11,
          visual: [
            { kind: "array", label: "low · max-heap", values: [3, 6], pointers: [{ name: "top", index: 1 }], states: { 0: "visited", 1: "found" } },
            { kind: "array", label: "high · min-heap", values: [7], pointers: [{ name: "top", index: 0 }], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "gone", value: "5", state: "muted" }, { name: "median", value: "6", state: "found" }] },
          ],
        },
        {
          title: "All medians",
          body:
            "Each value enters and leaves the heaps a constant number of times, and every heap operation is O(log k) - so the whole slide is O(n log k).",
          pseudoLine: 14,
          codeLine: 36,
          visual: [
            { kind: "answer", label: "return", value: "[1, -1, -1, 3, 5, 6]", sub: "O(n log k) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
