import type { Lesson } from "../../lib/types";

export const partitionToKEqualSumSubsets: Lesson = {
  question: 698,
  statement:
    "Given an integer array `nums` and an integer `k`, return `true` if it is possible to divide `nums` into `k` non-empty subsets whose sums are all equal.",
  example: {
    input: "nums = [4, 3, 2, 3, 5, 2, 1], k = 4",
    output: "true",
    explanation: "The total is 20, so each of the 4 subsets must sum to 5: [5], [4, 1], [3, 2], [3, 2].",
  },
  tags: ["Array", "Backtracking", "Bitmask", "Memoization"],
  approaches: [
    {
      id: "assign-every-element",
      name: "Assign every element",
      tagline: "Put each number into one of k buckets, recurse, and only check the buckets at the very end.",
      time: "O(kⁿ)",
      space: "O(n) recursion",
      pseudocode: [
        "total = sum(nums)",
        "if total % k != 0: return False",
        "target = total // k",
        "def place(i, buckets):",
        "    if i == len(nums):",
        "        return all(b == target for b in buckets)",
        "    for b in range(k):",
        "        buckets[b] += nums[i]",
        "        if place(i + 1, buckets): return True",
        "        buckets[b] -= nums[i]",
        "    return False",
        "return place(0, [0] * k)",
      ],
      code: `def can_partition_k_subsets(nums, k):
    total = sum(nums)
    if total % k != 0:
        return False
    target = total // k

    def place(i, buckets):
        if i == len(nums):
            return all(b == target for b in buckets)
        for b in range(k):
            buckets[b] += nums[i]
            if place(i + 1, buckets):
                return True
            buckets[b] -= nums[i]
        return False

    return place(0, [0] * k)`,
      steps: [
        {
          title: "Total = 4+3+2+3+5+2+1 = 20",
          body:
            "Every valid partition splits the array into `k` groups of equal sum - so each group must sum to `total / k`, and that number is worth computing first.\n\nAdd everything up: 4 + 3 + 2 + 3 + 5 + 2 + 1 = 20.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [4, 3, 2, 3, 5, 2, 1] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "20", state: "found" },
                { name: "k", value: "4" },
                { name: "n", value: "7" },
              ],
            },
          ],
        },
        {
          title: "20 % 4 = 0 → keep going",
          body: "If the total is not divisible by `k`, no equal split can exist and we could stop immediately. Here the remainder is 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "divisibility", left: "20", op: "%", right: "4", result: "0", verdict: "match", verdictText: "no remainder → a partition may exist" },
          ],
        },
        {
          title: "target = 20 // 4 = 5",
          body: "Each of the 4 subsets must sum to exactly 5. That single number drives the whole search.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "target", left: "20", op: "//", right: "4", result: "5", verdict: "match", verdictText: "each subset must sum to 5" },
          ],
        },
        {
          title: "place(0): 4 → bucket 0",
          body:
            "The recursive idea is brutally literal: every element picks a bucket. Element `nums[0] = 4` goes into bucket 0 first, then we recurse on element 1.\n\nThere is no check yet - any bucket accepts anything.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "array", label: "buckets", values: [4, 0, 0, 0], states: { 0: "active" } },
            { kind: "frames", label: "call stack", frames: [{ name: "place(0)", args: "i=0 · put 4 in bucket 0", state: "active" }] },
          ],
        },
        {
          title: "place(1): 3 → bucket 0 too",
          body:
            "The next element also tries bucket 0 first: `4 + 3 = 7`. That already exceeds the target of 5, but the naive code never looks - it simply recurses.\n\nThis is exactly why the easy approach is slow: it walks into dead ends instead of pruning them.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "array", label: "buckets", values: [7, 0, 0, 0], states: { 0: "compare" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place(1)", args: "i=1 · 7 in bucket 0", state: "active" },
                { name: "place(0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "7 > target 5", value: "not checked", state: "muted" }] },
          ],
        },
        {
          title: "All the way down: [20, 0, 0, 0]",
          body:
            "Every remaining element also lands in bucket 0: the bucket grows 9 → 12 → 17 → 19 → 20. After 7 placements the recursion is at the base case `i == 7`.\n\nNothing has been validated so far.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "buckets", values: [20, 0, 0, 0], states: { 0: "compare", 1: "muted", 2: "muted", 3: "muted" } },
            {
              kind: "vars",
              items: [
                { name: "i", value: "7 = len(nums)", state: "found" },
                { name: "checks so far", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Leaf check: 20 ≠ 5 → False",
          body:
            "Only now does the code look at the buckets: `all(b == target for b in buckets)` compares 20, 0, 0, 0 with 5. The first bucket already fails, so the leaf returns False.\n\nThe recursion backtracks: undo the last placement and try the next bucket for that element.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "buckets", values: [20, 0, 0, 0], states: { 0: "compare" } },
            {
              kind: "vars",
              items: [
                { name: "target", value: "5" },
                { name: "all(b == 5)", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Backtrack, then 1 → bucket 1",
          body:
            "After the failure the last element is removed again (`20 - 1 = 19`) and retried in the next bucket: `[19, 1, 0, 0]`. Another leaf, another check - 1 is not 5 either.\n\nEvery combination of buckets is tried this way, one leaf at a time.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "array", label: "buckets", values: [19, 1, 0, 0], states: { 0: "visited", 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "undo", value: "20 − 1 = 19", state: "muted" },
                { name: "next b", value: "b = 1" },
              ],
            },
          ],
        },
        {
          title: "How many leaves? 4⁷ = 16 384",
          body:
            "Each of the 7 elements chooses one of 4 buckets, so the recursion tree has `4⁷ = 16 384` leaves - and nearly every one is checked only to be thrown away.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "leaf assignments", left: "4", op: "^", right: "7", result: "16384", verdictText: "kⁿ combinations, almost all wrong" },
          ],
        },
        {
          title: "A balanced leaf: [5, 5, 5, 5]",
          body:
            "Eventually the search reaches a leaf where every bucket is exactly full: 5 in bucket 3, 4 + 1 in bucket 0, 3 + 2 in bucket 1 and 3 + 2 in bucket 2.\n\nNow `all(b == 5)` is True and the leaf returns True.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "buckets", values: [5, 5, 5, 5], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            {
              kind: "hash",
              label: "one assignment that works",
              entries: [
                { key: "bucket 0", value: "4 + 1" },
                { key: "bucket 1", value: "3 + 2" },
                { key: "bucket 2", value: "3 + 2" },
                { key: "bucket 3", value: "5" },
              ],
            },
            { kind: "vars", items: [{ name: "all(b == 5)", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Return true",
          body:
            "One successful leaf is enough: `return True` propagates up through every waiting frame. The answer is true, but finding it cost thousands of pointless leaves.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "k = 4 subsets of sum 5 · correct but exponential" }],
        },
      ],
    },
    {
      id: "bucket-backtracking",
      name: "Bucket backtracking with pruning",
      tagline: "Same buckets, but sort big values first, skip any bucket that would overflow, and undo after every dead end.",
      time: "O(k^(n−k) · k!)",
      space: "O(n) recursion",
      pseudocode: [
        "total = sum(nums)",
        "if total % k or max(nums) > total // k: return False",
        "target = total // k",
        "nums.sort(reverse=True)",
        "buckets = [0] * k",
        "def place(i):",
        "    if i == len(nums): return True",
        "    for b in range(k):",
        "        if buckets[b] + nums[i] > target: continue",
        "        buckets[b] += nums[i]",
        "        if place(i + 1): return True",
        "        buckets[b] -= nums[i]",
        "        if buckets[b] == 0: break",
        "    return False",
        "return place(0)",
      ],
      code: `def can_partition_k_subsets(nums, k):
    total = sum(nums)
    if total % k != 0 or max(nums) > total // k:
        return False
    target = total // k
    nums.sort(reverse=True)
    buckets = [0] * k

    def place(i):
        if i == len(nums):
            return True
        for b in range(k):
            if buckets[b] + nums[i] > target:
                continue
            buckets[b] += nums[i]
            if place(i + 1):
                return True
            buckets[b] -= nums[i]
            if buckets[b] == 0:
                break
        return False

    return place(0)`,
      steps: [
        {
          title: "Sort big values first",
          body:
            "The same bucket assignment, with two changes: never place into a bucket that would overflow, and undo a placement as soon as the branch below fails.\n\nSorting descending is the cheapest win: `[5, 4, 3, 3, 2, 2, 1]`. Big numbers have few legal buckets, so conflicts surface near the root instead of at a leaf.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [5, 4, 3, 3, 2, 2, 1],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
            },
            { kind: "vars", items: [{ name: "target", value: "5" }, { name: "buckets", value: "[0, 0, 0, 0]" }] },
          ],
        },
        {
          title: "place(0): 0 + 5 = 5 ≤ 5",
          body: "For `5` check bucket 0: the sum after placing would be `0 + 5 = 5`, which does not exceed the target - so it is allowed.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "buckets[0] + 5", left: "0", op: "+", right: "5", result: "5", verdict: "match", verdictText: "5 ≤ target 5 → place" },
            { kind: "array", label: "buckets", values: [5, 0, 0, 0], states: { 0: "active" } },
            { kind: "frames", label: "call stack", frames: [{ name: "place(0)", args: "i=0 · x=5 → b0", state: "active" }] },
          ],
        },
        {
          title: "place(1): 5 + 4 = 9 > 5 → skip",
          body:
            "Next element `4`. Bucket 0 already holds 5, and `5 + 4 = 9` overflows the target, so this bucket is rejected before anything is written. This check is what the naive version was missing.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "buckets[0] + 4", left: "5", op: "+", right: "4", result: "9", verdict: "too-big", verdictText: "9 > target 5 → continue" },
            { kind: "array", label: "buckets", values: [5, 0, 0, 0], states: { 0: "out" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place(1)", args: "i=1 · x=4 · b=0", state: "active" },
                { name: "place(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "bucket 1: 0 + 4 = 4 ≤ 5",
          body: "Bucket 1 is empty, so `0 + 4 = 4` fits. Place it and recurse.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "buckets[1] + 4", left: "0", op: "+", right: "4", result: "4", verdict: "match", verdictText: "4 ≤ target 5 → place" },
            { kind: "array", label: "buckets", values: [5, 4, 0, 0], states: { 0: "found", 1: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place(1)", args: "i=1 · x=4 → b1", state: "active" },
                { name: "place(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "place(2): 5 + 3 and 4 + 3 overflow",
          body:
            "Element `3`. Bucket 0: `5 + 3 = 8` - too big. Bucket 1: `4 + 3 = 7` - too big. Both are skipped without touching the array.\n\nThe pruning turns a blind branch into two instant rejections.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "buckets[0] + 3", left: "5", op: "+", right: "3", result: "8", verdict: "too-big", verdictText: "8 > 5" },
            { kind: "calc", label: "buckets[1] + 3", left: "4", op: "+", right: "3", result: "7", verdict: "too-big", verdictText: "7 > 5" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place(2)", args: "i=2 · x=3", state: "active" },
                { name: "place(1)", args: "waiting", state: "waiting" },
                { name: "place(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "bucket 2: 0 + 3 = 3 ≤ 5",
          body: "Bucket 2 is empty: `0 + 3 = 3` fits. Buckets are now `[5, 4, 3, 0]`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "buckets[2] + 3", left: "0", op: "+", right: "3", result: "3", verdict: "match", verdictText: "3 ≤ target 5 → place" },
            { kind: "array", label: "buckets", values: [5, 4, 3, 0], states: { 0: "found", 1: "found", 2: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place(2)", args: "i=2 · x=3 → b2", state: "active" },
                { name: "place(1)", args: "waiting", state: "waiting" },
                { name: "place(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "place(3): 3 + 3 = 6 > 5 → skip",
          body:
            "The second `3` cannot join the first one: `3 + 3 = 6` overflows bucket 2. It has to start a fresh bucket.\n\nWithout this check the two 3s would sit together and every leaf below would be wasted work.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "buckets[2] + 3", left: "3", op: "+", right: "3", result: "6", verdict: "too-big", verdictText: "6 > target 5 → continue" },
            { kind: "array", label: "buckets", values: [5, 4, 3, 0], states: { 2: "out" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place(3)", args: "i=3 · x=3", state: "active" },
                { name: "place(2)", args: "waiting", state: "waiting" },
                { name: "place(1)", args: "waiting", state: "waiting" },
                { name: "place(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "bucket 3: 0 + 3 = 3 ≤ 5",
          body: "Bucket 3 is empty, so the 3 fits there: `[5, 4, 3, 3]`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "buckets[3] + 3", left: "0", op: "+", right: "3", result: "3", verdict: "match", verdictText: "3 ≤ target 5 → place" },
            { kind: "array", label: "buckets", values: [5, 4, 3, 3], states: { 0: "found", 1: "found", 2: "found", 3: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place(3)", args: "i=3 · x=3 → b3", state: "active" },
                { name: "place(2)", args: "waiting", state: "waiting" },
                { name: "place(1)", args: "waiting", state: "waiting" },
                { name: "place(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "place(4): 3 + 2 = 5 → full",
          body:
            "Element `2`. Buckets 0 and 1 overflow, but bucket 2 has room for exactly one more: `3 + 2 = 5`. The bucket is now complete.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "buckets[2] + 2", left: "3", op: "+", right: "2", result: "5", verdict: "match", verdictText: "5 == target → bucket full" },
            { kind: "array", label: "buckets", values: [5, 4, 5, 3], states: { 0: "found", 1: "visited", 2: "found", 3: "visited" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place(4)", args: "i=4 · x=2 → b2", state: "active" },
                { name: "place(3)", args: "waiting", state: "waiting" },
                { name: "place(2)", args: "waiting", state: "waiting" },
                { name: "place(1)", args: "waiting", state: "waiting" },
                { name: "place(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "place(5): 3 + 2 = 5 → full",
          body: "The second 2 fills bucket 3 the same way: `3 + 2 = 5`, giving `[5, 4, 5, 5]`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "buckets[3] + 2", left: "3", op: "+", right: "2", result: "5", verdict: "match", verdictText: "5 == target → bucket full" },
            { kind: "array", label: "buckets", values: [5, 4, 5, 5], states: { 0: "found", 1: "visited", 2: "found", 3: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place(5)", args: "i=5 · x=2 → b3", state: "active" },
                { name: "place(4)", args: "waiting", state: "waiting" },
                { name: "place(3)", args: "waiting", state: "waiting" },
                { name: "place(2)", args: "waiting", state: "waiting" },
                { name: "place(1)", args: "waiting", state: "waiting" },
                { name: "place(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "place(6): 4 + 1 = 5 → done",
          body:
            "The last element `1`: bucket 0 is full (`5 + 1 = 6`), but bucket 1 has exactly 1 of room left: `4 + 1 = 5`.\n\nAll buckets are now 5. The next call, `place(7)`, hits `i == len(nums)` and returns True.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "buckets[0] + 1", left: "5", op: "+", right: "1", result: "6", verdict: "too-big", verdictText: "6 > 5 → try next bucket" },
            { kind: "calc", label: "buckets[1] + 1", left: "4", op: "+", right: "1", result: "5", verdict: "match", verdictText: "5 == target → place" },
            { kind: "array", label: "buckets", values: [5, 5, 5, 5], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place(6)", args: "i=6 · x=1 → b1", state: "active" },
                { name: "place(5)", args: "waiting", state: "waiting" },
                { name: "place(4)", args: "waiting", state: "waiting" },
                { name: "place(3)", args: "waiting", state: "waiting" },
                { name: "place(2)", args: "waiting", state: "waiting" },
                { name: "place(1)", args: "waiting", state: "waiting" },
                { name: "place(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind → return true",
          body:
            "`place(7)` returns True, so every `if place(i + 1): return True` on the stack fires in turn and the answer bubbles all the way up.\n\nIf any branch had failed instead, line `buckets[b] -= nums[i]` would undo the placement, and `if buckets[b] == 0: break` stops trying other empty buckets - they are interchangeable.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "place(0)", args: "returns True", state: "returning" }],
            },
            { kind: "answer", label: "return", value: "true", sub: "sorted + pruned backtracking" },
          ],
        },
      ],
    },
    {
      id: "bitmask-dp",
      name: "Bitmask DP",
      tagline: "dp[mask] = how full the current bucket is after using exactly the elements in mask - fill 2ⁿ states once, no re-exploring.",
      time: "O(n · 2ⁿ)",
      space: "O(2ⁿ)",
      pseudocode: [
        "target = sum(nums) // k",
        "n = len(nums)",
        "dp = [-1] * (1 << n)",
        "dp[0] = 0",
        "for mask in range(1 << n):",
        "    if dp[mask] < 0: continue",
        "    for i in range(n):",
        "        if mask & (1 << i): continue",
        "        nxt = mask | (1 << i)",
        "        if dp[mask] + nums[i] <= target:",
        "            dp[nxt] = (dp[mask] + nums[i]) % target",
        "return dp[(1 << n) - 1] == 0",
      ],
      code: `def can_partition_k_subsets(nums, k):
    total = sum(nums)
    if total % k != 0:
        return False
    target = total // k
    n = len(nums)
    dp = [-1] * (1 << n)
    dp[0] = 0
    for mask in range(1 << n):
        if dp[mask] < 0:
            continue
        for i in range(n):
            if mask & (1 << i):
                continue
            nxt = mask | (1 << i)
            if dp[mask] + nums[i] <= target:
                dp[nxt] = (dp[mask] + nums[i]) % target
    return dp[(1 << n) - 1] == 0`,
      steps: [
        {
          title: "dp[mask] = current bucket fill",
          body:
            "A `mask` of used elements doesn't need to know *which* buckets were completed - only how full the bucket being filled right now is. Because every completed bucket summed to `target`, that one number is enough.\n\n`dp[mask]` stores that fill (0 to target), `-1` means unreachable. There are `2⁷ = 128` masks; `dp[0] = 0` starts with an empty bucket.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "dp", entries: [{ key: "0", value: "0", state: "new" }], emptyHint: "all other 127 entries are -1" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "masks", value: "2⁷ = 128" },
                { name: "target", value: "5" },
              ],
            },
          ],
        },
        {
          title: "mask 0 · add 4: dp[1] = 4",
          body:
            "From mask 0 (fill 0), take element 0 (value 4): `0 + 4 = 4` does not exceed 5, so mask 1 becomes reachable with a bucket holding 4.\n\nMask 1 is just the bit pattern `0000001`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 3, 5, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "dp[0] + 4", left: "0", op: "+", right: "4", result: "4", verdictText: "4 ≤ 5 → reachable" },
            { kind: "hash", label: "dp", entries: [{ key: "0", value: "0" }, { key: "1", value: "4", state: "new" }] },
          ],
        },
        {
          title: "mask 0 · add 5: dp[16] = 0",
          body:
            "Element 4 is the 5. `0 + 5 = 5` fits exactly, and `5 % 5 = 0` - the bucket is full, so the next element starts a fresh one.\n\nThat remainder is the whole trick: the fill wraps back to 0. Mask 16 is bit 4 set.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 3, 5, 2, 1],
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "dp[0] + 5", left: "0", op: "+", right: "5", result: "5", verdict: "match", verdictText: "5 ≤ 5 → reachable" },
            { kind: "vars", items: [{ name: "dp[16]", value: "(0 + 5) % 5 = 0", state: "found" }] },
          ],
        },
        {
          title: "mask 1 · add 3: 4 + 3 > 5",
          body:
            "Process mask 1 next (fill 4). Element 1 has value 3: `4 + 3 = 7` overflows the target, so this transition is rejected - mask 3 stays unreachable through this path.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "dp[1] + 3", left: "4", op: "+", right: "3", result: "7", verdict: "too-big", verdictText: "7 > 5 → skip" },
            { kind: "hash", label: "dp", entries: [{ key: "1", value: "4", state: "active" }] },
          ],
        },
        {
          title: "mask 1 · add 1: dp[65] = 0",
          body:
            "Element 6 has value 1: `4 + 1 = 5` fits, and `5 % 5 = 0` closes the bucket. Mask `1 | 64 = 65` is reachable with a fresh bucket.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "dp[1] + 1", left: "4", op: "+", right: "1", result: "5", verdict: "match", verdictText: "5 ≤ 5 → reachable" },
            { kind: "hash", label: "dp", entries: [{ key: "1", value: "4", state: "active" }, { key: "65", value: "0", state: "new" }] },
          ],
        },
        {
          title: "mask 2 · add 2: dp[6] = 0",
          body:
            "Mask 2 was reached from mask 0 with element 1 (3 in the bucket). Adding element 2 (value 2): `3 + 2 = 5` → the bucket closes, so `dp[6] = 0`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "dp[2] + 2", left: "3", op: "+", right: "2", result: "5", verdict: "match", verdictText: "5 ≤ 5 → reachable" },
            { kind: "hash", label: "dp", entries: [{ key: "2", value: "3", state: "active" }, { key: "6", value: "0", state: "new" }] },
          ],
        },
        {
          title: "mask 65 · add 3: dp[67] = 3",
          body:
            "Now a state with a closed bucket: mask 65 (fill 0). Add element 1 (value 3): `0 + 3 = 3`, so mask 67 is reachable with 3 in the new bucket.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "dp[65] + 3", left: "0", op: "+", right: "3", result: "3", verdictText: "3 ≤ 5 → reachable" },
            { kind: "hash", label: "dp", entries: [{ key: "65", value: "0", state: "active" }, { key: "67", value: "3", state: "new" }] },
          ],
        },
        {
          title: "mask 67 · add 2: dp[71] = 0",
          body: "From fill 3, element 2 (value 2): `3 + 2 = 5` → another bucket closes, `dp[71] = 0`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "dp[67] + 2", left: "3", op: "+", right: "2", result: "5", verdict: "match", verdictText: "5 ≤ 5 → reachable" },
            { kind: "hash", label: "dp", entries: [{ key: "67", value: "3", state: "active" }, { key: "71", value: "0", state: "new" }] },
          ],
        },
        {
          title: "Full mask 127: dp = 0 → true",
          body:
            "The same chain continues: 71 + 3 → `dp[79] = 3`, 79 + 2 → `dp[111] = 0`, 111 + 5 → `dp[127] = 0`. Mask 127 uses all 7 elements.\n\nA final fill of 0 means the last bucket closed exactly - every subset summed to 5 - so the answer is true. Each of the 128 masks is processed once, with n transitions each: O(n · 2ⁿ).",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "dp along the path",
              entries: [
                { key: "1", value: "4" },
                { key: "65", value: "0", state: "found" },
                { key: "67", value: "3" },
                { key: "71", value: "0", state: "found" },
                { key: "79", value: "3" },
                { key: "111", value: "0", state: "found" },
                { key: "127", value: "0", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "dp[127] == 0", value: "True", state: "found" }, { name: "masks", value: "2⁷ = 128" }] },
            { kind: "answer", label: "return", value: "true", sub: "O(n · 2ⁿ) time · O(2ⁿ) space" },
          ],
        },
      ],
    },
  ],
};
