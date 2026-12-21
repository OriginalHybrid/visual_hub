import type { Lesson } from "../../lib/types";

export const largestDivisibleSubset: Lesson = {
  question: 368,
  statement:
    "Given a set of distinct positive integers `nums`, return the largest subset `answer` such that every pair of elements in `answer` is divisible - for any two elements, one divides the other. If several subsets tie for the largest, return any of them.",
  example: {
    input: "nums = [1,2,3]",
    output: "[1,2]",
    explanation:
      "1 divides 2, so [1,2] is valid. [1,2,3] fails because 3 % 2 = 1, and [2,3] fails the same way. [1,3] is an equally large valid answer.",
  },
  tags: ["Array", "Math", "Dynamic Programming", "Sorting"],
  approaches: [
    {
      id: "all-subsets",
      name: "Check every subset",
      tagline: "Try subsets from largest to smallest and return the first one whose pairs all divide.",
      time: "O(2ⁿ · n²)",
      space: "O(n) per subset",
      pseudocode: [
        "for size from n down to 1:",
        "    for subset in combinations(nums, size):",
        "        ok = True",
        "        for i in range(len(subset)):",
        "            for j in range(i):",
        "                if subset[i] % subset[j] != 0 and subset[j] % subset[i] != 0:",
        "                    ok = False",
        "        if ok:",
        "            return list(subset)",
        "return []",
      ],
      code: `from itertools import combinations

def largest_divisible_subset(nums):
    for size in range(len(nums), 0, -1):
        for subset in combinations(nums, size):
            ok = True
            for i in range(len(subset)):
                for j in range(i):
                    if subset[i] % subset[j] != 0 and subset[j] % subset[i] != 0:
                        ok = False
            if ok:
                return list(subset)
    return []`,
      steps: [
        {
          title: "Try sizes from largest down",
          body:
            "Any subset of a valid subset is valid, so the biggest valid subset is what we want. Start with `size = n` and shrink until something passes.\n\nFor `[1, 2, 3]` the first candidate is the whole set, size 3.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3] },
            { kind: "vars", items: [{ name: "size", value: "3" }, { name: "ok", value: "(not checked yet)", state: "muted" }] },
          ],
        },
        {
          title: "First pair: 2 against 1",
          body:
            "`combinations` hands over the first size-3 subset: `[1, 2, 3]`, with `ok = True`. Every pair `(i, j)` with `j < i` must divide.\n\nThe first pair is `subset[1] = 2` against `subset[0] = 1`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "subset",
              values: [1, 2, 3],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "j", index: 0, tone: "mint" },
                { name: "i", index: 1 },
              ],
            },
            { kind: "vars", items: [{ name: "ok", value: "True" }] },
          ],
        },
        {
          title: "2 % 1 = 0 → divisible",
          body:
            "Compute the remainder: `2 % 1 = 0`.\n\nZero means 1 divides 2, so the pair passes and `ok` stays `True`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "subset",
              values: [1, 2, 3],
              states: { 0: "compare", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "2 % 1", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "%", right: "1", result: "0", verdict: "match", verdictText: "remainder 0 → divides" },
          ],
        },
        {
          title: "3 % 1 = 0 → divisible",
          body:
            "The next pair is `subset[2] = 3` with `subset[0] = 1`: compute `3 % 1 = 0`.\n\nStill fine - 1 divides everything.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "subset",
              values: [1, 2, 3],
              states: { 0: "compare", 1: "visited", 2: "active" },
              pointers: [
                { name: "j", index: 0, tone: "mint" },
                { name: "i", index: 2 },
              ],
              connectors: [{ from: 0, to: 2, label: "3 % 1", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "%", right: "1", result: "0", verdict: "match", verdictText: "remainder 0 → divides" },
          ],
        },
        {
          title: "3 % 2 = 1 → not divisible",
          body:
            "Now the pair `i = 2, j = 1`: `subset[2] = 3` against `subset[1] = 2`.\n\n`3 % 2 = 1`, so check the other direction too: `2 % 3 = 2`. Neither remainder is zero - neither value divides the other - so this subset cannot be valid.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "subset",
              values: [1, 2, 3],
              states: { 1: "compare", 2: "active" },
              pointers: [
                { name: "j", index: 1, tone: "mint" },
                { name: "i", index: 2 },
              ],
              connectors: [{ from: 1, to: 2, label: "3 % 2", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "%", right: "2", result: "1", verdict: "too-big", verdictText: "1 ≠ 0 → check the other way" },
            { kind: "calc", left: "2", op: "%", right: "3", result: "2", verdict: "too-big", verdictText: "2 ≠ 0 → pair fails" },
          ],
        },
        {
          title: "ok = False → reject [1, 2, 3]",
          body:
            "The failing pair flips `ok` to `False`, so `[1, 2, 3]` is thrown away. No other size-3 subset exists, so the search drops to size 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "rejected",
              values: [1, 2, 3],
              states: { 0: "out", 1: "out", 2: "out" },
              caption: "not pairwise divisible",
            },
            { kind: "vars", items: [{ name: "ok", value: "False", state: "found" }, { name: "next size", value: "2" }] },
          ],
        },
        {
          title: "Size 2: try [1, 2]",
          body:
            "Now `combinations(nums, 2)` starts with `[1, 2]` and `ok` resets to `True`. It has only one pair: `i = 1, j = 0`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "subset",
              values: [1, 2],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "j", index: 0, tone: "mint" },
                { name: "i", index: 1 },
              ],
            },
            { kind: "vars", items: [{ name: "size", value: "2" }, { name: "ok", value: "True" }] },
          ],
        },
        {
          title: "2 % 1 = 0 → all pairs pass",
          body:
            "Compute the only pair: `2 % 1 = 0`.\n\n`ok` stays `True`, so the `if ok` check will succeed for this subset.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "subset",
              values: [1, 2],
              states: { 0: "compare", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "2 % 1", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "%", right: "1", result: "0", verdict: "match", verdictText: "remainder 0 → divides" },
          ],
        },
        {
          title: "Return [1, 2]",
          body:
            "`ok` is still `True`, so the function returns `[1, 2]` - a valid subset of size 2. We tried size 3 first, so no valid subset can be larger.\n\nOn `[1, 2, 4, 8]` every pair divides and the size-4 subset survives, returning `[1, 2, 4, 8]`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "answer",
              values: [1, 2],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "the first valid subset of the largest size" },
          ],
        },
      ],
    },
    {
      id: "dp-chain-lists",
      name: "Sort + DP (store chains)",
      tagline: "After sorting, only larger % smaller matters - so grow a chain ending at each index.",
      time: "O(n³) worst case",
      space: "O(n²)",
      pseudocode: [
        "nums.sort()",
        "best = [[x] for x in nums]          # best chain ending at each index",
        "for i in range(n):",
        "    for j in range(i):",
        "        if nums[i] % nums[j] == 0:",
        "            if len(best[j]) + 1 > len(best[i]):",
        "                best[i] = best[j] + [nums[i]]",
        "return max(best, key=len)",
      ],
      code: `def largest_divisible_subset(nums):
    nums = sorted(nums)
    best = [[x] for x in nums]
    for i in range(len(nums)):
        for j in range(i):
            if nums[i] % nums[j] == 0:
                if len(best[j]) + 1 > len(best[i]):
                    best[i] = best[j] + [nums[i]]
    return max(best, key=len)`,
      steps: [
        {
          title: "Sort first: [1, 2, 3]",
          body:
            "Inside a divisible chain every pair is comparable, and sorted order makes the check one-directional: for `j < i` only `nums[i] % nums[j] == 0` matters - the bigger value must be the multiple.\n\nSorting also means a chain appears in increasing order, so it is a subsequence of the sorted array.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [{ kind: "array", label: "nums (sorted)", values: [1, 2, 3] }],
        },
        {
          title: "best[i] = chain ending at i",
          body:
            "Every element alone is a valid chain of size 1, so start with `best = [[1], [2], [3]]`. The DP only ever replaces an entry with a longer chain ending at the same index.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "best[0]", value: "[1]" },
                { key: "best[1]", value: "[2]" },
                { key: "best[2]", value: "[3]" },
              ],
            },
          ],
        },
        {
          title: "i = 1, j = 0: 2 % 1 = 0",
          body:
            "Try to extend: does `nums[1] = 2` divide by `nums[0] = 1`? Compute `2 % 1 = 0`.\n\nZero → yes, so index 0 may be the predecessor of index 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "j", index: 0, tone: "mint" },
                { name: "i", index: 1 },
              ],
              connectors: [{ from: 0, to: 1, label: "2 % 1", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "%", right: "1", result: "0", verdict: "match", verdictText: "divisible" },
          ],
        },
        {
          title: "Candidate length: 1 + 1 = 2",
          body:
            "The chain ending at 1 has length `len(best[0]) = 1`; appending 2 would make it `1 + 1 = 2`.\n\nCompare with the current `len(best[1]) = 1`: 2 is bigger, so the entry should be replaced.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "candidate", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "2 > len(best[1]) = 1 → extend" },
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "best[0]", value: "[1]" },
                { key: "best[1]", value: "[2]", state: "active" },
                { key: "best[2]", value: "[3]" },
              ],
            },
          ],
        },
        {
          title: "best[1] = [1] + [2] = [1, 2]",
          body:
            "Copy the predecessor's chain and append the current value: `best[1] = [1, 2]`.\n\nIndex 1 now remembers the best chain that ends at 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "best[0]", value: "[1]" },
                { key: "best[1]", value: "[1, 2]", state: "new" },
                { key: "best[2]", value: "[3]" },
              ],
            },
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 1: "found" } },
          ],
        },
        {
          title: "i = 2, j = 0: 3 % 1 = 0",
          body:
            "Move to `i = 2` (`nums[2] = 3`). Against `j = 0`: `3 % 1 = 0`, divisible again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "compare", 2: "active" },
              pointers: [
                { name: "j", index: 0, tone: "mint" },
                { name: "i", index: 2 },
              ],
              connectors: [{ from: 0, to: 2, label: "3 % 1", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "%", right: "1", result: "0", verdict: "match", verdictText: "divisible" },
          ],
        },
        {
          title: "Candidate 1 + 1 = 2 beats 1",
          body:
            "`len(best[0]) + 1 = 2`, while `len(best[2]) = 1` - the candidate is longer, so index 2 is about to be replaced too.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "candidate", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "2 > len(best[2]) = 1 → extend" },
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "best[0]", value: "[1]" },
                { key: "best[1]", value: "[1, 2]" },
                { key: "best[2]", value: "[3]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "best[2] = [1] + [3] = [1, 3]",
          body:
            "`best[2] = [1, 3]`. Now indices 1 and 2 both hold chains of length 2 - a tie the final `max` will have to resolve.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "best[0]", value: "[1]" },
                { key: "best[1]", value: "[1, 2]" },
                { key: "best[2]", value: "[1, 3]", state: "new" },
              ],
            },
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 2: "found" } },
          ],
        },
        {
          title: "i = 2, j = 1: 3 % 2 = 1",
          body:
            "The last pair: `3 % 2 = 1`, not zero.\n\nSo 3 cannot extend the chain ending at 2 - `best[2]` keeps `[1, 3]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 1: "compare", 2: "active" },
              pointers: [
                { name: "j", index: 1, tone: "mint" },
                { name: "i", index: 2 },
              ],
              connectors: [{ from: 1, to: 2, label: "3 % 2", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "%", right: "2", result: "1", verdict: "too-big", verdictText: "1 ≠ 0 → cannot extend" },
          ],
        },
        {
          title: "max by length → [1, 2]",
          body:
            "The lengths are `[1, 2, 2]`. `max(best, key=len)` scans left to right and keeps the first maximum, so the tie between `[1, 2]` and `[1, 3]` goes to `[1, 2]`.\n\nBoth are correct answers - the problem accepts any largest subset.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "chain lengths",
              values: [1, 2, 2],
              states: { 1: "found", 2: "compare" },
              indexLabels: ["best[0]", "best[1]", "best[2]"],
              caption: "the first index with the maximum length wins",
            },
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "best[0]", value: "[1]", state: "muted" },
                { key: "best[1]", value: "[1, 2]", state: "found" },
                { key: "best[2]", value: "[1, 3]" },
              ],
            },
          ],
        },
        {
          title: "Return [1, 2]",
          body:
            "That is the whole DP: each pair is compared once, and building a chain copies a list. The copies are what push the worst case to O(n³) - the next approach removes them.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "answer", values: [1, 2], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "O(n²) pairs · O(n) copied per update" },
          ],
        },
      ],
    },
    {
      id: "dp-prev-pointers",
      name: "Sort + DP + prev pointers",
      tagline: "Same recurrence, but store only a length and a parent - rebuild the chain at the end.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "nums.sort()",
        "dp = [1] * n",
        "prev = [-1] * n",
        "for i in range(n):",
        "    for j in range(i):",
        "        if nums[i] % nums[j] == 0 and dp[j] + 1 > dp[i]:",
        "            dp[i], prev[i] = dp[j] + 1, j",
        "best = index of max(dp)",
        "chain = []",
        "while best != -1:",
        "    chain.append(nums[best])",
        "    best = prev[best]",
        "return chain[::-1]",
      ],
      code: `def largest_divisible_subset(nums):
    nums = sorted(nums)
    n = len(nums)
    dp = [1] * n
    prev = [-1] * n
    for i in range(n):
        for j in range(i):
            if nums[i] % nums[j] == 0 and dp[j] + 1 > dp[i]:
                dp[i], prev[i] = dp[j] + 1, j
    best = max(range(n), key=lambda i: dp[i])
    chain = []
    while best != -1:
        chain.append(nums[best])
        best = prev[best]
    return chain[::-1]`,
      steps: [
        {
          title: "Sort: [1, 2, 3]",
          body:
            "Same start: sorting turns the pairwise condition into `nums[i] % nums[j] == 0` for `j < i`.\n\nNow the DP only stores numbers - a length and a parent - instead of whole chains.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [{ kind: "array", label: "nums (sorted)", values: [1, 2, 3] }],
        },
        {
          title: "dp[i] = longest chain ending at i",
          body:
            "`dp` starts as all ones: every element is a chain of length 1 by itself.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3] },
            { kind: "array", label: "dp", values: [1, 1, 1], caption: "dp[i] = length of the best chain ending at index i" },
          ],
        },
        {
          title: "prev[i] remembers the predecessor",
          body:
            "`prev` is initialised to `-1` - “no predecessor”. When a chain is extended, the extended index stores where it came from, so any chain can be walked backwards later.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3] },
            { kind: "array", label: "prev", values: [-1, -1, -1], caption: "-1 means the chain starts here" },
          ],
        },
        {
          title: "i = 1, j = 0: 2 % 1 = 0",
          body:
            "For `i = 1` (`nums[1] = 2`) with `j = 0`: compute `2 % 1 = 0` - divisible.\n\nAnd the candidate length is `dp[0] + 1 = 1 + 1 = 2`, which beats the current `dp[1] = 1`. Both facts are computed before anything changes.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "j", index: 0, tone: "mint" },
                { name: "i", index: 1 },
              ],
              connectors: [{ from: 0, to: 1, label: "2 % 1", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "%", right: "1", result: "0", verdict: "match", verdictText: "divisible" },
            { kind: "calc", label: "candidate", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "2 > dp[1] = 1" },
          ],
        },
        {
          title: "dp[1] = 2, prev[1] = 0",
          body:
            "One assignment records both: `dp[1], prev[1] = dp[0] + 1, 0`.\n\nThe chain ending at index 1 is now `1 → 2`, and `prev` knows the way back.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "dp", values: [1, 2, 1], states: { 1: "found" } },
            { kind: "array", label: "prev", values: [-1, 0, -1], states: { 1: "found" } },
            { kind: "vars", items: [{ name: "dp[1]", value: "2", state: "found" }, { name: "prev[1]", value: "0", state: "found" }] },
          ],
        },
        {
          title: "i = 2, j = 0: 3 % 1 = 0",
          body:
            "Next index: `nums[2] = 3` against `nums[0] = 1`. `3 % 1 = 0` → divisible, and `dp[0] + 1 = 2 > dp[2] = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "compare", 2: "active" },
              pointers: [
                { name: "j", index: 0, tone: "mint" },
                { name: "i", index: 2 },
              ],
              connectors: [{ from: 0, to: 2, label: "3 % 1", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "%", right: "1", result: "0", verdict: "match", verdictText: "divisible" },
            { kind: "calc", label: "candidate", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "2 > dp[2] = 1" },
          ],
        },
        {
          title: "dp[2] = 2, prev[2] = 0",
          body: "`dp[2], prev[2] = 2, 0` - a second chain of length 2: `1 → 3`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "dp", values: [1, 2, 2], states: { 2: "found" } },
            { kind: "array", label: "prev", values: [-1, 0, 0], states: { 2: "found" } },
            { kind: "vars", items: [{ name: "dp[2]", value: "2", state: "found" }, { name: "prev[2]", value: "0", state: "found" }] },
          ],
        },
        {
          title: "i = 2, j = 1: 3 % 2 = 1",
          body:
            "The remaining pair fails: `3 % 2 = 1`.\n\nThe condition is false, so no candidate is computed and nothing is written.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 1: "compare", 2: "active" },
              pointers: [
                { name: "j", index: 1, tone: "mint" },
                { name: "i", index: 2 },
              ],
              connectors: [{ from: 1, to: 2, label: "3 % 2", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "%", right: "2", result: "1", verdict: "too-big", verdictText: "1 ≠ 0 → skip" },
          ],
        },
        {
          title: "best = index of max(dp) = 1",
          body:
            "`dp = [1, 2, 2]`, so the maximum length is 2 and the first index holding it is 1. `max(range(n), key=lambda i: dp[i])` returns exactly that index.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "dp", values: [1, 2, 2], states: { 1: "found", 2: "compare" } },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }, { name: "max length", value: "2" }] },
          ],
        },
        {
          title: "Walk prev backwards: [2, 1]",
          body:
            "Start at `best = 1`: append `nums[1] = 2`, then jump to `prev[1] = 0`. Append `nums[0] = 1`, then `prev[0] = -1` stops the walk.\n\nThe chain is collected from the end backwards: `[2, 1]`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "visited", 1: "visited" }, pointers: [{ name: "best", index: 0, tone: "muted" }] },
            { kind: "array", label: "chain", values: [2, 1], caption: "appended while following prev" },
            { kind: "vars", items: [{ name: "best after walk", value: "-1 (stop)" }] },
          ],
        },
        {
          title: "Reverse → [1, 2]",
          body:
            "`chain[::-1]` flips the walk into the real order: `[1, 2]`.\n\nOn `[1, 2, 4, 8]` every pair divides, so `dp` grows to `[1, 2, 3, 4]` and the walk returns `[1, 2, 4, 8]`. Each pair is compared once and only O(n) extra memory is used.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            { kind: "array", label: "chain", values: [1, 2], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
