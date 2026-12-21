import type { Lesson } from "../../lib/types";

export const minimumSizeSubarraySum: Lesson = {
  question: 209,
  statement:
    "Given an array of positive integers `nums` and a positive integer `target`, return the minimal length of a contiguous subarray whose sum is at least `target`. If no such subarray exists, return `0`.",
  example: {
    input: "target = 7, nums = [2,3,1,2,4,3]",
    output: "2",
    explanation: "The subarray [4,3] sums to 7 ≥ 7 and no shorter subarray reaches the target.",
  },
  tags: ["Array", "Binary Search", "Sliding Window", "Prefix Sum"],
  approaches: [
    {
      id: "try-every-length",
      name: "Brute force",
      tagline: "Try windows shortest first: length 1, then 2, ... - the first length that works is the answer.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "n = len(nums)",
        "for length in 1..n:",
        "    for start in 0..n-length:",
        "        if sum(nums[start:start+length]) >= target:",
        "            return length",
        "return 0",
      ],
      code: `def min_sub_array_len(target, nums):
    n = len(nums)
    for length in range(1, n + 1):
        for start in range(n - length + 1):
            if sum(nums[start:start + length]) >= target:
                return length
    return 0`,
      steps: [
        {
          title: "Shortest first: length 1",
          body:
            "The most literal idea: try a window of length 1, then 2, then 3... The first length that contains a window with sum ≥ target must be the minimum, so we can return immediately.\n\n`length = 1` starts the outer loop and `start = 0` is the first window position.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 2, 4, 3],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "7" },
                { name: "length", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Length 1: nothing reaches 7",
          body:
            "Check every one-element window: 2, 3, 1, 2, 4, 3. The largest is 4, and `4 < 7`, so no window of length 1 can reach the target.\n\nThe inner loop finishes and `length` becomes 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 2, 4, 3],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare", 4: "active", 5: "compare" },
              caption: "single-element sums: 2, 3, 1, 2, 4, 3",
            },
            {
              kind: "vars",
              items: [
                { name: "largest single", value: "4" },
                { name: "4 ≥ 7?", value: "no → longer windows", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "[2,3]: 2 + 3 = 5",
          body:
            "Now two-element windows, left to right. Sum the first one: `2 + 3 = 5`, still below 7 - so `start` moves right.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 2, 4, 3],
              states: { 0: "compare", 1: "compare" },
              pointers: [{ name: "start", index: 0 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "too-small",
              verdictText: "5 < target 7",
            },
          ],
        },
        {
          title: "[3,1]: 3 + 1 = 4",
          body: "Slide the window one cell right and add again: `3 + 1 = 4 < 7`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 2, 4, 3],
              states: { 0: "out", 1: "compare", 2: "compare" },
              pointers: [{ name: "start", index: 1 }],
              window: { from: 1, to: 2 },
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-small",
              verdictText: "4 < target 7",
            },
          ],
        },
        {
          title: "[1,2]: 1 + 2 = 3",
          body: "Next window: `1 + 2 = 3 < 7`. Still nothing.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 2, 4, 3],
              states: { 0: "out", 1: "out", 2: "compare", 3: "compare" },
              pointers: [{ name: "start", index: 2 }],
              window: { from: 2, to: 3 },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdict: "too-small",
              verdictText: "3 < target 7",
            },
          ],
        },
        {
          title: "[2,4]: 2 + 4 = 6",
          body:
            "`2 + 4 = 6 < 7` - the closest so far, but still short. One window remains at this length.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 2, 4, 3],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare", 4: "compare" },
              pointers: [{ name: "start", index: 3 }],
              window: { from: 3, to: 4 },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "4",
              result: "6",
              verdict: "too-small",
              verdictText: "6 < target 7",
            },
          ],
        },
        {
          title: "[4,3]: 4 + 3 = 7 → return 2",
          body:
            "`4 + 3 = 7` reaches the target. Because lengths are tried in increasing order, this is the shortest possible window - return `length = 2` immediately, without checking anything else.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "The cost",
            text: "O(n³) as written: lengths × starts × summing a slice. A running sum per start would make it O(n²); prefix sums O(n log n); the sliding window O(n).",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 2, 4, 3],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "found", 5: "found" },
              window: { from: 4, to: 5 },
            },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "3",
              result: "7",
              verdict: "match",
              verdictText: "7 ≥ target 7 → return length",
            },
            { kind: "answer", label: "return", value: "2", sub: "the window [4,3]" },
          ],
        },
      ],
    },
    {
      id: "prefix-sums-binary-search",
      name: "Prefix sums + binary search",
      tagline: "Prefix sums make every window sum a subtraction; monotonicity turns the end search into bisect.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "prefix = [0]                 # prefix[k] = sum of first k",
        "for x in nums: prefix.append(prefix[-1] + x)",
        "best = ∞",
        "for i in 0..n-1:",
        "    need = prefix[i] + target",
        "    j = first index ≥ i+1 with prefix[j] ≥ need   # binary search",
        "    if j exists: best = min(best, j - i)",
        "return best or 0",
      ],
      code: `from bisect import bisect_left

def min_sub_array_len(target, nums):
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    best = float("inf")
    for i in range(len(nums)):
        need = prefix[i] + target
        j = bisect_left(prefix, need, i + 1)
        if j < len(prefix):
            best = min(best, j - i)
    return best if best != float("inf") else 0`,
      steps: [
        {
          title: "Build the prefix sums",
          body:
            "`prefix[k]` is the sum of the first `k` numbers: `prefix[0] = 0` and each next entry adds one element. With it, the sum of `nums[i..j]` is just `prefix[j+1] - prefix[i]` - one subtraction instead of a loop.\n\nEvery number is positive, so the prefix array strictly increases: [0, 2, 5, 6, 8, 12, 15]. That is what makes binary search possible.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 6, 8, 12, 15],
              caption: "index k = sum of the first k numbers",
            },
            { kind: "vars", items: [{ name: "target", value: "7" }] },
          ],
        },
        {
          title: "i = 0: need = 0 + 7",
          body:
            "A window starting at 0 with sum ≥ 7 needs `prefix[j+1] - prefix[0] ≥ 7`, i.e. `prefix[j+1] ≥ 7`. Compute the threshold first: `need = prefix[0] + target = 0 + 7 = 7`.\n\nNow find the first prefix entry ≥ 7. Because prefix is sorted, that search is binary.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 6, 8, 12, 15],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "need = prefix[i] + target", left: "0", op: "+", right: "7", result: "7" },
          ],
        },
        {
          title: "mid = 3: 6 < 7 → lo = 4",
          body:
            "Binary search over indices 1..6 (`lo = i+1 = 1`, `hi = 6`): `mid = (1+6)//2 = 3`. `prefix[3] = 6`, and `6 < 7`, so every index ≤ 3 is too small - discard them and set `lo = 4`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 6, 8, 12, 15],
              states: { 1: "out", 2: "out", 3: "compare", 4: "visited", 5: "visited", 6: "visited" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "mid", index: 3 },
                { name: "hi", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prefix[3]", value: "6" },
                { name: "6 ≥ 7?", value: "no → lo = 4", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "mid = 5: 12 ≥ 7 → hi = 5",
          body:
            "`mid = (4+6)//2 = 5`, and `prefix[5] = 12`. Now `12 ≥ 7`: index 5 is big enough, but an earlier index might be too - keep 5 as an upper bound with `hi = 5`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 6, 8, 12, 15],
              states: { 1: "out", 2: "out", 3: "out", 4: "visited", 5: "compare", 6: "out" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "mid", index: 5 },
                { name: "hi", index: 5, tone: "mint" },
              ],
              caption: "hi moved from 6 to 5",
            },
            {
              kind: "vars",
              items: [
                { name: "prefix[5]", value: "12" },
                { name: "12 ≥ 7?", value: "yes → hi = 5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "mid = 4: 8 ≥ 7 → j = 4",
          body:
            "`mid = (4+5)//2 = 4`, `prefix[4] = 8 ≥ 7`, so `hi = 4`. Now `lo == hi == 4`: index 4 is the first prefix entry ≥ 7, so `j = 4`.\n\nThe window is `nums[0..3]`, length `j - i = 4 - 0 = 4`, so `best = 4`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 6, 8, 12, 15],
              states: { 0: "muted", 1: "out", 2: "out", 3: "out", 4: "found", 5: "muted", 6: "muted" },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "4" },
                { name: "length", value: "4 - 0 = 4" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1: need = 2 + 7 = 9",
          body:
            "`need = prefix[1] + 7 = 2 + 7 = 9`. The first entry ≥ 9 is index 5 (value 12), so `j = 5` and the window `nums[1..4]` has length `5 - 1 = 4`.\n\n`min(4, 4) = 4` - best is unchanged.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 6, 8, 12, 15],
              states: { 1: "active", 5: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "need = prefix[i] + target", left: "2", op: "+", right: "7", result: "9" },
            { kind: "vars", items: [{ name: "length", value: "4" }, { name: "best", value: "4" }] },
          ],
        },
        {
          title: "i = 2: need = 5 + 7 = 12",
          body:
            "`need = 5 + 7 = 12`. `prefix[5] = 12` is exactly big enough, so `j = 5` and the length is `5 - 2 = 3`.\n\n`min(4, 3) = 3` - a new best.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 6, 8, 12, 15],
              states: { 2: "active", 5: "found" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "need = prefix[i] + target", left: "5", op: "+", right: "7", result: "12" },
            { kind: "vars", items: [{ name: "length", value: "3" }, { name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 3: need = 6 + 7 = 13",
          body:
            "`need = 6 + 7 = 13`. Index 5 holds 12, still too small; the first entry ≥ 13 is index 6 (value 15). Length `6 - 3 = 3`, so `best` stays 3.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 6, 8, 12, 15],
              states: { 3: "active", 6: "found" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 6, tone: "mint" },
              ],
            },
            { kind: "calc", label: "need = prefix[i] + target", left: "6", op: "+", right: "7", result: "13" },
            { kind: "vars", items: [{ name: "length", value: "3" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "i = 4: need = 8 + 7 = 15",
          body:
            "`need = 8 + 7 = 15`, and `prefix[6] = 15` matches exactly: `j = 6`. Length `6 - 4 = 2` - a new best, the window `nums[4..5] = [4,3]`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 6, 8, 12, 15],
              states: { 4: "active", 6: "found" },
              pointers: [
                { name: "i", index: 4 },
                { name: "j", index: 6, tone: "mint" },
              ],
            },
            { kind: "calc", label: "need = prefix[i] + target", left: "8", op: "+", right: "7", result: "15" },
            { kind: "vars", items: [{ name: "length", value: "2" }, { name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 5: need = 12 + 7 = 19",
          body:
            "`need = 12 + 7 = 19`, but the largest prefix value is 15 - the binary search falls off the end and the `if` is skipped. The loop ends with `best = 2`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 6, 8, 12, 15],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", label: "need = prefix[i] + target", left: "12", op: "+", right: "7", result: "19" },
            { kind: "vars", items: [{ name: "j", value: "not found → skip", state: "muted" }] },
            { kind: "answer", label: "return", value: "2", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window",
      tagline: "One window: grow right, shrink left while the sum is still big enough, keep the shortest.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "left, total, best = 0, 0, ∞",
        "for right, x in enumerate(nums):",
        "    total += x                  # grow",
        "    while total >= target:      # valid window",
        "        best = min(best, right - left + 1)",
        "        total -= nums[left]",
        "        left += 1",
        "return best if best < ∞ else 0",
      ],
      code: `def min_sub_array_len(target, nums):
    left = 0
    total = 0
    best = float("inf")
    for right, x in enumerate(nums):
        total += x                       # grow
        while total >= target:           # shrink while valid
            best = min(best, right - left + 1)
            total -= nums[left]
            left += 1
    return best if best != float("inf") else 0`,
      steps: [
        {
          title: "One window, two pointers",
          body:
            "Instead of restarting for every start, keep a single window `[left..right]` and a running `total` of its elements. `right` grows the window by one element; while the window is valid (`total ≥ target`), record its length and shrink from the left.\n\nEvery index enters and leaves the window at most once, so the whole scan is O(n).",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 2, 4, 3],
              pointers: [{ name: "left", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "7" },
                { name: "total", value: "0" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Grow: 2 + 3 + 1 = 6",
          body:
            "`right` walks forward adding elements: 2, then 5, then 6 at `right = 2`. The window `[0..2]` sums to 6, still below 7, so the `while` does not run - keep growing.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 2, 4, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "2+3",
              op: "+",
              right: "1",
              result: "6",
              verdict: "too-small",
              verdictText: "6 < target 7 → keep growing",
            },
          ],
        },
        {
          title: "right = 3: 6 + 2 = 8",
          body:
            "Add `nums[3] = 2`: `total = 8`. The window `[0..3]` is valid for the first time, so the `while` runs: length `3 - 0 + 1 = 4` → `best = 4`.\n\nThe next step tries to shrink it - a shorter valid window would be even better.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 2, 4, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              left: "6",
              op: "+",
              right: "2",
              result: "8",
              verdict: "match",
              verdictText: "8 ≥ 7 → enter while",
            },
            { kind: "vars", items: [{ name: "length", value: "4" }, { name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Shrink: 8 − 2 = 6 → stop",
          body:
            "The `while` loop removes the leftmost element: `total = 8 - 2 = 6` and `left = 1`. Now `6 < 7`, the window is too small, so the loop stops.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 2, 4, 3],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            {
              kind: "calc",
              left: "8",
              op: "−",
              right: "2",
              result: "6",
              verdict: "too-small",
              verdictText: "6 < 7 → stop shrinking",
            },
          ],
        },
        {
          title: "right = 4: 6 + 4 = 10",
          body:
            "Add 4: `total = 10 ≥ 7` again. Length `4 - 1 + 1 = 4`, so `best = min(4, 4) = 4` - no improvement, but the window is valid.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 2, 4, 3],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 4 },
            },
            {
              kind: "calc",
              left: "6",
              op: "+",
              right: "4",
              result: "10",
              verdict: "match",
              verdictText: "10 ≥ 7 → enter while",
            },
            { kind: "vars", items: [{ name: "length", value: "4" }, { name: "best", value: "4" }] },
          ],
        },
        {
          title: "Shrink: 10 − 3 = 7",
          body:
            "Remove `nums[1] = 3`: `total = 7`, `left = 2`. The window is still valid (`7 ≥ 7`), so the `while` runs again - and the next length will be `4 - 2 + 1 = 3`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 2, 4, 3],
              states: { 0: "out", 1: "out", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 2, to: 4 },
            },
            {
              kind: "calc",
              left: "10",
              op: "−",
              right: "3",
              result: "7",
              verdict: "match",
              verdictText: "7 ≥ 7 → keep shrinking",
            },
          ],
        },
        {
          title: "Shrink: 7 − 1 = 6 → best 3",
          body:
            "At the top of the next iteration, length `4 - 2 + 1 = 3` beats 4: `best = 3`. Then remove `nums[2] = 1`: `total = 6`, `left = 3`, and the window is no longer valid.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 2, 4, 3],
              states: { 0: "out", 1: "out", 2: "out", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
            {
              kind: "calc",
              left: "7",
              op: "−",
              right: "1",
              result: "6",
              verdict: "too-small",
              verdictText: "6 < 7 → stop shrinking",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "right = 5: 6 + 3 = 9",
          body: "Add 3: `total = 9 ≥ 7`. Length `5 - 3 + 1 = 3`, so `best = min(3, 3) = 3`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 2, 4, 3],
              states: { 0: "out", 1: "out", 2: "out", 3: "visited", 4: "visited", 5: "active" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 5, tone: "mint" },
              ],
              window: { from: 3, to: 5 },
            },
            {
              kind: "calc",
              left: "6",
              op: "+",
              right: "3",
              result: "9",
              verdict: "match",
              verdictText: "9 ≥ 7 → enter while",
            },
            { kind: "vars", items: [{ name: "length", value: "3" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "Shrink: 9 − 2 = 7",
          body:
            "Remove `nums[3] = 2`: `total = 7`, `left = 4`. Still valid, so the loop continues - and the next length `5 - 4 + 1 = 2` will beat 3.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 2, 4, 3],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "visited", 5: "active" },
              pointers: [
                { name: "left", index: 4 },
                { name: "right", index: 5, tone: "mint" },
              ],
              window: { from: 4, to: 5 },
            },
            {
              kind: "calc",
              left: "9",
              op: "−",
              right: "2",
              result: "7",
              verdict: "match",
              verdictText: "7 ≥ 7 → keep shrinking",
            },
          ],
        },
        {
          title: "Shrink: 7 − 4 = 3 → best 2",
          body:
            "Record length `5 - 4 + 1 = 2`: `best = 2`. Then remove `nums[4] = 4`: `total = 3`, `left = 5`, no longer valid → stop. `right` has no more elements.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 2, 4, 3],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "active" },
              pointers: [
                { name: "left", index: 5 },
                { name: "right", index: 5, tone: "mint" },
              ],
              window: { from: 5, to: 5 },
            },
            {
              kind: "calc",
              left: "7",
              op: "−",
              right: "4",
              result: "3",
              verdict: "too-small",
              verdictText: "3 < 7 → stop shrinking",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "The scan is over and `best = 2` - the window `[4,3]` at indices 4..5. Every element was added once and removed at most once, so the total work is O(n).",
          pseudoLine: 8,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why O(n)",
            text: "right moves n times and left moves at most n times - 2n window operations, each O(1).",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 2, 4, 3],
              states: { 4: "found", 5: "found" },
              window: { from: 4, to: 5 },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
