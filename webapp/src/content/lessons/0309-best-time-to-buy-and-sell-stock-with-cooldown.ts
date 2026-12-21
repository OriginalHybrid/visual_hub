import type { Lesson } from "../../lib/types";

export const bestTimeWithCooldown: Lesson = {
  question: 309,
  statement:
    "You are given an array `prices` where `prices[i]` is the price of a stock on day `i`. You may complete as many transactions as you like (buy one share, sell it later), but after a sale you must wait one full day - a cooldown - before buying again, and you can never hold two shares at once. Return the maximum profit you can achieve.",
  example: {
    input: "prices = [1,2,3,0,2]",
    output: "3",
    explanation:
      "Buy on day 0 at 1, sell on day 1 at 2 (+1), cool down on day 2, buy on day 3 at 0, sell on day 4 at 2 (+2). Total = 3.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute force recursion",
      tagline: "Try every choice - wait, buy, sell - from every day, carrying the trader's state.",
      time: "O(3ⁿ) - exponential",
      space: "O(n) recursion depth",
      pseudocode: [
        "dfs(i, state):                      # 0 free, 1 holding, 2 cooldown",
        "    if i == n: return 0",
        "    if state == holding:",
        "        return max(dfs(i+1, holding), prices[i] + dfs(i+1, cooldown))",
        "    if state == cooldown:",
        "        return dfs(i+1, free)",
        "    return max(dfs(i+1, free), -prices[i] + dfs(i+1, holding))",
        "return dfs(0, free)",
      ],
      code: `def max_profit(prices):
    n = len(prices)
    def dfs(i, state):   # 0 free, 1 holding, 2 cooldown
        if i == n:
            return 0
        if state == 1:   # holding
            return max(dfs(i + 1, 1), prices[i] + dfs(i + 1, 2))
        if state == 2:   # cooldown
            return dfs(i + 1, 0)
        return max(dfs(i + 1, 0), -prices[i] + dfs(i + 1, 1))
    return dfs(0, 0)`,
      steps: [
        {
          title: "Three states describe a trader",
          body:
            "At any moment you are in one of three states: **free** (no share, may buy), **holding** (own a share, may sell) or **cooldown** (just sold, must rest one day). `dfs(i, state)` returns the best profit possible from day `i` onward.\n\nEvery state tries all its legal moves, so every possible trading plan is explored.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "state", value: "free" },
                { name: "days left", value: "5" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, free)", args: "no share, may buy", state: "active" }],
            },
          ],
        },
        {
          title: "Day 0 · wait or buy?",
          body:
            "Day 0 costs 1. **Waiting** hands the remaining days to `dfs(1, free)`, which returns 2. **Buying** spends 1 and enters the holding state: `−1 + dfs(1, holding) = −1 + 4 = 3`.\n\nBoth candidates are now known: `max(2, 3) = 3`, so the winning plan buys here.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "buy branch",
              left: "−1",
              op: "+",
              right: "4",
              result: "3",
              verdict: "match",
              verdictText: "3 > wait 2 → buy",
            },
            {
              kind: "vars",
              items: [
                { name: "wait", value: "dfs(1, free) = 2" },
                { name: "buy", value: "3", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, holding)", args: "returns 4", state: "active" },
                { name: "dfs(0, free)", args: "trying buy", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Day 1 · keep or sell?",
          body:
            "Now holding a share bought at 1. **Keeping** it leaves everything to `dfs(2, holding) = 3`. **Selling** at 2 banks the price and then rests: `2 + dfs(2, cooldown) = 2 + 2 = 4`.\n\n`max(3, 4) = 4`: sell, which puts day 2 into cooldown.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "sell branch",
              left: "2",
              op: "+",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "4 > keep 3 → sell",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, cooldown)", args: "returns 2", state: "active" },
                { name: "dfs(1, holding)", args: "trying sell", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Day 2 · cooldown forces rest",
          body:
            "We sold yesterday, so today has exactly one option: do nothing. The recursion simply becomes `dfs(3, free)`, which returns 2 - the best profit from day 3 onward.\n\nNo branching happens here; the cooldown day is burned.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 1: "visited", 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "state", value: "cooldown" },
                { name: "next", value: "dfs(3, free) = 2" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, free)", args: "returns 2", state: "active" },
                { name: "dfs(2, cooldown)", args: "must rest", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Day 3 · buy the 0",
          body:
            "Day 3 is free again and the price is 0. **Waiting** gives `dfs(4, free) = 0`. **Buying** costs nothing and enters holding: `−0 + dfs(4, holding) = 0 + 2 = 2`.\n\n`max(0, 2) = 2` → buy. A free share is always worth taking here.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 2: "visited", 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              label: "buy branch",
              left: "−0",
              op: "+",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "2 > wait 0 → buy",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4, holding)", args: "returns 2", state: "active" },
                { name: "dfs(3, free)", args: "trying buy", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Day 4 · sell at 2",
          body:
            "Last day, holding a share bought at 0. **Keeping** it is worth 0 (no days remain). **Selling** gives `2 + dfs(5, cooldown) = 2 + 0 = 2`.\n\nSell - the share bought for 0 turns into 2.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "calc",
              label: "sell branch",
              left: "2",
              op: "+",
              right: "0",
              result: "2",
              verdict: "match",
              verdictText: "2 > keep 0 → sell",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5, cooldown)", args: "i = n → 0", state: "returning" },
                { name: "dfs(4, holding)", args: "trying sell", state: "active" },
              ],
            },
          ],
        },
        {
          title: "The winning plan adds up to 3",
          body:
            "Unwinding the chosen branches: buy at 1 (`−1`), sell at 2 (`+2`), cool down, buy at 0 (`0`), sell at 2 (`+2`). Total `−1 + 2 + 0 + 2 = 3`.\n\nThe same subtree is solved over and over - `(4, holding)` alone is computed **five times** on this five-day input. That waste is exactly what memoization removes.",
          pseudoLine: 8,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "Why this explodes",
            text: "Each day branches into two or three calls, so the call tree grows exponentially. n = 40 days is already hopeless.",
          },
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 0: "found", 1: "found", 2: "muted", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "−1 + 2 + 0 + 2 · exponential time" },
          ],
        },
      ],
    },
    {
      id: "memoized-dfs",
      name: "Memoized DFS",
      tagline: "Same recursion, but cache every (day, state) answer so no subtree is solved twice.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "memo = {}",
        "dfs(i, state):",
        "    if i == n: return 0",
        "    if (i, state) in memo: return memo[(i, state)]",
        "    if state == holding:",
        "        best = max(dfs(i+1, holding), prices[i] + dfs(i+1, cooldown))",
        "    elif state == cooldown:",
        "        best = dfs(i+1, free)",
        "    else:",
        "        best = max(dfs(i+1, free), -prices[i] + dfs(i+1, holding))",
        "    memo[(i, state)] = best",
        "    return best",
        "return dfs(0, free)",
      ],
      code: `def max_profit(prices):
    n = len(prices)
    memo = {}
    def dfs(i, state):   # 0 free, 1 holding, 2 cooldown
        if i == n:
            return 0
        if (i, state) in memo:
            return memo[(i, state)]
        if state == 1:   # holding
            best = max(dfs(i + 1, 1), prices[i] + dfs(i + 1, 2))
        elif state == 2: # cooldown
            best = dfs(i + 1, 0)
        else:            # free
            best = max(dfs(i + 1, 0), -prices[i] + dfs(i + 1, 1))
        memo[(i, state)] = best
        return best
    return dfs(0, 0)`,
      steps: [
        {
          title: "Same recursion plus a cache",
          body:
            "There are only `n × 3` distinct states `(i, state)` - but the brute force recomputes each one many times. Add a dictionary: before solving a state, look it up; after solving, store it.\n\nWatch the memo fill as the recursion unwinds from the last day.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "empty - nothing solved yet" },
          ],
        },
        {
          title: "Day 4 · solve both states",
          body:
            "Last day, price 2. Free: wait is 0, buy is `−2 + 0 = −2`, so `max(0, −2) = 0`. Holding: keep is 0, sell is `2 + 0 = 2`, so `max(0, 2) = 2`. Cooldown has no choice left: `dfs(5, free) = 0`.\n\nAll three results are stored: `(4, free) → 0`, `(4, holding) → 2`, `(4, cooldown) → 0`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "calc",
              label: "free · buy candidate",
              left: "−2",
              op: "+",
              right: "0",
              result: "−2",
              verdict: "too-small",
              verdictText: "max(0, −2) = 0",
            },
            { kind: "calc", label: "holding · sell candidate", left: "2", op: "+", right: "0", result: "2", verdict: "match" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(4, free)", value: "0", state: "new" },
                { key: "(4, holding)", value: "2", state: "new" },
                { key: "(4, cooldown)", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Day 3 free · wait 0 vs buy 0 + 2",
          body:
            "Day 3, price 0, state free. Waiting reuses `memo[(4, free)] = 0`. Buying costs 0 and then reads `memo[(4, holding)] = 2`: candidate `0 + 2 = 2`.\n\n`max(0, 2) = 2`, stored as `(3, free) → 2`. Both lookups were instant.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 4: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              label: "buy candidate",
              left: "−0",
              op: "+",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "max(0, 2) = 2",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(4, free)", value: "0" },
                { key: "(4, holding)", value: "2", state: "found" },
                { key: "(4, cooldown)", value: "0" },
                { key: "(3, free)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Day 3 holding · sell at 0?",
          body:
            "Still day 3 but holding. Keeping the share reuses `memo[(4, holding)] = 2`. Selling at 0 gives `0 + memo[(4, cooldown)] = 0 + 0 = 0`.\n\n`max(2, 0) = 2`, stored as `(3, holding) → 2`. The cooldown state is forced - `(3, cooldown) = dfs(4, free) = 0` - and stored too. Selling at 0 would be a loss, so keeping wins.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 4: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "sell candidate", left: "0", op: "+", right: "0", result: "0", verdict: "too-small", verdictText: "keep 2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(4, free)", value: "0" },
                { key: "(4, holding)", value: "2", state: "found" },
                { key: "(4, cooldown)", value: "0", state: "found" },
                { key: "(3, free)", value: "2" },
                { key: "(3, holding)", value: "2", state: "new" },
                { key: "(3, cooldown)", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Day 2 free · buying at 3 is too dear",
          body:
            "Day 2, price 3, free. Waiting reuses `memo[(3, free)] = 2`. Buying gives `−3 + memo[(3, holding)] = −3 + 2 = −1`.\n\n`max(2, −1) = 2`, stored as `(2, free) → 2`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 3: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "buy candidate", left: "−3", op: "+", right: "2", result: "−1", verdict: "too-small", verdictText: "wait 2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(4, free)", value: "0" },
                { key: "(4, holding)", value: "2" },
                { key: "(3, free)", value: "2", state: "found" },
                { key: "(3, holding)", value: "2", state: "found" },
                { key: "(2, free)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Day 2 holding · sell at 3",
          body:
            "Holding on day 2. Keeping reuses `memo[(3, holding)] = 2`. Selling at 3 gives `3 + memo[(3, cooldown)] = 3 + 0 = 3`.\n\n`max(2, 3) = 3`, stored as `(2, holding) → 3` - the best result so far.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "sell candidate", left: "3", op: "+", right: "0", result: "3", verdict: "match", verdictText: "3 > keep 2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(4, free)", value: "0" },
                { key: "(4, holding)", value: "2" },
                { key: "(3, free)", value: "2" },
                { key: "(3, holding)", value: "2", state: "found" },
                { key: "(2, free)", value: "2" },
                { key: "(2, holding)", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Day 2 cooldown · a pure memo hit",
          body:
            "Cooldown has no choice: it is just `dfs(i + 1, free)`. And `(3, free)` was solved earlier - the cache returns 2 immediately, no recursion at all.\n\nStored as `(2, cooldown) → 2`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(4, free)", value: "0" },
                { key: "(4, holding)", value: "2" },
                { key: "(3, free)", value: "2", state: "found" },
                { key: "(3, holding)", value: "2" },
                { key: "(2, free)", value: "2" },
                { key: "(2, holding)", value: "3" },
                { key: "(2, cooldown)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Day 1 holding · sell for 4",
          body:
            "Day 1, price 2, holding. Keeping reuses `memo[(2, holding)] = 3`. Selling gives `2 + memo[(2, cooldown)] = 2 + 2 = 4`.\n\n`max(3, 4) = 4`, stored as `(1, holding) → 4`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 2: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "sell candidate", left: "2", op: "+", right: "2", result: "4", verdict: "match", verdictText: "4 > keep 3" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, free)", value: "2" },
                { key: "(2, holding)", value: "3", state: "found" },
                { key: "(2, cooldown)", value: "2", state: "found" },
                { key: "(1, holding)", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Day 1 free · wait 2 vs buy 1",
          body:
            "Day 1, price 2, free. Waiting reuses `memo[(2, free)] = 2`. Buying gives `−2 + memo[(2, holding)] = −2 + 3 = 1`.\n\n`max(2, 1) = 2`, stored as `(1, free) → 2`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "buy candidate", left: "−2", op: "+", right: "3", result: "1", verdict: "too-small", verdictText: "wait 2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, free)", value: "2", state: "found" },
                { key: "(2, holding)", value: "3", state: "found" },
                { key: "(1, holding)", value: "4" },
                { key: "(1, free)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Day 0 · buy wins 3 vs 2",
          body:
            "Back at the start: price 1, free. Waiting reuses `memo[(1, free)] = 2`. Buying gives `−1 + memo[(1, holding)] = −1 + 4 = 3`.\n\n`max(2, 3) = 3` - the answer. Each state was solved at most once, so the whole run is O(n).",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "−1", op: "+", right: "4", result: "3", verdict: "match", verdictText: "max(2, 3) = 3" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, free)", value: "2", state: "found" },
                { key: "(1, holding)", value: "4", state: "found" },
                { key: "(0, free)", value: "3", state: "new" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "every state solved once · O(n) time, O(n) space" },
          ],
        },
      ],
    },
    {
      id: "state-machine",
      name: "State machine (hold / sold / rest)",
      tagline: "Three numbers updated per day: best cash holding, just sold, or resting. Constant space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "hold, sold, rest = -prices[0], 0, 0",
        "for price in prices[1:]:",
        "    prev_hold, prev_sold, prev_rest = hold, sold, rest",
        "    hold = max(prev_hold, prev_rest - price)   # keep or buy",
        "    sold = prev_hold + price                  # sell today",
        "    rest = max(prev_rest, prev_sold)          # idle or cooldown",
        "return max(sold, rest)",
      ],
      code: `def max_profit(prices):
    if not prices:
        return 0
    hold, sold, rest = -prices[0], 0, 0
    for price in prices[1:]:
        prev_hold, prev_sold, prev_rest = hold, sold, rest
        hold = max(prev_hold, prev_rest - price)
        sold = prev_hold + price
        rest = max(prev_rest, prev_sold)
    return max(sold, rest)`,
      steps: [
        {
          title: "Three numbers, three states",
          body:
            "Instead of recursing, keep one number per state: `hold` = cash while holding a share (negative - money spent), `sold` = cash right after selling today, `rest` = cash while free (idle or cooling down).\n\nInitialize by buying on day 0: `hold = −1`, `sold = rest = 0`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 0: "active" },
              pointers: [{ name: "day", index: 0 }],
            },
            {
              kind: "vars",
              label: "after day 0",
              items: [
                { name: "hold", value: "−1", state: "active" },
                { name: "sold", value: "0" },
                { name: "rest", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Day 1 · snapshot, then compute",
          body:
            "Price 2. First copy yesterday's three values - today's updates must not overwrite numbers we still need. Then compute each candidate: buy costs `rest − price = 0 − 2 = −2`, so `hold = max(−1, −2) = −1`; selling gives `hold + price = −1 + 2 = 1`; resting keeps `max(0, 0) = 0`.\n\nOnly after all three are computed do we assign them.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "day", index: 1 }],
            },
            { kind: "calc", label: "hold candidate", left: "0", op: "−", right: "2", result: "−2", verdict: "too-small", verdictText: "max(−1, −2) = −1" },
            { kind: "calc", label: "sold candidate", left: "−1", op: "+", right: "2", result: "1", verdict: "match" },
            {
              kind: "vars",
              label: "assigned",
              items: [
                { name: "hold", value: "−1" },
                { name: "sold", value: "1", state: "found" },
                { name: "rest", value: "max(0, 0) = 0" },
              ],
            },
          ],
        },
        {
          title: "Day 2 · sell the share at 3",
          body:
            "Snapshot: `hold = −1`, `sold = 1`, `rest = 0`. Buying at 3 would be `0 − 3 = −3`, so keep `hold = −1`. Selling gives `−1 + 3 = 2`. Resting takes the best of rest and yesterday's sale: `max(0, 1) = 1`.\n\nThe 2 is profit banked by the sale; the 1 in `rest` is the same profit, now ready to fund a purchase.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "day", index: 2 }],
            },
            { kind: "calc", label: "hold candidate", left: "0", op: "−", right: "3", result: "−3", verdict: "too-small", verdictText: "max(−1, −3) = −1" },
            { kind: "calc", label: "sold today", left: "−1", op: "+", right: "3", result: "2", verdict: "match", verdictText: "profit +2" },
            {
              kind: "vars",
              label: "assigned",
              items: [
                { name: "hold", value: "−1" },
                { name: "sold", value: "2", state: "found" },
                { name: "rest", value: "max(0, 1) = 1" },
              ],
            },
          ],
        },
        {
          title: "Day 3 · rest buys a share at 0",
          body:
            "Snapshot: `hold = −1`, `sold = 2`, `rest = 1`. Buying at 0 costs nothing, funded by the 1 already banked: `rest − price = 1 − 0 = 1`, so `hold = max(−1, 1) = 1`. Selling gives `−1 + 0 = −1`; resting keeps `max(1, 2) = 2`.\n\n`hold = 1` looks odd - it means \"1 in the bank **and** holding a share\", because the share was free. `sold = −1` is just what a forced sale today would yield; `rest` keeps the best.",
          pseudoLine: 4,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "sold is not a running best",
            text: "sold means “cash if I sell today”. rest = max(rest, yesterday's sold) is what carries a profit forward.",
          },
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "day", index: 3 }],
            },
            { kind: "calc", label: "hold candidate", left: "1", op: "−", right: "0", result: "1", verdict: "match", verdictText: "max(−1, 1) = 1" },
            { kind: "calc", label: "sold today", left: "−1", op: "+", right: "0", result: "−1" },
            {
              kind: "vars",
              label: "assigned",
              items: [
                { name: "hold", value: "1", state: "found" },
                { name: "sold", value: "−1" },
                { name: "rest", value: "max(1, 2) = 2" },
              ],
            },
          ],
        },
        {
          title: "Day 4 · sell for 3",
          body:
            "Snapshot: `hold = 1`, `sold = −1`, `rest = 2`. Buying at 2 would be `2 − 2 = 0`, so keep `hold = 1`. Selling gives `1 + 2 = 3`. Resting is `max(2, −1) = 2`.\n\nNo days remain, so the best we can end with is the larger of a just-finished sale and resting.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [1, 2, 3, 0, 2],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "day", index: 4 }],
            },
            { kind: "calc", label: "hold candidate", left: "2", op: "−", right: "2", result: "0", verdict: "too-small", verdictText: "max(1, 0) = 1" },
            { kind: "calc", label: "sold today", left: "1", op: "+", right: "2", result: "3", verdict: "match", verdictText: "profit +2" },
            {
              kind: "vars",
              label: "assigned",
              items: [
                { name: "hold", value: "1" },
                { name: "sold", value: "3", state: "found" },
                { name: "rest", value: "max(2, −1) = 2" },
              ],
            },
          ],
        },
        {
          title: "Return max(sold, rest) = 3",
          body:
            "`max(3, 2) = 3`. Every day does a fixed amount of arithmetic - one pass, three numbers, no table at all: O(n) time and O(1) space, which is optimal for this problem.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "3", op: "max", right: "2", result: "3", verdict: "match" },
            {
              kind: "vars",
              items: [
                { name: "hold", value: "1" },
                { name: "sold", value: "3", state: "found" },
                { name: "rest", value: "2" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
