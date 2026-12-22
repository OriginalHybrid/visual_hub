import type { Lesson } from "../../lib/types";

export const numberOfSquarefulArrays: Lesson = {
  question: 996,
  statement:
    "An array is **squareful** if the sum of every pair of adjacent elements is a perfect square. Given an array of integers `nums`, return the number of permutations of `nums` that are squareful. Two permutations are different if some index holds a different value.",
  example: {
    input: "nums = [1, 17, 8]",
    output: "2",
    explanation: "[1, 8, 17] and [17, 8, 1] are the only squareful orderings (1 + 8 = 9, 8 + 17 = 25).",
  },
  tags: ["Array", "Backtracking", "Graph"],
  approaches: [
    {
      id: "all-permutations",
      name: "All permutations",
      tagline: "Generate every ordering, test each adjacent pair, count the ones that survive.",
      time: "O(n! · n)",
      space: "O(n! · n) for the set of permutations",
      pseudocode: [
        "total = 0",
        "for perm in set(permutations(nums)):",
        "    if all(is_square(a + b) for a, b in zip(perm, perm[1:])):",
        "        total += 1",
        "return total",
      ],
      code: `from itertools import permutations

def is_square(x):
    r = int(x ** 0.5)
    return r * r == x

def num_squareful_perms(nums):
    total = 0
    for perm in set(permutations(nums)):
        if all(is_square(a + b) for a, b in zip(perm, perm[1:])):
            total += 1
    return total`,
      steps: [
        {
          title: "Six orderings, one counter",
          body:
            "The most literal solution: list every ordering of `[1, 17, 8]` - there are `3! = 6` - and test each one. `set` collapses repeats when `nums` has equal values.\n\n`total` counts the orderings that pass.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 17, 8] },
            {
              kind: "matrix",
              label: "all orderings",
              rows: [
                [1, 17, 8],
                [1, 8, 17],
                [8, 1, 17],
                [8, 17, 1],
                [17, 1, 8],
                [17, 8, 1],
              ],
              caption: "6 orderings to check",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Check [1,17,8]: 1 + 17 = 18",
          body:
            "For each adjacent pair we add the two values first: `1 + 17 = 18`.\n\nThen `is_square(18)` asks whether some integer squares to 18 - so we compute `r = int(√18) = 4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 17, 8],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "1 + 17", tone: "amber" }],
            },
            { kind: "calc", label: "pair sum", left: "1", op: "+", right: "17", result: "18" },
            { kind: "calc", label: "nearest square", left: "4", op: "×", right: "4", result: "16", verdict: "too-small", verdictText: "16 < 18 < 25 = 5²" },
          ],
        },
        {
          title: "18 is not a square → skip",
          body:
            "`4² = 16`, not 18, so the check returns False. `all(...)` short-circuits and this ordering is not counted.\n\n`total` stays 0 and the next ordering starts.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 17, 8],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            { kind: "matrix", label: "all orderings", rows: [[1, 17, 8], [1, 8, 17], [8, 1, 17], [8, 17, 1], [17, 1, 8], [17, 8, 1]], states: { "0,0": "out", "0,1": "out", "0,2": "out" } },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "[1,8,17]: 1 + 8 = 9, 8 + 17 = 25",
          body:
            "Next ordering. First pair `1 + 8 = 9 = 3²` - square. Move on to `8 + 17 = 25 = 5²` - square too.\n\nEvery adjacent pair passed, so `all(...)` is True.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 8, 17],
              states: { 0: "visited", 1: "compare", 2: "active" },
              connectors: [
                { from: 0, to: 1, label: "1 + 8", tone: "mint" },
                { from: 1, to: 2, label: "8 + 17", tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "8", result: "9", verdict: "match", verdictText: "3² = 9" },
            { kind: "calc", left: "8", op: "+", right: "17", result: "25", verdict: "match", verdictText: "5² = 25" },
          ],
        },
        {
          title: "Count it → total = 1",
          body:
            "This ordering is squareful, so the counter increments: `total = 0 + 1 = 1`.\n\nOne down, five orderings left.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "all orderings", rows: [[1, 17, 8], [1, 8, 17], [8, 1, 17], [8, 17, 1], [17, 1, 8], [17, 8, 1]], states: { "0,0": "out", "0,1": "out", "0,2": "out", "1,0": "found", "1,1": "found", "1,2": "found" } },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "[8,1,17]: 8 + 1 = 9 ✓, 1 + 17 = 18 ✗",
          body:
            "The first pair is fine: `8 + 1 = 9 = 3²`. But the next pair is `1 + 17 = 18`, and 18 lies between `4² = 16` and `5² = 25` - not a square.\n\nOne bad pair is enough: rejected.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [8, 1, 17],
              states: { 0: "visited", 1: "compare", 2: "active" },
              connectors: [
                { from: 0, to: 1, label: "8 + 1", tone: "mint" },
                { from: 1, to: 2, label: "1 + 17", tone: "amber" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "17", result: "18" },
            { kind: "calc", left: "4", op: "×", right: "4", result: "16", verdict: "too-small", verdictText: "16 < 18 < 25" },
          ],
        },
        {
          title: "[8,17,1]: 8 + 17 = 25 ✓, 17 + 1 = 18 ✗",
          body:
            "Same story with the pair swapped: `8 + 17 = 25` is square, but `17 + 1 = 18` is not.\n\nRejected - `total` is still 1.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [8, 17, 1],
              states: { 0: "visited", 1: "compare", 2: "active" },
              connectors: [
                { from: 0, to: 1, label: "8 + 17", tone: "mint" },
                { from: 1, to: 2, label: "17 + 1", tone: "amber" },
              ],
            },
            { kind: "calc", left: "17", op: "+", right: "1", result: "18" },
            { kind: "calc", left: "4", op: "×", right: "4", result: "16", verdict: "too-small", verdictText: "16 < 18 < 25" },
          ],
        },
        {
          title: "[17,1,8]: 17 + 1 = 18 ✗",
          body:
            "The very first pair fails: `17 + 1 = 18`, between 16 and 25. No need to look further.\n\nRejected immediately.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [17, 1, 8],
              states: { 0: "active", 1: "compare", 2: "muted" },
              connectors: [{ from: 0, to: 1, label: "17 + 1", tone: "amber" }],
            },
            { kind: "calc", left: "17", op: "+", right: "1", result: "18" },
            { kind: "calc", left: "4", op: "×", right: "4", result: "16", verdict: "too-small", verdictText: "16 < 18 < 25" },
          ],
        },
        {
          title: "[17,8,1]: 17 + 8 = 25, 8 + 1 = 9",
          body:
            "Last ordering: `17 + 8 = 25 = 5²` and `8 + 1 = 9 = 3²`. Both pairs are squares, so it counts.\n\n`total = 1 + 1 = 2`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [17, 8, 1],
              states: { 0: "found", 1: "found", 2: "found" },
              connectors: [
                { from: 0, to: 1, label: "17 + 8", tone: "mint" },
                { from: 1, to: 2, label: "8 + 1", tone: "mint" },
              ],
            },
            { kind: "calc", left: "17", op: "+", right: "8", result: "25", verdict: "match", verdictText: "5² = 25" },
            { kind: "calc", left: "8", op: "+", right: "1", result: "9", verdict: "match", verdictText: "3² = 9" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return total = 2",
          body:
            "All six orderings were tested and exactly two are squareful: `[1, 8, 17]` and `[17, 8, 1]`.\n\nCorrect - but n! grows brutally: 12 numbers would mean 479 million orderings.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "array", label: "nums", values: [1, 17, 8], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "2", sub: "[1, 8, 17] and [17, 8, 1]" },
          ],
        },
      ],
    },
    {
      id: "backtracking-square-check",
      name: "Backtracking + square check",
      tagline: "Build one permutation position by position and abandon a branch the moment a pair is not square.",
      time: "O(n!) worst case, pruned in practice",
      space: "O(n)",
      pseudocode: [
        "nums.sort(); used = [False] * n; total = 0",
        "def dfs(prev, depth):",
        "    if depth == n: total += 1; return",
        "    for i in 0..n-1:",
        "        if used[i]: continue",
        "        if i > 0 and nums[i] == nums[i-1] and not used[i-1]: continue",
        "        if prev is not None and not is_square(prev + nums[i]): continue",
        "        used[i] = True",
        "        dfs(nums[i], depth + 1)",
        "        used[i] = False            # undo",
        "dfs(None, 0)",
        "return total",
      ],
      code: `from math import isqrt

def num_squareful_perms(nums):
    nums.sort()
    n, used, total = len(nums), [False] * len(nums), 0

    def dfs(prev, depth):
        nonlocal total
        if depth == n:
            total += 1
            return
        for i in range(n):
            if used[i] or (i and nums[i] == nums[i-1] and not used[i-1]):
                continue
            if prev is not None and isqrt(prev + nums[i]) ** 2 != prev + nums[i]:
                continue
            used[i] = True
            dfs(nums[i], depth + 1)
            used[i] = False

    dfs(None, 0)
    return total`,
      steps: [
        {
          title: "Sort first, then search",
          body:
            "Instead of building whole permutations and checking them afterwards, build one position at a time. Before placing a value we check the pair with the previous value - a bad prefix is abandoned immediately.\n\n`nums` is sorted so equal values sit next to each other, `used` marks taken indexes.",
          pseudoLine: 1,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Duplicates are counted once",
            text: "Line 13 only lets the first unused copy of a value be placed, so [2, 2, 2] yields one permutation instead of six.",
          },
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1, 8, 17] },
            { kind: "array", label: "used", values: ["F", "F", "F"] },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "prev=None · depth=0", state: "active" }] },
            { kind: "vars", items: [{ name: "path", value: "[]" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "depth 0: take 1 - no check yet",
          body:
            "The first position has no previous value, so `prev is None` and the square check is skipped. Place `nums[0] = 1`: `used[0] = True` and recurse with `prev = 1`.\n\nOn return, line 19 will undo this and try the next value.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1, 8, 17], states: { 0: "active" } },
            { kind: "array", label: "used", values: ["T", "F", "F"], states: { 0: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "prev=1 · depth=1", state: "active" },
                { name: "dfs", args: "prev=None · depth=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "path", value: "[1]" }] },
          ],
        },
        {
          title: "depth 1: 1 + 8 = 9 = 3² → place",
          body:
            "Candidate `nums[1] = 8`: compute `prev + 8 = 1 + 8 = 9`, then `isqrt(9) = 3` and `3² = 9` - square, so the `continue` is skipped and 8 is placed.\n\nThis is the key difference from the brute force: the pair is verified **before** committing.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1, 8, 17], states: { 0: "visited", 1: "active" }, connectors: [{ from: 0, to: 1, label: "1 + 8", tone: "mint" }] },
            { kind: "array", label: "used", values: ["T", "T", "F"], states: { 1: "active" } },
            { kind: "calc", left: "1", op: "+", right: "8", result: "9", verdict: "match", verdictText: "3² = 9" },
          ],
        },
        {
          title: "depth 2: 8 + 17 = 25 = 5² → complete",
          body:
            "Candidate `17`: `8 + 17 = 25` and `5² = 25` - square. Place it and recurse: `depth` becomes 3 = n, so `total += 1`.\n\nA full permutation `[1, 8, 17]` was found without ever testing a bad pair.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1, 8, 17], states: { 0: "found", 1: "found", 2: "found" }, connectors: [{ from: 1, to: 2, label: "8 + 17", tone: "mint" }] },
            { kind: "array", label: "used", values: ["T", "T", "T"], states: { 2: "found" } },
            { kind: "calc", left: "8", op: "+", right: "17", result: "25", verdict: "match", verdictText: "5² = 25" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Backtrack 8, try 17: 1 + 17 = 18 ✗",
          body:
            "The complete path returns. `used[17]` and `used[8]` are reset, and the loop at depth 1 continues with `17`: compute `1 + 17 = 18`.\n\n`isqrt(18) = 4` and `4² = 16 ≠ 18`, so this branch is pruned - no recursion, no wasted suffix.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1, 8, 17], states: { 0: "visited", 1: "out", 2: "active" }, connectors: [{ from: 0, to: 2, label: "1 + 17", tone: "amber" }] },
            { kind: "array", label: "used", values: ["T", "F", "F"] },
            { kind: "calc", left: "1", op: "+", right: "17", result: "18" },
            { kind: "calc", left: "4", op: "×", right: "4", result: "16", verdict: "too-small", verdictText: "16 < 18 < 25" },
          ],
        },
        {
          title: "depth 0: undo 1, take 8",
          body:
            "`used[0] = False` restores 1, and the root loop moves to `nums[1] = 8`. Place it: `used[1] = True`, `prev = 8`, `depth = 1`.\n\nNow the search explores every squareful continuation of `[8]`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1, 8, 17], states: { 0: "out", 1: "active" } },
            { kind: "array", label: "used", values: ["F", "T", "F"], states: { 1: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "prev=8 · depth=1", state: "active" },
                { name: "dfs", args: "prev=None · depth=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "path", value: "[8]" }, { name: "total", value: "1" }] },
          ],
        },
        {
          title: "8 + 1 = 9 ✓ place 1, then 1 + 17 = 18 ✗",
          body:
            "From `[8]`, candidate 1: `8 + 1 = 9 = 3²` - placed. At depth 2 the only remaining value is 17: `1 + 17 = 18` fails the check, so that branch dies too.\n\nBoth children of `[8, 1]` are exhausted: undo 1.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1, 8, 17], states: { 0: "compare", 1: "visited", 2: "active" }, connectors: [{ from: 0, to: 2, label: "1 + 17", tone: "amber" }] },
            { kind: "array", label: "used", values: ["T", "T", "F"] },
            { kind: "calc", left: "8", op: "+", right: "1", result: "9", verdict: "match", verdictText: "3² = 9" },
            { kind: "calc", left: "1", op: "+", right: "17", result: "18" },
          ],
        },
        {
          title: "8 + 17 = 25 ✓ place 17, then 17 + 1 = 18 ✗",
          body:
            "Next candidate after 8 is 17: `8 + 17 = 25 = 5²` - placed. At depth 2, candidate 1: `17 + 1 = 18` - not a square, pruned.\n\nThe whole `[8, ...]` subtree is now exhausted; unwind back to the root.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1, 8, 17], states: { 0: "active", 1: "visited", 2: "compare" }, connectors: [{ from: 0, to: 2, label: "17 + 1", tone: "amber" }] },
            { kind: "array", label: "used", values: ["T", "T", "T"] },
            { kind: "calc", left: "8", op: "+", right: "17", result: "25", verdict: "match", verdictText: "5² = 25" },
            { kind: "calc", left: "17", op: "+", right: "1", result: "18" },
          ],
        },
        {
          title: "depth 0: take 17, then 17 + 8 = 25 ✓",
          body:
            "The root's last child is `17`: placed. Its candidate 8 gives `17 + 8 = 25 = 5²` - square, so place 8 as well.\n\n`path = [17, 8]`, one position left.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1, 8, 17], states: { 0: "out", 1: "active", 2: "visited" }, connectors: [{ from: 2, to: 1, label: "17 + 8", tone: "mint" }] },
            { kind: "array", label: "used", values: ["F", "T", "T"] },
            { kind: "calc", left: "17", op: "+", right: "8", result: "25", verdict: "match", verdictText: "5² = 25" },
          ],
        },
        {
          title: "8 + 1 = 9 ✓ → depth 3 → total = 2",
          body:
            "Last value 1: `8 + 1 = 9 = 3²` - placed. `depth` reaches 3 = n, so `total` becomes 2.\n\nEvery dead branch was cut at the first bad pair; only the two real answers were ever completed.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1, 8, 17], states: { 0: "found", 1: "found", 2: "found" }, connectors: [{ from: 1, to: 0, label: "8 + 1", tone: "mint" }] },
            { kind: "array", label: "used", values: ["T", "T", "T"] },
            { kind: "calc", left: "8", op: "+", right: "1", result: "9", verdict: "match", verdictText: "3² = 9" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return total = 2",
          body:
            "All root choices are exhausted and the counter holds 2.\n\nThe pruning does not change the worst case - `[2, 2, 2, ...]` style inputs can still explore exponentially many prefixes - but on real inputs it skips most of the search tree.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            { kind: "array", label: "nums", values: [1, 17, 8], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "2", sub: "O(n!) worst case · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "count-graph-dfs",
      name: "Count + compatibility graph",
      tagline: "Group equal values, connect only values whose sum is square, then walk the graph consuming counts.",
      time: "O(n!) worst case, much pruned",
      space: "O(n²) for the graph",
      pseudocode: [
        "count = Counter(nums)",
        "values = list(count)",
        "nxt = {v: [w for w in values if is_square(v + w)] for v in values}",
        "total = 0",
        "def dfs(x, left):",
        "    count[x] -= 1",
        "    if left == 0:",
        "        total += 1",
        "    for y in nxt[x]:",
        "        if count[y]:",
        "            dfs(y, left - 1)",
        "    count[x] += 1",
        "for x in values:",
        "    dfs(x, len(nums) - 1)",
        "return total",
      ],
      code: `from collections import Counter
from math import isqrt

def num_squareful_perms(nums):
    count = Counter(nums)
    values = list(count)
    nxt = {v: [w for w in values if isqrt(v + w) ** 2 == v + w] for v in values}
    total = 0

    def dfs(x, left):
        nonlocal total
        count[x] -= 1
        if left == 0:
            total += 1
        for y in nxt[x]:
            if count[y]:
                dfs(y, left - 1)
        count[x] += 1

    for x in values:
        dfs(x, len(nums) - 1)
    return total`,
      steps: [
        {
          title: "Count the values",
          body:
            "The backtracking approach retried equal values over and over. Group them first: `count` maps each distinct value to how many copies remain.\n\nHere every value appears once.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [1, 17, 8] },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "17", value: "1" },
                { key: "8", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Check 1 + 17 = 18 - not square",
          body:
            "Build the compatibility graph by testing every pair of distinct values once. `1 + 17 = 18`, and 18 sits between `4² = 16` and `5² = 25`.\n\nSo there is no edge between 1 and 17.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "17", result: "18" },
            { kind: "calc", left: "4", op: "×", right: "4", result: "16", verdict: "too-small", verdictText: "16 < 18 < 25" },
            { kind: "hash", label: "nxt (edges so far)", entries: [{ key: "1", value: "[]" }, { key: "17", value: "[]" }, { key: "8", value: "[]" }] },
          ],
        },
        {
          title: "1 + 8 = 9 and 17 + 8 = 25 - edges",
          body:
            "The other pairs are squares: `1 + 8 = 9 = 3²` and `17 + 8 = 25 = 5²`.\n\nEach square pair becomes a bidirectional edge.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "8", result: "9", verdict: "match", verdictText: "3² = 9" },
            { kind: "calc", left: "17", op: "+", right: "8", result: "25", verdict: "match", verdictText: "5² = 25" },
          ],
        },
        {
          title: "The compatibility graph",
          body:
            "`nxt[v]` lists the values that may follow `v`. 8 is the hub - it is square with both 1 and 17 - while 1 and 17 can never touch.\n\nThis single fact explains why only two orderings work: 8 must sit in the middle.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "nxt",
              entries: [
                { key: "1", value: "[8]" },
                { key: "17", value: "[8]" },
                { key: "8", value: "[1, 17]" },
              ],
            },
            { kind: "array", label: "nums", values: [1, 17, 8] },
          ],
        },
        {
          title: "Start a path at 1",
          body:
            "For each possible starting value, run a DFS that consumes copies. Choosing 1 decrements its count: `count[1] = 1 - 1 = 0`.\n\nThe path is `[1]` and `left = n - 1 = 2` positions remain.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "array", label: "path", values: [1], states: { 0: "active" } },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "active" },
                { key: "17", value: "1" },
                { key: "8", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "2" }] },
          ],
        },
        {
          title: "1 → 8: count[8] = 1 → recurse",
          body:
            "From 1 the only neighbor is 8, and `count[8] = 1` is non-zero, so 8 may follow. Decrement it: `count[8] = 0`.\n\nNo sums are recomputed - the graph already knows 1 + 8 is a square.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "array", label: "path", values: [1, 8], states: { 1: "active" } },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0" },
                { key: "17", value: "1" },
                { key: "8", value: "0", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "1" }] },
          ],
        },
        {
          title: "8 → 17: left = 0 → total = 1",
          body:
            "From 8 take 17 (`count[17] = 1 → 0`). Now `left` drops to 0: every position is filled, so `total` increments to 1.\n\nFound `[1, 8, 17]`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "array", label: "path", values: [1, 8, 17], states: { 2: "found" } },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0" },
                { key: "17", value: "0" },
                { key: "8", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "0" }, { name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Backtrack: restore the counts",
          body:
            "Returning from the call restores `count[17] = 1`, then 17 has no other unused neighbor, so the 8-call restores `count[8] = 1`, and finally the 1-call restores `count[1] = 1`.\n\nThe counter `total` is never undone - it accumulates answers.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            { kind: "array", label: "path", values: [], caption: "unwound back to the start" },
            {
              kind: "hash",
              label: "count (restored)",
              entries: [
                { key: "1", value: "1" },
                { key: "17", value: "1" },
                { key: "8", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "Start at 17 → 8",
          body:
            "Next start value 17: `count[17] = 0`, then follow its only neighbor 8: `count[8] = 0`.\n\nPath `[17, 8]`, one position left.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "array", label: "path", values: [17, 8], states: { 0: "visited", 1: "active" } },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "17", value: "0" },
                { key: "8", value: "0" },
              ],
            },
          ],
        },
        {
          title: "8 → 1 completes → total = 2",
          body:
            "From 8 take 1: `count[1] = 0` and `left = 0` - another complete permutation `[17, 8, 1]`. `total` becomes 2.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "array", label: "path", values: [17, 8, 1], states: { 2: "found" } },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Start at 8: both branches dead-end",
          body:
            "Last start value 8. Through 1: 1's only neighbor 8 is used up. Through 17: 17's only neighbor 8 is used up.\n\nNo completion - `total` stays 2. Every value was tried as a start once, and each edge walked only while copies remain.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "array", label: "path", values: [8, 1], states: { 1: "out" }, caption: "1 → 8 would need another 8" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0" },
                { key: "17", value: "1" },
                { key: "8", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "2" }] },
          ],
        },
        {
          title: "Return total = 2",
          body:
            "The graph search counted exactly the two valid orderings, and equal values were never permuted into each other - each distinct arrangement is visited once.\n\nThat is why the reference solution uses counting plus a compatibility graph instead of raw permutations.",
          pseudoLine: 15,
          codeLine: 22,
          visual: [
            { kind: "hash", label: "nxt (final)", entries: [{ key: "1", value: "[8]" }, { key: "17", value: "[8]" }, { key: "8", value: "[1, 17]" }] },
            { kind: "answer", label: "return", value: "2", sub: "count + graph DFS · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
