import type { Lesson } from "../../lib/types";

export const longestArithmeticSubsequenceGivenDifference: Lesson = {
  question: 1218,
  statement:
    "Given an integer array `arr` and an integer `difference`, return the length of the longest subsequence whose consecutive elements differ by exactly `difference`. A subsequence keeps the original order but may skip elements.",
  example: {
    input: "arr = [1,2,3,4], difference = 1",
    output: "4",
    explanation: "The whole array is one arithmetic sequence: 1, 2, 3, 4 with common difference 1.",
  },
  tags: ["Array", "Hash Table", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force-dfs",
      name: "Brute force DFS",
      tagline: "From every index, follow every possible chain x → x + difference.",
      time: "O(2ⁿ) worst case",
      space: "O(n) recursion stack",
      pseudocode: [
        "best = 1",
        "def dfs(i):",
        "    length = 1",
        "    for j in range(i + 1, n):",
        "        if arr[j] == arr[i] + difference:",
        "            length = max(length, 1 + dfs(j))",
        "    return length",
        "for i in range(n):",
        "    best = max(best, dfs(i))",
        "return best",
      ],
      code: `def longest_subsequence(arr, difference):
    n = len(arr)
    best = 1
    def dfs(i):
        length = 1
        for j in range(i + 1, n):
            if arr[j] == arr[i] + difference:
                length = max(length, 1 + dfs(j))
        return length
    for i in range(n):
        best = max(best, dfs(i))
    return best`,
      steps: [
        {
          title: "Start a chain at index 0",
          body:
            "The brute force tries **every index as the first element** of the subsequence. `dfs(i)` returns the longest valid chain that starts exactly at `i`.\n\nAt `i = 0`, `arr[0] = 1` and the chain length starts at 1. Now scan the indices to its right for a value equal to `1 + difference = 2`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              label: "dfs(0)",
              items: [
                { name: "difference", value: "1" },
                { name: "length", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Candidate 2: 1 + 1 = 2 → extend",
          body:
            "`j` starts right after `i`. For `j = 1`, `arr[1] = 2`. Compute the needed value first: `arr[i] + difference = 1 + 1 = 2`.\n\nThe two values are equal, so this candidate can extend the chain - recurse into `j = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "1 + 1", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "arr[1] = 2 → extend",
            },
          ],
        },
        {
          title: "dfs(1) returns 3",
          body:
            "The recursive call explores the rest of the array from index 1 and finds the chain 2 → 3 → 4, length 3.\n\nBack in `dfs(0)`: `length = max(1, 1 + 3) = 4`. The sum `1 + 3 = 4` is computed before the `max` decision.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "2 → 3 → 4 = 3", state: "returning" },
                { name: "dfs(0)", args: "length = max(1, 1 + 3)", state: "active" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
          ],
        },
        {
          title: "No more candidates → return 4",
          body:
            "`j = 2` gives `3 ≠ 2` and `j = 3` gives `4 ≠ 2`, so nothing else extends the chain. `dfs(0)` returns 4.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "dfs(0)", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Next start: index 1 repeats the work",
          body:
            "The outer loop moves to `i = 1` and calls `dfs(1)` again - it returns 3, the same chain 2 → 3 → 4 that was already explored.\n\n`best = max(4, 3) = 4`. Nothing is remembered between starts.",
          pseudoLine: 9,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "No memory",
            text: "Without memoization every start re-explores the same suffixes. Worst case (all values equal, difference 0) visits O(2ⁿ) chains.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "dfs(1)", value: "3" },
                { name: "best", value: "max(4, 3) = 4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Every start tried → answer 4",
          body:
            "`i = 2` gives 2 and `i = 3` gives 1, so `best` stays 4. The longest chain is the whole array, 1 → 2 → 3 → 4.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "1 → 2 → 3 → 4" },
          ],
        },
      ],
    },
    {
      id: "quadratic-dp",
      name: "Quadratic DP",
      tagline: "dp[i] = longest chain ending at i; look back at every earlier index for a predecessor.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dp = [1] * n",
        "best = 1",
        "for i in range(n):",
        "    for j in range(i):",
        "        if arr[j] == arr[i] - difference:",
        "            dp[i] = max(dp[i], dp[j] + 1)",
        "    best = max(best, dp[i])",
        "return best",
      ],
      code: `def longest_subsequence(arr, difference):
    n = len(arr)
    dp = [1] * n
    best = 1
    for i in range(n):
        for j in range(i):
            if arr[j] == arr[i] - difference:
                dp[i] = max(dp[i], dp[j] + 1)
        best = max(best, dp[i])
    return best`,
      steps: [
        {
          title: "Every index starts as its own chain",
          body:
            "`dp[i]` holds the longest valid subsequence **ending exactly at index `i`**. Before any pair is examined, each element alone is a chain of length 1.\n\n`best` tracks the largest `dp` value seen so far.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 4] },
            { kind: "array", label: "dp", values: [1, 1, 1, 1] },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "i = 1: look for 2 − 1 = 1",
          body:
            "For each `i`, every earlier index `j` is a possible predecessor. It must hold `arr[i] - difference`, computed first: `2 - 1 = 1`.\n\n`j = 0` holds exactly 1 → a match.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "j", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "2 − 1", tone: "amber" }],
            },
            { kind: "array", label: "dp", values: [1, 1, 1, 1], states: { 1: "active" } },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "arr[0] = 1 → predecessor",
            },
          ],
        },
        {
          title: "Extend: dp[1] = 1 + 1 = 2",
          body:
            "A predecessor at `j` means its chain can be extended with `arr[i]`: `dp[i] = dp[j] + 1 = 1 + 1 = 2`.\n\nThen `best = max(1, 2) = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "array", label: "dp", values: [1, 2, 1, 1], states: { 1: "found" } },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "i = 2: 3 − 1 = 2, found at index 1",
          body:
            "Compute `arr[2] - difference = 3 - 1 = 2`. `j = 0` holds 1 - no. `j = 1` holds 2 - yes.\n\nThe predecessor is index 1, whose `dp` is already 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "compare", 2: "active" },
              pointers: [
                { name: "j", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "3 − 1", tone: "amber" }],
            },
            { kind: "array", label: "dp", values: [1, 2, 1, 1], states: { 1: "compare", 2: "active" } },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdict: "match" },
          ],
        },
        {
          title: "dp[2] = 2 + 1 = 3 → best 3",
          body: "Extend the chain that ended at index 1: `2 + 1 = 3`. `best` grows to 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 4], states: { 1: "visited", 2: "active" } },
            { kind: "array", label: "dp", values: [1, 2, 3, 1], states: { 2: "found" } },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "i = 3: 4 − 1 = 3, found at index 2",
          body:
            "`4 - 1 = 3`. Scanning `j` from 0: 1 no, 2 no, then index 2 holds 3 with `dp[2] = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "compare", 3: "active" },
              pointers: [
                { name: "j", index: 2 },
                { name: "i", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "4 − 1", tone: "amber" }],
            },
            { kind: "array", label: "dp", values: [1, 2, 3, 1], states: { 2: "compare", 3: "active" } },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3", verdict: "match" },
          ],
        },
        {
          title: "dp[3] = 3 + 1 = 4",
          body:
            "The last element extends the longest chain: `3 + 1 = 4`. Now `best = max(3, 4) = 4`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 4], states: { 2: "visited", 3: "active" } },
            { kind: "array", label: "dp", values: [1, 2, 3, 4], states: { 3: "found" } },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "Every pair `(j, i)` was checked once - about `n(n-1)/2` comparisons, so O(n²). The hash approach will cut this to a single pass.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "dp (final)", values: [1, 2, 3, 4], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "4", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "hash-of-lengths",
      name: "Hash map of lengths",
      tagline: "lengths[x] = longest chain ending with value x. Each element extends its predecessor in O(1).",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "best = 1",
        "lengths = {}          # value -> longest chain ending with it",
        "for x in arr:",
        "    prev = lengths.get(x - difference, 0)",
        "    lengths[x] = prev + 1",
        "    best = max(best, lengths[x])",
        "return best",
      ],
      code: `def longest_subsequence(arr, difference):
    best = 1
    lengths = {}
    for x in arr:
        prev = lengths.get(x - difference, 0)
        lengths[x] = prev + 1
        best = max(best, lengths[x])
    return best`,
      steps: [
        {
          title: "x = 1: need 1 − 1 = 0",
          body:
            "`lengths` maps a **value** to the longest chain ending with that value. For the current `x` the predecessor value is `x - difference` - compute it first: `1 - 1 = 0`.\n\n0 is not in the (empty) map, so `prev = 0`, the default.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 4], states: { 0: "active" }, pointers: [{ name: "x", index: 0 }] },
            { kind: "hash", label: "lengths", entries: [], emptyHint: "0 not found → default 0" },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "lengths[1] = 0 + 1 = 1",
          body:
            "The chain ending at 1 is the (empty) predecessor chain plus this element: `0 + 1 = 1`.\n\nStore it, then `best = max(1, 1) = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 4], states: { 0: "visited" }, pointers: [{ name: "x", index: 0 }] },
            { kind: "hash", label: "lengths", entries: [{ key: "1", value: "1", state: "new" }] },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "x = 2: need 2 − 1 = 1",
          body:
            "`2 - 1 = 1`. This time the map already contains 1 with length 1, so `prev = 1`.\n\nThe lookup is the whole trick: one hash probe instead of scanning earlier elements.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 4], states: { 0: "visited", 1: "active" }, pointers: [{ name: "x", index: 1 }] },
            { kind: "hash", label: "lengths", entries: [{ key: "1", value: "1", state: "found" }] },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "lengths[2] = 1 + 1 = 2 → best 2",
          body: "Extend the chain ending at 1: `1 + 1 = 2`. `best` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 4], states: { 0: "visited", 1: "visited" }, pointers: [{ name: "x", index: 1 }] },
            { kind: "hash", label: "lengths", entries: [{ key: "1", value: "1" }, { key: "2", value: "2", state: "new" }] },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "x = 3: need 3 − 1 = 2",
          body: "`3 - 1 = 2`, and 2 was stored with length 2 → `prev = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 4], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "x", index: 2 }] },
            { kind: "hash", label: "lengths", entries: [{ key: "1", value: "1" }, { key: "2", value: "2", state: "found" }] },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "lengths[3] = 2 + 1 = 3 → best 3",
          body: "`2 + 1 = 3`. The chain 1 → 2 → 3 is now 3 long.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 4], states: { 0: "visited", 1: "visited", 2: "visited" }, pointers: [{ name: "x", index: 2 }] },
            { kind: "hash", label: "lengths", entries: [{ key: "1", value: "1" }, { key: "2", value: "2" }, { key: "3", value: "3", state: "new" }] },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "x = 4: need 4 − 1 = 3",
          body: "`4 - 1 = 3` is in the map with length 3 → `prev = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 4], states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" }, pointers: [{ name: "x", index: 3 }] },
            { kind: "hash", label: "lengths", entries: [{ key: "1", value: "1" }, { key: "2", value: "2" }, { key: "3", value: "3", state: "found" }] },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "lengths[4] = 3 + 1 = 4",
          body:
            "`3 + 1 = 4` - a new best. If a value repeats later, its entry is simply overwritten with the longer chain: the map always holds the best chain ending before the current index.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 4], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" }, pointers: [{ name: "x", index: 3 }] },
            { kind: "hash", label: "lengths", entries: [{ key: "1", value: "1" }, { key: "2", value: "2" }, { key: "3", value: "3" }, { key: "4", value: "4", state: "new" }] },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "After the last element `best = max(3, 4) = 4`. One probe and one write per element: O(n) time, O(n) space. This is the optimal approach.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "lengths (final)", entries: [{ key: "1", value: "1" }, { key: "2", value: "2" }, { key: "3", value: "3" }, { key: "4", value: "4" }] },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
