import type { Lesson } from "../../lib/types";

export const subarraySumsDivisibleByK: Lesson = {
  question: 974,
  statement:
    "Given an integer array `nums` and an integer `k`, return the number of non-empty subarrays whose sum is divisible by `k`. A subarray is a contiguous slice `nums[i..j]`.",
  example: {
    input: "nums = [4,5,0,-2,-3,1], k = 5",
    output: "7",
    explanation:
      "The seven subarrays are [4,5,0,-2,-3,1], [5], [5,0], [5,0,-2,-3], [0], [0,-2,-3] and [-2,-3]; their sums are 5, 5, 5, 0, 0, -5 and -5.",
  },
  tags: ["Array", "Hash Table", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Every start, every end: carry a running sum and count it whenever it is a multiple of k.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in range(n):",
        "    total = 0",
        "    for j in range(i, n):",
        "        total += nums[j]",
        "        if total % k == 0:",
        "            count += 1",
        "return count",
      ],
      code: `def subarrays_div_by_k(nums, k):
    count = 0
    for i in range(len(nums)):
        total = 0
        for j in range(i, len(nums)):
            total += nums[j]
            if total % k == 0:
                count += 1
    return count`,
      steps: [
        {
          title: "Pin the start i = 0",
          body:
            "A subarray is fixed by two ends `i <= j`. The literal solution pins a start `i`, then grows `j` to the right while carrying a running sum.\n\n`count` starts at 0 and `total` resets for every start.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "5" },
                { name: "count", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 0: total = 0 + 4 = 4",
          body:
            "Add the first cell to the running sum: `total = 0 + 4 = 4`.\n\nThe remainder is `4 % 5 = 4`, not 0, so this subarray does not count - `j` simply moves right.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "0", op: "+", right: "4", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "j = 1: total = 4 + 5 = 9",
          body:
            "The window becomes `[0..1]` and the running sum is reused: `total = 4 + 5 = 9`.\n\n`9 % 5 = 4` again - still not divisible.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "4", op: "+", right: "5", result: "9" },
            { kind: "vars", items: [{ name: "total", value: "9" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "j = 5: total = 4 + 1 = 5",
          body:
            "Skip ahead: adding `0, -2, -3` leaves the total at 4, so the window `[0..5]` sums to `4 + 1 = 5`.\n\nThis time the total is exactly one multiple of `k`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 5, tone: "mint" },
              ],
              window: { from: 0, to: 5 },
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "total", value: "5" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "Check: 5 % 5 = 0",
          body:
            "Now test divisibility: `5 % 5 = 0`. The remainder is zero, so this subarray counts.\n\nWe only checked - the increment happens on the next line.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 5 },
            },
            {
              kind: "calc",
              left: "5",
              op: "%",
              right: "5",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → divisible",
            },
          ],
        },
        {
          title: "Count it: count = 1",
          body:
            "`count` becomes 1. The first divisible subarray is the whole array - its sum is 5.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              window: { from: 0, to: 5 },
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1", state: "found" },
                { name: "total", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Next start: i = 1",
          body:
            "The inner loop restarts with `j = i`: `total` resets to 0 while `count` keeps its value.\n\nEvery start is independent - index 0 can never appear in a subarray that starts at 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "j = 1: total = 0 + 5 = 5",
          body:
            "The single cell `nums[1] = 5` gives `total = 5`.\n\n`5 % 5 = 0` - divisible again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
              states: { 0: "out", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
            },
            { kind: "calc", left: "0", op: "+", right: "5", result: "5" },
          ],
        },
        {
          title: "Count it: count = 2",
          body:
            "The check passed, so `count` becomes 2.\n\nContinuing this way, the remaining starts find five more divisible subarrays: `[1..2]` and `[1..4]` from start 1, `[2..2]` and `[2..4]` from start 2, and `[3..4]` from start 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
              states: { 0: "out", 1: "found" },
              window: { from: 1, to: 1 },
            },
            {
              kind: "calc",
              left: "5",
              op: "%",
              right: "5",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → count it",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Every start tried → count = 7",
          body:
            "All `i, j` pairs were examined and seven subarrays had a sum divisible by 5.\n\nThe cost: `n` elements give `n(n+1)/2` subarrays, so this is O(n²) additions - the next approaches avoid re-adding.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              caption: "divisible sums found: 5, 5, 5, 0, 0, -5, -5",
            },
            { kind: "vars", items: [{ name: "count", value: "7", state: "found" }] },
            { kind: "answer", label: "return", value: "7", sub: "seven subarrays have a sum divisible by 5" },
          ],
        },
      ],
    },
    {
      id: "prefix-remainders-sort",
      name: "Prefix sums + sort",
      tagline: "Two prefixes with the same remainder differ by a multiple of k - sort the remainders and count equal pairs.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "rem = [0]                # prefix remainder of the empty prefix",
        "total = 0",
        "for num in nums:",
        "    total += num",
        "    rem.append(total % k)",
        "rem.sort()",
        "count = 0",
        "for each group of equal remainders with size m:",
        "    count += m * (m - 1) // 2",
        "return count",
      ],
      code: `def subarrays_div_by_k(nums, k):
    rem = [0]
    total = 0
    for num in nums:
        total += num
        rem.append(total % k)
    rem.sort()
    count = 0
    i = 0
    while i < len(rem):
        j = i
        while j < len(rem) and rem[j] == rem[i]:
            j += 1
        m = j - i
        count += m * (m - 1) // 2
        i = j
    return count`,
      steps: [
        {
          title: "Build the prefix sums",
          body:
            "`prefix[t]` is the sum of the first `t` numbers, so `prefix[0] = 0` and the subarray `nums[p..q-1]` has sum `prefix[q] - prefix[p]`.\n\nA subarray is divisible by `k` exactly when its two prefix cells have the **same remainder** modulo `k`. That is the whole idea.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
            },
            {
              kind: "array",
              label: "prefix sums",
              values: [0, 4, 9, 9, 7, 4, 5],
              caption: "prefix[t] = nums[0] + ... + nums[t-1]",
            },
            { kind: "calc", label: "last step", left: "4", op: "+", right: "1", result: "5" },
          ],
        },
        {
          title: "Take every remainder mod 5",
          body:
            "Reduce each prefix cell: `0, 4, 9, 9, 7, 4, 5` becomes `0, 4, 4, 4, 2, 4, 0`.\n\nIf two prefixes share a remainder, their difference is a multiple of `k` - so each equal pair is one valid subarray.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prefix sums",
              values: [0, 4, 9, 9, 7, 4, 5],
            },
            {
              kind: "array",
              label: "remainders",
              values: [0, 4, 4, 4, 2, 4, 0],
              states: { 0: "found", 1: "active", 2: "active", 3: "active", 5: "active", 6: "found" },
            },
            { kind: "calc", label: "last one", left: "5", op: "%", right: "5", result: "0" },
          ],
        },
        {
          title: "Sort the remainders",
          body:
            "Sorting puts equal remainders next to each other: `[0, 0, 2, 4, 4, 4, 4]`.\n\nNow each block of `m` equal values contributes one subarray for every pair inside it: `m(m-1)/2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "remainders (sorted)",
              values: [0, 0, 2, 4, 4, 4, 4],
              caption: "three blocks: 0 × 2, 2 × 1, 4 × 4",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Group 0: m = 2",
          body:
            "The first block is two zeros - they came from prefix positions 0 and 6.\n\nFirst read off the block size: `m = 2`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "remainders (sorted)",
              values: [0, 0, 2, 4, 4, 4, 4],
              states: { 0: "active", 1: "active" },
            },
            { kind: "vars", items: [{ name: "m", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Pairs for 0: 2 × 1 ÷ 2 = 1",
          body:
            "`m(m-1)/2 = 2·1/2 = 1` pair: the prefixes 0 and 6, whose difference is the whole array sum 5.\n\n`count` becomes 1.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "remainders (sorted)",
              values: [0, 0, 2, 4, 4, 4, 4],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", left: "2 × (2 − 1)", op: "÷", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Group 2: m = 1 → 0 pairs",
          body:
            "The single remainder 2 has no partner: `1·0/2 = 0`.\n\n`count` stays 1.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "remainders (sorted)",
              values: [0, 0, 2, 4, 4, 4, 4],
              states: { 0: "found", 1: "found", 2: "active" },
            },
            { kind: "calc", left: "1 × (1 − 1)", op: "÷", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Group 4: m = 4",
          body:
            "The last block has four copies of 4 - from prefix positions 1, 2, 3 and 5. It is the biggest group.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "remainders (sorted)",
              values: [0, 0, 2, 4, 4, 4, 4],
              states: { 0: "found", 1: "found", 2: "muted", 3: "active", 4: "active", 5: "active", 6: "active" },
            },
            { kind: "vars", items: [{ name: "m", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Pairs for 4: 4 × 3 ÷ 2 = 6",
          body:
            "`4·3/2 = 6` pairs. Add them to the running count: `count = 1 + 6 = 7`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "remainders (sorted)",
              values: [0, 0, 2, 4, 4, 4, 4],
              states: { 0: "found", 1: "found", 2: "muted", 3: "found", 4: "found", 5: "found", 6: "found" },
            },
            { kind: "calc", left: "4 × (4 − 1)", op: "÷", right: "2", result: "6" },
            { kind: "vars", items: [{ name: "count", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Return count = 7",
          body:
            "The three blocks contributed `1 + 0 + 6 = 7` - exactly the seven subarrays.\n\nSorting costs O(n log n); the next approach removes even that.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: "7", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "remainder-hash",
      name: "Remainder hash",
      tagline: "One pass: keep how many prefixes had each remainder and every new prefix instantly finds its partners.",
      time: "O(n)",
      space: "O(min(n, k))",
      pseudocode: [
        "count = {0: 1}      # remainder -> how many prefixes had it",
        "result = 0",
        "prefix = 0",
        "for num in nums:",
        "    prefix = (prefix + num) % k",
        "    result += count.get(prefix, 0)",
        "    count[prefix] = count.get(prefix, 0) + 1",
        "return result",
      ],
      code: `def subarrays_div_by_k(nums, k):
    count = {0: 1}
    result = 0
    prefix = 0
    for num in nums:
        prefix = (prefix + num) % k
        result += count.get(prefix, 0)
        count[prefix] = count.get(prefix, 0) + 1
    return result`,
      steps: [
        {
          title: "Seed count with remainder 0",
          body:
            "A subarray is divisible by `k` when two prefix cells share a remainder. So scan once, keeping `count[r]` = how many prefixes had remainder `r`.\n\nBefore the loop the empty prefix has remainder 0, so `count = {0: 1}`. `result` and `prefix` start at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "count (remainder → prefixes)", entries: [{ key: "0", value: "1", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "k", value: "5" },
                { name: "prefix", value: "0" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "num = 4: prefix = (0 + 4) % 5",
          body:
            "Add the number to the running prefix, then reduce: `0 + 4 = 4`, and `4 % 5 = 4`.\n\nCompute the remainder first - the lookup is the next step.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "4", result: "4" },
            { kind: "calc", left: "4", op: "%", right: "5", result: "4" },
            { kind: "hash", label: "count", entries: [{ key: "0", value: "1" }] },
          ],
        },
        {
          title: "Look up count[4] → 0",
          body:
            "How many earlier prefixes had remainder 4? None yet, so `result += 0` - no divisible subarray ends here.\n\n`result` stays 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "count", entries: [{ key: "0", value: "1" }], emptyHint: "4 not stored yet" },
            {
              kind: "vars",
              items: [
                { name: "count[4]", value: "0", state: "muted" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Record remainder 4",
          body:
            "Store the current prefix: `count[4]` becomes 1.\n\nRecording **after** the lookup is essential - otherwise a prefix would pair with itself.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "1" },
                { key: "4", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "num = 5: prefix = (4 + 5) % 5",
          body:
            "`4 + 5 = 9`, and `9 % 5 = 4` - the remainder comes back to 4.\n\nNext, look that remainder up in the map.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "4", op: "+", right: "5", result: "9" },
            { kind: "calc", left: "9", op: "%", right: "5", result: "4" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "1" },
                { key: "4", value: "1" },
              ],
            },
          ],
        },
        {
          title: "count[4] = 1 → result = 1",
          body:
            "The lookup finds one earlier prefix, so one subarray between it and now sums to a multiple of 5 - namely `[5]`.\n\n`result = 0 + 1 = 1`, then `count[4]` grows to 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 1 },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "hash",
              label: "count (after recording)",
              entries: [
                { key: "0", value: "1" },
                { key: "4", value: "2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "1", state: "found" }] },
          ],
        },
        {
          title: "num = 0: prefix = (4 + 0) % 5 = 4",
          body:
            "`4 + 0 = 4` and `4 % 5 = 4`. Two earlier prefixes carry remainder 4, so `result += 2` → 3, and `count[4]` becomes 3.\n\nThe two new subarrays are `[5,0]` and `[0]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "4", op: "+", right: "0", result: "4" },
            { kind: "calc", left: "4", op: "%", right: "5", result: "4" },
            {
              kind: "hash",
              label: "count (after recording)",
              entries: [
                { key: "0", value: "1" },
                { key: "4", value: "3", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "matches", value: "2" }, { name: "result", value: "3", state: "found" }] },
          ],
        },
        {
          title: "num = −2: prefix = (4 − 2) % 5 = 2",
          body:
            "`4 + (-2) = 2` and `2 % 5 = 2`. No earlier prefix has remainder 2, so `result` stays 3; record `count[2] = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "4", op: "+", right: "−2", result: "2" },
            { kind: "calc", left: "2", op: "%", right: "5", result: "2" },
            {
              kind: "hash",
              label: "count (after recording)",
              entries: [
                { key: "0", value: "1" },
                { key: "4", value: "3" },
                { key: "2", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "matches", value: "0" }, { name: "result", value: "3" }] },
          ],
        },
        {
          title: "num = −3: prefix = (2 − 3) % 5 = 4",
          body:
            "`2 + (-3) = -1`, and in Python `-1 % 5 = 4` - the remainder always wraps into `0..k-1`.\n\nThree prefixes had remainder 4, so `result = 3 + 3 = 6`, and `count[4]` becomes 4.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "2", op: "+", right: "−3", result: "−1" },
            { kind: "calc", left: "−1", op: "%", right: "5", result: "4", verdictText: "Python keeps it non-negative" },
            {
              kind: "hash",
              label: "count (after recording)",
              entries: [
                { key: "0", value: "1" },
                { key: "4", value: "4", state: "found" },
                { key: "2", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "matches", value: "3" }, { name: "result", value: "6", state: "found" }] },
          ],
        },
        {
          title: "num = 1: prefix = (4 + 1) % 5 = 0",
          body:
            "`4 + 1 = 5` and `5 % 5 = 0`. The seeded remainder 0 pays off: `result = 6 + 1 = 7`, and `count[0]` becomes 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 0, -2, -3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            { kind: "calc", left: "5", op: "%", right: "5", result: "0" },
            {
              kind: "hash",
              label: "count (after recording)",
              entries: [
                { key: "0", value: "2", state: "found" },
                { key: "4", value: "4" },
                { key: "2", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "matches", value: "1" }, { name: "result", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Return result = 7",
          body:
            "Every element was processed once with O(1) dictionary work: O(n) time, O(min(n, k)) space.\n\nThe remainder map is the optimal solution.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count (final)",
              entries: [
                { key: "0", value: "2" },
                { key: "4", value: "4" },
                { key: "2", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "7", sub: "O(n) time · O(min(n, k)) space" },
          ],
        },
      ],
    },
  ],
};
