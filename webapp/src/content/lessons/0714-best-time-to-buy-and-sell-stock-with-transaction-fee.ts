import type { Lesson } from "../../lib/types";

export const bestTimeWithTransactionFee: Lesson = {
  question: 714,
  statement:
    "You are given `prices`, where `prices[i]` is the stock price on day `i`, and an integer `fee`. You may complete as many transactions as you like, but you must sell before buying again, and each transaction costs `fee`. Return the maximum profit you can achieve.",
  example: {
    input: "prices = [1, 3, 2, 8, 4, 9], fee = 2",
    output: "8",
    explanation:
      "Buy at 1 and sell at 8: 8 − 1 − 2 = 5. Then buy at 4 and sell at 9: 9 − 4 − 2 = 3. Total = 8. One single trade 1 → 9 would only give 9 − 1 − 2 = 6.",
  },
  tags: ["Array", "Dynamic Programming", "Greedy"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force recursion",
      tagline: "Try skipping, buying and selling at every day, and keep the best outcome.",
      time: "O(2ⁿ)",
      space: "O(n) stack",
      pseudocode: [
        "def dfs(i, holding):",
        "    if i == n: return 0",
        "    best = dfs(i + 1, holding)                    # skip today",
        "    if holding:",
        "        best = max(best, prices[i] - fee + dfs(i + 1, False))   # sell",
        "    else:",
        "        best = max(best, -prices[i] + dfs(i + 1, True))         # buy",
        "    return best",
        "return dfs(0, False)",
      ],
      code: `def max_profit(prices, fee):
    n = len(prices)
    def dfs(i, holding):
        if i == n:
            return 0
        best = dfs(i + 1, holding)
        if holding:
            best = max(best, prices[i] - fee + dfs(i + 1, False))
        else:
            best = max(best, -prices[i] + dfs(i + 1, True))
        return best
    return dfs(0, False)`,
      steps: [
        {
          title: "Two states: day and holding",
          body:
            "`dfs(i, holding)` returns the best profit from day `i` onward. If we hold a share we may sell it today; if we do not, we may buy one. Either way we may also do nothing and move on.\n\nKeep the example in mind: `fee = 2`, so a trade only profits when the price rises by more than 2.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 3, 2, 8, 4, 9],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "fee", value: "2" },
                { name: "holding", value: "no" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, False)", args: "i = 0 · holding = no", state: "active" }],
            },
          ],
        },
        {
          title: "Day 0: buy at 1",
          body:
            "At day 0 we hold nothing, so one branch is `−prices[0] + dfs(1, True) = −1 + …` - we pay 1 now and continue holding a share.\n\nThe other branch skips the day. The recursion evaluates both; we follow the one that ends up in the best solution.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 3, 2, 8, 4, 9],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "buy cost", left: "0", op: "−", right: "1", result: "−1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, True)", args: "holding the share bought at 1", state: "active" },
                { name: "dfs(0, False)", args: "waiting on skip / buy", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Sell at day 3: 8 − 2 = 6, then 6 − 1 = 5",
          body:
            "Holding from day 0, the best exit is day 3 at price 8. Selling returns `prices[i] − fee = 8 − 2 = 6`, and the trade as a whole is `6 − 1 = 5`.\n\nBoth lines are computed before anything is compared - a fee is just a subtraction on the sell.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 3, 2, 8, 4, 9],
              states: { 0: "found", 3: "found" },
              window: { from: 0, to: 3 },
              pointers: [
                { name: "buy", index: 0, tone: "mint" },
                { name: "sell", index: 3, tone: "accent" },
              ],
            },
            { kind: "calc", label: "sell price − fee", left: "8", op: "−", right: "2", result: "6" },
            { kind: "calc", label: "trade profit", left: "6", op: "−", right: "1", result: "5" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4, False)", args: "cash +5, no share", state: "active" },
                { name: "dfs(3, True)", args: "sell at 8", state: "waiting" },
                { name: "dfs(2, True)", args: "skipped day 2", state: "waiting" },
                { name: "dfs(1, True)", args: "holding since day 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Reinvest: 9 − 2 = 7, then 7 − 4 = 3",
          body:
            "With 5 banked, the recursion keeps going: buy at day 4 (price 4), sell at day 5 (price 9). The second trade adds `9 − 2 − 4 = 3`.\n\nTotal: `5 + 3 = 8` - better than holding the first share all the way to 9 (`9 − 2 − 1 = 6`).",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 3, 2, 8, 4, 9],
              states: { 0: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [
                { name: "buy", index: 4, tone: "mint" },
                { name: "sell", index: 5, tone: "accent" },
              ],
              connectors: [{ from: 4, to: 5, label: "9 − 4 − 2", tone: "mint" }],
            },
            { kind: "calc", label: "sell price − fee", left: "9", op: "−", right: "2", result: "7" },
            { kind: "calc", label: "trade profit", left: "7", op: "−", right: "4", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "5 + 3 = 8", state: "found" }] },
          ],
        },
        {
          title: "Why this explodes",
          body:
            "Every call spawns up to two more calls - one per choice - and the tree is re-explored from scratch for every path. With n days that is about 2ⁿ calls.\n\nFor n = 30,000 (LeetCode's limit) it is hopeless - the same state `(i, holding)` is recomputed millions of times. That repetition is exactly what dynamic programming removes.",
          pseudoLine: 3,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Only two states per day",
            text: "There are just 2n distinct (i, holding) states. The recursion visits each of them exponentially often.",
          },
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, True)", args: "…", state: "active" },
                { name: "dfs(2, True)", args: "same state, again", state: "waiting" },
                { name: "dfs(1, True)", args: "same state, again", state: "waiting" },
                { name: "dfs(0, False)", args: "root", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "calls", value: "≈ 2ⁿ" }, { name: "distinct states", value: "2n" }] },
          ],
        },
        {
          title: "Return 8",
          body: "The maximum over all paths is 8 - the two trades 1 → 8 and 4 → 9.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "8", sub: "5 + 3 from two trades" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "DP table (cash / hold)",
      tagline: "Fill one column per day: best profit with no share, and best with a share in hand.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "cash, hold = [0] * n, [0] * n",
        "hold[0] = -prices[0]",
        "for i in range(1, n):",
        "    cash[i] = max(cash[i - 1], hold[i - 1] + prices[i] - fee)",
        "    hold[i] = max(hold[i - 1], cash[i - 1] - prices[i])",
        "return cash[n - 1]",
      ],
      code: `def max_profit(prices, fee):
    n = len(prices)
    cash = [0] * n
    hold = [0] * n
    hold[0] = -prices[0]
    for i in range(1, n):
        cash[i] = max(cash[i - 1], hold[i - 1] + prices[i] - fee)
        hold[i] = max(hold[i - 1], cash[i - 1] - prices[i])
    return cash[-1]`,
      steps: [
        {
          title: "Two best-so-far values per day",
          body:
            "`cash[i]` = the most money we can have after day `i` while holding **no** share. `hold[i]` = the most money after day `i` while **holding** a share (its price is already paid, so the value is negative right after buying).\n\nDay 0 seeds both: `cash[0] = 0` and `hold[0] = −prices[0] = −1`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dp by day",
              rows: [
                ["day", "0", "1", "2", "3", "4", "5"],
                ["cash", "0", "·", "·", "·", "·", "·"],
                ["hold", "−1", "·", "·", "·", "·", "·"],
              ],
              states: { "1,1": "found", "2,1": "found" },
              caption: "column = day · row = state",
            },
            { kind: "vars", items: [{ name: "prices[0]", value: "1" }, { name: "fee", value: "2" }] },
          ],
        },
        {
          title: "Day 1: sell option = −1 + 3 − 2",
          body:
            "Selling on day 1 means `hold[0] + prices[1] − fee`: first `−1 + 3 = 2`, then `2 − 2 = 0`. So `cash[1] = max(cash[0], 0) = max(0, 0) = 0`.\n\nThe other option - buying - computes `cash[0] − 3 = −3`, which is worse than `hold[0] = −1`, so `hold[1]` stays −1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp by day",
              rows: [
                ["day", "0", "1", "2", "3", "4", "5"],
                ["cash", "0", "0", "·", "·", "·", "·"],
                ["hold", "−1", "−1", "·", "·", "·", "·"],
              ],
              states: { "1,2": "found", "2,2": "found" },
            },
            { kind: "calc", label: "sell: hold + price", left: "−1", op: "+", right: "3", result: "2" },
            { kind: "calc", label: "sell: − fee", left: "2", op: "−", right: "2", result: "0" },
            { kind: "calc", label: "buy: cash − price", left: "0", op: "−", right: "3", result: "−3", verdict: "too-small", verdictText: "worse than hold −1" },
          ],
        },
        {
          title: "Day 2: nothing improves",
          body:
            "Sell option: `−1 + 2 = 1`, then `1 − 2 = −1` - below the 0 we already have, so `cash[2]` stays 0.\n\nBuy option: `0 − 2 = −2`, still worse than −1, so `hold[2]` stays −1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp by day",
              rows: [
                ["day", "0", "1", "2", "3", "4", "5"],
                ["cash", "0", "0", "0", "·", "·", "·"],
                ["hold", "−1", "−1", "−1", "·", "·", "·"],
              ],
              states: { "1,3": "found", "2,3": "found" },
            },
            { kind: "calc", left: "−1", op: "+", right: "2", result: "1" },
            { kind: "calc", left: "1", op: "−", right: "2", result: "−1", verdict: "too-small", verdictText: "cash stays 0" },
            { kind: "calc", left: "0", op: "−", right: "2", result: "−2", verdict: "too-small", verdictText: "hold stays −1" },
          ],
        },
        {
          title: "Day 3: the first real sell",
          body:
            "Price 8 makes selling worthwhile: `−1 + 8 = 7`, `7 − 2 = 5`, so `cash[3] = max(0, 5) = 5` - the first profit.\n\nBuying is hopeless now (`0 − 8 = −8`), so `hold[3]` stays −1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp by day",
              rows: [
                ["day", "0", "1", "2", "3", "4", "5"],
                ["cash", "0", "0", "0", "5", "·", "·"],
                ["hold", "−1", "−1", "−1", "−1", "·", "·"],
              ],
              states: { "1,4": "found", "2,4": "found" },
            },
            { kind: "calc", label: "sell: hold + price", left: "−1", op: "+", right: "8", result: "7" },
            { kind: "calc", label: "sell: − fee", left: "7", op: "−", right: "2", result: "5", verdict: "match", verdictText: "5 > 0 → cash = 5" },
            { kind: "calc", label: "buy: cash − price", left: "0", op: "−", right: "8", result: "−8" },
          ],
        },
        {
          title: "Day 4: buy the dip → hold = 1",
          body:
            "Selling at 4 gives `−1 + 4 = 3`, `3 − 2 = 1` - worse than 5, so `cash[4]` stays 5.\n\nBut now the **buy** option matters: `cash[3] − 4 = 5 − 4 = 1`, which beats `hold[3] = −1`. So `hold[4] = 1`: we banked 5 and re-bought a share for 4, keeping 1 in profit.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp by day",
              rows: [
                ["day", "0", "1", "2", "3", "4", "5"],
                ["cash", "0", "0", "0", "5", "5", "·"],
                ["hold", "−1", "−1", "−1", "−1", "1", "·"],
              ],
              states: { "1,5": "found", "2,5": "found" },
            },
            { kind: "calc", label: "sell: −1 + 4 − 2", left: "−1", op: "+", right: "4", result: "3" },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1", verdict: "too-small", verdictText: "1 < 5 → cash stays 5" },
            { kind: "calc", label: "buy: cash − price", left: "5", op: "−", right: "4", result: "1", verdict: "match", verdictText: "1 > −1 → hold = 1" },
          ],
        },
        {
          title: "Day 5: sell the re-bought share",
          body:
            "`hold[4] + 9 − 2 = 1 + 9 − 2`: first `1 + 9 = 10`, then `10 − 2 = 8`. `cash[5] = max(5, 8) = 8`.\n\nThe final row `cash[n−1]` is the answer - with no share left at the end, cash is exactly the profit.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp by day",
              rows: [
                ["day", "0", "1", "2", "3", "4", "5"],
                ["cash", "0", "0", "0", "5", "5", "8"],
                ["hold", "−1", "−1", "−1", "−1", "1", "1"],
              ],
              states: { "1,6": "found", "2,6": "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "9", result: "10" },
            { kind: "calc", left: "10", op: "−", right: "2", result: "8", verdict: "match", verdictText: "8 > 5 → cash = 8" },
          ],
        },
        {
          title: "Return cash[5] = 8",
          body:
            "Each cell is computed once from the cell to its left, so the table costs O(n) time and O(n) space. Next we throw the arrays away: column `i` only needs column `i − 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "8", sub: "cash[5]" },
          ],
        },
      ],
    },
    {
      id: "rolling",
      name: "Rolling cash / hold",
      tagline: "The same DP squeezed into two variables - only yesterday's column is ever needed.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "cash, hold = 0, -prices[0]",
        "for i in range(1, n):",
        "    cash = max(cash, hold + prices[i] - fee)",
        "    hold = max(hold, cash - prices[i])",
        "return cash",
      ],
      code: `def max_profit(prices, fee):
    cash, hold = 0, -prices[0]
    for i in range(1, len(prices)):
        cash = max(cash, hold + prices[i] - fee)
        hold = max(hold, cash - prices[i])
    return cash`,
      steps: [
        {
          title: "Two numbers instead of two arrays",
          body:
            "`cash` is the best profit with no share in hand, `hold` the best with one. Day 0: `cash = 0`, `hold = −prices[0] = −1`.\n\nEach day updates one from the other - the whole table from the previous approach collapses to these two values.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 3, 2, 8, 4, 9],
              states: { 0: "active" },
              pointers: [{ name: "day", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cash", value: "0" },
                { name: "hold", value: "−1" },
                { name: "fee", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Day 1: sell option = −1 + 3 − 2 = 0",
          body:
            "Compute the sell candidate first: `hold + price = −1 + 3 = 2`, then subtract the fee: `2 − 2 = 0`.\n\n`cash = max(0, 0) = 0` - selling now adds nothing.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 3, 2, 8, 4, 9],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "day", index: 1 }],
            },
            { kind: "calc", label: "hold + price", left: "−1", op: "+", right: "3", result: "2" },
            { kind: "calc", label: "− fee", left: "2", op: "−", right: "2", result: "0", verdict: "match", verdictText: "max(0, 0) → cash = 0" },
          ],
        },
        {
          title: "Day 1: buy option = 0 − 3",
          body:
            "`cash − price = 0 − 3 = −3`, and `max(−1, −3) = −1`: holding the share bought at 1 is still better than buying at 3.\n\n`hold` stays −1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 3, 2, 8, 4, 9],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "day", index: 1 }],
            },
            { kind: "calc", label: "cash − price", left: "0", op: "−", right: "3", result: "−3", verdict: "too-small", verdictText: "max(−1, −3) → hold = −1" },
          ],
        },
        {
          title: "Day 3: sell option = −1 + 8 − 2 = 5",
          body:
            "Day 2 changes nothing (`−1 + 2 − 2 = −1` and `0 − 2 = −2`), but day 3 does: `−1 + 8 = 7`, `7 − 2 = 5`.\n\n`cash = max(0, 5) = 5` - the first profit is locked in.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 3, 2, 8, 4, 9],
              states: { 2: "muted", 3: "active" },
              pointers: [{ name: "day", index: 3 }],
            },
            { kind: "calc", left: "−1", op: "+", right: "8", result: "7" },
            { kind: "calc", left: "7", op: "−", right: "2", result: "5", verdict: "match", verdictText: "max(0, 5) → cash = 5" },
            { kind: "vars", items: [{ name: "cash", value: "5", state: "found" }, { name: "hold", value: "−1" }] },
          ],
        },
        {
          title: "Day 4: buy option = 5 − 4 = 1",
          body:
            "The sell candidate is weak (`−1 + 4 − 2 = 1`), so `cash` stays 5.\n\nBut `cash − price = 5 − 4 = 1` beats `hold = −1`: we can keep the 5 and buy a share at 4. `hold = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 3, 2, 8, 4, 9],
              states: { 4: "active" },
              pointers: [{ name: "day", index: 4 }],
            },
            { kind: "calc", left: "5", op: "−", right: "4", result: "1", verdict: "match", verdictText: "max(−1, 1) → hold = 1" },
            { kind: "vars", items: [{ name: "cash", value: "5" }, { name: "hold", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Day 5: sell option = 1 + 9 − 2 = 8",
          body:
            "`1 + 9 = 10`, `10 − 2 = 8`, and `cash = max(5, 8) = 8`.\n\nThe last day's buy option (`8 − 9 = −1`) cannot beat `hold = 1`, but it no longer matters.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 3, 2, 8, 4, 9],
              states: { 5: "active" },
              pointers: [{ name: "day", index: 5 }],
            },
            { kind: "calc", left: "1", op: "+", right: "9", result: "10" },
            { kind: "calc", left: "10", op: "−", right: "2", result: "8", verdict: "match", verdictText: "max(5, 8) → cash = 8" },
          ],
        },
        {
          title: "Return cash = 8",
          body:
            "One pass, two variables: O(n) time and O(1) space. At the end holding a share is never better than cash, so `cash` is the answer.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "answer", label: "return", value: "8", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
