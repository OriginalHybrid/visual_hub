import type { Lesson } from "../../lib/types";

const PRICES = [7, 1, 5, 3, 6, 4];

export const bestTimeToBuyAndSellStock: Lesson = {
  question: 121,
  statement:
    "You are given an array `prices` where `prices[i]` is the price of a stock on day `i`. Pick one day to buy and a later day to sell to maximize your profit, and return that maximum profit - or 0 if no profit is possible.",
  example: {
    input: "prices = [7, 1, 5, 3, 6, 4]",
    output: "5",
    explanation: "Buy on day 2 (price 1) and sell on day 5 (price 6): 6 − 1 = 5.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every buy day with every later sell day and keep the best difference.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i from 0 to n-1:                 # buy day",
        "    for j from i+1 to n-1:           # sell day",
        "        best = max(best, prices[j] - prices[i])",
        "return best",
      ],
      code: `def max_profit(prices):
    best = 0
    for i in range(len(prices)):
        for j in range(i + 1, len(prices)):
            best = max(best, prices[j] - prices[i])
    return best`,
      steps: [
        {
          title: "Pin the buy day: i = 0",
          body:
            "The literal solution: choose a buy day `i`, then try every sell day `j` after it. With `n = 6` that is 5 + 4 + 3 + 2 + 1 = 15 pairs.\n\nStart with `i = 0`, buying at 7.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "prices", values: PRICES, pointers: [{ name: "i", index: 0 }], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "best", value: "0" }, { name: "buy", value: "prices[0] = 7" }] },
          ],
        },
        {
          title: "Best sale for i = 0: 6 − 7 = −1",
          body:
            "Scanning every later day against 7 gives −6, −2, −4, −1, −3. The largest is day 4: `6 − 7 = −1`.\n\nThe best pair is still a loss, so `best` stays 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: PRICES,
              states: { 0: "active", 4: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 4, tone: "mint" }],
              connectors: [{ from: 0, to: 4, label: "6 − 7", tone: "amber" }],
            },
            { kind: "calc", left: "6", op: "−", right: "7", result: "−1", verdict: "too-small", verdictText: "−1 < best 0" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Next buy day: i = 1",
          body:
            "Move the buy pointer right: `i = 1`, buying at 1 - the cheapest day so far. Every later day is now a candidate seller.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "prices", values: PRICES, states: { 0: "out", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "vars", items: [{ name: "best", value: "0" }, { name: "buy", value: "prices[1] = 1" }] },
          ],
        },
        {
          title: "Sell at day 2: 5 − 1 = 4",
          body:
            "The first profitable pair: buy at 1, sell at 5. Compute the profit before touching `best`: `5 − 1 = 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: PRICES,
              states: { 0: "out", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 1, to: 2, label: "5 − 1", tone: "amber" }],
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "4 beats 0 → best = 4",
          body: "`max(0, 4) = 4`: any later pair now has to beat 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: PRICES,
              states: { 0: "out", 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Sell at day 4: 6 − 1 = 5",
          body:
            "Still buying at 1, the next sale price is 6: `6 − 1 = 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: PRICES,
              states: { 0: "out", 1: "active", 4: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 4, tone: "mint" }],
              connectors: [{ from: 1, to: 4, label: "6 − 1", tone: "amber" }],
            },
            { kind: "calc", left: "6", op: "−", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "5 beats 4 → best = 5",
          body: "`max(4, 5) = 5`. The best pair is now buy at 1, sell at 6.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: PRICES,
              states: { 0: "out", 1: "found", 4: "found" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 4, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Day 5 sells at 4: 4 − 1 = 3 < 5",
          body:
            "`4 − 1 = 3`, smaller than 5 - nothing changes. The remaining buy days (prices 5, 3, 6) have even fewer sellers and none beat 5: the best they can do is 6 − 5 = 1, 6 − 3 = 3 and 4 − 6 = −2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: PRICES,
              states: { 0: "out", 1: "active", 5: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 5, tone: "mint" }],
              connectors: [{ from: 1, to: 5, label: "4 − 1", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3", verdict: "too-small", verdictText: "3 < best 5" },
            { kind: "vars", items: [{ name: "best", value: "5" }] },
          ],
        },
        {
          title: "All 15 pairs checked → 5",
          body:
            "The double loop is exhaustive and correct, but it does about n²/2 subtractions - for n = 100,000 that is 5 billion.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "buy at 1 · sell at 6" }],
        },
      ],
    },
    {
      id: "min-price-so-far",
      name: "Min price so far",
      tagline: "One pass: remember the cheapest day seen so far, and today's best sale is price − that minimum.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "min_price = infinity",
        "best = 0",
        "for price in prices:",
        "    min_price = min(min_price, price)",
        "    profit = price - min_price",
        "    best = max(best, profit)",
        "return best",
      ],
      code: `def max_profit(prices):
    min_price, best = float("inf"), 0
    for price in prices:
        min_price = min(min_price, price)
        profit = price - min_price
        best = max(best, profit)
    return best`,
      steps: [
        {
          title: "Initialize: min_price = ∞, best = 0",
          body:
            "Instead of pairing every day with every other, sweep once and remember `min_price` - the cheapest buy seen so far. On any day the best sale is `price − min_price`.\n\nBoth variables start neutral; the loop feeds them one price at a time.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "prices", values: PRICES, pointers: [{ name: "day", index: 0 }], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "min_price", value: "∞" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "Day 0: min(∞, 7) = 7",
          body:
            "First price: the floor becomes 7. Profit today would be `7 − 7 = 0` - nothing to record yet.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "array", label: "prices", values: PRICES, pointers: [{ name: "day", index: 0 }], states: { 0: "active" } },
            { kind: "calc", left: "∞", op: "vs", right: "7", result: "7", verdictText: "first price → new floor" },
            { kind: "vars", items: [{ name: "min_price", value: "7", state: "new" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "Day 1: new floor, min(7, 1) = 1",
          body:
            "Price 1 is lower than 7, so `min_price` drops to 1. A cheaper buy makes every future profit larger.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "array", label: "prices", values: PRICES, pointers: [{ name: "day", index: 1 }], states: { 0: "visited", 1: "active" } },
            { kind: "calc", left: "7", op: "vs", right: "1", result: "1", verdictText: "1 < 7 → new floor" },
            { kind: "vars", items: [{ name: "min_price", value: "1", state: "new" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "Day 2: profit = 5 − 1 = 4",
          body:
            "Sell today at 5: `5 − 1 = 4`. This is the first candidate profit - computed before `best` is touched.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "array", label: "prices", values: PRICES, pointers: [{ name: "day", index: 2 }], states: { 0: "visited", 1: "visited", 2: "active" } },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "min_price", value: "1" }, { name: "profit", value: "4", state: "new" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "4 > 0 → best = 4",
          body: "`max(0, 4) = 4`, so `best` becomes 4.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "array", label: "prices", values: PRICES, pointers: [{ name: "day", index: 2 }], states: { 2: "found" } },
            { kind: "vars", items: [{ name: "profit", value: "4" }, { name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Day 3: profit = 3 − 1 = 2",
          body: "`3 − 1 = 2` - smaller than 4, so `best` is unchanged.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "array", label: "prices", values: PRICES, pointers: [{ name: "day", index: 3 }], states: { 3: "active" } },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdict: "too-small", verdictText: "2 < best 4" },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Day 4: profit = 6 − 1 = 5",
          body: "`6 − 1 = 5` - a new maximum candidate.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "array", label: "prices", values: PRICES, pointers: [{ name: "day", index: 4 }], states: { 4: "active" } },
            { kind: "calc", left: "6", op: "−", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "5 > 4 → best = 5",
          body: "`max(4, 5) = 5`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "array", label: "prices", values: PRICES, pointers: [{ name: "day", index: 4 }], states: { 4: "found" } },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Day 5: profit = 4 − 1 = 3 < 5",
          body: "The last day gives `4 − 1 = 3`. Nothing beats 5.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "array", label: "prices", values: PRICES, pointers: [{ name: "day", index: 5 }], states: { 5: "active" } },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3", verdict: "too-small", verdictText: "3 < best 5" },
            { kind: "vars", items: [{ name: "best", value: "5" }] },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "One pass, two variables - every price is compared against the cheapest day before it. O(n) time, O(1) space.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "buy at 1 · sell at 6 · O(n) time · O(1) space" }],
        },
      ],
    },
    {
      id: "kadane",
      name: "Kadane on daily changes",
      tagline: "Profit is a run of day-to-day gains: find the maximum-sum subarray of price changes.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = cur = 0",
        "for i from 1 to n-1:",
        "    change = prices[i] - prices[i-1]",
        "    cur = max(0, cur + change)",
        "    best = max(best, cur)",
        "return best",
      ],
      code: `def max_profit(prices):
    best = cur = 0
    for i in range(1, len(prices)):
        change = prices[i] - prices[i - 1]
        cur = max(0, cur + change)
        best = max(best, cur)
    return best`,
      steps: [
        {
          title: "Profit is a run of gains",
          body:
            "Buying at day `a` and selling at day `b` earns exactly the sum of daily changes from `a+1` to `b`. So the best trade is the **maximum-sum subarray** of the changes array.\n\n`cur` is the sum of the current run; `best` is the largest run seen. A negative run is never worth keeping - resetting to 0 is like starting a fresh trade.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "prices", values: PRICES, pointers: [{ name: "i", index: 1 }], states: { 0: "visited", 1: "active" } },
            { kind: "array", label: "changes", values: ["·", "", "", "", "", ""], states: { 0: "muted" }, caption: "changes[i] = prices[i] − prices[i−1], filled in as we go" },
            { kind: "vars", items: [{ name: "cur", value: "0" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "Day 1: 1 − 7 = −6",
          body: "First compute the change: `1 − 7 = −6`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "prices", values: PRICES, states: { 0: "visited", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "changes", values: ["·", "−6", "", "", "", ""], states: { 0: "muted", 1: "active" } },
            { kind: "calc", left: "1", op: "−", right: "7", result: "−6" },
          ],
        },
        {
          title: "Losing streak → clamp: cur = 0",
          body:
            "`cur + change = 0 − 6 = −6`. A negative running sum can only hurt a future trade, so `max(0, −6)` clamps it to 0.\n\n`best` stays 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "(−6)", result: "−6", verdict: "too-small", verdictText: "negative → clamp to 0" },
            { kind: "vars", items: [{ name: "cur", value: "0" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "Day 2: 5 − 1 = +4",
          body: "A real gain this time: `5 − 1 = 4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "prices", values: PRICES, states: { 1: "visited", 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "array", label: "changes", values: ["·", "−6", "+4", "", "", ""], states: { 1: "visited", 2: "active" } },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
          ],
        },
        {
          title: "cur = 0 + 4 = 4",
          body: "The run grows by 4: `cur = max(0, 0 + 4) = 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "4", result: "4" },
            { kind: "vars", items: [{ name: "cur", value: "4", state: "new" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "best = max(0, 4) = 4",
          body: "The run is the best so far, so `best` records it: 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "0", op: "vs", right: "4", result: "4", verdictText: "new maximum run" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Day 3: 3 − 5 = −2 → cur = 2",
          body:
            "The change is `3 − 5 = −2`, so the run becomes `4 − 2 = 2`. Still positive - keep it. `2 < 4`, so `best` stays 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "prices", values: PRICES, states: { 2: "visited", 3: "active" }, pointers: [{ name: "i", index: 3 }] },
            { kind: "array", label: "changes", values: ["·", "−6", "+4", "−2", "", ""], states: { 2: "visited", 3: "active" } },
            { kind: "calc", left: "4", op: "+", right: "(−2)", result: "2" },
            { kind: "vars", items: [{ name: "cur", value: "2" }, { name: "best", value: "4" }] },
          ],
        },
        {
          title: "Day 4: 6 − 3 = +3",
          body: "Another gain: `6 − 3 = +3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "prices", values: PRICES, states: { 3: "visited", 4: "active" }, pointers: [{ name: "i", index: 4 }] },
            { kind: "array", label: "changes", values: ["·", "−6", "+4", "−2", "+3", ""], states: { 3: "visited", 4: "active" } },
            { kind: "calc", left: "6", op: "−", right: "3", result: "3" },
          ],
        },
        {
          title: "cur = 2 + 3 = 5",
          body: "The run extends: `2 + 3 = 5`. This is the streak that started at price 1 and now reaches 6.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
            { kind: "vars", items: [{ name: "cur", value: "5", state: "new" }, { name: "best", value: "4" }] },
          ],
        },
        {
          title: "best = max(4, 5) = 5",
          body: "A new record run - `best` becomes 5, which is exactly `6 − 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "4", op: "vs", right: "5", result: "5", verdictText: "new maximum run" },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Day 5: 4 − 6 = −2 → cur = 3",
          body: "`cur = 5 − 2 = 3`, and `3 < 5` - `best` stays 5.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "prices", values: PRICES, states: { 4: "visited", 5: "active" }, pointers: [{ name: "i", index: 5 }] },
            { kind: "array", label: "changes", values: ["·", "−6", "+4", "−2", "+3", "−2"], states: { 4: "visited", 5: "active" } },
            { kind: "calc", left: "5", op: "+", right: "(−2)", result: "3" },
            { kind: "vars", items: [{ name: "cur", value: "3" }, { name: "best", value: "5" }] },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "The maximum-sum subarray is `+4, −2, +3` = 5 - the run of changes between buying at 1 and selling at 6. Same answer as the greedy floor approach, seen through a different lens.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "max subarray of changes · O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
