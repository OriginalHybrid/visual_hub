import type { Lesson } from "../../lib/types";

export const maximizeScoreAfterNOperations: Lesson = {
  question: 1799,
  statement:
    "You are given `nums`, an array of `2n` positive integers. Perform `n` operations: in operation `i` (1-indexed) pick two remaining elements `x` and `y`, gain `i * gcd(x, y)` points, and remove them. Return the maximum score you can collect.",
  example: {
    input: "nums = [3, 4, 6, 8]",
    output: "11",
    explanation: "Operation 1: pair 3 and 6 → 1 * gcd(3, 6) = 3. Operation 2: pair 4 and 8 → 2 * gcd(4, 8) = 8. Total 3 + 8 = 11.",
  },
  tags: ["Array", "Math", "Dynamic Programming", "Bitmask"],
  approaches: [
    {
      id: "brute-force",
      name: "Try every pairing",
      tagline: "Recursively pick a pair for each operation and keep the best total.",
      time: "O((2n)! / 2ⁿ)",
      space: "O(n) recursion depth",
      pseudocode: [
        "def search(remaining, op):",
        "    if not remaining: return 0",
        "    best = 0",
        "    for each pair i < j in remaining:",
        "        score = op * gcd(remaining[i], remaining[j])",
        "        rest = remaining without i and j",
        "        best = max(best, score + search(rest, op + 1))",
        "    return best",
        "return search(nums, 1)",
      ],
      code: `from math import gcd

def max_score(nums):
    def search(remaining, op):
        if not remaining:
            return 0
        best = 0
        for i in range(len(remaining)):
            for j in range(i + 1, len(remaining)):
                x, y = remaining[i], remaining[j]
                rest = remaining[:i] + remaining[i + 1:j] + remaining[j + 1:]
                score = op * gcd(x, y) + search(rest, op + 1)
                best = max(best, score)
        return best

    return search(nums, 1)`,
      steps: [
        {
          title: "2 operations, order matters",
          body:
            "With 4 numbers there are 2 operations: the first pair is worth `1 × gcd`, the second `2 × gcd`. The multiplier grows, so pairing the same two numbers in a different order changes the total.\n\nThe search tries every ordered pair choice - 6 of them for the first operation, then the remaining pair is forced.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "array", label: "nums", values: [3, 4, 6, 8] },
            {
              kind: "matrix",
              label: "gcd for every pair",
              rows: [
                ["·", "3", "4", "6", "8"],
                ["3", "·", "1", "3", "1"],
                ["4", "1", "·", "2", "4"],
                ["6", "3", "2", "·", "2"],
                ["8", "1", "4", "2", "·"],
              ],
              caption: "row and column headers are the numbers · e.g. gcd(4, 8) = 4",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "first-pair choices", value: "6" },
                { name: "order matters", value: "yes" },
              ],
            },
          ],
        },
        {
          title: "Branch A: op 1 picks (3, 4)",
          body:
            "First branch: take 3 and 4 for operation 1. Their gcd is 1, so the gain is `1 × 1 = 1`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 6, 8],
              states: { 0: "active", 1: "compare", 2: "muted", 3: "muted" },
              connectors: [{ from: 0, to: 1, label: "gcd 1", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "gcd(3, 4)", value: "1" }] },
            { kind: "calc", label: "op 1 gain", left: "1", op: "×", right: "1", result: "1" },
          ],
        },
        {
          title: "Then op 2 picks (6, 8)",
          body:
            "The only pair left is 6 and 8: `gcd(6, 8) = 2`, and operation 2 doubles it: `2 × 2 = 4`.\n\nBranch A total: `1 + 4 = 5`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 6, 8],
              states: { 0: "out", 1: "out", 2: "active", 3: "compare" },
              connectors: [{ from: 2, to: 3, label: "gcd 2", tone: "amber" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "search", args: "[6, 8], op=2", state: "active" },
                { name: "search", args: "[3, 4, 6, 8], op=1", state: "waiting" },
              ],
            },
            { kind: "calc", label: "op 2 gain", left: "2", op: "×", right: "2", result: "4" },
            { kind: "calc", label: "branch total", left: "1", op: "+", right: "4", result: "5" },
          ],
        },
        {
          title: "Branch B: reverse the order",
          body:
            "Same two pairs, opposite order: (6, 8) first gives `1 × 2 = 2`, then (3, 4) gives `2 × 1 = 2`. Total 4, not 5.\n\nOrder matters: the pair with the larger gcd should meet the larger multiplier.",
          pseudoLine: 5,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Same pairing, different score",
            text: "The multiplier is attached to the operation, not the pair - so the search must try orderings too.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 6, 8],
              states: { 0: "compare", 1: "compare", 2: "active", 3: "active" },
              connectors: [{ from: 2, to: 3, label: "gcd 2 first", tone: "amber" }],
            },
            { kind: "calc", label: "op 1 gain", left: "1", op: "×", right: "2", result: "2" },
            { kind: "calc", label: "op 2 gain", left: "2", op: "×", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "branch B", value: "4" }, { name: "best", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Branch C: op 1 picks (3, 6)",
          body:
            "Next first pair: 3 and 6 share the factor 3, so `1 × 3 = 3` - already better than branch A after one operation.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 6, 8],
              states: { 0: "active", 1: "muted", 2: "compare", 3: "muted" },
              connectors: [{ from: 0, to: 2, label: "gcd 3", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "gcd(3, 6)", value: "3" }] },
            { kind: "calc", label: "op 1 gain", left: "1", op: "×", right: "3", result: "3" },
          ],
        },
        {
          title: "Then (4, 8): 3 + 8 = 11",
          body:
            "The remaining pair is 4 and 8: `gcd(4, 8) = 4`, doubled at operation 2 gives 8.\n\nBranch C total: `3 + 8 = 11` - a new best.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 6, 8],
              states: { 0: "out", 1: "active", 2: "out", 3: "compare" },
              connectors: [{ from: 1, to: 3, label: "gcd 4", tone: "amber" }],
            },
            { kind: "calc", label: "op 2 gain", left: "2", op: "×", right: "4", result: "8" },
            { kind: "calc", label: "branch total", left: "3", op: "+", right: "8", result: "11" },
            { kind: "vars", items: [{ name: "best", value: "11", state: "found" }] },
          ],
        },
        {
          title: "Branch D: greedy takes (4, 8) first",
          body:
            "The largest gcd is 4, from the pair (4, 8). Taking it first gives `1 × 4 = 4`, then (3, 6) gives `2 × 3 = 6` - total 10.\n\nSo chasing the biggest gcd first is **not** optimal: 11 needs the smaller gcd 3 in operation 1.",
          pseudoLine: 7,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "Greedy fails",
            text: "Local best (gcd 4 at multiplier 1) loses to gcd 3 at multiplier 1 plus gcd 4 at multiplier 2.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 6, 8],
              states: { 0: "compare", 1: "active", 2: "compare", 3: "active" },
              connectors: [
                { from: 1, to: 3, label: "gcd 4 first", tone: "amber" },
                { from: 0, to: 2, label: "gcd 3 second", tone: "muted" },
              ],
            },
            { kind: "calc", label: "op 1 gain", left: "1", op: "×", right: "4", result: "4" },
            { kind: "calc", label: "op 2 gain", left: "2", op: "×", right: "3", result: "6" },
            { kind: "vars", items: [{ name: "branch D", value: "10" }, { name: "best", value: "11", state: "found" }] },
          ],
        },
        {
          title: "Branches E and F cannot win",
          body:
            "Two first pairs remain: (3, 8) gives `1 + 2 × 2 = 5`, and (4, 6) gives `2 + 2 × 1 = 4`. Both lose to 11.\n\nAll six ordered branches have been explored - the search is exhaustive, so 11 is truly optimal.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "branch → total",
              entries: [
                { key: "A: (3,4) then (6,8)", value: "5" },
                { key: "B: (6,8) then (3,4)", value: "4" },
                { key: "C: (3,6) then (4,8)", value: "11", state: "found" },
                { key: "D: (4,8) then (3,6)", value: "10" },
                { key: "E: (3,8) then (4,6)", value: "5" },
                { key: "F: (4,6) then (3,8)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return 11",
          body:
            "The recursive search returns the best total over all branches: 11.\n\nIt is correct but re-explores the same leftover pairs over and over - that repetition is what the next approach removes.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "11", sub: "1 × gcd(3,6) + 2 × gcd(4,8)" }],
        },
      ],
    },
    {
      id: "memo-bitmask",
      name: "Memoized bitmask",
      tagline: "Same recursion, but cache each used-set so it is solved once instead of re-explored.",
      time: "O(4ⁿ · n²)",
      space: "O(4ⁿ)",
      pseudocode: [
        "memo = {}",
        "def dp(mask):              # best score after using exactly mask",
        "    if mask == 0: return 0",
        "    if mask in memo: return memo[mask]",
        "    k = popcount(mask) // 2     # operation that completed mask",
        "    best = 0",
        "    for each pair i < j in mask:",
        "        rest = mask without i, j",
        "        best = max(best, k * gcd(nums[i], nums[j]) + dp(rest))",
        "    memo[mask] = best",
        "    return best",
        "return dp(full mask)",
      ],
      code: `from math import gcd
from functools import lru_cache

def max_score(nums):
    n = len(nums)

    @lru_cache(None)
    def dp(mask):              # mask = elements already used
        if mask == 0:
            return 0
        k = bin(mask).count("1") // 2
        best = 0
        for i in range(n):
            if not mask & (1 << i):
                continue
            for j in range(i + 1, n):
                if mask & (1 << j):
                    rest = mask ^ (1 << i) ^ (1 << j)
                    best = max(best, k * gcd(nums[i], nums[j]) + dp(rest))
        return best

    return dp((1 << n) - 1)`,
      steps: [
        {
          title: "dp(1111): k = 4 // 2 = 2",
          body:
            "`dp(mask)` = best score after using exactly the elements in `mask`. A mask with 4 used elements is reached after 2 operations, so the pair that completed it was operation `k = 2`.\n\nBit `i` represents `nums[i]`: `1111` means all four are used.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 6, 8],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            { kind: "vars", items: [{ name: "mask", value: "1111" }, { name: "k", value: "4 // 2 = 2" }] },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing cached yet" },
          ],
        },
        {
          title: "Try (3, 6) for op 2",
          body:
            "Pick the pair that completed `1111`. Bits 0 and 2 are set, so the pair is `nums[0] = 3` and `nums[2] = 6`.\n\nTheir gcd is 3, so this pair contributes `2 × 3 = 6`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 6, 8],
              states: { 0: "active", 1: "muted", 2: "compare", 3: "muted" },
              connectors: [{ from: 0, to: 2, label: "gcd 3", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "gcd(3, 6)", value: "3" }] },
            { kind: "calc", label: "k × gcd", left: "2", op: "×", right: "3", result: "6" },
          ],
        },
        {
          title: "Subproblem dp(1010): k = 1",
          body:
            "Remove the pair: `1111 ^ 0101 = 1010`, i.e. `{4, 8}` are still used by the subproblem. Two elements → `k = 2 // 2 = 1` for its pair.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 6, 8],
              states: { 0: "out", 1: "active", 2: "out", 3: "active" },
            },
            { kind: "vars", items: [{ name: "mask", value: "1010" }, { name: "k", value: "2 // 2 = 1" }] },
          ],
        },
        {
          title: "Only pair (4, 8): 1 × 4 = 4",
          body:
            "The subproblem has exactly one pair: `gcd(4, 8) = 4`, so `dp(1010) = 1 × 4 = 4`.\n\nThis value is now cached - no matter who asks for it later, it is computed once.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 6, 8],
              states: { 0: "out", 1: "active", 2: "out", 3: "compare" },
              connectors: [{ from: 1, to: 3, label: "gcd 4", tone: "amber" }],
            },
            { kind: "calc", label: "k × gcd", left: "1", op: "×", right: "4", result: "4" },
            { kind: "hash", label: "memo", entries: [{ key: "1010", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Total for (3, 6): 6 + 4 = 10",
          body:
            "Combine the pair score with the cached subproblem: `6 + 4 = 10`. The best for `1111` is now 10.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            { kind: "calc", left: "6", op: "+", right: "4", result: "10" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1010", value: "4" },
                { key: "1111", value: "10", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Try (4, 8): 8 + dp(0101) = 11",
          body:
            "The other pair for `1111` is bits 1 and 3: gcd(4, 8) = 4, contributing `2 × 4 = 8`. The leftover is `0101 = {3, 6}`, whose pair scores `1 × 3 = 3`.\n\n`8 + 3 = 11` beats 10.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 6, 8],
              states: { 0: "out", 1: "active", 2: "out", 3: "compare" },
              connectors: [{ from: 1, to: 3, label: "gcd 4", tone: "amber" }],
            },
            { kind: "calc", label: "k × gcd", left: "2", op: "×", right: "4", result: "8" },
            { kind: "calc", label: "plus dp(0101) = 3", left: "8", op: "+", right: "3", result: "11" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "0101", value: "3", state: "found" },
                { key: "1010", value: "4" },
                { key: "1111", value: "11", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Every other pair is worse",
          body:
            "The remaining pairs give 4, 4, 5 and 5 - each one reuses a cached subproblem instead of recursing through the whole tree again.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "pairs for mask 1111",
              entries: [
                { key: "(3,4) → 2 + dp(1100)", value: "2 + 2 = 4" },
                { key: "(3,8) → 2 + dp(0110)", value: "2 + 2 = 4" },
                { key: "(4,6) → 4 + dp(1001)", value: "4 + 1 = 5" },
                { key: "(6,8) → 4 + dp(0011)", value: "4 + 1 = 5" },
                { key: "(3,6) → 6 + dp(1010)", value: "10" },
                { key: "(4,8) → 8 + dp(0101)", value: "11", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 11",
          body:
            "`dp(1111)` returns the best cached combination: 11. Each mask is solved at most once, so the exponential re-exploration collapses into a table of size 2^(2n).",
          pseudoLine: 11,
          codeLine: 22,
          visual: [{ kind: "answer", label: "return", value: "11", sub: "dp(1111) · each mask solved once" }],
        },
      ],
    },
    {
      id: "bitmask-dp",
      name: "Bottom-up bitmask DP",
      tagline: "Fill dp[mask] for every used-set in increasing mask order - each state only needs smaller masks.",
      time: "O(4ⁿ · n²)",
      space: "O(4ⁿ)",
      pseudocode: [
        "dp = [0] * (1 << m)        # m = 2n elements",
        "for mask in range(1 << m):",
        "    cnt = popcount(mask)",
        "    if cnt % 2: continue      # only full pairs",
        "    k = cnt // 2              # operation number",
        "    for each pair i < j in mask:",
        "        rest = mask without i and j",
        "        dp[mask] = max(dp[mask], k * gcd(nums[i], nums[j]) + dp[rest])",
        "return dp[(1 << m) - 1]",
      ],
      code: `from math import gcd

def max_score(nums):
    n = len(nums)
    dp = [0] * (1 << n)
    for mask in range(1 << n):
        cnt = bin(mask).count("1")
        if cnt % 2:
            continue
        k = cnt // 2
        for i in range(n):
            if not mask & (1 << i):
                continue
            for j in range(i + 1, n):
                if mask & (1 << j):
                    rest = mask ^ (1 << i) ^ (1 << j)
                    dp[mask] = max(dp[mask], k * gcd(nums[i], nums[j]) + dp[rest])
    return dp[(1 << n) - 1]`,
      steps: [
        {
          title: "dp[mask] = best score using mask",
          body:
            "Same state as the memoized version, but now the table is filled iteratively: `dp[mask]` is the best score after using exactly the elements in `mask`.\n\nWith 4 elements there are 16 masks, but only the 8 with an even popcount can be reached by removing pairs: `0000, 0011, 0101, 0110, 1001, 1010, 1100, 1111`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [3, 4, 6, 8] },
            {
              kind: "vars",
              items: [
                { name: "m", value: "4 elements" },
                { name: "masks", value: "16" },
                { name: "useful (even)", value: "8" },
              ],
            },
          ],
        },
        {
          title: "mask 0001: odd → skip",
          body:
            "A mask with one element cannot be a set of complete pairs, so the loop skips it with `continue`. No dp entry is written.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [3, 4, 6, 8], states: { 0: "active", 1: "muted", 2: "muted", 3: "muted" } },
            { kind: "vars", items: [{ name: "mask", value: "0001" }, { name: "cnt", value: "1" }, { name: "cnt % 2", value: "1 → skip", state: "muted" }] },
          ],
        },
        {
          title: "mask 0011 = {3, 4}: dp = 1",
          body:
            "Two elements → `k = 1`, and the only pair is (3, 4): `1 × gcd(3, 4) + dp[0000] = 1 × 1 + 0 = 1`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            { kind: "array", label: "nums", values: [3, 4, 6, 8], states: { 0: "active", 1: "compare", 2: "muted", 3: "muted" } },
            { kind: "calc", label: "k × gcd", left: "1", op: "×", right: "1", result: "1" },
            { kind: "hash", label: "dp", entries: [{ key: "0011", value: "1", state: "new" }] },
          ],
        },
        {
          title: "mask 0101 = {3, 6}: dp = 3",
          body:
            "Bits 0 and 2: `1 × gcd(3, 6) + dp[0000] = 3`. The table now has two filled states.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            { kind: "array", label: "nums", values: [3, 4, 6, 8], states: { 0: "active", 1: "muted", 2: "compare", 3: "muted" } },
            { kind: "calc", label: "k × gcd", left: "1", op: "×", right: "3", result: "3" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0011", value: "1" },
                { key: "0101", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask 1010 = {4, 8}: dp = 4",
          body:
            "Bits 1 and 3: `1 × gcd(4, 8) = 4`. This is the value the memoized approach cached as dp(1010).",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            { kind: "array", label: "nums", values: [3, 4, 6, 8], states: { 0: "muted", 1: "active", 2: "muted", 3: "compare" } },
            { kind: "calc", label: "k × gcd", left: "1", op: "×", right: "4", result: "4" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0011", value: "1" },
                { key: "0101", value: "3" },
                { key: "1010", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask 1111: k = 2, try (3, 6)",
          body:
            "Now `cnt = 4` → `k = 2`. Pair (3, 6) contributes `2 × 3 = 6` plus the already-filled `dp[1010] = 4`.\n\n`6 + 4 = 10` becomes the current best for `1111`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            { kind: "array", label: "nums", values: [3, 4, 6, 8], states: { 0: "active", 1: "muted", 2: "compare", 3: "muted" } },
            { kind: "calc", label: "k × gcd", left: "2", op: "×", right: "3", result: "6" },
            { kind: "calc", label: "+ dp[1010] = 4", left: "6", op: "+", right: "4", result: "10" },
            { kind: "hash", label: "dp", entries: [{ key: "1111", value: "10", state: "active" }] },
          ],
        },
        {
          title: "Try (4, 8): 8 + 3 = 11",
          body:
            "Pair (4, 8) contributes `2 × 4 = 8` plus `dp[0101] = 3` - total 11, which overwrites 10.\n\nThe crucial property: `dp[0101]` and `dp[1010]` were both finished before mask `1111` was processed, because `rest` is always a smaller mask.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            { kind: "array", label: "nums", values: [3, 4, 6, 8], states: { 0: "muted", 1: "active", 2: "muted", 3: "compare" } },
            { kind: "calc", label: "k × gcd", left: "2", op: "×", right: "4", result: "8" },
            { kind: "calc", label: "+ dp[0101] = 3", left: "8", op: "+", right: "3", result: "11" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0011", value: "1" },
                { key: "0101", value: "3", state: "found" },
                { key: "1010", value: "4", state: "found" },
                { key: "1111", value: "11", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Answer dp[1111] = 11",
          body:
            "After the loop, `dp[1111]` holds the best score for using all four numbers: 11.\n\nEvery mask is visited once and tries O(n²) pairs - the same table as memoization, without recursion.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "11", sub: "dp[1111] · bottom-up · O(4ⁿ · n²)" }],
        },
      ],
    },
  ],
};
