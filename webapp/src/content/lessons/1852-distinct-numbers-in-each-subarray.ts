import type { Lesson } from "../../lib/types";

export const distinctNumbersInEachSubarray: Lesson = {
  question: 1852,
  statement:
    "You are given an integer array `nums` and an integer `k`. For every contiguous subarray of length `k`, count how many distinct values it contains. Return those counts in order as `ans`, where `ans[i]` is the distinct count of `nums[i..i+k-1]`.",
  example: {
    input: "nums = [1, 2, 3, 2, 2, 1, 3], k = 3",
    output: "[3, 2, 2, 2, 3]",
    explanation:
      "The five windows [1,2,3], [2,3,2], [3,2,2], [2,2,1], [2,1,3] contain 3, 2, 2, 2 and 3 distinct values.",
  },
  tags: ["Array", "Hash Table", "Sliding Window"],
  approaches: [
    {
      id: "rebuild-set",
      name: "Brute force: rebuild each window",
      tagline: "For every window, drop its k values into a set and record the size.",
      time: "O(n·k)",
      space: "O(k)",
      pseudocode: [
        "ans = []",
        "for i in range(len(nums) - k + 1):",
        "    window = set(nums[i:i + k])",
        "    ans.append(len(window))",
        "return ans",
      ],
      code: `def distinct_numbers(nums, k):
    ans = []
    for i in range(len(nums) - k + 1):
        window = set(nums[i:i + k])
        ans.append(len(window))
    return ans`,
      steps: [
        {
          title: "Five windows to check",
          body:
            "A length-3 window can start at indexes 0 through 4, so there are `7 - 3 + 1 = 5` answers to produce.\n\nStart with `i = 0`, covering `nums[0..2]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2, 2, 1, 3],
              window: { from: 0, to: 2 },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "k", value: "3" },
                { name: "windows", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Window 0 → set {1, 2, 3}",
          body:
            "`nums[0:3] = [1, 2, 3]`. A set keeps each value at most once, so it holds `{1, 2, 3}`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2, 2, 1, 3],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "1", value: "1", state: "new" },
                { key: "2", value: "1", state: "new" },
                { key: "3", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "len = 3 → ans = [3]",
          body: "The set has 3 elements, so append 3. The first answer is done.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "ans", value: "[3]", state: "new" }] },
          ],
        },
        {
          title: "Window 1 = [2, 3, 2] → {2, 3}",
          body:
            "Slide one step right. The value 2 appears twice, but the set stores it once, so `{2, 3}`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2, 2, 1, 3],
              states: { 0: "out", 1: "active", 2: "active", 3: "active" },
              window: { from: 1, to: 3 },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "2", value: "1", state: "new" },
                { key: "3", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "len = 2 → ans = [3, 2]",
          body: "Two distinct values → append 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "ans", value: "[3, 2]", state: "new" }] },
          ],
        },
        {
          title: "The last three windows",
          body:
            "`[3, 2, 2]` → 2, `[2, 2, 1]` → 2, `[2, 1, 3]` → 3, so the final answer is `[3, 2, 2, 2, 3]`.\n\nEach window rebuilds a set of up to `k` values: `(n - k + 1)` windows × `k` work = **O(n·k)**.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "Neighbouring windows overlap in k - 1 values, yet the brute force throws that overlap away and rebuilds the set every time.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2, 2, 1, 3],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active", 5: "active", 6: "active" },
              window: { from: 4, to: 6 },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "window 2", value: "2" },
                { name: "window 3", value: "2" },
                { name: "window 4", value: "3" },
              ],
            },
            { kind: "answer", label: "return", value: "[3, 2, 2, 2, 3]", sub: "one count per window" },
          ],
        },
      ],
    },
    {
      id: "sliding-window-counts",
      name: "Sliding window + counts",
      tagline: "Keep one frequency map for the window: add the entering value, drop the leaving one.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "ans = []",
        "count = {}",
        "for i, num in enumerate(nums):",
        "    count[num] = count.get(num, 0) + 1",
        "    if i >= k:",
        "        out = nums[i - k]",
        "        count[out] -= 1",
        "        if count[out] == 0:",
        "            del count[out]",
        "    if i + 1 >= k:",
        "        ans.append(len(count))",
        "return ans",
      ],
      code: `def distinct_numbers(nums, k):
    ans = []
    count = {}
    for i, num in enumerate(nums):
        count[num] = count.get(num, 0) + 1
        if i >= k:
            out = nums[i - k]
            count[out] -= 1
            if count[out] == 0:
                del count[out]
        if i + 1 >= k:
            ans.append(len(count))
    return ans`,
      steps: [
        {
          title: "One frequency map for the window",
          body:
            "`count` maps each value inside the current window to how many times it appears. `ans` collects one number per window.\n\n`len(count)` is exactly the number of distinct values - that is the whole trick.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2, 2, 1, 3],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "count", entries: [], emptyHint: "nothing in the window yet" },
            { kind: "vars", items: [{ name: "ans", value: "[]" }] },
          ],
        },
        {
          title: "i = 0 · add 1",
          body:
            "`count.get(1, 0)` returns 0 because 1 is new, so its count becomes 1. The window is not full yet (`i + 1 = 1 < 3`), so nothing is appended.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2, 2, 1, 3],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "count", entries: [{ key: "1", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "len(count)", value: "1" }] },
          ],
        },
        {
          title: "i = 1 · add 2",
          body:
            "Same work: 2 is seen for the first time, so `count[2] = 1`. Still no full window.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2, 2, 1, 3],
              states: { 0: "visited", 1: "active" },
              window: { from: 0, to: 1 },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2 · add 3",
          body:
            "Adding 3 completes the first window `[1, 2, 3]`. Now `i + 1 = 3 >= k`, so a result is due.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2, 2, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "First window: 3 distinct → ans = [3]",
          body: "`len(count) = 3`. Append it.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "ans", value: "[3]", state: "new" }] },
          ],
        },
        {
          title: "i = 3 · add 2",
          body:
            "2 already exists, so its count rises to 2. But the window just grew to 4 elements - `i >= k` - so the oldest value must leave.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2, 2, 1, 3],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              window: { from: 0, to: 3 },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2", state: "new" },
                { key: "3", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Drop nums[0] = 1: count 1 → 0",
          body:
            "The outgoing index is `i - k = 0`. Decrement its count: 1 was there once, now 0.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2, 2, 1, 3],
              states: { 0: "out", 1: "active", 2: "active", 3: "active" },
              window: { from: 1, to: 3 },
              pointers: [
                { name: "out", index: 0, tone: "muted" },
                { name: "i", index: 3 },
              ],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "active" },
                { key: "2", value: "2" },
                { key: "3", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Count is 0 → delete the key",
          body:
            "If the key 1 stayed with count 0, `len(count)` would still count it. Deleting keeps the dictionary size equal to the number of distinct values.\n\nThe window is now `[2, 3, 2]` → 2 distinct.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2, 2, 1, 3],
              states: { 0: "out", 1: "active", 2: "active", 3: "active" },
              window: { from: 1, to: 3 },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "2" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "len(count)", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Append 2 → ans = [3, 2]",
          body: "The window `[2, 3, 2]` has 2 distinct values.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "2" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "ans", value: "[3, 2]", state: "new" }] },
          ],
        },
        {
          title: "Slide to the end",
          body:
            "`i = 4`: add 2, drop `nums[1] = 2` → 2 distinct. `i = 5`: add 1, drop `nums[2] = 3` (deleted) → 2. `i = 6`: add 3, drop `nums[3] = 2` → 3.\n\nEvery element enters the counter once and leaves once → **O(n)** time, with at most `k` keys stored.",
          pseudoLine: 12,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Why len(count) works",
            text: "Zero-count keys are deleted immediately, so every remaining key is a value still present in the window - the size is exactly the distinct count.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "ans[2]", value: "2" },
                { name: "ans[3]", value: "2" },
                { name: "ans[4]", value: "3" },
              ],
            },
            { kind: "answer", label: "return", value: "[3, 2, 2, 2, 3]", sub: "O(n) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
