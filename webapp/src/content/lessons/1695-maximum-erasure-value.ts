import type { Lesson } from "../../lib/types";

export const maximumErasureValue: Lesson = {
  question: 1695,
  statement:
    "You are given an array of positive integers `nums`. Erase exactly one subarray whose elements are all distinct - the score of the erasure is the sum of the erased elements. Return the maximum score you can get.",
  example: {
    input: "nums = [4, 2, 4, 5, 6]",
    output: "17",
    explanation:
      "Erasing [2, 4, 5, 6] (indices 1..4) scores 2 + 4 + 5 + 6 = 17 - the best sum among all subarrays with distinct values.",
  },
  tags: ["Array", "Hash Table", "Sliding Window"],
  approaches: [
    {
      id: "all-subarrays",
      name: "Try every subarray",
      tagline: "For each start, grow right until a value repeats. Keep the best sum seen.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for i in 0..n-1:",
        "    seen = set(); total = 0",
        "    for j in i..n-1:",
        "        if nums[j] in seen: break",
        "        seen.add(nums[j])",
        "        total += nums[j]",
        "        best = max(best, total)",
        "return best",
      ],
      code: `def maximum_unique_subarray(nums):
    best = 0
    for i in range(len(nums)):
        seen = set()
        total = 0
        for j in range(i, len(nums)):
            if nums[j] in seen:
                break
            seen.add(nums[j])
            total += nums[j]
            best = max(best, total)
    return best`,
      steps: [
        {
          title: "Pin the start at i = 0",
          body:
            "An erasure is just a contiguous subarray, so the brute force tries every start `i`. For each one we reset `seen` and `total`, then let `j` walk right.\n\nAt `i = 0` nothing is collected yet: `best = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 4, 5, 6],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing collected yet" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 0 · add 4",
          body:
            "`nums[0] = 4` is not in `seen`, so include it and add it to the running sum.\n\n`total = 0 + 4 = 4`, and `best` becomes 4.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 4, 5, 6],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: "4", value: "✓" }] },
            { kind: "calc", left: "0", op: "+", right: "4", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "4", state: "new" },
                { name: "total", value: "4" },
              ],
            },
          ],
        },
        {
          title: "j = 1 · add 2",
          body: "`2` is new too: `total = 4 + 2 = 6`. Another new best.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 4, 5, 6],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "4", value: "✓" },
                { key: "2", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", left: "4", op: "+", right: "2", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "6", state: "new" },
                { name: "total", value: "6" },
              ],
            },
          ],
        },
        {
          title: "j = 2 · 4 repeats → break",
          body:
            "`nums[2] = 4` is already in `seen`. A subarray with a duplicate is invalid, and extending it can never remove the duplicate - so we `break` out of the inner loop.\n\nStart 0 only produced `[4, 2]`, sum 6.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "4", value: "already seen", state: "found" },
                { key: "2", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "6" }] },
          ],
        },
        {
          title: "i = 1 · reset the window",
          body:
            "Advance the start: `seen` and `total` start over and `j` begins at the new `i`.\n\n`nums[1] = 2` is added: `total = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 4, 5, 6],
              states: { 0: "out", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: "2", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "2" },
                { name: "best", value: "6" },
              ],
            },
          ],
        },
        {
          title: "j = 2 · add 4 → total 6",
          body: "`4` is new for this window: `total = 2 + 4 = 6`. It only ties the best so far.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 4, 5, 6],
              states: { 0: "out", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "2", value: "✓" },
                { key: "4", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "4", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "6" }] },
          ],
        },
        {
          title: "j = 3 · add 5 → 11",
          body: "`5` is new: `total = 6 + 5 = 11` - a new best.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 4, 5, 6],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "6", op: "+", right: "5", result: "11" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "11", state: "new" },
                { name: "total", value: "11" },
              ],
            },
          ],
        },
        {
          title: "j = 4 · add 6 → 17",
          body:
            "`6` is new: `total = 11 + 6 = 17`. This is the window `[2, 4, 5, 6]` - the biggest valid sum in the array.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 4, 5, 6],
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "active" },
              window: { from: 1, to: 4 },
            },
            { kind: "calc", left: "11", op: "+", right: "6", result: "17" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "17", state: "new" },
                { name: "total", value: "17" },
              ],
            },
          ],
        },
        {
          title: "Later starts cannot beat 17",
          body:
            "Start 2 gives sums 4, 9, 15; start 3 gives 5, 11; start 4 gives 6. Every later window is a suffix of one already checked, so none can beat 17.\n\n`best` stays 17.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 4, 5, 6],
              states: { 1: "found", 2: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "vars", items: [{ name: "best", value: "17" }] },
          ],
        },
        {
          title: "Return best = 17",
          body: "The loops finish and `best` is returned: erase `[2, 4, 5, 6]` for a score of 17.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 4, 5, 6],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 1, to: 4 },
            },
            { kind: "answer", label: "return", value: "17", sub: "2 + 4 + 5 + 6" },
          ],
        },
      ],
    },
    {
      id: "sliding-window-set",
      name: "Sliding window + set",
      tagline: "One window with no repeats: grow right, shrink left on a duplicate, track its sum.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "seen = set()",
        "left = total = best = 0",
        "for right, num in enumerate(nums):",
        "    while num in seen:",
        "        seen.remove(nums[left])",
        "        total -= nums[left]",
        "        left += 1",
        "    seen.add(num)",
        "    total += num",
        "    best = max(best, total)",
        "return best",
      ],
      code: `def maximum_unique_subarray(nums):
    seen = set()
    left = total = best = 0
    for right, num in enumerate(nums):
        while num in seen:
            seen.remove(nums[left])
            total -= nums[left]
            left += 1
        seen.add(num)
        total += num
        best = max(best, total)
    return best`,
      steps: [
        {
          title: "right = 0 · 4 is new",
          body:
            "The window `[left, right]` grows one element at a time and never contains a duplicate.\n\n`4` is not in `seen`, so add it: `total = 0 + 4 = 4` and `best = 4`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 4, 5, 6],
              states: { 0: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "seen", entries: [{ key: "4", value: "✓" }] },
            { kind: "calc", left: "0", op: "+", right: "4", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4" },
                { name: "best", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "right = 1 · add 2",
          body: "`2` is new: `total = 4 + 2 = 6`, so `best = 6`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 4, 5, 6],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "4", value: "✓" },
                { key: "2", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", left: "4", op: "+", right: "2", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "6" },
                { name: "best", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "right = 2 · 4 is already inside",
          body:
            "Before adding `4`, check `seen`: it is there - the window would contain two 4s.\n\nWe must shrink before we can grow.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 4, 5, 6],
              states: { 0: "active", 1: "visited", 2: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "4", value: "duplicate!", state: "found" },
                { key: "2", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "6" }] },
          ],
        },
        {
          title: "Shrink · drop the first 4",
          body:
            "Remove `nums[left] = 4` from the set and from the sum, then `left += 1`.\n\n`total = 6 - 4 = 2` and `left = 1`. The 4 is free to enter again.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 4, 5, 6],
              states: { 0: "out", 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            { kind: "hash", label: "seen", entries: [{ key: "2", value: "✓" }] },
            { kind: "calc", left: "6", op: "−", right: "4", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1", state: "new" },
                { name: "total", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Add 4 → total 6",
          body:
            "The while condition is false now, so add `4`: `total = 2 + 4 = 6`.\n\n`best` stays 6 - this window only ties the earlier one.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 4, 5, 6],
              states: { 0: "out", 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "2", value: "✓" },
                { key: "4", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "4", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "6" }] },
          ],
        },
        {
          title: "right = 3 · add 5",
          body: "`5` is new: `total = 6 + 5 = 11`, a new best.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 4, 5, 6],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              window: { from: 1, to: 3 },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "2", value: "✓" },
                { key: "4", value: "✓" },
                { key: "5", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", left: "6", op: "+", right: "5", result: "11" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "11" },
                { name: "best", value: "11", state: "new" },
              ],
            },
          ],
        },
        {
          title: "right = 4 · add 6",
          body: "`6` is new: `total = 11 + 6 = 17`. The window is exactly `[2, 4, 5, 6]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 4, 5, 6],
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "active" },
              window: { from: 1, to: 4 },
            },
            { kind: "calc", left: "11", op: "+", right: "6", result: "17" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "17" },
                { name: "best", value: "17", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return best = 17",
          body:
            "Every element enters the window once and leaves at most once, so the whole scan is O(n).\n\nReturn 17.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 4, 5, 6],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 1, to: 4 },
            },
            { kind: "answer", label: "return", value: "17", sub: "each element enters once · O(n)" },
          ],
        },
      ],
    },
    {
      id: "prefix-last-index",
      name: "Prefix sums + last index",
      tagline: "Remember each value's last position; on a repeat, jump left past it and read the window sum from prefix sums.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "last = {}                       # value -> last index",
        "prefix = [0] * (n + 1)           # prefix[k] = sum of nums[:k]",
        "best = left = 0",
        "for right, num in enumerate(nums):",
        "    prefix[right + 1] = prefix[right] + num",
        "    if num in last:",
        "        left = max(left, last[num] + 1)",
        "    last[num] = right",
        "    best = max(best, prefix[right + 1] - prefix[left])",
        "return best",
      ],
      code: `def maximum_unique_subarray(nums):
    last = {}
    prefix = [0] * (len(nums) + 1)
    best = left = 0
    for right, num in enumerate(nums):
        prefix[right + 1] = prefix[right] + num
        if num in last:
            left = max(left, last[num] + 1)
        last[num] = right
        best = max(best, prefix[right + 1] - prefix[left])
    return best`,
      steps: [
        {
          title: "Set up last, prefix and best",
          body:
            "`last` remembers where each value was most recently seen. `prefix[k]` holds the sum of the first `k` numbers, so any window sum is one subtraction: `prefix[right+1] - prefix[left]`.\n\n`left = best = 0` and only `prefix[0] = 0` exists.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "last", entries: [], emptyHint: "no values seen yet" },
            {
              kind: "array",
              label: "prefix",
              values: [0],
              pointers: [{ name: "left", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 0 · prefix[1] = 4",
          body:
            "Extend the prefix: `prefix[1] = prefix[0] + 4 = 4`.\n\n`4` is not in `last`, so the window still starts at `left = 0`. Its sum is `4 - 0 = 4` → `best = 4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 4],
              pointers: [
                { name: "left", index: 0 },
                { name: "right+1", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "hash", label: "last", entries: [{ key: "4", value: "0", state: "new" }] },
            { kind: "calc", label: "window sum", left: "4", op: "−", right: "0", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "new" }] },
          ],
        },
        {
          title: "right = 1 · prefix[2] = 6",
          body:
            "`prefix[2] = 4 + 2 = 6`. `2` is new, so `last[2] = 1` and `left` stays 0.\n\nWindow sum `6 - 0 = 6` → `best = 6`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 4, 6],
              pointers: [
                { name: "left", index: 0 },
                { name: "right+1", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "4", value: "0" },
                { key: "2", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "window sum", left: "6", op: "−", right: "0", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "6", state: "new" }] },
          ],
        },
        {
          title: "right = 2 · 4 was at index 0",
          body:
            "`prefix[3] = 6 + 4 = 10`. Now `4` is in `last` at 0, so the window may no longer include index 0.\n\n`left = max(0, 0 + 1) = 1` - the `max` keeps `left` from ever moving backwards.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 4, 6, 10],
              pointers: [
                { name: "left", index: 1 },
                { name: "right+1", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "4", value: "0 → stale", state: "found" },
                { key: "2", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "last[4] + 1", value: "1" },
                { name: "left", value: "0 → 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Window sum · 10 − 4 = 6",
          body:
            "With the new `left`, the window `[1..2]` sums to `prefix[3] - prefix[1] = 10 - 4 = 6`. `best` stays 6.\n\nRecord `last[4] = 2` for future repeats.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 4, 6, 10],
              pointers: [
                { name: "left", index: 1 },
                { name: "right+1", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "4", value: "2", state: "new" },
                { key: "2", value: "1" },
              ],
            },
            { kind: "calc", label: "window sum", left: "10", op: "−", right: "4", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "6" }] },
          ],
        },
        {
          title: "right = 3 · window 11",
          body:
            "`prefix[4] = 10 + 5 = 15`; `5` is new at index 3; window sum `15 - 4 = 11` → `best = 11`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 4, 6, 10, 15],
              pointers: [
                { name: "left", index: 1 },
                { name: "right+1", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 4 },
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "4", value: "2" },
                { key: "2", value: "1" },
                { key: "5", value: "3", state: "new" },
              ],
            },
            { kind: "calc", label: "window sum", left: "15", op: "−", right: "4", result: "11" },
            { kind: "vars", items: [{ name: "best", value: "11", state: "new" }] },
          ],
        },
        {
          title: "right = 4 · window 17",
          body:
            "`prefix[5] = 15 + 6 = 21`; `6` is new; window sum `21 - 4 = 17` → `best = 17`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 4, 6, 10, 15, 21],
              pointers: [
                { name: "left", index: 1 },
                { name: "right+1", index: 5, tone: "mint" },
              ],
              window: { from: 1, to: 5 },
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "4", value: "2" },
                { key: "2", value: "1" },
                { key: "5", value: "3" },
                { key: "6", value: "4", state: "new" },
              ],
            },
            { kind: "calc", label: "window sum", left: "21", op: "−", right: "4", result: "17" },
            { kind: "vars", items: [{ name: "best", value: "17", state: "new" }] },
          ],
        },
        {
          title: "Return best = 17",
          body:
            "One pass, one dictionary lookup per element. Return 17 - the sum of `[2, 4, 5, 6]`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "17", sub: "prefix[5] - prefix[1] = 21 - 4" },
          ],
        },
      ],
    },
  ],
};
