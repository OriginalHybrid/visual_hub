import type { Lesson } from "../../lib/types";

export const palindromePartitioningIII: Lesson = {
  question: 1278,
  statement:
    "Split string `s` into exactly `k` non-empty palindromic substrings by changing as few characters as possible. Return the minimum number of changes needed.",
  example: {
    input: 's = "abc", k = 2',
    output: "1",
    explanation: 'Split "ab" | "c": "ab" needs 1 change to become a palindrome ("aa" or "bb").',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "dp",
      name: "DP over cuts",
      tagline: "cost(i,j) precomputed, then dp[k][end] = min over the last cut.",
      time: "O(n³ + k·n²)",
      space: "O(n²)",
      pseudocode: [
        "cost[i][j] = changes to make s[i..j] a palindrome",
        "dp[parts][j] = min cost to split s[0..j] into `parts` palindromes",
        "dp[1][j] = cost[0][j]",
        "dp[p][j] = min over i < j of dp[p-1][i] + cost[i+1][j]",
        "return dp[k][n-1]",
      ],
      code: `def palindrome_partition(s, k):
    n = len(s)
    cost = [[0] * n for _ in range(n)]
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            cost[i][j] = cost[i + 1][j - 1] + (s[i] != s[j])
    INF = float("inf")
    dp = [[INF] * n for _ in range(k + 1)]
    for j in range(n):
        dp[1][j] = cost[0][j]
    for p in range(2, k + 1):
        for j in range(n):
            dp[p][j] = min(dp[p - 1][i] + cost[i + 1][j] for i in range(j))
    return dp[k][n - 1]`,
      steps: [
        {
          title: "cost[i][j]: mismatched mirrored pairs",
          body:
            'The changes to make `s[i..j]` a palindrome equal the changes for the inside `s[i+1..j-1]`, plus 1 if the two ends differ.\n\nFor `"abc"`: `cost[0][1] = 1` ("ab"), `cost[0][2] = 1` ("a" vs "c" differ, inside "b" costs 0).',
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "cost", rows: [[0, 1, 1], [0, 0, 0], [0, 0, 0]], states: { "0,1": "active", "0,2": "active" } },
            { kind: "calc", left: "a ≠ c", op: "→", right: "cost[1][1]", result: "1 + 0", verdictText: "cost[0][2] = 1" },
          ],
        },
        {
          title: "Base: one part → dp[1][j] = cost[0][j]",
          body: "With a single palindromic piece the whole prefix must be turned into one palindrome, so the cost is exactly `cost[0][j]`.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "array", label: "dp[1]", values: [0, 1, 1] },
          ],
        },
        {
          title: "Two parts: best cut i",
          body:
            "For `dp[2][2]` (whole string, 2 parts) try the cut after i=0: `dp[1][0] + cost[1][2] = 0 + 1 = 1`; after i=1: `dp[1][1] + cost[2][2] = 1 + 0 = 1`.\n\n`min = 1`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "0 + 1", op: "vs", right: "1 + 0", result: "1", verdict: "match", verdictText: "the cut after i=0 or 1" },
            { kind: "matrix", label: "dp", rows: [["", "", ""], [0, 1, 1], [0, 0, 1]], states: { "2,2": "found" } },
          ],
        },
        {
          title: "Answer: dp[2][2] = 1",
          body: "Two palindromic parts with 1 change - matching the example.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "1" }],
        },
      ],
    },
    {
      id: "memo",
      name: "Memoized recursion",
      tagline: "solve(start, parts): try every end of the next piece.",
      time: "O(k·n²)",
      space: "O(k·n)",
      pseudocode: [
        "cost as before",
        "memo = {}",
        "def solve(start, parts):",
        "    if parts == 1: return cost[start][n-1]",
        "    best = min over end of cost[start][end] + solve(end+1, parts-1)",
        "    memo[(start, parts)] = best",
        "return solve(0, k)",
      ],
      code: `def palindrome_partition(s, k):
    n = len(s)
    cost = [[0] * n for _ in range(n)]
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            cost[i][j] = cost[i + 1][j - 1] + (s[i] != s[j])
    memo = {}
    def solve(start, parts):
        if parts == 1:
            return cost[start][n - 1]
        if (start, parts) in memo:
            return memo[(start, parts)]
        best = min(cost[start][end] + solve(end + 1, parts - 1)
                   for end in range(start, n - parts + 1))
        memo[(start, parts)] = best
        return best
    return solve(0, k)`,
      steps: [
        {
          title: "Choose where the first part ends",
          body:
            "A different direction: fix the start and pick where the next palindrome ends, then recurse on the rest with one fewer part.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "solve", args: "start=0 · parts=2", state: "active" }] },
          ],
        },
        {
          title: "end = 0 → cost[0][0] + solve(1, 1)",
          body: 'First part "a" costs 0; the rest is "bc" as 1 part → cost[1][2] = 1. Total 1.',
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "cost[0][0] + cost[1][2]", op: "=", right: "", result: "0 + 1", verdictText: "candidate 1" },
          ],
        },
        {
          title: "end = 1 → cost[0][1] + solve(2, 1) = 1 + 0",
          body: "Both candidates are 1; the best is 1.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "cost[0][1] + cost[2][2]", op: "=", right: "", result: "1 + 0", verdictText: "candidate 1" },
            { kind: "hash", label: "memo", entries: [{ key: "(0,2)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Return 1",
          body: "The memo makes sure each (start, parts) pair is solved once - useful when the same tail is shared by many cuts.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "1" }],
        },
      ],
    },
  ],
};
