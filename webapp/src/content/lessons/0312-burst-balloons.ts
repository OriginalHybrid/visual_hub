import type { Lesson } from "../../lib/types";

export const burstBalloons: Lesson = {
  question: 312,
  statement:
    "You have `n` balloons, each with a number `nums[i]`. Bursting balloon `i` earns `nums[i-1] * nums[i] * nums[i+1]` coins, where out-of-bounds neighbors count as `1`. Burst every balloon and return the maximum coins you can collect.",
  example: {
    input: "nums = [3, 1, 5, 8]",
    output: "167",
    explanation: "Burst in the order 1, 5, 3, 8: 3·1·5 + 3·5·8 + 1·3·8 + 1·8·1 = 15 + 120 + 24 + 8 = 167.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "every-order",
      name: "Try every burst order",
      tagline: "Recursively burst each remaining balloon and keep the best total - the literal reading of the problem.",
      time: "O(n!)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "search(balloons, coins):",
        "    if balloons is empty:",
        "        best = max(best, coins); return",
        "    for i in range(len(balloons)):",
        "        left  = balloons[i-1] if i > 0 else 1",
        "        right = balloons[i+1] if i+1 < len(balloons) else 1",
        "        gain  = left * balloons[i] * right",
        "        search(balloons without i, coins + gain)",
        "search(nums, 0)",
        "return best",
      ],
      code: `def max_coins(nums):
    best = 0
    def search(balloons, coins):
        nonlocal best
        if not balloons:
            best = max(best, coins)
            return
        for i in range(len(balloons)):
            left = balloons[i - 1] if i > 0 else 1
            right = balloons[i + 1] if i + 1 < len(balloons) else 1
            gain = left * balloons[i] * right
            search(balloons[:i] + balloons[i + 1:], coins + gain)
    search(nums, 0)
    return best`,
      steps: [
        {
          title: "Enumerate every burst order",
          body:
            "Bursting balloon `i` pays `left · nums[i] · right`, where `left` and `right` are its current neighbors - or 1 at an edge. After the burst the row closes up, so every later gain depends on the order.\n\nThe brute force tries all orders recursively and keeps the best total. For 4 balloons that is 4! = 24 orders.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "array", label: "nums", values: [3, 1, 5, 8] },
            {
              kind: "vars",
              items: [
                { name: "balloons", value: "4" },
                { name: "orders", value: "24" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Order 3, 1, 5, 8: burst 3 first",
          body:
            "3 sits at the left edge, so its left neighbor counts as 1; its right neighbor is 1. Compute the gain first: `1 × 3 × 1 = 3`.\n\nOnly then remove the 3 - the row becomes `[1, 5, 8]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "before",
              values: [3, 1, 5, 8],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "1 × 3", op: "×", right: "1", result: "3" },
            { kind: "array", label: "after", values: [1, 5, 8] },
          ],
        },
        {
          title: "Finish that order: 5 + 40 + 8",
          body:
            "With `[1, 5, 8]` left: burst 1 → `1 × 1 × 5 = 5`; then `[5, 8]`: burst 5 → `1 × 5 × 8 = 40`; then `[8]`: burst 8 → `1 × 8 × 1 = 8`.\n\nTotal for this order: `3 + 5 + 40 + 8 = 56`, so `best` becomes 56.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "remaining gains",
              entries: [
                { key: "burst 1", value: "1·1·5 = 5" },
                { key: "burst 5", value: "1·5·8 = 40" },
                { key: "burst 8", value: "1·8·1 = 8" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "this order", value: "3 + 5 + 40 + 8" },
                { name: "best", value: "56", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Order 1, 5, 3, 8: burst 1 first",
          body:
            "Now try bursting the 1 before the others. Its neighbors are 3 and 5, so compute `3 × 1 × 5 = 15` before removing it.\n\nThe row becomes `[3, 5, 8]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "before",
              values: [3, 1, 5, 8],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [
                { from: 0, to: 1, label: "3", tone: "amber" },
                { from: 1, to: 2, label: "5", tone: "amber" },
              ],
            },
            { kind: "calc", left: "3 × 1", op: "×", right: "5", result: "15" },
            { kind: "array", label: "after", values: [3, 5, 8] },
          ],
        },
        {
          title: "Next burst 5 → 120",
          body:
            "In `[3, 5, 8]` burst the 5: its neighbors are 3 and 8, so `3 × 5 × 8 = 120`. The row becomes `[3, 8]`.\n\nThis single burst already beats the whole previous order.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "before",
              values: [3, 5, 8],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "3 × 5", op: "×", right: "8", result: "120" },
            { kind: "array", label: "after", values: [3, 8] },
          ],
        },
        {
          title: "Next burst 3 → 24",
          body:
            "In `[3, 8]` burst the 3: it is at the left edge, so left counts as 1 and right is 8: `1 × 3 × 8 = 24`. Only `[8]` remains.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "before",
              values: [3, 8],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "1 × 3", op: "×", right: "8", result: "24" },
            { kind: "array", label: "after", values: [8] },
          ],
        },
        {
          title: "Last burst: 8 → total 167",
          body:
            "The final balloon is alone: `1 × 8 × 1 = 8`. This order pays `15 + 120 + 24 + 8 = 167`, beating 56 - `best = 167`.\n\nAll 24 orders confirm nothing does better. But 24 grows factorially: 15 balloons would be over a trillion orders.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "1 × 8", op: "×", right: "1", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "this order", value: "15 + 120 + 24 + 8" },
                { name: "best", value: "167", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "167", sub: "best of all 24 orders" },
          ],
        },
      ],
    },
    {
      id: "memo-last-burst",
      name: "Memoized last-burst",
      tagline: "Choose which balloon bursts LAST in a range: its neighbors are then fixed, so the two sides become independent.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "a = [1] + nums + [1]",
        "dp(i, j) = best coins from bursting everything strictly between i and j",
        "    if j - i < 2: return 0",
        "    best = 0",
        "    for k in i+1 .. j-1:",
        "        coins = a[i]*a[k]*a[j] + dp(i, k) + dp(k, j)",
        "        best = max(best, coins)",
        "    return best",
        "return dp(0, len(a) - 1)",
      ],
      code: `from functools import lru_cache

def max_coins(nums):
    a = [1] + nums + [1]

    @lru_cache(None)
    def dp(i, j):
        if j - i < 2:
            return 0
        best = 0
        for k in range(i + 1, j):
            coins = a[i] * a[k] * a[j] + dp(i, k) + dp(k, j)
            best = max(best, coins)
        return best

    return dp(0, len(a) - 1)`,
      steps: [
        {
          title: "Pad with sentinel 1s",
          body:
            "Instead of special-casing the edges, surround the row with two virtual balloons worth 1: `a = [1] + nums + [1]`. Now every balloon always has a left and a right neighbor.\n\nThe sentinels are never burst - indices 0 and 5 just stay.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "a",
              values: [1, 3, 1, 5, 8, 1],
              states: { 0: "muted", 5: "muted" },
              caption: "cells 0 and 5 are sentinels, not balloons",
            },
          ],
        },
        {
          title: "Flip the question: who bursts last?",
          body:
            "Picking the FIRST balloon splits the row, but the boundary values of the two parts keep changing - the subproblems are not independent.\n\nPicking the LAST balloon `k` in a range `(i, j)` fixes its neighbors: everything between `i` and `k`, and between `k` and `j`, is already gone, so `k` earns exactly `a[i] · a[k] · a[j]`. The two sides are now independent subproblems.\n\n`dp(i, j)` = best coins from bursting everything strictly between `i` and `j`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            { kind: "array", label: "a", values: [1, 3, 1, 5, 8, 1], states: { 0: "compare", 5: "compare" } },
            { kind: "frames", label: "call stack", frames: [{ name: "dp(0, 5)", args: "whole row", state: "active" }] },
          ],
        },
        {
          title: "dp(0,5): k = 4 bursts last",
          body:
            "Try 8 (index 4) as the last balloon of the whole row. Its gain is `a[0] · a[4] · a[5] = 1 × 8 × 1 = 8`, plus the best of the left part `dp(0,4)` and of the right part `dp(4,5)` - which is empty, so 0.\n\nCompute the 8 first, then recurse into `dp(0,4)`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "array", label: "a", values: [1, 3, 1, 5, 8, 1], states: { 0: "compare", 4: "active", 5: "compare" } },
            { kind: "calc", left: "1 × 8", op: "×", right: "1", result: "8" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(0, 5)", args: "k = 4 · needs dp(0,4)", state: "waiting" },
                { name: "dp(0, 4)", args: "start", state: "active" },
              ],
            },
          ],
        },
        {
          title: "dp(0,4): k = 1 bursts last",
          body:
            "Inside `(0, 4)` try index 1 (the 3) last. Its neighbors would be the sentinel 1 and the 8: `a[0] · a[1] · a[4] = 1 × 3 × 8 = 24`, plus `dp(0,1)` (empty, 0) and `dp(1,4)`.\n\nCompute the 24, then dive into `dp(1,4)`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "array", label: "a", values: [1, 3, 1, 5, 8, 1], states: { 0: "compare", 1: "active", 4: "compare" } },
            { kind: "calc", left: "1 × 3", op: "×", right: "8", result: "24" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(0, 5)", args: "waiting on dp(0,4)", state: "waiting" },
                { name: "dp(0, 4)", args: "k = 1 · needs dp(1,4)", state: "waiting" },
                { name: "dp(1, 4)", args: "start", state: "active" },
              ],
            },
          ],
        },
        {
          title: "dp(1,4): k = 3 bursts last",
          body:
            "Try index 3 (the 5) last inside `(1, 4)`: `a[1] · a[3] · a[4] = 3 × 5 × 8 = 120`, plus `dp(1,3)` and `dp(3,4)` (empty, 0).\n\nCompute the 120, then recurse into `dp(1,3)`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "array", label: "a", values: [1, 3, 1, 5, 8, 1], states: { 1: "compare", 3: "active", 4: "compare" } },
            { kind: "calc", left: "3 × 5", op: "×", right: "8", result: "120" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(0, 5)", args: "waiting", state: "waiting" },
                { name: "dp(0, 4)", args: "waiting", state: "waiting" },
                { name: "dp(1, 4)", args: "k = 3 · needs dp(1,3)", state: "waiting" },
                { name: "dp(1, 3)", args: "start", state: "active" },
              ],
            },
          ],
        },
        {
          title: "dp(1,3): only k = 2 fits",
          body:
            "Between 1 and 3 there is a single balloon, the 1 at index 2: `3 × 1 × 5 = 15`, and both sides are empty. So `dp(1,3) = 15` and the frame returns to its caller.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "array", label: "a", values: [1, 3, 1, 5, 8, 1], states: { 1: "compare", 2: "active", 3: "compare" } },
            { kind: "calc", left: "3 × 1", op: "×", right: "5", result: "15" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(0, 5)", args: "waiting", state: "waiting" },
                { name: "dp(0, 4)", args: "waiting", state: "waiting" },
                { name: "dp(1, 4)", args: "waiting on dp(1,3)", state: "waiting" },
                { name: "dp(1, 3)", args: "returns 15", state: "returning" },
              ],
            },
          ],
        },
        {
          title: "dp(1,4): the other k is worse",
          body:
            "Back in `dp(1,4)`, the loop still tries `k = 2`: `a[1] · a[2] · a[4] = 3 × 1 × 8 = 24`, plus `dp(1,2) = 0` and `dp(2,4) = 1 × 5 × 8 = 40`, so 64.\n\nCompare with `k = 3`: `120 + 15 + 0 = 135`. The max keeps 135.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "coins per k",
              entries: [
                { key: "k = 2", value: "24 + 0 + 40 = 64", state: "muted" },
                { key: "k = 3", value: "120 + 15 + 0 = 135", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "keep the best",
              left: "max",
              op: "of",
              right: "64, 135",
              result: "135",
              verdict: "match",
              verdictText: "dp(1,4) = 135",
            },
          ],
        },
        {
          title: "dp(0,4) = 159",
          body:
            "Now `dp(0,4)` finishes its k loop: k=1 gives `24 + dp(1,4) = 24 + 135 = 159`; k=2 gives `8 + dp(0,2) + dp(2,4) = 8 + 3 + 40 = 51`; k=3 gives `40 + dp(0,3) + 0 = 40 + 30 = 70`.\n\nThe max is 159, returned to `dp(0,5)`. The width-2 entries `dp(0,2) = 3`, `dp(2,4) = 40` and `dp(0,3) = 30` were computed on demand earlier and are cached.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "coins per k",
              entries: [
                { key: "k = 1", value: "24 + 135 = 159", state: "found" },
                { key: "k = 2", value: "8 + 3 + 40 = 51", state: "muted" },
                { key: "k = 3", value: "40 + 30 = 70", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "dp(0,4)", value: "159", state: "found" }] },
          ],
        },
        {
          title: "dp(0,5) = 167 → answer",
          body:
            "Back at the top: k=4 gives `8 + 159 + 0 = 167`; the competing k=1 gives `3 + dp(1,5) = 3 + 159 = 162`, and k=2, k=3 are far below.\n\nSo `dp(0,5) = 167`. Each `(i, j)` pair is solved once and cached: O(n²) states doing O(n) work → O(n³).",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "coins per k",
              entries: [
                { key: "k = 1", value: "3 + 159 = 162", state: "muted" },
                { key: "k = 2", value: "1 + 3 + 48 = 52", state: "muted" },
                { key: "k = 3", value: "5 + 30 + 40 = 75", state: "muted" },
                { key: "k = 4", value: "8 + 159 + 0 = 167", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "167", sub: "dp(0, 5) · O(n³) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "interval-dp-table",
      name: "Interval DP table",
      tagline: "Fill dp[i][j] by increasing gap width - each entry already has its smaller intervals solved.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "a = [1] + nums + [1]",
        "dp[i][j] = best coins from bursting strictly between i and j",
        "for width in 2 .. n-1:",
        "    for i in 0 .. n-width-1:",
        "        j = i + width",
        "        for k in i+1 .. j-1:",
        "            cand = dp[i][k] + a[i]·a[k]·a[j] + dp[k][j]",
        "            dp[i][j] = max(dp[i][j], cand)",
        "return dp[0][n-1]",
      ],
      code: `def max_coins(nums):
    a = [1] + nums + [1]
    n = len(a)
    dp = [[0] * n for _ in range(n)]
    for width in range(2, n):
        for i in range(n - width):
            j = i + width
            for k in range(i + 1, j):
                dp[i][j] = max(dp[i][j],
                               dp[i][k] + a[i] * a[k] * a[j] + dp[k][j])
    return dp[0][n - 1]`,
      steps: [
        {
          title: "Padded array, empty table",
          body:
            "Same recurrence as the memo version, but solved iteratively. `dp[i][j]` depends only on intervals NARROWER than `(i, j)` - so filling by increasing width guarantees every value is ready when needed.\n\n`a = [1, 3, 1, 5, 8, 1]` and a 6×6 table of zeros.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "a",
              values: [1, 3, 1, 5, 8, 1],
              states: { 0: "muted", 5: "muted" },
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, "·", "·", "·", "·"],
                [0, 0, 0, "·", "·", "·"],
                [0, 0, 0, 0, "·", "·"],
                [0, 0, 0, 0, 0, "·"],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
              ],
              caption: "only the upper triangle j > i + 1 will be filled",
            },
            { kind: "vars", items: [{ name: "n", value: "6" }] },
          ],
        },
        {
          title: "Width 2: one balloon between i and j",
          body:
            "When `j = i + 2` there is exactly one k, so `dp[i][j] = a[i] · a[i+1] · a[j]`. For example `dp[1][3]`: `3 × 1 × 5 = 15` - balloon 1 bursts last between 1 and 3, with neighbors `a[1] = 3` and `a[3] = 5`.\n\nThe four width-2 entries are `dp[0][2] = 3`, `dp[1][3] = 15`, `dp[2][4] = 40`, `dp[3][5] = 40`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 3, "·", "·", "·"],
                [0, 0, 0, 15, "·", "·"],
                [0, 0, 0, 0, 40, "·"],
                [0, 0, 0, 0, 0, 40],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
              ],
              states: { "0,2": "found", "1,3": "active", "2,4": "found", "3,5": "found" },
            },
            { kind: "calc", label: "dp[1][3]", left: "3 × 1", op: "×", right: "5", result: "15" },
          ],
        },
        {
          title: "dp[0][3]: two candidates, keep 30",
          body:
            "Width 3 means two balloons between the ends, so k can be 1 or 2. Compute both fully before choosing.\n\nk=1: `1×3×5 + dp[0][1] + dp[1][3] = 15 + 0 + 15 = 30`. k=2: `1×1×5 + dp[0][2] + dp[2][3] = 5 + 3 + 0 = 8`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "a", values: [1, 3, 1, 5, 8, 1], states: { 0: "compare", 3: "active" } },
            { kind: "calc", label: "k = 1", left: "1×3×5", op: "+", right: "0 + 15", result: "30" },
            { kind: "calc", label: "k = 2", left: "1×1×5", op: "+", right: "3 + 0", result: "8" },
            {
              kind: "calc",
              label: "keep the best",
              left: "max",
              op: "of",
              right: "30, 8",
              result: "30",
              verdict: "match",
              verdictText: "k = 1 wins",
            },
          ],
        },
        {
          title: "dp[1][4]: 135 beats 64",
          body:
            "Same width, next diagonal cell. k=2: `3×1×8 + dp[1][2] + dp[2][4] = 24 + 0 + 40 = 64`. k=3: `3×5×8 + dp[1][3] + dp[3][4] = 120 + 15 + 0 = 135`.\n\n135 wins.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "a", values: [1, 3, 1, 5, 8, 1], states: { 1: "compare", 4: "active" } },
            { kind: "calc", label: "k = 2", left: "3×1×8", op: "+", right: "0 + 40", result: "64" },
            { kind: "calc", label: "k = 3", left: "3×5×8", op: "+", right: "15 + 0", result: "135" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 3, 30, "·", "·"],
                [0, 0, 0, 15, 135, "·"],
                [0, 0, 0, 0, 40, "·"],
                [0, 0, 0, 0, 0, 40],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
              ],
              states: { "1,4": "found", "2,4": "compare", "1,3": "compare" },
            },
          ],
        },
        {
          title: "dp[2][5]: 48 beats 45",
          body:
            "Last width-3 cell. k=3: `1×5×1 + dp[2][3] + dp[3][5] = 5 + 0 + 40 = 45`. k=4: `1×8×1 + dp[2][4] + dp[4][5] = 8 + 40 + 0 = 48`.\n\n48 wins - the row `dp[·][5]` starts filling.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "a", values: [1, 3, 1, 5, 8, 1], states: { 2: "compare", 5: "active" } },
            { kind: "calc", label: "k = 3", left: "1×5×1", op: "+", right: "0 + 40", result: "45" },
            { kind: "calc", label: "k = 4", left: "1×8×1", op: "+", right: "40 + 0", result: "48" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 3, 30, "·", "·"],
                [0, 0, 0, 15, 135, "·"],
                [0, 0, 0, 0, 40, 48],
                [0, 0, 0, 0, 0, 40],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
              ],
              states: { "2,5": "found" },
            },
          ],
        },
        {
          title: "dp[0][4]: three candidates, keep 159",
          body:
            "Width 4, three choices of k.\n\nk=1: `1×3×8 + 0 + 135 = 159`. k=2: `1×1×8 + 3 + 40 = 51`. k=3: `1×5×8 + 30 + 0 = 70`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "a", values: [1, 3, 1, 5, 8, 1], states: { 0: "compare", 4: "active" } },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "k = 1", value: "24 + 0 + 135 = 159", state: "found" },
                { key: "k = 2", value: "8 + 3 + 40 = 51", state: "muted" },
                { key: "k = 3", value: "40 + 30 + 0 = 70", state: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "keep the best",
              left: "max",
              op: "of",
              right: "159, 51, 70",
              result: "159",
              verdict: "match",
              verdictText: "dp[0][4] = 159",
            },
          ],
        },
        {
          title: "dp[1][5]: k = 4 gives 159",
          body:
            "Width 4 on the top row.\n\nk=2: `3×1×1 + 0 + 48 = 51`. k=3: `3×5×1 + 15 + 40 = 70`. k=4: `3×8×1 + 135 + 0 = 159`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "a", values: [1, 3, 1, 5, 8, 1], states: { 1: "compare", 5: "active" } },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "k = 2", value: "3 + 0 + 48 = 51", state: "muted" },
                { key: "k = 3", value: "15 + 15 + 40 = 70", state: "muted" },
                { key: "k = 4", value: "24 + 135 + 0 = 159", state: "found" },
              ],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 3, 30, 159, "·"],
                [0, 0, 0, 15, 135, 159],
                [0, 0, 0, 0, 40, 48],
                [0, 0, 0, 0, 0, 40],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
              ],
              states: { "1,5": "found" },
            },
          ],
        },
        {
          title: "Width 5: dp[0][5] = 167 → answer",
          body:
            "The last cell considers every k.\n\nk=1: `1×3×1 + 0 + 159 = 162`. k=2: `1×1×1 + 3 + 48 = 52`. k=3: `1×5×1 + 30 + 40 = 75`. k=4: `1×8×1 + 159 + 0 = 167`.\n\nThe max is 167. There are O(n²) cells and each scans O(n) values of k: O(n³) time, O(n²) space.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                [0, 0, 3, 30, 159, 167],
                [0, 0, 0, 15, 135, 159],
                [0, 0, 0, 0, 40, 48],
                [0, 0, 0, 0, 0, 40],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
              ],
              states: { "0,5": "found", "0,4": "compare", "1,5": "compare" },
            },
            {
              kind: "hash",
              label: "candidates for dp[0][5]",
              entries: [
                { key: "k = 1", value: "3 + 0 + 159 = 162", state: "muted" },
                { key: "k = 2", value: "1 + 3 + 48 = 52", state: "muted" },
                { key: "k = 3", value: "5 + 30 + 40 = 75", state: "muted" },
                { key: "k = 4", value: "8 + 159 + 0 = 167", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "167", sub: "dp[0][5] · O(n³) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
