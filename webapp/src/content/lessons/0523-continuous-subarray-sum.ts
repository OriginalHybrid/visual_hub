import type { Lesson } from "../../lib/types";

export const continuousSubarraySum: Lesson = {
  question: 523,
  statement:
    "Given an integer array `nums` and an integer `k`, return `true` if `nums` has a good subarray - a contiguous slice of length at least two whose sum is a multiple of `k`. (0 counts as a multiple.) Return `false` otherwise.",
  example: {
    input: "nums = [23, 2, 4, 6, 7], k = 6",
    output: "true",
    explanation: "[2, 4] sums to 6, a multiple of 6 - and the whole array sums to 42, also a multiple.",
  },
  tags: ["Array", "Hash Table", "Prefix Sum", "Math"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every length and every start, summing each window directly.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "for length from 2 to n:",
        "    for start from 0 to n-length:",
        "        window_sum = sum(nums[start : start+length])",
        "        if window_sum % k == 0:",
        "            return True",
        "return False",
      ],
      code: `def check_subarray_sum(nums, k):
    n = len(nums)
    for length in range(2, n + 1):
        for start in range(n - length + 1):
            if sum(nums[start:start + length]) % k == 0:
                return True
    return False`,
      steps: [
        {
          title: "Length 2 first: window [0..1]",
          body:
            "A good subarray needs **at least two** elements - a single cell that happens to be a multiple of `k` (say 6) must not count.\n\nSo try every length from 2 upward, and inside each length every start. The first window is `length = 2`, `start = 0`, i.e. `nums[0..1]`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [23, 2, 4, 6, 7],
              states: { 0: "active", 1: "active" },
              pointers: [{ name: "start", index: 0 }],
              window: { from: 0, to: 1 },
              caption: "window = nums[0..1] (length 2)",
            },
            {
              kind: "vars",
              label: "loops",
              items: [
                { name: "length", value: "2" },
                { name: "start", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Add the window: 23 + 2 = 25",
          body: "Sum the cells inside the window: `23 + 2 = 25`.\n\nNow we have a number to test against `k`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [23, 2, 4, 6, 7],
              states: { 0: "compare", 1: "compare" },
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "window_sum", left: "23", op: "+", right: "2", result: "25" },
          ],
        },
        {
          title: "25 % 6 = 1 → not a multiple",
          body:
            "`25 % 6 = 1`, not 0 - this window is not good. Keep `length = 2` and slide `start` one cell right.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [23, 2, 4, 6, 7],
              states: { 0: "compare", 1: "compare" },
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "window_sum % k", left: "25", op: "%", right: "6", result: "1" },
          ],
        },
        {
          title: "Slide: start = 1 → window [1..2]",
          body:
            "Same length, next start. The window is now `nums[1..2] = [2, 4]`, and the cell we left behind is dropped.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [23, 2, 4, 6, 7],
              states: { 0: "muted", 1: "active", 2: "active" },
              pointers: [{ name: "start", index: 1 }],
              window: { from: 1, to: 2 },
            },
            {
              kind: "vars",
              label: "loops",
              items: [
                { name: "length", value: "2" },
                { name: "start", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Add: 2 + 4 = 6",
          body: "Sum the new window: `2 + 4 = 6`. Test it next.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [23, 2, 4, 6, 7],
              states: { 0: "muted", 1: "compare", 2: "compare" },
              window: { from: 1, to: 2 },
            },
            { kind: "calc", label: "window_sum", left: "2", op: "+", right: "4", result: "6" },
          ],
        },
        {
          title: "6 % 6 = 0 → multiple!",
          body:
            "`6 % 6 = 0` - the window sum is a multiple of `k`, so the `if` succeeds. The very next line returns `True`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [23, 2, 4, 6, 7],
              states: { 0: "muted", 1: "found", 2: "found" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "calc",
              label: "window_sum % k",
              left: "6",
              op: "%",
              right: "6",
              result: "0",
              verdict: "match",
              verdictText: "multiple of k",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The first good subarray found is enough - longer windows are never checked. `nums[1..2] = [2, 4]` already proves the answer.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [23, 2, 4, 6, 7],
              states: { 0: "out", 1: "found", 2: "found", 3: "muted", 4: "muted" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "answer",
              label: "return",
              value: "True",
              sub: "[2, 4] sums to 6, a multiple of k = 6",
            },
          ],
        },
      ],
    },
    {
      id: "prefix-pairs",
      name: "Prefix sums, every pair",
      tagline: "Precompute prefix sums so any slice is one subtraction - then check all pairs.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "prefix = [0]",
        "for x in nums:",
        "    prefix.append(prefix[-1] + x)",
        "for j from 2 to n:",
        "    for i from 0 to j-2:",
        "        if (prefix[j] - prefix[i]) % k == 0:",
        "            return True",
        "return False",
      ],
      code: `def check_subarray_sum(nums, k):
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    for j in range(2, len(prefix)):
        for i in range(j - 1):
            if (prefix[j] - prefix[i]) % k == 0:
                return True
    return False`,
      steps: [
        {
          title: "Prefix sums: prefix[j] = nums[0..j-1]",
          body:
            "Build `prefix`, where `prefix[j]` is the sum of the first `j` elements. Then any slice `nums[i..j-1]` sums to `prefix[j] - prefix[i]`.\n\nExample: `prefix[2] = 23 + 2 = 25`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [23, 2, 4, 6, 7],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 23, 25, 29, 35, 42],
              states: { 2: "active" },
              caption: "prefix[0] = 0 (empty prefix) · prefix[j] covers nums[0..j-1]",
            },
            { kind: "calc", label: "prefix[2]", left: "23", op: "+", right: "2", result: "25" },
          ],
        },
        {
          title: "j = 2, i = 0: 25 − 0 = 25 → rem 1",
          body:
            "Check the pair `(i, j) = (0, 2)`: the slice is `nums[0..1]`, sum `25 - 0 = 25`, remainder `25 % 6 = 1`.\n\nNot 0. Note `i` only runs to `j-2` - that is what keeps the slice at least two elements long.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 23, 25, 29, 35, 42],
              states: { 0: "compare", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "25", op: "−", right: "0", result: "25" },
            { kind: "calc", left: "25", op: "%", right: "6", result: "1" },
          ],
        },
        {
          title: "j = 2, i = 1: 25 − 23 = 2 → rem 2",
          body:
            "Next `i`: `25 - 23 = 2`, and `2 % 6 = 2`.\n\nStill not 0, and `i` has run out for `j = 2`, so `j` advances to 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 23, 25, 29, 35, 42],
              states: { 1: "compare", 2: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "25", op: "−", right: "23", result: "2" },
            { kind: "calc", left: "2", op: "%", right: "6", result: "2" },
          ],
        },
        {
          title: "j = 3, i = 0: 29 − 0 = 29 → rem 5",
          body:
            "`j = 3` adds `nums[2] = 4` to the prefix: `prefix[3] = 29`. With `i = 0`: `29 - 0 = 29`, and `29 % 6 = 5`.\n\nNo. Move `i`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 23, 25, 29, 35, 42],
              states: { 0: "compare", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "29", op: "−", right: "0", result: "29" },
            { kind: "calc", left: "29", op: "%", right: "6", result: "5" },
          ],
        },
        {
          title: "j = 3, i = 1: 29 − 23 = 6 → rem 0",
          body:
            "`29 - 23 = 6`, and `6 % 6 = 0` - divisible! The slice is `nums[1..2] = [2, 4]`, the elements between the two prefix indexes.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 23, 25, 29, 35, 42],
              states: { 1: "found", 3: "found" },
              pointers: [
                { name: "i", index: 1, tone: "mint" },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "nums[1..2]", tone: "mint" }],
            },
            { kind: "calc", left: "29", op: "−", right: "23", result: "6" },
            {
              kind: "calc",
              left: "6",
              op: "%",
              right: "6",
              result: "0",
              verdict: "match",
              verdictText: "divisible by k",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The condition held, so return `True`. Look closer at the pair that matched: `prefix[3] % 6 = 5` and `prefix[1] % 6 = 5` - equal remainders. That is the seed of the O(n) approach.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "True", sub: "[2, 4] sums to 6" },
          ],
        },
      ],
    },
    {
      id: "remainder-hash",
      name: "Prefix remainder hash",
      tagline: "Store the earliest index of every remainder; a repeat means a divisible slice.",
      time: "O(n)",
      space: "O(min(n, k))",
      pseudocode: [
        "count = 0",
        "lookup = {0: -1}                 # remainder -> earliest index",
        "for i, num in enumerate(nums):",
        "    count = (count + num) % k",
        "    if count in lookup:",
        "        if i - lookup[count] > 1: return True",
        "    else:",
        "        lookup[count] = i",
        "return False",
      ],
      code: `def check_subarray_sum(nums, k):
    count = 0
    lookup = {0: -1}
    for i, num in enumerate(nums):
        count = (count + num) % k
        if count in lookup:
            if i - lookup[count] > 1:
                return True
        else:
            lookup[count] = i
    return False`,
      steps: [
        {
          title: "count = 0, lookup = {0: -1}",
          body:
            "`count` is the running sum **modulo** `k`. If the same remainder shows up at two indexes, the slice between them sums to a multiple of `k`.\n\nThe seed `{0: -1}` covers a prefix that is already divisible: a slice starting at index 0 then has length `i - (-1) = i + 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "lookup (remainder → earliest index)", entries: [{ key: "0", value: "-1" }] },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "i = 0: count = (0 + 23) % 6 = 5",
          body:
            "Add `nums[0] = 23` to the running remainder: `0 + 23 = 23`, then `23 % 6 = 5`.\n\nNow ask: has remainder 5 been seen before?",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [23, 2, 4, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "lookup", entries: [{ key: "0", value: "-1" }] },
            { kind: "calc", left: "0", op: "+", right: "23", result: "23" },
            { kind: "calc", left: "23", op: "%", right: "6", result: "5" },
          ],
        },
        {
          title: "5 is new → lookup[5] = 0",
          body:
            "Remainder 5 is not in `lookup`, so remember the index where it first appeared: `lookup[5] = 0`.\n\nIf 5 reappears at index `i`, then `nums[1..i]` will sum to a multiple of `k`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [23, 2, 4, 6, 7],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "0", value: "-1" },
                { key: "5", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: count = (5 + 2) % 6 = 1",
          body: "`5 + 2 = 7`, then `7 % 6 = 1`.\n\nRemainder 1 - check the map.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [23, 2, 4, 6, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "0", value: "-1" },
                { key: "5", value: "0" },
              ],
            },
            { kind: "calc", left: "5", op: "+", right: "2", result: "7" },
            { kind: "calc", left: "7", op: "%", right: "6", result: "1" },
          ],
        },
        {
          title: "1 is new → lookup[1] = 1",
          body: "Not seen before either, so `lookup[1] = 1`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [23, 2, 4, 6, 7],
              states: { 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "0", value: "-1" },
                { key: "5", value: "0" },
                { key: "1", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: count = (1 + 4) % 6 = 5",
          body: "`1 + 4 = 5`, then `5 % 6 = 5`.\n\nThis time 5 is already in `lookup` - stored from index 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [23, 2, 4, 6, 7],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "0", value: "-1" },
                { key: "5", value: "0" },
                { key: "1", value: "1" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "4", result: "5" },
            { kind: "calc", left: "5", op: "%", right: "6", result: "5" },
          ],
        },
        {
          title: "Found 5 at 0 → length = 2 − 0 = 2",
          body:
            "Equal remainders mean `prefix[3] - prefix[1]` is a multiple of k. The slice is `nums[1..2]` and its length is `i - lookup[5] = 2 - 0 = 2`.\n\n`2 > 1`, so it has the required two elements - return `True`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [23, 2, 4, 6, 7],
              states: { 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "0", value: "-1" },
                { key: "5", value: "0", state: "found" },
                { key: "1", value: "1" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "0",
              result: "2",
              verdict: "match",
              verdictText: "2 > 1 → length at least 2",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "One pass over `nums`, O(1) map work per element - O(n) time. The repeated remainder 5 at indexes 0 and 2 is all the proof we needed.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "True", sub: "O(n) time · O(min(n, k)) space" }],
        },
      ],
    },
  ],
};
