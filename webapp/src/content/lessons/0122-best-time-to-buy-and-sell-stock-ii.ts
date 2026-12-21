import type { Lesson } from "../../lib/types";

export const bestTimeToBuyAndSellStockII: Lesson = {
  question: 122,
  statement:
    "You are given an integer array `prices` where `prices[i]` is the price of a stock on day `i`. You may buy and/or sell on any day, but you can hold at most one share at a time (buying and selling on the same day is allowed). Return the maximum profit you can achieve.",
  example: {
    input: "prices = [7,1,5,3,6,4]",
    output: "7",
    explanation: "Buy at 1 and sell at 5 (+4), then buy at 3 and sell at 6 (+3). Total = 7.",
  },
  tags: ["Array", "Dynamic Programming", "Greedy"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force recursion",
      tagline: "At every day, try skipping, buying or selling - and keep the best final cash.",
      time: "O(2ⁿ)",
      space: "O(n) stack",
      pseudocode: [
        "def dfs(i, holding, cash):",
        "    if i == n: return cash",
        "    best = dfs(i + 1, holding, cash)          # skip today",
        "    if holding:",
        "        best = max(best, dfs(i + 1, False, cash + prices[i]))   # sell",
        "    else:",
        "        best = max(best, dfs(i + 1, True, cash - prices[i]))    # buy",
        "    return best",
        "return dfs(0, False, 0)",
      ],
      code: `def max_profit(prices):
    n = len(prices)
    def dfs(i, holding, cash):
        if i == n:
            return cash
        best = dfs(i + 1, holding, cash)
        if holding:
            best = max(best, dfs(i + 1, False, cash + prices[i]))
        else:
            best = max(best, dfs(i + 1, True, cash - prices[i]))
        return best
    return dfs(0, False, 0)`,
      steps: [
        {
          title: "Two choices every day",
          body:
            "At each day we either do nothing, or act: buy if we hold no share, sell if we do. The recursion returns the best final cash over **all** such paths.\n\nWith 6 days there are at most 2⁶ = 64 paths - tiny here, hopeless when n = 30,000.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "holding", value: "no" },
                { name: "cash", value: "0" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, False, 0)", args: "i = 0 · holding = no · cash = 0", state: "active" }],
            },
          ],
        },
        {
          title: "Day 0 · 7: skip or buy",
          body:
            "At i = 0 we hold nothing, so the branches are skip and buy. Buying spends the price: 0 − 7 = −7. Skipping keeps cash = 0 and moves to day 1 - and 0 beats −7, so we follow the skip branch.\n\nEvery other branch is still evaluated by the recursion; we only trace the one that wins.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              caption: "after skipping day 0",
            },
            {
              kind: "calc",
              label: "buy branch",
              left: "0",
              op: "−",
              right: "7",
              result: "−7",
              verdict: "too-small",
              verdictText: "skip keeps 0 · buy loses 7",
            },
            {
              kind: "vars",
              items: [
                { name: "holding", value: "no" },
                { name: "cash", value: "0" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, False, 0)", args: "skipped day 0", state: "active" },
                { name: "dfs(0, False, 0)", args: "waiting on both branches", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Day 1 · buy at 1",
          body:
            "Now price 1. Buying costs 1: `cash − price = 0 − 1 = −1`, and `holding` becomes True, which unlocks the sell branch for later days.\n\nThe skip branch would keep 0 - the max at the end decides - but this buy is the start of the winning path.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 0: "out", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "0", op: "−", right: "1", result: "−1" },
            {
              kind: "vars",
              items: [
                { name: "cash", value: "−1", state: "active" },
                { name: "holding", value: "yes", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, True, −1)", args: "bought at 1", state: "active" },
                { name: "dfs(1, False, 0)", args: "waiting", state: "waiting" },
                { name: "dfs(0, False, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Day 2 · sell at 5",
          body:
            "Holding, so the action branch is sell: `cash + price = −1 + 5 = 4`. The 1 → 5 swing turns into +4.\n\nSkipping would keep −1, so the sell wins and we are empty-handed again.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 0: "out", 1: "found", 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              left: "−1",
              op: "+",
              right: "5",
              result: "4",
              verdict: "match",
              verdictText: "first trade closes at +4",
            },
            {
              kind: "vars",
              items: [
                { name: "cash", value: "4", state: "found" },
                { name: "holding", value: "no" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, False, 4)", args: "sold at 5", state: "active" },
                { name: "dfs(2, True, −1)", args: "returning 4", state: "returning" },
                { name: "dfs(1, False, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Day 3 · buy at 3",
          body:
            "Buy again: `4 − 3 = 1`, and `holding` flips back to True. The second share costs 3.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 0: "out", 1: "found", 2: "found", 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "cash", value: "1", state: "active" },
                { name: "holding", value: "yes", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4, True, 1)", args: "bought at 3", state: "active" },
                { name: "dfs(3, False, 4)", args: "waiting", state: "waiting" },
                { name: "dfs(2, True, −1)", args: "done · 4", state: "done" },
              ],
            },
          ],
        },
        {
          title: "Day 4 · sell at 6",
          body:
            "Sell: `1 + 6 = 7`. The second trade adds 3, and cash reaches 7 - the best any path can end with.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "active", 5: "compare" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "6",
              result: "7",
              verdict: "match",
              verdictText: "total 7",
            },
            {
              kind: "vars",
              items: [
                { name: "cash", value: "7", state: "found" },
                { name: "holding", value: "no" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5, False, 7)", args: "sold at 6", state: "active" },
                { name: "dfs(4, True, 1)", args: "returning 7", state: "returning" },
                { name: "dfs(3, False, 4)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Day 5 · 4: no gain left",
          body:
            "Last day. Buying costs `7 − 4 = 3`; selling it back the same day returns `3 + 4 = 7` - exactly what we already have. So skip keeps 7.\n\nAll 64 paths have been compared by the max calls, and none exceeds 7.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "found", 5: "compare" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "calc",
              label: "buy branch",
              left: "7",
              op: "−",
              right: "4",
              result: "3",
              verdictText: "buying locks 3, not 7",
            },
            { kind: "vars", items: [{ name: "cash", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Base case returns 7",
          body:
            "At i = n the recursion stops and returns cash = 7. Exponential work for an answer a greedy can find in one pass - the next approaches show how.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(6, False, 7)", args: "i = 6 = n → return 7", state: "returning" }],
            },
            { kind: "answer", label: "return", value: "7", sub: "best of all paths · exponential time" },
          ],
        },
      ],
    },
    {
      id: "peak-valley",
      name: "Peak–valley greedy",
      tagline: "Every uphill stretch is one trade: buy at the valley, sell at the peak.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "profit, i, n = 0, 0, len(prices)",
        "while i < n - 1:",
        "    while i < n - 1 and prices[i] >= prices[i + 1]:",
        "        i += 1               # slide down into a valley",
        "    valley = prices[i]",
        "    while i < n - 1 and prices[i] <= prices[i + 1]:",
        "        i += 1               # climb up to the peak",
        "    peak = prices[i]",
        "    profit += peak - valley",
        "return profit",
      ],
      code: `def max_profit(prices):
    profit, i, n = 0, 0, len(prices)
    while i < n - 1:
        while i < n - 1 and prices[i] >= prices[i + 1]:
            i += 1
        valley = prices[i]
        while i < n - 1 and prices[i] <= prices[i + 1]:
            i += 1
        peak = prices[i]
        profit += peak - valley
    return profit`,
      steps: [
        {
          title: "Buy low, sell high - literally",
          body:
            "The price curve is a series of hills. A trade is only worth making across an uphill stretch: slide down to a local minimum (valley), climb to a local maximum (peak), and book `peak − valley`.\n\n`i` only ever moves forward, so the whole scan is one pass.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "profit", value: "0" },
                { name: "i", value: "0" },
              ],
            },
          ],
        },
        {
          title: "7 ≥ 1 → slide down",
          body:
            "Compare day 0 with day 1: `7 ≥ 1`, the price is falling, so day 0 cannot be a valley. `i` moves to 1.\n\nNot a single purchase happens on the way down - we are just looking for the bottom.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "7",
              op: "≥",
              right: "1",
              result: "True",
              verdictText: "falling · slide i to 1",
            },
          ],
        },
        {
          title: "1 < 5 → valley at day 1",
          body:
            "The next comparison flips: `1 ≥ 5` is False, so the price rises from here. Day 1 is the valley: `valley = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 0: "out", 1: "found", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: "≥", right: "5", result: "False", verdictText: "rising · 1 is the valley" },
            { kind: "vars", items: [{ name: "valley", value: "1", state: "found" }] },
          ],
        },
        {
          title: "1 ≤ 5 → climb",
          body:
            "Now the second loop takes over: while the price keeps rising, follow it upward. `1 ≤ 5` is True, so `i` moves to day 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 0: "out", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: "≤", right: "5", result: "True", verdictText: "rising · climb to 2" },
          ],
        },
        {
          title: "5 > 3 → peak, take 5 − 1",
          body:
            "At day 2: `5 ≤ 3` is False - the climb is over, day 2 is the peak. Book the trade: `profit += 5 − 1 = 4`.\n\nOne complete buy-low-sell-high round trip.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 0: "out", 1: "found", 2: "found", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "5", op: "≤", right: "3", result: "False", verdictText: "climb over · 5 is the peak" },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4", verdict: "match", verdictText: "trade 1: +4" },
            {
              kind: "vars",
              items: [
                { name: "peak", value: "5" },
                { name: "profit", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "5 ≥ 3 → slide again",
          body:
            "Back to the outer loop at i = 2. The price falls to day 3: `5 ≥ 3`, so slide - day 2 was a peak, not a valley.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 1: "found", 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "5", op: "≥", right: "3", result: "True", verdictText: "falling · slide i to 3" },
          ],
        },
        {
          title: "3 < 6 → valley at day 3",
          body: "`3 ≥ 6` is False → the next move is up, so day 3 is the valley: `valley = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 1: "found", 2: "out", 3: "found", 4: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "3", op: "≥", right: "6", result: "False", verdictText: "rising · 3 is the valley" },
            { kind: "vars", items: [{ name: "valley", value: "3", state: "found" }] },
          ],
        },
        {
          title: "3 ≤ 6 → climb to 6",
          body: "The price rises again: `3 ≤ 6` is True, so `i` advances to day 4.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 1: "found", 2: "out", 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "3", op: "≤", right: "6", result: "True", verdictText: "rising · climb to 4" },
          ],
        },
        {
          title: "6 > 4 → peak, profit 4 + 3",
          body:
            "`6 ≤ 4` is False → day 4 is the peak. `profit += 6 − 3 = 3`, so profit becomes `4 + 3 = 7`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 1: "found", 2: "out", 3: "found", 4: "found", 5: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "6", op: "≤", right: "4", result: "False", verdictText: "climb over · 6 is the peak" },
            { kind: "calc", left: "6", op: "−", right: "3", result: "3", verdict: "match", verdictText: "profit 4 → 7" },
            { kind: "vars", items: [{ name: "profit", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Last stretch adds 0 → return 7",
          body:
            "From day 4: `6 ≥ 4` slides to day 5. `valley = 4`, and there is no day left to climb, so peak = 4 and the trade is `4 − 4 = 0`. The loop ends and returns 7.\n\nEvery day was visited once - O(n) time, O(1) space.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 1: "found", 2: "out", 3: "found", 4: "out", 5: "found" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "4", op: "−", right: "4", result: "0", verdictText: "no day left to climb" },
            { kind: "vars", items: [{ name: "profit", value: "7", state: "found" }] },
            { kind: "answer", label: "return", value: "7", sub: "two trades: +4 and +3" },
          ],
        },
      ],
    },
    {
      id: "positive-deltas",
      name: "Sum the positive deltas",
      tagline: "Any rise can be captured one day at a time: buy yesterday, sell today, repeat.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "profit = 0",
        "for i in range(len(prices) - 1):",
        "    delta = prices[i + 1] - prices[i]",
        "    profit += max(0, delta)",
        "return profit",
      ],
      code: `def max_profit(prices):
    profit = 0
    for i in range(len(prices) - 1):
        profit += max(0, prices[i + 1] - prices[i])
    return profit`,
      steps: [
        {
          title: "Chop every trade into days",
          body:
            "Any rise can be split into single-day hops, and the hops telescope: `(p₂ − p₁) + (p₁ − p₀) = p₂ − p₀`. So instead of hunting valleys and peaks, take every positive day-to-day change - buy at yesterday's price, sell at today's.\n\nNegative days are skipped by `max(0, delta)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "profit", value: "0" }] },
          ],
        },
        {
          title: "1 − 7 = −6 → add 0",
          body:
            "Day 0 → 1: the price drops by 6. `max(0, −6) = 0`, so profit stays 0.\n\nThis is a loss-making trade - we simply do not take it.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "−6", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "7",
              result: "−6",
              verdict: "too-small",
              verdictText: "negative · add 0",
            },
            { kind: "vars", items: [{ name: "profit", value: "0" }] },
          ],
        },
        {
          title: "5 − 1 = 4 → profit 4",
          body:
            "Day 1 → 2: the price rises from 1 to 5. `max(0, 4) = 4`, so profit becomes 4 - the same +4 trade the peak-valley approach booked.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 1, to: 2, label: "+4", tone: "mint" }],
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4", verdict: "match", verdictText: "add 4" },
            { kind: "vars", items: [{ name: "profit", value: "4", state: "found" }] },
          ],
        },
        {
          title: "3 − 5 = −2 → add 0",
          body: "A drop from 5 to 3. Nothing to gain, add 0; profit stays 4.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 2, to: 3, label: "−2", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "5",
              result: "−2",
              verdict: "too-small",
              verdictText: "negative · add 0",
            },
            { kind: "vars", items: [{ name: "profit", value: "4" }] },
          ],
        },
        {
          title: "6 − 3 = 3 → profit 7",
          body: "Day 3 → 4: a rise of 3. `max(0, 3) = 3`, so profit becomes `4 + 3 = 7`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [{ from: 3, to: 4, label: "+3", tone: "mint" }],
            },
            { kind: "calc", left: "6", op: "−", right: "3", result: "3", verdict: "match", verdictText: "add 3" },
            { kind: "vars", items: [{ name: "profit", value: "7", state: "found" }] },
          ],
        },
        {
          title: "4 − 6 = −2 → add 0",
          body: "Last pair: a drop of 2, add 0. Profit stays 7.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 4: "active", 5: "compare" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 4, to: 5, label: "−2", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "4",
              op: "−",
              right: "6",
              result: "−2",
              verdict: "too-small",
              verdictText: "negative · add 0",
            },
            { kind: "vars", items: [{ name: "profit", value: "7" }] },
          ],
        },
        {
          title: "Return 7",
          body:
            "Sum of all positive deltas: `4 + 3 = 7`, exactly the two winning trades `(5 − 1) + (6 − 3)`.\n\nOne pass, two variables - optimal.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [7, 1, 5, 3, 6, 4],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
              connectors: [
                { from: 1, to: 2, label: "+4", tone: "mint" },
                { from: 3, to: 4, label: "+3", tone: "mint" },
              ],
            },
            { kind: "answer", label: "return", value: "7", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
