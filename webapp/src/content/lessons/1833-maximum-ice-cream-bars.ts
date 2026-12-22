import type { Lesson } from "../../lib/types";

const COSTS = [1, 3, 2, 4, 1];

export const maximumIceCreamBars: Lesson = {
  question: 1833,
  statement:
    "It is a sweltering summer day, and a boy wants to buy some ice cream bars. You are given `n` bars priced in `costs` and `coins` coins to spend. You can buy any number of bars in any order - return the maximum number you can afford.",
  example: {
    input: "costs = [1,3,2,4,1], coins = 7",
    output: "4",
    explanation: "Buy the bars costing 1, 1, 2 and 3: 1 + 1 + 2 + 3 = 7 coins for 4 bars.",
  },
  tags: ["Array", "Greedy", "Sorting", "Counting Sort"],
  approaches: [
    {
      id: "subsets",
      name: "Try every subset",
      tagline: "Enumerate all 2ⁿ ways to choose bars, keep the largest affordable basket.",
      time: "O(2ⁿ · n)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for mask in range(1 << n):",
        "    total = count = 0",
        "    for i in range(n):",
        "        if mask >> i & 1:",
        "            total += costs[i]",
        "            count += 1",
        "    if total <= coins:",
        "        best = max(best, count)",
        "return best",
      ],
      code: `def max_ice_cream(costs, coins):
    best = 0
    n = len(costs)
    for mask in range(1 << n):
        total = count = 0
        for i in range(n):
            if mask >> i & 1:
                total += costs[i]
                count += 1
        if total <= coins:
            best = max(best, count)
    return best`,
      steps: [
        {
          title: "mask 0: buy nothing",
          body:
            "Every subset of bars is one bitmask: bit `i` means bar `i` is in the basket. With five bars there are `2⁵ = 32` masks, so the most literal solution simply tries them all.\n\nMask 0 contains nothing: total 0, count 0. It is affordable, so `best` stays 0.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "costs", values: COSTS },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0b00000" },
                { name: "total", value: "0" },
                { name: "count", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "mask 1: take bar 0",
          body:
            "Mask `00001` includes only bar 0, which costs 1. The inner loop adds it: `total = 0 + 1 = 1`, `count = 1`.\n\n`1 ≤ 7`, so this basket is affordable and `best` becomes 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "costs", values: COSTS, states: { 0: "active" } },
            { kind: "calc", label: "total += costs[0]", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0b00001" },
                { name: "total", value: "1" },
                { name: "count", value: "1" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mask 3: bars 0 and 1",
          body:
            "Mask `00011` adds bar 1 (cost 3) to the previous basket: `total = 1 + 3 = 4`, `count = 2`.\n\nStill affordable - `best` becomes 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "costs", values: COSTS, states: { 0: "active", 1: "active" } },
            { kind: "calc", label: "total += costs[1]", left: "1", op: "+", right: "3", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0b00011" },
                { name: "total", value: "4" },
                { name: "count", value: "2" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mask 7: three bars for 6",
          body:
            "Mask `00111` = bars 0, 1, 2: `total = 4 + 2 = 6`, `count = 3`.\n\nAffordable again, so `best` climbs to 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "costs",
              values: COSTS,
              states: { 0: "active", 1: "active", 2: "active" },
            },
            { kind: "calc", label: "total += costs[2]", left: "4", op: "+", right: "2", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0b00111" },
                { name: "total", value: "6" },
                { name: "count", value: "3" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mask 13: exactly 7 coins, still 3 bars",
          body:
            "Mask `01101` = bars 0, 2, 3: bars 0 and 2 reach 3 coins, then bar 3 adds 4 → `total = 7`, `count = 3`.\n\nAffordable, but `7 ≤ 7` only ties the budget - 3 bars does not beat `best = 3`. Spending every coin is not the goal; **buying bars** is.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "costs",
              values: COSTS,
              states: { 0: "active", 2: "active", 3: "active" },
            },
            { kind: "calc", label: "total += costs[3]", left: "3", op: "+", right: "4", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0b01101" },
                { name: "total", value: "7" },
                { name: "count", value: "3" },
                { name: "best", value: "3 (unchanged)" },
              ],
            },
          ],
        },
        {
          title: "mask 23: four bars for 7",
          body:
            "Mask `10111` = the mask-7 basket plus bar 4: `6 + 1 = 7` coins, `count = 4`.\n\nAffordable and bigger than anything before - `best` becomes 4.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "costs",
              values: COSTS,
              states: { 0: "found", 1: "found", 2: "found", 4: "found" },
            },
            { kind: "calc", label: "total = 6 + 1", left: "6", op: "+", right: "1", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0b10111" },
                { name: "total", value: "7" },
                { name: "count", value: "4" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mask 31: all five cost 11 → reject",
          body:
            "The last mask includes every bar: `7 + 4 = 11` coins, over the budget of 7.\n\nMore bars is not always affordable - the budget check throws this basket away and `best` stays 4.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "costs",
              values: COSTS,
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare", 4: "compare" },
            },
            {
              kind: "calc",
              label: "total = 7 + 4",
              left: "7",
              op: "+",
              right: "4",
              result: "11",
              verdict: "too-big",
              verdictText: "11 > 7 coins → mask rejected",
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0b11111" },
                { name: "total", value: "11" },
                { name: "count", value: "5" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "All 32 masks tried → return 4",
          body:
            "No affordable basket beats 4 bars, so `best = 4` is returned.\n\nCorrect, but exponential: with `n = 10⁵` bars there would be more masks than atoms in the room. We need to be smarter.",
          pseudoLine: 10,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "Why this does not scale",
            text: "2ⁿ grows brutally fast. Even n = 40 means a trillion masks - the exhaustive search is only a correctness baseline.",
          },
          visual: [
            {
              kind: "array",
              label: "costs",
              values: COSTS,
              states: { 0: "found", 1: "found", 2: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "mask 10111 · bars 0, 1, 2, 4" },
          ],
        },
      ],
    },
    {
      id: "sort-greedy",
      name: "Sort + greedy",
      tagline: "Sort by price and buy the cheapest bars until the coins run out.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "costs.sort()",
        "for i, c in enumerate(costs):",
        "    coins -= c",
        "    if coins < 0:",
        "        return i",
        "return len(costs)",
      ],
      code: `def max_ice_cream(costs, coins):
    costs.sort()
    for i, c in enumerate(costs):
        coins -= c
        if coins < 0:
            return i
    return len(costs)`,
      steps: [
        {
          title: "Sort cheapest first",
          body:
            "If you can afford a bar at all, the cheapest one is the safest buy - it leaves the most coins for everything else. So sort the prices: `[1, 3, 2, 4, 1]` becomes `[1, 1, 2, 3, 4]`.\n\nNow walk left to right and buy while the budget survives.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "costs (sorted)", values: [1, 1, 2, 3, 4] },
            { kind: "vars", items: [{ name: "coins", value: "7" }] },
          ],
        },
        {
          title: "Buy bar 0 (1 coin): 7 − 1 = 6",
          body:
            "First bar costs 1: subtract it. `coins = 7 - 1 = 6`, still non-negative, so the purchase stands.\n\nOne bar bought.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "costs (sorted)",
              values: [1, 1, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "7", op: "-", right: "1", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "coins", value: "6" },
                { name: "bought", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Buy bar 1 (1 coin): 6 − 1 = 5",
          body:
            "The second bar also costs 1: `coins = 6 - 1 = 5`.\n\nTwo bars for 2 coins - no cheaper way to get two.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "costs (sorted)",
              values: [1, 1, 2, 3, 4],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "6", op: "-", right: "1", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "coins", value: "5" },
                { name: "bought", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Buy bar 2 (2 coins): 5 − 2 = 3",
          body:
            "Next cheapest costs 2: `coins = 5 - 2 = 3`.\n\nThree bars bought with 4 coins spent.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "costs (sorted)",
              values: [1, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "5", op: "-", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "coins", value: "3" },
                { name: "bought", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Buy bar 3 (3 coins): 3 − 3 = 0",
          body:
            "`coins = 3 - 3 = 0` - exactly zero, which is **not** negative, so this bar is bought too.\n\nFour bars, all 7 coins spent.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Zero is still okay",
            text: "The check is `coins < 0`, not `coins == 0`. A budget of exactly 0 can still be valid - it just cannot buy anything else.",
          },
          visual: [
            {
              kind: "array",
              label: "costs (sorted)",
              values: [1, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "3", op: "-", right: "3", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "coins", value: "0" },
                { name: "bought", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Bar 4 (4 coins): 0 − 4 = −4 < 0",
          body:
            "The last bar costs 4 but the wallet holds 0: `0 - 4 = -4`.\n\nNegative means we over-spent - this bar cannot be bought, and nothing after it is cheaper (the list is sorted), so we stop.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "costs (sorted)",
              values: [1, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "-",
              right: "4",
              result: "-4",
              verdict: "too-big",
              verdictText: "-4 < 0 → stop",
            },
          ],
        },
        {
          title: "Return i = 4",
          body:
            "The loop stops at index 4, so `return i` gives **4** - the four bars bought before this one.\n\nSorting cost O(n log n), the sweep is O(n). Can we do better? Yes, when prices are small integers.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "costs (sorted)",
              values: [1, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out" },
            },
            { kind: "answer", label: "return", value: "4", sub: "7 coins · 1 + 1 + 2 + 3" },
          ],
        },
      ],
    },
    {
      id: "counting-sort",
      name: "Counting sort",
      tagline: "Prices are small integer coin amounts - bucket them, then sweep the buckets cheapest first.",
      time: "O(n + m), m = max(costs)",
      space: "O(m)",
      pseudocode: [
        "m = max(costs)",
        "count = [0] * (m + 1)",
        "for c in costs:",
        "    count[c] += 1",
        "bought = 0",
        "for price in range(1, m + 1):",
        "    take = min(count[price], coins // price)",
        "    bought += take",
        "    coins -= take * price",
        "    if take < count[price]:",
        "        return bought",
        "return bought",
      ],
      code: `def max_ice_cream(costs, coins):
    m = max(costs)
    count = [0] * (m + 1)
    for c in costs:
        count[c] += 1
    bought = 0
    for price in range(1, m + 1):
        take = min(count[price], coins // price)
        bought += take
        coins -= take * price
        if take < count[price]:
            return bought
    return bought`,
      steps: [
        {
          title: "m = 4 → five buckets",
          body:
            "Prices are small integers, so skip comparison sorting entirely: count how many bars cost each price.\n\nThe most expensive bar costs 4, so allocate buckets 0 through 4, all zero for now.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "costs", values: COSTS },
            { kind: "array", label: "count (index = price)", values: [0, 0, 0, 0, 0] },
            { kind: "vars", items: [{ name: "m", value: "4" }] },
          ],
        },
        {
          title: "Fill the buckets",
          body:
            "For every cost `c`, `count[c] += 1`. Two bars cost 1, and one each costs 2, 3 and 4: `count = [0, 2, 1, 1, 1]`.\n\nBucket `i` now answers “how many bars cost exactly i?” in O(1).",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "costs",
              values: COSTS,
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            {
              kind: "array",
              label: "count (index = price)",
              values: [0, 2, 1, 1, 1],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "m", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Price 1: buy 2 bars",
          body:
            "Sweep prices upward. At price 1 the wallet allows `coins // price = 7 // 1 = 7` bars, and the bucket only holds 2, so `take = min(2, 7) = 2`.\n\nBuy both: `bought = 2`, `coins = 7 - 2·1 = 5`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "count (index = price)",
              values: [0, 2, 1, 1, 1],
              states: { 1: "active" },
            },
            { kind: "calc", label: "coins // price", left: "7", op: "//", right: "1", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "take", value: "min(2, 7) = 2" },
                { name: "bought", value: "2" },
                { name: "coins", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Price 2: buy 1 bar",
          body:
            "`5 // 2 = 2` affordable bars, but only one bar costs 2: `take = min(1, 2) = 1`.\n\n`bought = 3`, `coins = 5 - 1·2 = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "count (index = price)",
              values: [0, 2, 1, 1, 1],
              states: { 1: "found", 2: "active" },
            },
            { kind: "calc", label: "coins // price", left: "5", op: "//", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "take", value: "min(1, 2) = 1" },
                { name: "bought", value: "3" },
                { name: "coins", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Price 3: buy 1 bar",
          body:
            "`3 // 3 = 1`, and one bar costs 3: `take = 1`.\n\n`bought = 4`, `coins = 3 - 1·3 = 0` - the wallet is empty.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "count (index = price)",
              values: [0, 2, 1, 1, 1],
              states: { 1: "found", 2: "found", 3: "active" },
            },
            { kind: "calc", label: "coins // price", left: "3", op: "//", right: "3", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "take", value: "min(1, 1) = 1" },
                { name: "bought", value: "4" },
                { name: "coins", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Price 4: 0 affordable → return 4",
          body:
            "`0 // 4 = 0`, so `take = min(1, 0) = 0` - fewer than the bucket holds, meaning the money is gone. Return `bought = 4`.\n\nCounting sort gives O(n + m): linear when prices are bounded, no comparisons at all.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "count (index = price)",
              values: [0, 2, 1, 1, 1],
              states: { 1: "found", 2: "found", 3: "found", 4: "compare" },
            },
            {
              kind: "calc",
              label: "coins // price",
              left: "0",
              op: "//",
              right: "4",
              result: "0",
              verdict: "too-small",
              verdictText: "0 < 1 bar in the bucket → stop",
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n + m) time · O(m) space" },
          ],
        },
      ],
    },
  ],
};
