import type { Lesson } from "../../lib/types";

export const bestTimeToBuyAndSellStockIV: Lesson = {
  question: 188,
  statement:
    "You are given an integer array `prices`, where `prices[i]` is the price of a stock on day `i`, and an integer `k`. You may complete at most `k` transactions (one buy and one later sell; you must sell before buying again). Return the maximum profit you can achieve.",
  example: {
    input: "k = 2, prices = [2,4,1]",
    output: "2",
    explanation:
      "Buy on day 0 at 2 and sell on day 1 at 4 → profit 2. With k = 2 and prices = [3,2,6,5,0,3] the answer is 7: buy 2 → sell 6 (4), then buy 0 → sell 3 (3).",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute force recursion",
      tagline: "Try skip, buy and sell at every day, and keep the best total.",
      time: "O(3ⁿ) calls - exponential",
      space: "O(n) recursion depth",
      pseudocode: [
        "def dfs(day, holding, left):",
        "    if day == n: return 0",
        "    best = dfs(day+1, holding, left)                # skip today",
        "    if holding:",
        "        best = max(best, prices[day] + dfs(day+1, False, left-1))   # sell",
        "    elif left > 0:",
        "        best = max(best, -prices[day] + dfs(day+1, True, left))    # buy",
        "    return best",
        "return dfs(0, False, k)",
      ],
      code: `def max_profit(k, prices):
    n = len(prices)
    def dfs(day, holding, left):
        if day == n:
            return 0
        best = dfs(day + 1, holding, left)
        if holding:
            best = max(best, prices[day] + dfs(day + 1, False, left - 1))
        elif left > 0:
            best = max(best, -prices[day] + dfs(day + 1, True, left))
        return best
    return dfs(0, False, k)`,
      steps: [
        {
          title: "Three choices every day",
          body:
            "At day `d` the recursion either **skips** the day, **buys** (if empty-handed and transactions remain) or **sells** (if holding a share). `dfs` returns the best profit from that day onward.\n\nStart with `dfs(0, False, 2)` on `prices = [2, 4, 1]`: empty hands, two transactions allowed.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [2, 4, 1],
              states: { 0: "active" },
              pointers: [{ name: "day", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "holding", value: "False" },
                { name: "left", value: "2" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(day=0, holding=False, left=2)", state: "active" }],
            },
          ],
        },
        {
          title: "Buy at 2: cash becomes −2",
          body:
            "One branch buys today. The arithmetic first: `0 − 2 = −2` (cash after paying for the share), then recurse to day 1 holding it.\n\nThe skip branch keeps running too - the recursion does not yet know which one wins.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [2, 4, 1],
              states: { 0: "compare" },
              pointers: [{ name: "day", index: 0 }],
            },
            { kind: "calc", label: "cash after buy", left: "0", op: "−", right: "2", result: "−2" },
            {
              kind: "vars",
              items: [
                { name: "holding", value: "True" },
                { name: "left", value: "2" },
                { name: "cash", value: "−2", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(day=1, holding=True, left=2)", state: "active" },
                { name: "dfs(day=0, holding=False, left=2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Sell at 4: −2 + 4 = 2",
          body:
            "Day 1, still holding, price 4. Selling returns the price and frees one transaction: `−2 + 4 = 2`.\n\nThen the recursion continues at day 2 with `left = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [2, 4, 1],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "day", index: 1 }],
            },
            { kind: "calc", label: "cash after sell", left: "−2", op: "+", right: "4", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "holding", value: "False" },
                { name: "left", value: "1" },
                { name: "cash", value: "2", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(day=2, holding=False, left=1)", state: "active" },
                { name: "dfs(day=1, holding=True, left=2)", state: "returning" },
              ],
            },
          ],
        },
        {
          title: "Day 2: buying at 1 returns −1",
          body:
            "At day 2 (price 1) the last option is to buy again: the branch is worth `0 − 1 = −1`. But there is no later day to sell, so the base case adds 0 and the branch stays at `−1`.\n\nSkipping the day returns 0 - better.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [2, 4, 1],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "day", index: 2 }],
            },
            { kind: "calc", label: "value of buying at 1", left: "0", op: "−", right: "1", result: "−1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(day=3, holding=True, left=1)", args: "base case → 0", state: "done" },
                { name: "dfs(day=2, holding=False, left=1)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Keep the better branch: max(0, −1) = 0",
          body:
            "Comparing the two options for day 2: skip gives 0, buy gives −1, so `best = 0` is returned upward.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "skip", value: "0" },
                { name: "buy", value: "−1", state: "muted" },
                { name: "best", value: "0", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(day=2, holding=False, left=1)", args: "returns 0", state: "returning" }],
            },
          ],
        },
        {
          title: "Answer: 2",
          body:
            "Back at day 0, the skip branch is worth 0 and the buy-then-sell branch is worth 2, so the answer is 2.\n\nEven with `k = 2`, only one trade was profitable on this input.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [2, 4, 1],
              states: { 0: "found", 1: "found", 2: "out" },
            },
            { kind: "answer", label: "return", value: "2", sub: "one trade: buy 2 → sell 4" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "DP table (k × n)",
      tagline: "dp[t][i] = best profit with at most t transactions over the first i days.",
      time: "O(k·n²)",
      space: "O(k·n)",
      pseudocode: [
        "dp = [[0] * (n + 1) for _ in range(k + 1)]",
        "for t in 1..k:",
        "    for i in 1..n:",
        "        best = dp[t][i-1]                      # skip day i-1",
        "        for j in 0..i-1:                       # buy at j, sell at i-1",
        "            best = max(best, dp[t-1][j] + prices[i-1] - prices[j])",
        "        dp[t][i] = best",
        "return dp[k][n]",
      ],
      code: `def max_profit(k, prices):
    n = len(prices)
    dp = [[0] * (n + 1) for _ in range(k + 1)]
    for t in range(1, k + 1):
        for i in range(1, n + 1):
            best = dp[t][i - 1]
            for j in range(i):
                best = max(best, dp[t - 1][j] + prices[i - 1] - prices[j])
            dp[t][i] = best
    return dp[k][n]`,
      steps: [
        {
          title: "The table: dp[t][i]",
          body:
            "`dp[t][i]` = best profit with at most `t` transactions using the first `i` days. Row 0 (no transactions allowed) and column 0 (no days) are 0.\n\nWe fill the table row by row for `prices = [3, 2, 6, 5, 0, 3]`, `k = 2`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0, 0],
              ],
              caption: "row t = transactions allowed · column i = days processed",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "n", value: "6" },
              ],
            },
          ],
        },
        {
          title: "t=1, i=3: sell at 6",
          body:
            "First row `t = 1`. At `i = 3` the first three days are `[3, 2, 6]` and the sale is on day 2 at price 6. The inner loop tries every buy day `j < 2`: buy at 3 → 3, buy at 2 → 4.\n\nBest is buying at 2: `dp[0][1] + 6 − 2 = 0 + 4 = 4`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 2, 6, 5, 0, 3],
              states: { 0: "muted", 1: "compare", 2: "active" },
              pointers: [
                { name: "buy", index: 1 },
                { name: "sell", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "6 − 2", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "dp[0][1] = 0",
              left: "6",
              op: "−",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "best buy → dp[1][3] = 4",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 4, 0, 0, 0],
                [0, 0, 0, 0, 0, 0, 0],
              ],
              states: { "1,3": "active" },
            },
          ],
        },
        {
          title: "t=1, i=4: sell at 5",
          body:
            "Next cell: sell on day 3 at price 5, best buy still at 2: `5 − 2 = 3` (plus `dp[0][3] = 0`).\n\nThe best *sale* candidate is 3 - but the skip option has not been compared yet.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 2, 6, 5, 0, 3],
              states: { 0: "muted", 1: "compare", 2: "visited", 3: "active" },
              pointers: [
                { name: "buy", index: 1 },
                { name: "sell", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "5 − 2", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "dp[0][3] = 0",
              left: "5",
              op: "−",
              right: "2",
              result: "3",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 4, 0, 0, 0],
                [0, 0, 0, 0, 0, 0, 0],
              ],
              states: { "1,3": "found", "1,4": "compare" },
            },
          ],
        },
        {
          title: "Keep the max: 4 beats 3",
          body:
            "`dp[t][i]` may also just copy the previous day: `dp[1][3] = 4`. Compare the two options: `max(4, 3) = 4`.\n\nDoing nothing on day 3 beats selling at 5, so the cell keeps 4.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "4",
              result: "4",
              verdict: "too-small",
              verdictText: "candidate 3 < skip 4 → keep 4",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 4, 4, 0, 0],
                [0, 0, 0, 0, 0, 0, 0],
              ],
              states: { "1,4": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "dp[1][3]", value: "4" },
                { name: "candidate", value: "3", state: "muted" },
                { name: "dp[1][4]", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "t=2, i=6: reuse the first trade",
          body:
            "Last cell: `t = 2`, sell on day 5 at price 3. A second transaction may start after the first ends, so for each buy day `j` we add `dp[1][j] + 3 − prices[j]`.\n\nThe winner is `j = 4` (price 0): `dp[1][4] + 3 − 0 = 4 + 3 = 7`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 2, 6, 5, 0, 3],
              states: { 4: "compare", 5: "active" },
              pointers: [
                { name: "buy", index: 4 },
                { name: "sell", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 4, to: 5, label: "3 − 0", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "dp[1][4] = 4",
              left: "4 + 3",
              op: "−",
              right: "0",
              result: "7",
              verdict: "match",
              verdictText: "dp[2][6] = 7",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 4, 4, 4, 4],
                [0, 0, 0, 4, 4, 4, 7],
              ],
              states: { "2,6": "active" },
            },
          ],
        },
        {
          title: "Answer: dp[2][6] = 7",
          body:
            "The bottom-right cell is the answer: 7, from buy 2 → sell 6 and buy 0 → sell 3.\n\nCost: `k` rows × `n` columns, each scanning up to `n` buy days → O(k·n²) time, O(k·n) space. That inner scan is what the next approach removes.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0, 0, 0, 0],
                [0, 0, 0, 4, 4, 4, 4],
                [0, 0, 0, 4, 4, 4, 7],
              ],
              states: { "2,6": "found" },
            },
            { kind: "answer", label: "return", value: "7", sub: "dp[2][6] · two trades" },
          ],
        },
      ],
    },
    {
      id: "dp-buy-sell",
      name: "Buy / sell arrays",
      tagline: "For every transaction count keep the best cash after buying and after selling.",
      time: "O(k·n)",
      space: "O(k)",
      pseudocode: [
        "buy = [-inf] * (k + 1)",
        "sell = [0] * (k + 1)",
        "for price in prices:",
        "    for t in 1..k:",
        "        buy[t] = max(buy[t], sell[t-1] - price)",
        "        sell[t] = max(sell[t], buy[t] + price)",
        "return sell[k]",
      ],
      code: `def max_profit(k, prices):
    buy = [float("-inf")] * (k + 1)
    sell = [0] * (k + 1)
    for price in prices:
        for t in range(1, k + 1):
            buy[t] = max(buy[t], sell[t - 1] - price)
            sell[t] = max(sell[t], buy[t] + price)
    return sell[k]`,
      steps: [
        {
          title: "Two arrays of best cash",
          body:
            "`buy[t]` = best cash after buying the t-th share (negative: money spent). `sell[t]` = best cash after finishing t transactions.\n\nBefore any day: `buy = [−∞, −∞, −∞]` and `sell = [0, 0, 0]` - nothing bought, nothing sold.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "buy",
              entries: [
                { key: "t = 0", value: "−∞", state: "muted" },
                { key: "t = 1", value: "−∞" },
                { key: "t = 2", value: "−∞" },
              ],
            },
            {
              kind: "hash",
              label: "sell",
              entries: [
                { key: "t = 0", value: "0", state: "muted" },
                { key: "t = 1", value: "0" },
                { key: "t = 2", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "k", value: "2" }, { name: "prices", value: "[3, 2, 6, 5, 0, 3]" }] },
          ],
        },
        {
          title: "Day 2, price 6: buy[1] stays −2",
          body:
            "Days 0 and 1 lowered the best buy price to −2 (buy at 2 with cash 0). Today the candidate is `0 − 6 = −6`.\n\n`max(−2, −6) = −2` - buying earlier at 2 was better, so `buy[1]` does not move.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 2, 6, 5, 0, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "price", index: 2 }],
            },
            { kind: "calc", label: "candidate buy", left: "0", op: "−", right: "6", result: "−6", verdict: "too-small", verdictText: "−6 < −2 → keep −2" },
            {
              kind: "hash",
              label: "buy",
              entries: [
                { key: "t = 0", value: "−∞", state: "muted" },
                { key: "t = 1", value: "−2", state: "found" },
                { key: "t = 2", value: "−2" },
              ],
            },
          ],
        },
        {
          title: "Day 2: sell[1] = −2 + 6 = 4",
          body:
            "Now sell with the best buy price: `−2 + 6 = 4`.\n\n`max(0, 4) = 4`, so `sell[1]` jumps from 0 to 4 - the first completed transaction.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "candidate sell", left: "−2", op: "+", right: "6", result: "4", verdict: "match", verdictText: "4 > 0 → sell[1] = 4" },
            {
              kind: "hash",
              label: "sell",
              entries: [
                { key: "t = 0", value: "0", state: "muted" },
                { key: "t = 1", value: "4", state: "found" },
                { key: "t = 2", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Day 3, price 5: sell[1] defended",
          body:
            "Selling today would give `−2 + 5 = 3`, which is worse than the 4 already banked.\n\n`max(4, 3) = 4` - `sell[1]` stays. Meanwhile the same day improves the second buy to `4 − 5 = −1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "candidate sell", left: "−2", op: "+", right: "5", result: "3", verdict: "too-small", verdictText: "3 < 4 → keep 4" },
            {
              kind: "hash",
              label: "sell",
              entries: [
                { key: "t = 0", value: "0", state: "muted" },
                { key: "t = 1", value: "4", state: "found" },
                { key: "t = 2", value: "4" },
              ],
            },
            {
              kind: "hash",
              label: "buy",
              entries: [
                { key: "t = 1", value: "−2" },
                { key: "t = 2", value: "−1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Day 4, price 0: buy[2] = 4 − 0 = 4",
          body:
            "A price of 0 is the perfect place to start the second trade: `max(−1, sell[1] − 0) = max(−1, 4) = 4`.\n\n`buy[2] = 4` means: after the first trade (4 in cash) and buying at 0, we still hold 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 2, 6, 5, 0, 3],
              states: { 4: "active" },
              pointers: [{ name: "price", index: 4 }],
            },
            { kind: "calc", left: "4", op: "−", right: "0", result: "4", verdict: "match", verdictText: "4 > −1 → buy[2] = 4" },
            {
              kind: "hash",
              label: "buy",
              entries: [
                { key: "t = 1", value: "0" },
                { key: "t = 2", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Day 5: sell[2] = 4 + 3 = 7",
          body:
            "Last day, price 3. Sell the second share: `buy[2] + 3 = 4 + 3 = 7`.\n\n`max(4, 7) = 7` - the full answer. Each day only touches `k` states, so the whole run is O(k·n).",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "3", result: "7", verdict: "match", verdictText: "7 > 4 → sell[2] = 7" },
            {
              kind: "hash",
              label: "sell",
              entries: [
                { key: "t = 0", value: "0", state: "muted" },
                { key: "t = 1", value: "4" },
                { key: "t = 2", value: "7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Answer: 7",
          body:
            "`sell[k]` holds the best cash after at most `k` finished transactions: 7.\n\nThe two trades: buy 2 → sell 6, then buy 0 → sell 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return sell[2]", value: "7", sub: "O(k·n) time · O(k) space" }],
        },
      ],
    },
  ],
};
