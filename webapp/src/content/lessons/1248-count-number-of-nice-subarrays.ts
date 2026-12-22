import type { Lesson } from "../../lib/types";

export const countNumberOfNiceSubarrays: Lesson = {
  question: 1248,
  statement:
    "Given an array of integers `nums` and an integer `k`, a continuous subarray is called **nice** if it contains exactly `k` odd numbers. Return the number of nice subarrays.",
  example: {
    input: "nums = [1,1,2,1,1], k = 3",
    output: "2",
    explanation:
      "The odd numbers sit at indices 0, 1, 3 and 4. Exactly 3 odds appear in [0..3] = [1,1,2,1] and [1..4] = [1,2,1,1].",
  },
  tags: ["Array", "Hash Table", "Sliding Window", "Prefix Sum", "Counting"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "Try every window and count its odd numbers by hand.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in 0..n-1:",
        "    odds = 0",
        "    for j in i..n-1:",
        "        odds += nums[j] % 2",
        "        if odds == k: count += 1",
        "return count",
      ],
      code: `def number_of_subarrays(nums, k):
    n, count = len(nums), 0
    for i in range(n):
        odds = 0
        for j in range(i, n):
            odds += nums[j] % 2
            if odds == k:
                count += 1
    return count`,
      steps: [
        {
          title: "Every start, every end",
          body:
            "A subarray is any contiguous window `[i..j]`. With `n = 5` there are `5·6/2 = 15` of them, and the brute force checks each one.\n\nFix the start `i = 0`, reset the odd counter, and let `j` walk right one cell at a time.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "odds", value: "0" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 0: odds = 0 + 1",
          body:
            "`nums[0] = 1` is odd, and `1 % 2 = 1`, so the odd counter becomes 1. The window `[0..0]` holds `[1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              label: "odds += nums[j] % 2",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            { kind: "vars", items: [{ name: "odds", value: "1" }] },
          ],
        },
        {
          title: "j = 1: odds = 1 + 1",
          body:
            "`nums[1] = 1` is odd as well, so `1 + 1 = 2`. The window grows to `[0..1]` = `[1,1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "visited", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              label: "odds += nums[j] % 2",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            { kind: "vars", items: [{ name: "odds", value: "2" }] },
          ],
        },
        {
          title: "j = 2: even adds 0",
          body:
            "`nums[2] = 2` is even: `2 % 2 = 0`. The counter stays at 2 - even numbers can never help reach `k` odds.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              label: "odds += nums[j] % 2",
              left: "2",
              op: "+",
              right: "0",
              result: "2",
            },
            { kind: "vars", items: [{ name: "odds", value: "2" }] },
          ],
        },
        {
          title: "j = 3: odds = 2 + 1 = 3",
          body:
            "The odd at index 3 makes `2 + 1 = 3`, which is exactly `k`. The window `[0..3]` = `[1,1,2,1]` is the first nice subarray.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              label: "odds += nums[j] % 2",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "odds == k",
            },
            { kind: "vars", items: [{ name: "odds", value: "3" }] },
          ],
        },
        {
          title: "count = 1",
          body:
            "The equality test passed, so `count` is incremented. This decision only happens because the previous step showed `3 == 3`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 3 },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 1: odds = 2 + 1 = 3",
          body:
            "At `i = 0` the last element pushed `odds` to 4, so that start is done. `i` moves to 1 and the counter restarts: `j = 1, 2, 3` give odds 1, 1, 2, and the odd at index 4 makes `2 + 1 = 3`.\n\nThe window `[1..4]` = `[1,2,1,1]` is nice too.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 4 },
            },
            {
              kind: "calc",
              label: "odds += nums[j] % 2",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "odds == k again",
            },
            { kind: "vars", items: [{ name: "odds", value: "3" }] },
          ],
        },
        {
          title: "count = 2",
          body: "Second match, so `count` goes from 1 to 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 4 },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "The remaining starts cannot reach 3 odds: `[2..4]` has 2, `[3..4]` has 2 and `[4..4]` has 1. All 15 windows were checked, so the answer is 2.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "found", 1: "found", 2: "muted", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "two windows with exactly 3 odds" },
          ],
        },
      ],
    },
    {
      id: "sliding-window-at-most",
      name: "Sliding window (at most k)",
      tagline: "Count windows with ≤ k odds, subtract windows with ≤ k−1 odds.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "def at_most(limit):",
        "    total = left = odds = 0",
        "    for right, x in nums:",
        "        odds += x % 2",
        "        while odds > limit:",
        "            odds -= nums[left] % 2",
        "            left += 1",
        "        total += right - left + 1",
        "    return total",
        "answer = at_most(k) - at_most(k - 1)",
      ],
      code: `def number_of_subarrays(nums, k):
    def at_most(limit):
        total = left = odds = 0
        for right, x in enumerate(nums):
            odds += x % 2
            while odds > limit:
                odds -= nums[left] % 2
                left += 1
            total += right - left + 1
        return total
    return at_most(k) - at_most(k - 1)`,
      steps: [
        {
          title: "Exactly k = at most k − at most k−1",
          body:
            "Counting windows with *exactly* k odds is awkward. Counting windows with *at most* a limit is a classic sliding window, because raising the limit only ever adds windows.\n\nEvery window with ≤ k−1 odds appears in both counts, so `at_most(k) − at_most(k−1)` leaves exactly the windows with k odds.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "at_most(3)", value: "?" },
                { name: "at_most(2)", value: "?" },
              ],
            },
          ],
        },
        {
          title: "limit 3 · right = 2: total = 6",
          body:
            "For a fixed `right`, the window `[left..right]` is the longest suffix with ≤ limit odds, and every shorter suffix is valid too: `right − left + 1` windows end here.\n\nWith `left = 0`: at `right = 0, 1, 2` that is 1, 2 and 3 windows → `total = 1 + 2 + 3 = 6`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "odds", value: "2" },
                { name: "total", value: "1 + 2 + 3 = 6" },
              ],
            },
          ],
        },
        {
          title: "right = 3: odds = 2 + 1",
          body:
            "`nums[3] = 1` is odd, so the odd count becomes `2 + 1 = 3`. Compute it first - the limit check comes next.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "3 ≤ 3 → total = 10",
          body:
            "The count does not exceed the limit, so the window stays `[0..3]`. Four suffixes end at index 3: `3 − 0 + 1 = 4`.\n\n`total = 6 + 4 = 10`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              label: "new windows: right − left + 1",
              left: "3 − 0",
              op: "+",
              right: "1",
              result: "4",
            },
            { kind: "vars", items: [{ name: "total", value: "10" }] },
          ],
        },
        {
          title: "right = 4: odds = 3 + 1",
          body:
            "Another odd element: `3 + 1 = 4`. This time the count exceeds the limit.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > limit 3",
            },
          ],
        },
        {
          title: "4 > 3 → drop nums[0]",
          body:
            "While the odd count is too big, the left edge must move. `nums[0] = 1` is odd, so removing it gives `4 − 1 = 3`, and `left` becomes 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 4 },
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "odds", value: "3" }] },
          ],
        },
        {
          title: "Add 4 more → at_most(3) = 14",
          body:
            "The window `[1..4]` has 3 odds, so its suffixes ending at 4 number `4 − 1 + 1 = 4`. `total = 10 + 4 = 14`.\n\nThat is the first half of the subtraction.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 4 },
            },
            { kind: "vars", items: [{ name: "at_most(3)", value: "14", state: "found" }] },
          ],
        },
        {
          title: "limit 2 · right = 3: odds = 2 + 1",
          body:
            "The helper restarts for `limit = 2`: `left = 0`, `odds = 0`, `total = 0`. Up to `right = 2` the odds are 2, so at `right = 3` we compute `2 + 1 = 3` - over the limit of 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > limit 2",
            },
          ],
        },
        {
          title: "Shrink → total = 9",
          body:
            "Remove `nums[0]` (odd): `3 − 1 = 2`, `left` becomes 1. Three suffixes of `[1..3]` are now valid, so `total = 6 + 3 = 9`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "6 + 3 = 9" }] },
          ],
        },
        {
          title: "right = 4: odds = 2 + 1",
          body: "The last element is odd again: `2 + 1 = 3`, once more above the limit of 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 4 },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > limit 2",
            },
          ],
        },
        {
          title: "Shrink → at_most(2) = 12",
          body:
            "Remove `nums[1]` (odd): `3 − 1 = 2`, `left` becomes 2. Three suffixes of `[2..4]` are valid: `total = 9 + 3 = 12`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "out", 1: "out", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 2, to: 4 },
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "at_most(2)", value: "12", state: "found" }] },
          ],
        },
        {
          title: "14 − 12 = 2",
          body:
            "Windows with at most 3 odds: 14. Windows with at most 2 odds: 12. The difference counts the windows with exactly 3 odds: `14 − 12 = 2`.\n\nBoth helpers run in O(n) with O(1) extra space.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "14",
              op: "−",
              right: "12",
              result: "2",
              verdict: "match",
              verdictText: "exactly 3 odds",
            },
            { kind: "answer", label: "return", value: "2", sub: "at_most(3) − at_most(2)" },
          ],
        },
      ],
    },
    {
      id: "prefix-hash",
      name: "Prefix odd-count + hash",
      tagline: "A window has k odds when two prefixes differ by k - count matching prefixes.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "count = {0: 1}          # odd prefix → times seen",
        "prefix = answer = 0",
        "for x in nums:",
        "    prefix += x % 2",
        "    answer += count.get(prefix - k, 0)",
        "    count[prefix] = count.get(prefix, 0) + 1",
        "return answer",
      ],
      code: `def number_of_subarrays(nums, k):
    count = {0: 1}
    prefix = answer = 0
    for x in nums:
        prefix += x % 2
        answer += count.get(prefix - k, 0)
        count[prefix] = count.get(prefix, 0) + 1
    return answer`,
      steps: [
        {
          title: "A window is a difference of prefixes",
          body:
            "`prefix` = odd numbers seen so far. A window `(i..j]` holds `prefix[j] − prefix[i]` odds, so it holds exactly k when `prefix[i] = prefix[j] − k`.\n\n`count` remembers how many prefixes had each odd count; the seed `{0: 1}` stands for the empty prefix.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 2, 1, 1] },
            { kind: "hash", label: "count", entries: [{ key: "0", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "prefix", value: "0" },
                { name: "answer", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 1: prefix = 0 + 1",
          body: "The first element is odd, so the running odd count becomes 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "hash", label: "count", entries: [{ key: "0", value: "1" }] },
          ],
        },
        {
          title: "Need 1 − 3 = −2 → miss",
          body:
            "To close a nice window here, an earlier prefix would need `1 − 3 = −2` odds - impossible, the count never goes negative. `count.get` returns 0, so `answer` stays 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "1", op: "−", right: "3", result: "−2" },
            { kind: "hash", label: "count", entries: [{ key: "0", value: "1" }] },
            { kind: "vars", items: [{ name: "answer", value: "0" }] },
          ],
        },
        {
          title: "Remember prefix 1",
          body:
            "`count[1] = count.get(1, 0) + 1 = 1`. One prefix so far has exactly 1 odd.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "visited" },
            },
            { kind: "hash", label: "count", entries: [{ key: "0", value: "1" }, { key: "1", value: "1", state: "new" }] },
          ],
        },
        {
          title: "x = 1: prefix = 1 + 1",
          body: "The second odd pushes the prefix to 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "hash", label: "count", entries: [{ key: "0", value: "1" }, { key: "1", value: "1" }] },
          ],
        },
        {
          title: "Need 2 − 3 = −1 → still a miss",
          body:
            "Again negative, so no earlier prefix can match and `answer` stays 0. The prefix is then stored: `count[2] = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "2", op: "−", right: "3", result: "−1" },
            { kind: "hash", label: "count", entries: [{ key: "0", value: "1" }, { key: "1", value: "1" }, { key: "2", value: "1", state: "new" }] },
          ],
        },
        {
          title: "x = 2: even → prefix stays 2",
          body:
            "`2 % 2 = 0`, so the prefix remains 2 - and `count[2]` becomes 2, meaning two prefixes now share odd count 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", left: "2", op: "+", right: "0", result: "2" },
            { kind: "hash", label: "count", entries: [{ key: "0", value: "1" }, { key: "1", value: "1" }, { key: "2", value: "2", state: "new" }] },
          ],
        },
        {
          title: "x = 1: prefix = 2 + 1",
          body: "The odd at index 3 brings the prefix to 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "hash", label: "count", entries: [{ key: "0", value: "1" }, { key: "1", value: "1" }, { key: "2", value: "2" }] },
          ],
        },
        {
          title: "Need 3 − 3 = 0 → found",
          body:
            "`count[0] = 1`: one earlier prefix had 0 odds - the empty prefix. So exactly one window ending at index 3 has 3 odds, namely `[0..3]`.\n\n`answer = 0 + 1 = 1`, and the prefix is stored: `count[3] = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
            },
            { kind: "calc", left: "3", op: "−", right: "3", result: "0", verdict: "match", verdictText: "count[0] = 1" },
            { kind: "hash", label: "count", entries: [{ key: "0", value: "1", state: "found" }, { key: "1", value: "1" }, { key: "2", value: "2" }, { key: "3", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "answer", value: "1", state: "found" }] },
          ],
        },
        {
          title: "x = 1: prefix = 3 + 1",
          body: "The last odd pushes the prefix to 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            { kind: "hash", label: "count", entries: [{ key: "0", value: "1" }, { key: "1", value: "1" }, { key: "2", value: "2" }, { key: "3", value: "1" }] },
          ],
        },
        {
          title: "Need 4 − 3 = 1 → found",
          body:
            "`count[1] = 1`, so one window ending at index 4 has exactly 3 odds: `[1..4]`. `answer = 1 + 1 = 2`, and `count[4]` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 1, to: 4 },
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1", verdict: "match", verdictText: "count[1] = 1" },
            { kind: "hash", label: "count", entries: [{ key: "0", value: "1" }, { key: "1", value: "1", state: "found" }, { key: "2", value: "2" }, { key: "3", value: "1" }, { key: "4", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "answer", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return answer = 2",
          body:
            "Each prefix is computed once and looked up once in O(1) average time. The two nice windows were counted exactly when their right end was processed.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "count (final)",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1" },
                { key: "2", value: "2" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "odd-positions",
      name: "Odd positions",
      tagline: "Only the odd indices matter: slide a k-wide block over them and multiply the gaps.",
      time: "O(n)",
      space: "O(m), m = number of odd elements",
      pseudocode: [
        "positions = [-1] + odd indices + [n]",
        "answer = 0",
        "for i in 1..len(positions)-k-1:",
        "    left_gap = positions[i] - positions[i-1]",
        "    right_gap = positions[i+k] - positions[i+k-1]",
        "    answer += left_gap * right_gap",
        "return answer",
      ],
      code: `def number_of_subarrays(nums, k):
    positions = [-1] + [i for i, x in enumerate(nums) if x % 2] + [len(nums)]
    answer = 0
    for i in range(1, len(positions) - k):
        left_gap = positions[i] - positions[i - 1]
        right_gap = positions[i + k] - positions[i + k - 1]
        answer += left_gap * right_gap
    return answer`,
      steps: [
        {
          title: "Where are the odd numbers?",
          body:
            "A nice subarray must contain exactly k odd numbers, so only the odd positions matter. Collect them and pad the list with sentinels - `-1` on the left and `n = 5` on the right - so every gap has a boundary.\n\n`positions = [-1, 0, 1, 3, 4, 5]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "found", 1: "found", 3: "found", 4: "found", 2: "muted" },
            },
            {
              kind: "array",
              label: "positions",
              values: [-1, 0, 1, 3, 4, 5],
              caption: "odd indices with sentinels: -1 before the start, 5 after the end",
              states: { 0: "muted", 5: "muted" },
            },
          ],
        },
        {
          title: "Block 1 · left gap: 0 − (−1)",
          body:
            "The first block of 3 odds is at positions 0, 1 and 3. A window using them must start after the previous odd (−1) and at or before 0: `0 − (−1) = 1` choice - start at 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "active", 1: "active", 3: "active", 2: "muted" },
            },
            {
              kind: "array",
              label: "positions",
              values: [-1, 0, 1, 3, 4, 5],
              states: { 0: "compare", 1: "active", 2: "active", 3: "active", 4: "muted", 5: "muted" },
            },
            { kind: "calc", left: "0", op: "−", right: "(−1)", result: "1" },
          ],
        },
        {
          title: "Block 1 · right gap: 4 − 3",
          body:
            "Symmetrically, the window must end at or after 3 but before the next odd at 4: `4 − 3 = 1` choice - end at 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "active", 1: "active", 3: "active", 2: "muted" },
            },
            {
              kind: "array",
              label: "positions",
              values: [-1, 0, 1, 3, 4, 5],
              states: { 0: "muted", 1: "active", 2: "active", 3: "active", 4: "compare", 5: "muted" },
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
          ],
        },
        {
          title: "1 × 1 = 1 subarray",
          body:
            "Every start choice pairs with every end choice: `1 × 1 = 1`. That single window is `[0..3]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "muted" },
              window: { from: 0, to: 3 },
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "answer", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Block 2 · left gap: 1 − 0",
          body:
            "The next block is the odds at 1, 3 and 4. Start choices: after 0, at or before 1 → `1 − 0 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "out", 1: "active", 3: "active", 4: "active" },
            },
            {
              kind: "array",
              label: "positions",
              values: [-1, 0, 1, 3, 4, 5],
              states: { 0: "muted", 1: "compare", 2: "active", 3: "active", 4: "active", 5: "muted" },
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
          ],
        },
        {
          title: "Block 2 · right gap: 5 − 4",
          body:
            "End choices: at or after 4, before the sentinel 5 → `5 − 4 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "out", 1: "active", 3: "active", 4: "active" },
            },
            {
              kind: "array",
              label: "positions",
              values: [-1, 0, 1, 3, 4, 5],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active", 4: "compare", 5: "active" },
            },
            { kind: "calc", left: "5", op: "−", right: "4", result: "1" },
          ],
        },
        {
          title: "1 × 1 = 1 → answer 2",
          body:
            "The second block contributes one window too, `[1..4]`, so `answer = 1 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 1, 1],
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 1, to: 4 },
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "answer", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "`i` only ran over 1 and 2 (`range(1, 6 − 3)`), and each odd position was used a constant number of times - linear time, no window bookkeeping at all.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "positions",
              values: [-1, 0, 1, 3, 4, 5],
              states: { 0: "muted", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "one window per 3-odd block" },
          ],
        },
      ],
    },
  ],
};
