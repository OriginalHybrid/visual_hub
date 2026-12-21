import type { Lesson } from "../../lib/types";

export const bestTimeToBuyAndSellStockIII: Lesson = {
  question: 123,
  statement:
    "You are given an integer array `prices` where `prices[i]` is the price of a stock on day `i`. Return the maximum profit you can achieve with at most two transactions. You may not hold more than one share at a time - you must sell before buying again.",
  example: {
    input: "prices = [3,3,5,0,0,3,1,4]",
    output: "6",
    explanation: "Buy at 0 and sell at 3 (+3), then buy at 1 and sell at 4 (+3). Total = 6.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force recursion",
      tagline: "Try skip, buy and sell on every day, carrying how many trades are left.",
      time: "O(2ⁿ)",
      space: "O(n) stack",
      pseudocode: [
        "def dfs(i, holding, left, cash):",
        "    if i == n: return cash",
        "    best = dfs(i + 1, holding, left, cash)      # skip",
        "    if holding:",
        "        best = max(best, dfs(i + 1, False, left, cash + prices[i]))",
        "    elif left > 0:",
        "        best = max(best, dfs(i + 1, True, left - 1, cash - prices[i]))",
        "    return best",
        "return dfs(0, False, 2, 0)",
      ],
      code: `def max_profit(prices):
    n = len(prices)
    def dfs(i, holding, left, cash):
        if i == n:
            return cash
        best = dfs(i + 1, holding, left, cash)
        if holding:
            best = max(best, dfs(i + 1, False, left, cash + prices[i]))
        elif left > 0:
            best = max(best, dfs(i + 1, True, left - 1, cash - prices[i]))
        return best
    return dfs(0, False, 2, 0)`,
      steps: [
        {
          title: "The state of a trader",
          body:
            "Four things describe where we are: the day `i`, whether we `holding` a share, how many buys are `left` (2 at the start) and the `cash` in hand. A buy spends one of the remaining trades; a sell completes it.\n\nThe recursion tries skip, buy and sell on every day and returns the best final cash.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "holding", value: "no" },
                { name: "left", value: "2" },
                { name: "cash", value: "0" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, False, 2, 0)", args: "i = 0 · 2 trades left", state: "active" }],
            },
          ],
        },
        {
          title: "Day 0 · skip the 3",
          body:
            "At i = 0 we hold nothing, so the branches are skip and buy. Buying spends 3: `0 − 3 = −3`. Skipping keeps 0 and moves to day 1 - and 0 beats −3, so the winning path skips.\n\nAll branches are still evaluated; we just trace the best one.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "buy branch",
              left: "0",
              op: "−",
              right: "3",
              result: "−3",
              verdict: "too-small",
              verdictText: "skip keeps 0",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, False, 2, 0)", args: "skipped day 0", state: "active" },
                { name: "dfs(0, False, 2, 0)", args: "waiting on both branches", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Days 1-2 · still waiting",
          body:
            "Prices 3 and 5 offer nothing better than waiting: the 0 on day 3 is the cheapest entry of the whole array, and the first trade will use it. The winning path skips both days, keeping `left = 2` and `cash = 0`.\n\nBuying at 5 would leave `0 − 5 = −5` - worse than doing nothing.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "buy at 5", left: "0", op: "−", right: "5", result: "−5", verdictText: "worse than waiting" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "cash", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Day 3 · buy at 0",
          body:
            "Price 0 - buy: `cash − price = 0 − 0 = 0`, `holding` becomes True and `left` drops to 1. One transaction is now in progress.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "0", op: "−", right: "0", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "holding", value: "yes", state: "new" },
                { name: "left", value: "1", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4, True, 1, 0)", args: "bought at 0", state: "active" },
                { name: "dfs(3, False, 2, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Days 4-5 · sell at 3",
          body:
            "Day 4 is another 0: selling there gives `0 + 0 = 0`, so hold. Day 5 is a 3: sell gives `0 + 3 = 3` - the first transaction closes at +3, and `holding` becomes False with `left = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 3: "found", 4: "muted", 5: "active", 6: "compare" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3", verdict: "match", verdictText: "trade 1 closes at +3" },
            {
              kind: "vars",
              items: [
                { name: "holding", value: "no" },
                { name: "left", value: "1" },
                { name: "cash", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Day 6 · buy at 1",
          body:
            "Second share: `3 − 1 = 2`, `left` drops to 0 and `holding` is True again. No buys remain after this one.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 5: "found", 6: "active", 7: "compare" },
              pointers: [{ name: "i", index: 7 }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "holding", value: "yes", state: "new" },
                { name: "left", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Day 7 · sell at 4",
          body:
            "Final day: sell gives `2 + 4 = 6`. `left` is 0, so nothing more can be bought - cash 6 is the end of the path.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 3: "found", 5: "found", 6: "found", 7: "active" },
              pointers: [{ name: "i", index: 7 }],
            },
            { kind: "calc", left: "2", op: "+", right: "4", result: "6", verdict: "match", verdictText: "trade 2 closes at +3" },
            {
              kind: "vars",
              items: [
                { name: "holding", value: "no" },
                { name: "left", value: "0" },
                { name: "cash", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Base case returns 6",
          body:
            "At i = n the recursion returns cash = 6. Every path was tried - exponential work, and the same states `(i, holding, left)` are recomputed over and over. The next approaches exploit exactly that.",
          pseudoLine: 2,
          codeLine: 5,
          note: {
            kind: "warn",
            title: "Why this explodes",
            text: "Each day branches into skip plus buy or sell, so the tree has about 2ⁿ leaves. For n = 100,000 that is impossible.",
          },
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(8, False, 0, 6)", args: "i = 8 = n → return 6", state: "returning" }],
            },
            { kind: "answer", label: "return", value: "6", sub: "best of all paths · exponential" },
          ],
        },
      ],
    },
    {
      id: "split-scan",
      name: "Split scan (left / right)",
      tagline: "Try every split day: best one-trade profit on the left plus best on the right.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "left[i]  = best single trade inside days 0..i",
        "right[i] = best single trade inside days i..n-1",
        "min_price = prices[0]",
        "for i in 1..n-1:",
        "    min_price = min(min_price, prices[i])",
        "    left[i] = max(left[i-1], prices[i] - min_price)",
        "max_price = prices[-1]",
        "for i in n-2..0:",
        "    max_price = max(max_price, prices[i])",
        "    right[i] = max(right[i+1], max_price - prices[i])",
        "best = 0",
        "for i in 0..n-1:",
        "    best = max(best, left[i] + right[i])",
        "return best",
      ],
      code: `def max_profit(prices):
    n = len(prices)
    left = [0] * n
    min_price = prices[0]
    for i in range(1, n):
        min_price = min(min_price, prices[i])
        left[i] = max(left[i - 1], prices[i] - min_price)
    right = [0] * n
    max_price = prices[-1]
    for i in range(n - 2, -1, -1):
        max_price = max(max_price, prices[i])
        right[i] = max(right[i + 1], max_price - prices[i])
    best = 0
    for i in range(n):
        best = max(best, left[i] + right[i])
    return best`,
      steps: [
        {
          title: "Two trades meet at a split",
          body:
            "The two transactions cannot overlap: the first sells on some day s, the second buys on day s or later. So for every split point i, the answer is the best one-trade profit in `0..i` **plus** the best one-trade profit in `i..n-1`.\n\nBoth sides are the easy single-trade problem - a running minimum from the left, a running maximum from the right.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "[0] * 8" },
                { name: "right", value: "[0] * 8" },
              ],
            },
          ],
        },
        {
          title: "Left · i = 2: 5 − 3 = 2",
          body:
            "Scanning left to right, `min_price` remembers the cheapest day seen so far. At i = 2, `min(3, 3, 5) = 3`, so the best trade ending today is `5 − 3 = 2`.\n\n`left[1]` was 0, so `left[2] = max(0, 2) = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "best sell today", left: "5", op: "−", right: "3", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "min_price", value: "min(3, 5) = 3" },
                { name: "left[1]", value: "0" },
                { name: "left[2]", value: "max(0, 2) = 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Left · i = 3: 0 − 0 = 0",
          body:
            "Price 0 is a new minimum: `min_price = 0`. The best trade ending today is `0 − 0 = 0`, which does not beat `left[2] = 2`.\n\n`left[3] = max(2, 0) = 2` - the 3 → 5 trade is still the best on the left.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", label: "best sell today", left: "0", op: "−", right: "0", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "min_price", value: "min(3, 0) = 0", state: "active" },
                { name: "left[3]", value: "max(2, 0) = 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Left · i = 5: 3 − 0 = 3",
          body:
            "With `min_price = 0` fixed since day 3, selling the 3 on day 5 gives `3 − 0 = 3`, beating `left[4] = 2`.\n\n`left[5] = 3` - the best one-trade profit using days 0..5. Remember this cell, the split will land here.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
              window: { from: 0, to: 5 },
            },
            { kind: "calc", label: "best sell today", left: "3", op: "−", right: "0", result: "3", verdict: "match", verdictText: "new left best" },
            { kind: "vars", items: [{ name: "left[5]", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Right · i = 6: 4 − 1 = 3",
          body:
            "Now the mirror pass, from the end. `max_price` remembers the most expensive day seen so far - starting with day 7, price 4. At i = 6 the best trade starting today is `4 − 1 = 3`.\n\n`right[6] = max(right[7], 3) = max(0, 3) = 3`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 7: "active", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
              window: { from: 6, to: 7 },
            },
            { kind: "calc", label: "best buy today", left: "4", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "right[6]", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Right · i = 5: 4 − 3 = 1",
          body:
            "At i = 5, `max_price = max(4, 3) = 4`. Buying at 3 for a 4 gives `4 − 3 = 1`, which does **not** beat `right[6] = 3`.\n\n`right[5] = max(3, 1) = 3` - still a +3 trade available on the right.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 7: "visited", 6: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
              window: { from: 5, to: 7 },
            },
            { kind: "calc", label: "best buy today", left: "4", op: "−", right: "3", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "max_price", value: "max(4, 3) = 4" },
                { name: "right[5]", value: "max(3, 1) = 3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Right · i = 4: 4 − 0 = 4",
          body:
            "Price 0 on day 4: buying there and selling at 4 gives `4 − 0 = 4`, a new best for the right side.\n\n`right[4] = max(3, 4) = 4`. The rest of the row is filled the same way: `right = [4, 4, 4, 4, 4, 3, 3, 0]`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 7: "visited", 6: "visited", 5: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "4", op: "−", right: "0", result: "4", verdict: "match", verdictText: "new right best" },
            {
              kind: "array",
              label: "right · best one-trade profit from i",
              values: [4, 4, 4, 4, 4, 3, 3, 0],
              states: { 4: "found" },
            },
          ],
        },
        {
          title: "Combine at i = 5: 3 + 3 = 6",
          body:
            "Both tables are ready: `left = [0, 0, 2, 2, 2, 3, 3, 4]` and `right = [4, 4, 4, 4, 4, 3, 3, 0]`. For each split i add the two - at i = 5 that is `3 + 3 = 6`, the largest sum anywhere.\n\nIt means: buy 0/sell 3 (days 3-5) and buy 1/sell 4 (days 6-7), exactly two non-overlapping trades.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "left",
              values: [0, 0, 2, 2, 2, 3, 3, 4],
              states: { 5: "found" },
            },
            {
              kind: "array",
              label: "right",
              values: [4, 4, 4, 4, 4, 3, 3, 0],
              states: { 5: "found" },
            },
            { kind: "calc", left: "left[5]", op: "+", right: "right[5]", result: "6", verdict: "match", verdictText: "best split" },
          ],
        },
        {
          title: "Return 6",
          body:
            "The scan found the best split and returns 6. Linear time - but it pays for two extra arrays of length n. The next approaches get the same answer with far less memory.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "k-transactions-dp",
      name: "DP for k transactions",
      tagline: "buy[j] and sell[j] track the best cash for the j-th trade, updated day by day.",
      time: "O(k · n)",
      space: "O(k)",
      pseudocode: [
        "k = 2",
        "buy[j]  = best balance holding a share for trade j",
        "sell[j] = best balance after finishing j trades",
        "for price in prices:",
        "    for j in 1..k:",
        "        buy[j] = max(buy[j], sell[j-1] - price)",
        "        sell[j] = max(sell[j], buy[j] + price)",
        "return sell[k]",
      ],
      code: `def max_profit(prices):
    k = 2
    buy = [float("-inf")] * (k + 1)
    sell = [0] * (k + 1)
    for price in prices:
        for j in range(1, k + 1):
            buy[j] = max(buy[j], sell[j - 1] - price)
            sell[j] = max(sell[j], buy[j] + price)
    return sell[k]`,
      steps: [
        {
          title: "Two rows, one per trade count",
          body:
            "Generalize the trader's wallet. `sell[j]` is the best cash after **j completed trades**, `buy[j]` the best cash while holding the share for trade j (so it is negative - money spent).\n\n`sell[0] = 0` means 'nothing done yet', and every buy can start from the previous sell. Initially nothing is held, so the buys are −∞.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              pointers: [{ name: "price", index: 0 }],
            },
            {
              kind: "matrix",
              label: "DP table",
              rows: [
                ["", "buy", "sell"],
                ["j = 1", "−∞", "0"],
                ["j = 2", "−∞", "0"],
              ],
              states: { "0,1": "muted", "0,2": "muted" },
              caption: "sell[0] = 0 seeds the first buy",
            },
          ],
        },
        {
          title: "Day 0 · 3: first buy costs 3",
          body:
            "For j = 1: `buy[1] = max(−∞, sell[0] − 3) = max(−∞, 0 − 3) = −3`. Then `sell[1] = max(0, −3 + 3) = 0` - selling immediately gains nothing.\n\nj = 2 repeats with `sell[1] − 3 = −3`: `buy[2] = −3`, `sell[2] = 0`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 0: "active" },
              pointers: [{ name: "price", index: 0 }],
            },
            {
              kind: "matrix",
              label: "DP table",
              rows: [
                ["", "buy", "sell"],
                ["j = 1", "−3", "0"],
                ["j = 2", "−3", "0"],
              ],
              states: { "1,1": "active", "2,1": "active" },
            },
            { kind: "calc", label: "j = 1 · buy", left: "0", op: "−", right: "3", result: "−3" },
          ],
        },
        {
          title: "Day 2 · 5: sell the first share",
          body:
            "Price jumps to 5. For j = 1: `buy[1] = max(−3, 0 − 5) = −3` (keep the cheaper buy), then `sell[1] = max(0, −3 + 5) = 2`.\n\nFor j = 2: `buy[2] = max(−3, sell[1] − 5) = max(−3, −3) = −3` and `sell[2] = max(0, −3 + 5) = 2`. Both rows now show a +2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "price", index: 2 }],
            },
            {
              kind: "matrix",
              label: "DP table",
              rows: [
                ["", "buy", "sell"],
                ["j = 1", "−3", "2"],
                ["j = 2", "−3", "2"],
              ],
              states: { "1,2": "active", "2,2": "active" },
            },
            { kind: "calc", label: "j = 1 · sell", left: "−3", op: "+", right: "5", result: "2", verdict: "match" },
          ],
        },
        {
          title: "Day 3 · 0: buy at the bottom",
          body:
            "Price 0 changes everything. For j = 1: `buy[1] = max(−3, 0 − 0) = 0` - a free share. Then `sell[1] = max(2, 0 + 0) = 2`.\n\nFor j = 2: `buy[2] = max(−3, sell[1] − 0) = max(−3, 2) = 2`. The second trade can now be bought using the 2 earned by the first.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "price", index: 3 }],
            },
            {
              kind: "matrix",
              label: "DP table",
              rows: [
                ["", "buy", "sell"],
                ["j = 1", "0", "2"],
                ["j = 2", "2", "2"],
              ],
              states: { "1,1": "active", "2,1": "active" },
            },
            { kind: "calc", label: "j = 2 · buy", left: "2", op: "−", right: "0", result: "2", verdict: "match", verdictText: "reuses trade 1 profit" },
          ],
        },
        {
          title: "Day 5 · 3: first trade reaches 3",
          body:
            "For j = 1: `buy[1] = max(0, 0 − 3) = 0`, then `sell[1] = max(2, 0 + 3) = 3`. The first trade is now worth 3 - buy at 0, sell at 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "price", index: 5 }],
            },
            {
              kind: "matrix",
              label: "DP table",
              rows: [
                ["", "buy", "sell"],
                ["j = 1", "0", "3"],
                ["j = 2", "2", "2"],
              ],
              states: { "1,2": "active" },
            },
            { kind: "calc", label: "j = 1 · sell", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "Day 5 · 3: second trade reaches 5",
          body:
            "For j = 2: `buy[2] = max(2, sell[1] − 3) = max(2, 0) = 2` - still the day-3 buy. Then `sell[2] = max(2, 2 + 3) = 5`: the second share, bought at 0, is sold at 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 5: "active" },
              pointers: [{ name: "price", index: 5 }],
            },
            {
              kind: "matrix",
              label: "DP table",
              rows: [
                ["", "buy", "sell"],
                ["j = 1", "0", "3"],
                ["j = 2", "2", "5"],
              ],
              states: { "2,2": "active" },
            },
            { kind: "calc", label: "j = 2 · sell", left: "2", op: "+", right: "3", result: "5", verdict: "match", verdictText: "new best" },
          ],
        },
        {
          title: "Day 7 · 4: second trade reaches 6",
          body:
            "Day 6 (price 1) improves nothing: `sell[2] = max(5, 2 + 1) = 5`. On day 7: `buy[2] = max(2, sell[1] − 4) = max(2, 0) = 2`, then `sell[2] = max(5, 2 + 4) = 6`.\n\nBuy the second share at 1 and sell at 4 for another +3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 6: "visited", 7: "active" },
              pointers: [{ name: "price", index: 7 }],
            },
            {
              kind: "matrix",
              label: "DP table",
              rows: [
                ["", "buy", "sell"],
                ["j = 1", "0", "4"],
                ["j = 2", "2", "6"],
              ],
              states: { "2,2": "found", "1,2": "visited" },
              caption: "sell[2] = 6 is the answer",
            },
            { kind: "calc", label: "j = 2 · sell", left: "2", op: "+", right: "4", result: "6", verdict: "match", verdictText: "final best" },
          ],
        },
        {
          title: "Return sell[2] = 6",
          body:
            "The table only ever keeps k + 1 numbers per row, and each day updates them in O(k) - O(k · n) time, O(k) space. With k = 2 that is linear, but a constant-factor improvement is still possible.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "sell[2] · O(k · n) time · O(k) space" }],
        },
      ],
    },
    {
      id: "four-variables",
      name: "Four variables (state machine)",
      tagline: "hold1 → release1 → hold2 → release2: four numbers updated in one pass.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "hold1, hold2 = -infinity, -infinity",
        "release1, release2 = 0, 0",
        "for price in prices:",
        "    hold1 = max(hold1, -price)              # buy trade 1",
        "    release1 = max(release1, hold1 + price) # sell trade 1",
        "    hold2 = max(hold2, release1 - price)    # buy trade 2",
        "    release2 = max(release2, hold2 + price) # sell trade 2",
        "return release2",
      ],
      code: `def max_profit(prices):
    hold1, hold2 = float("-inf"), float("-inf")
    release1, release2 = 0, 0
    for price in prices:
        hold1 = max(hold1, -price)
        release1 = max(release1, hold1 + price)
        hold2 = max(hold2, release1 - price)
        release2 = max(release2, hold2 + price)
    return release2`,
      steps: [
        {
          title: "Money flows through four states",
          body:
            "Instead of a table, keep exactly four numbers: `hold1` = cash after buying the first share (negative), `release1` = cash after selling it, and `hold2` / `release2` for the second trade.\n\nThe order of the four lines is the order money flows: buy → sell → buy → sell. Each update is `max(keep old, do it today)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              pointers: [{ name: "price", index: 0 }],
            },
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "hold1", value: "−∞" },
                { name: "release1", value: "0" },
                { name: "hold2", value: "−∞" },
                { name: "release2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Day 0 · buy the first share",
          body:
            "Candidate: `−price = −3`. Since `hold1 = max(−∞, −3) = −3`, we now hold a share bought at 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 0: "active" },
              pointers: [{ name: "price", index: 0 }],
            },
            { kind: "calc", left: "−∞", op: "max", right: "−3", result: "−3" },
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "hold1", value: "−3", state: "active" },
                { name: "release1", value: "0" },
                { name: "hold2", value: "−∞" },
                { name: "release2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Day 0 · sell it immediately?",
          body:
            "Candidate: `hold1 + price = −3 + 3 = 0`. `release1 = max(0, 0) = 0` - selling at the same price gains nothing, but it is a valid exit.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "−3", op: "+", right: "3", result: "0", verdictText: "no gain · release1 stays 0" },
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "hold1", value: "−3" },
                { name: "release1", value: "max(0, 0) = 0" },
                { name: "hold2", value: "max(−∞, 0 − 3) = −3" },
                { name: "release2", value: "max(0, −3 + 3) = 0" },
              ],
            },
          ],
        },
        {
          title: "Day 2 · 5: the first trade earns 2",
          body:
            "`hold1 = max(−3, −5) = −3` keeps the cheaper buy. Then `release1 = max(0, −3 + 5) = 2` - a first profit.\n\nThe same price feeds trade 2: `hold2 = max(−3, 2 − 5) = −3` and `release2 = max(0, −3 + 5) = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "price", index: 2 }],
            },
            { kind: "calc", label: "release1", left: "−3", op: "+", right: "5", result: "2", verdict: "match" },
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "hold1", value: "max(−3, −5) = −3" },
                { name: "release1", value: "max(0, 2) = 2", state: "found" },
                { name: "hold2", value: "−3" },
                { name: "release2", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Day 3 · 0: a free first share",
          body:
            "Price 0: `hold1 = max(−3, 0) = 0`. It is as if the first share were bought at 0 - the cheapest entry possible.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "price", index: 3 }],
            },
            { kind: "calc", left: "−3", op: "max", right: "0", result: "0" },
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "hold1", value: "0", state: "active" },
                { name: "release1", value: "max(2, 0 + 0) = 2" },
                { name: "hold2", value: "max(−3, 2 − 0) = 2" },
                { name: "release2", value: "max(2, 2 + 0) = 2" },
              ],
            },
          ],
        },
        {
          title: "Day 3 · the second buy locks 2",
          body:
            "Because `release1 = 2` is already banked, the second share can be bought with it: `hold2 = max(−3, 2 − 0) = 2`.\n\nA positive `hold2` looks odd - it means '2 in the bank **and** holding a share', because the share cost 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "hold2 candidate", left: "2", op: "−", right: "0", result: "2", verdict: "match", verdictText: "max(−3, 2) = 2" },
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "release1", value: "2" },
                { name: "hold2", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Day 5 · 3: first trade hits 3",
          body: "`release1 = max(2, hold1 + 3) = max(2, 0 + 3) = 3`. The first transaction is complete: bought at 0, sold at 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "price", index: 5 }],
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3", verdict: "match" },
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "release1", value: "3", state: "found" },
                { name: "hold2", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Day 5 · 3: second trade hits 5",
          body:
            "`hold2 = max(2, release1 − 3) = max(2, 0) = 2`, then `release2 = max(2, hold2 + 3) = max(2, 2 + 3) = 5`.\n\nThe second share, bought at 0, is sold at 3 on top of the first trade.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "release2", left: "2", op: "+", right: "3", result: "5", verdict: "match" },
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "hold2", value: "max(2, 0) = 2" },
                { name: "release2", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Day 7 · 4: second trade hits 6",
          body:
            "Day 6 (price 1) improves nothing: `2 + 1 = 3 < 5`. On day 7: `hold2 = max(2, release1 − 4) = max(2, 0) = 2` and `release2 = max(5, 2 + 4) = 6`.\n\nBuy the second share at 1, sell at 4: another +3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [3, 3, 5, 0, 0, 3, 1, 4],
              states: { 6: "visited", 7: "active" },
              pointers: [{ name: "price", index: 7 }],
            },
            { kind: "calc", left: "2", op: "+", right: "4", result: "6", verdict: "match", verdictText: "final best" },
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "release1", value: "max(3, 0 + 4) = 4" },
                { name: "release2", value: "max(5, 6) = 6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return release2 = 6",
          body:
            "All four values are updated once per day, in constant time: O(n) time and O(1) space. That is optimal - and the same four-line pattern extends to any number of trades by adding more pairs.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "6", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
