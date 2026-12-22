import type { Lesson } from "../../lib/types";

export const coinChange2: Lesson = {
  question: 518,
  statement:
    "You are given coins of different denominations and an integer `amount`. Return the number of combinations that make up that amount, using as many coins of each denomination as you like. If the amount cannot be made, return 0 - and order does not matter: 1 + 2 and 2 + 1 are the same combination.",
  example: {
    input: "amount = 5, coins = [1,2,5]",
    output: "4",
    explanation: "The four combinations are 5, 2+2+1, 2+1+1+1 and 1+1+1+1+1.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute force recursion",
      tagline:
        "Build combinations in non-decreasing coin order and count every branch that lands exactly on rest = 0.",
      time: "Exponential - the same rest is solved over and over",
      space: "O(amount) call stack",
      pseudocode: [
        "count(rest, start):",
        "    if rest == 0: return 1",
        "    total = 0",
        "    for i from start to k - 1:",
        "        if coins[i] <= rest:",
        "            total += count(rest - coins[i], i)",
        "    return total",
        "return count(amount, 0)",
      ],
      code: `def change(amount, coins):
    def count(rest, start):
        if rest == 0:
            return 1
        total = 0
        for i in range(start, len(coins)):
            if coins[i] <= rest:
                total += count(rest - coins[i], i)
        return total
    return count(amount, 0)`,
      steps: [
        {
          title: "Start: count(5, 0)",
          body:
            "`rest` is the amount still to make and `start` is the smallest coin index we may use. Forcing coin indexes to never decrease means each combination is built exactly once, in sorted order - 1+2 and 2+1 cannot both appear.\n\nThe first call may use any coin: count(5, 0).",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "coins",
              values: [1, 2, 5],
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count", args: "rest=5, start=0", state: "active" }],
            },
          ],
        },
        {
          title: "rest = 5: branch on every coin",
          body:
            "rest is not 0, so try each coin from `start` on: the new rest is rest − coin.\n\n5 − 1 = 4, 5 − 2 = 3 and 5 − 5 = 0 - three recursive calls, all still allowing the same coin because the next start is the current index i.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "coins",
              values: [1, 2, 5],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            { kind: "calc", label: "coin 1", left: "5", op: "−", right: "1", result: "4" },
            { kind: "calc", label: "coin 2", left: "5", op: "−", right: "2", result: "3" },
            { kind: "calc", label: "coin 5", left: "5", op: "−", right: "5", result: "0" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count", args: "rest=5, start=0", state: "waiting" }],
            },
          ],
        },
        {
          title: "Coin 5: rest = 0 → return 1",
          body:
            "The branch 5 − 5 = 0 hits the base case: an empty remainder is one complete combination, namely {5}.\n\nThat 1 travels back to count(5, 0) and joins its running total.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "rest=0, start=2 → 1", state: "returning" },
                { name: "count", args: "rest=5, start=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "combination", value: "{5}" },
                { name: "returns", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Coin 1 branch: count(4, 0)",
          body:
            "Now follow 5 − 1 = 4. Inside count(4, 0) the loop starts again at index 0: 4 − 1 = 3 and 4 − 2 = 2 are valid, while coin 5 is skipped because 5 > 4.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "coins",
              values: [1, 2, 5],
              states: { 2: "muted" },
              pointers: [{ name: "start", index: 0 }],
            },
            { kind: "calc", label: "coin 1", left: "4", op: "−", right: "1", result: "3" },
            { kind: "calc", label: "coin 2", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "rest=4, start=0", state: "active" },
                { name: "count", args: "rest=5, start=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Coin 2 again: count(2, 1)",
          body:
            "Take 4 − 2 = 2. The call is count(2, 1) - start is 1, so from now on only coins 2 and 5 may be used. That restriction is what keeps 1+2+2 from being counted a second time as 2+1+2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "coins",
              values: [1, 2, 5],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "start", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "rest=2, start=1", state: "active" },
                { name: "count", args: "rest=4, start=0", state: "waiting" },
                { name: "count", args: "rest=5, start=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "count(2, 1): 2 − 2 = 0 → return 1",
          body:
            "Inside count(2, 1) the only coin ≤ 2 is 2, and 2 − 2 = 0 - another complete combination: 1 + 2 + 2.\n\nSo this branch contributes 1, exactly like the {5} branch did.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "2", result: "0", verdict: "match", verdictText: "base case" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "rest=0, start=1 → 1", state: "returning" },
                { name: "count", args: "rest=2, start=1", state: "waiting" },
                { name: "count", args: "rest=4, start=0", state: "waiting" },
                { name: "count", args: "rest=5, start=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The same call is computed twice",
          body:
            "count(1, 1) is reached by two different paths: from count(3, 0) via coin 2, and from count(3, 1) via coin 2. Each copy re-explores its whole subtree even though the arguments are identical.\n\nMemoizing (rest, start) would erase this waste - the DP table in the next approach is exactly that memo.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Exponential without memory",
            text:
              "Every repeated (rest, start) pair re-runs all of its children, so the call count can blow up even for modest amounts.",
          },
          visual: [
            {
              kind: "frames",
              label: "path A",
              frames: [
                { name: "count", args: "rest=1, start=1", state: "active" },
                { name: "count", args: "rest=3, start=0", state: "waiting" },
                { name: "count", args: "rest=4, start=0", state: "waiting" },
                { name: "count", args: "rest=5, start=0", state: "waiting" },
              ],
            },
            {
              kind: "frames",
              label: "path B",
              frames: [
                { name: "count", args: "rest=1, start=1", state: "active" },
                { name: "count", args: "rest=3, start=1", state: "waiting" },
                { name: "count", args: "rest=5, start=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Answer: 4 combinations",
          body:
            "The full tree counts 5, 2+2+1, 2+1+1+1 and 1+1+1+1+1 - four combinations.\n\nThe count grows exponentially with the amount, so the next approaches store intermediate results.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "4", sub: "5 · 2+2+1 · 2+1+1+1 · 1×5" },
          ],
        },
      ],
    },
    {
      id: "dp-2d",
      name: "2D DP (coin by coin)",
      tagline:
        "A table where dp[i][a] = ways to make a using the first i coins - each cell is 'skip this coin' plus 'use it once more'.",
      time: "O(k · amount)",
      space: "O(k · amount)",
      pseudocode: [
        "dp = (k + 1) x (amount + 1) table of zeros",
        "dp[i][0] = 1 for every row i",
        "for i in 1..k:",
        "    coin = coins[i - 1]",
        "    for a in 1..amount:",
        "        take = dp[i][a - coin] if a >= coin else 0",
        "        dp[i][a] = dp[i - 1][a] + take",
        "return dp[k][amount]",
      ],
      code: `def change(amount, coins):
    k = len(coins)
    dp = [[0] * (amount + 1) for _ in range(k + 1)]
    for i in range(k + 1):
        dp[i][0] = 1
    for i in range(1, k + 1):
        coin = coins[i - 1]
        for a in range(1, amount + 1):
            take = dp[i][a - coin] if a >= coin else 0
            dp[i][a] = dp[i - 1][a] + take
    return dp[k][amount]`,
      steps: [
        {
          title: "Rows = coins so far, columns = amounts",
          body:
            "Row i allows coins[0..i-1]; row 0 allows no coins at all. dp[i][a] will count the combinations that make a.\n\nOnly amount 0 is makeable with nothing, so row 0 is [1,0,0,0,0,0]. And every row gets dp[i][0] = 1: the empty combination makes 0.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0],
              ],
              states: { "0,0": "found" },
              caption: "columns a = 0..5 · rows i = 0..3 (coins used)",
            },
          ],
        },
        {
          title: "Coin 1, a = 1: look up take",
          body:
            "Each cell is built from two pieces. First `take` - the ways to make a − coin in the same row, i.e. dp[i][a − coin] when a ≥ coin, else 0.\n\nFor a = 1 and coin = 1: a − coin = 0, so take = dp[1][0] = 1 - the empty combination plus one 1-coin.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0],
              ],
              states: { "1,1": "active", "1,0": "found" },
              caption: "take = dp[1][1 − 1] = dp[1][0]",
            },
            { kind: "calc", left: "1 − 1", op: "→", right: "dp[1][0]", result: "1" },
          ],
        },
        {
          title: "dp[1][1] = dp[0][1] + take = 0 + 1",
          body:
            "Now add the row above: skipping coin 1 leaves dp[0][1] = 0. So dp[1][1] = 0 + 1 = 1 - one way: {1}.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0, 0, 0, 0],
                [1, 1, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0],
              ],
              states: { "1,1": "active", "0,1": "compare", "1,0": "found" },
              caption: "dp[1][1] = dp[0][1] + take",
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Coin 1 cascades: row 1 = [1,1,1,1,1,1]",
          body:
            "Every cell in row 1 reads the cell just to its left, which was just filled: dp[1][a] = 0 + dp[1][a−1] = 1.\n\nWith only 1-coins there is exactly one way to make any amount.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0, 0, 0, 0],
                [1, 1, 1, 1, 1, 1],
                [1, 0, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0],
              ],
              states: { "1,5": "found" },
            },
            { kind: "vars", items: [{ name: "row 1", value: "[1,1,1,1,1,1]", state: "found" }] },
          ],
        },
        {
          title: "Coin 2, a = 2: dp[1][2] + dp[2][0]",
          body:
            "Now coin = 2. For a = 2: skipping coin 2 gives dp[1][2] = 1; using coin 2 gives dp[2][0] = 1. Compute both before adding: 1 + 1 = 2.\n\nThe two ways are 1+1 and 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0, 0, 0, 0],
                [1, 1, 1, 1, 1, 1],
                [1, 1, 0, 0, 0, 0],
                [1, 0, 0, 0, 0, 0],
              ],
              states: { "2,2": "active", "1,2": "compare", "2,0": "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Coin 2, a = 4: 1 + 2 = 3",
          body:
            "At a = 4 the same coin can be used repeatedly: skipping gives dp[1][4] = 1, and taking one 2-coin leaves amount 2, solved by dp[2][2] = 2. Total 1 + 2 = 3.\n\nThe three ways are 2+2, 2+1+1 and 1+1+1+1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0, 0, 0, 0],
                [1, 1, 1, 1, 1, 1],
                [1, 1, 2, 2, 0, 0],
                [1, 0, 0, 0, 0, 0],
              ],
              states: { "2,4": "active", "1,4": "compare", "2,2": "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "Row 2 complete: [1,1,2,2,3,3]",
          body:
            "Filling the rest of row 2: a = 3 gives 1 + dp[2][1] = 1 + 1 = 2, and a = 5 gives 1 + dp[2][3] = 1 + 2 = 3.\n\nRow 2 = [1,1,2,2,3,3] - the number of ways using coins 1 and 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0, 0, 0, 0],
                [1, 1, 1, 1, 1, 1],
                [1, 1, 2, 2, 3, 3],
                [1, 0, 0, 0, 0, 0],
              ],
              states: { "2,3": "found", "2,5": "found" },
            },
          ],
        },
        {
          title: "Coin 5, a = 5: 3 + 1 = 4",
          body:
            "Row 3 has coin 5: skipping gives dp[2][5] = 3 (ways without a 5-coin), taking gives dp[3][0] = 1 (one 5-coin). 3 + 1 = 4.\n\nFor a < 5, coin 5 > a, so row 3 just copies row 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0, 0, 0, 0],
                [1, 1, 1, 1, 1, 1],
                [1, 1, 2, 2, 3, 3],
                [1, 1, 2, 2, 3, 4],
              ],
              states: { "3,5": "active", "2,5": "compare", "3,0": "found" },
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Return dp[3][5] = 4",
          body:
            "The bottom-right cell counts every combination of all three coins that makes 5 - the answer. The table took 4 × 6 cells, each with O(1) work.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0, 0, 0, 0],
                [1, 1, 1, 1, 1, 1],
                [1, 1, 2, 2, 3, 3],
                [1, 1, 2, 2, 3, 4],
              ],
              states: { "3,5": "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(k · amount) time · O(k · amount) space" },
          ],
        },
      ],
    },
    {
      id: "dp-1d",
      name: "1D DP over coins",
      tagline:
        "Collapse the table to one row: process a coin at a time and add dp[a - coin] into dp[a] from left to right.",
      time: "O(k · amount)",
      space: "O(amount)",
      pseudocode: [
        "dp = [0] * (amount + 1)",
        "dp[0] = 1",
        "for coin in coins:",
        "    for a from coin to amount:",
        "        dp[a] += dp[a - coin]",
        "return dp[amount]",
      ],
      code: `def change(amount, coins):
    dp = [0] * (amount + 1)
    dp[0] = 1
    for coin in coins:
        for a in range(coin, amount + 1):
            dp[a] += dp[a - coin]
    return dp[amount]`,
      steps: [
        {
          title: "One row, reused for every coin",
          body:
            "dp[a] = ways to make a with the coins processed so far. Start with dp[0] = 1 - the empty combination - and every other amount at 0.\n\nEach coin gets a full left-to-right sweep of this row.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 0, 0, 0, 0, 0],
              states: { 0: "found" },
              caption: "index = amount · value = ways",
            },
          ],
        },
        {
          title: "Coin 1, a = 1: dp[1] += dp[0] → 0 + 1 = 1",
          body:
            "For each amount a ≥ coin, add the ways of the amount `coin` smaller: any combination of a − 1 can be extended with one more 1-coin.\n\ndp[1] = 0 + 1 = 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 0, 0, 0, 0, 0],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "a", index: 1 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Coin 1 cascades: dp = [1,1,1,1,1,1]",
          body:
            "a = 2 reads the fresh dp[1] = 1, then a = 3 reads dp[2] = 1, and so on - left to right lets the same coin be used again and again within one sweep.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 1, 1, 1, 1],
              states: { 5: "found" },
            },
          ],
        },
        {
          title: "Coin 2, a = 2: 1 + 1 = 2",
          body:
            "Now coin = 2. dp[2] already holds the ways made of 1s only (1); adding dp[0] = 1 brings the combination {2}.\n\nBecause the outer loop is coins and the inner loop is amounts, a combination is extended only with coins at least as large as its last one - 1+2 is counted once, never as 2+1.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why coin-outer counts combinations",
            text:
              "Swap the loops and 1+2 and 2+1 would be added separately - that counts permutations, which is a different problem.",
          },
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 1, 1, 1, 1],
              states: { 0: "compare", 2: "active" },
              pointers: [{ name: "a", index: 2 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Coin 2, a = 4: 1 + 2 = 3",
          body:
            "dp[2] was already updated in this same sweep (it is 2), so dp[4] becomes 1 + 2 = 3 - the combinations of 1s and 2s making 4.\n\nReading a cell that the same coin just wrote is exactly what 'use this coin again' means.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 2, 1, 1],
              states: { 2: "compare", 4: "active" },
              pointers: [{ name: "a", index: 4 }],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "Coin 5, a = 5: 3 + 1 = 4",
          body:
            "The last coin, 5, only touches a = 5: dp[5] = dp[5] + dp[0] = 3 + 1 = 4 - the three combinations without a 5-coin plus the single 5.\n\nThe row after this sweep is [1,1,2,2,3,4].",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 2, 3, 3],
              states: { 0: "compare", 5: "active" },
              pointers: [{ name: "a", index: 5 }],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Return dp[5] = 4",
          body:
            "One row of 6 cells, swept once per coin: O(k · amount) time and O(amount) space - the same answers as the full table with less memory.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 2, 3, 4],
              states: { 5: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(k · amount) time · O(amount) space" },
          ],
        },
      ],
    },
  ],
};
