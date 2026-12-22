import type { Lesson } from "../../lib/types";

export const sellDiminishingValuedColoredBalls: Lesson = {
  question: 1648,
  statement:
    "You have an inventory of colored balls, where `inventory[i]` is the number of balls of the i-th color. A customer wants to buy exactly `orders` balls, and each time they buy the most expensive ball available - a ball is worth the current number of balls left of its color. Return the maximum total value of the `orders` balls sold, modulo 10^9 + 7.",
  example: {
    input: "inventory = [2,5], orders = 4",
    output: "14",
    explanation: "Sell one ball from the 5-pile, then 4, 3 and 2: 5 + 4 + 3 + 2 = 14.",
  },
  tags: ["Array", "Greedy", "Sorting", "Binary Search"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate every order",
      tagline: "Find the tallest pile, sell one ball, repeat - the most literal reading of the process.",
      time: "O(orders · n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "repeat orders times:",
        "    i = index of the largest inventory",
        "    total += inventory[i]",
        "    inventory[i] -= 1",
        "return total % (10^9 + 7)",
      ],
      code: `def max_profit(inventory, orders):
    total = 0
    for _ in range(orders):
        i = 0
        for j in range(1, len(inventory)):
            if inventory[j] > inventory[i]:
                i = j
        total += inventory[i]
        inventory[i] -= 1
    return total % (10**9 + 7)`,
      steps: [
        {
          title: "A pile per color",
          body:
            "`inventory[i]` counts the balls of color i, and a ball is worth the current size of its pile - so the customer always takes from the tallest pile.\n\nWith `[2, 5]` and `orders = 4` the sold prices will be 5, 4, 3 and 2.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "inventory", values: [2, 5] },
            {
              kind: "vars",
              items: [
                { name: "orders", value: "4" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Order 1: scan for the tallest",
          body:
            "`i = 0`, then `j` walks right. At `j = 1`: `inventory[1] = 5` beats `inventory[0] = 2`, so `i` moves to 1.\n\nThat is the whole inner loop - one comparison for two colors.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "inventory",
              values: [2, 5],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "inventory[j] > inventory[i]",
              left: "5",
              op: ">",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "i = j = 1",
            },
          ],
        },
        {
          title: "Order 1: sell one ball for 5",
          body:
            "The tallest pile is 5, so the ball sells for 5: `total = 0 + 5 = 5`.\n\nThis is where the greedy choice happens - always the current maximum.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "inventory",
              values: [2, 5],
              states: { 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "total += inventory[i]", left: "0", op: "+", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "total", value: "5" }] },
          ],
        },
        {
          title: "Order 1: the pile shrinks to 4",
          body: "Remove the sold ball: `inventory[1] = 5 - 1 = 4`.\n\nThe inventory is now `[2, 4]` and 3 orders remain.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "inventory",
              values: [2, 4],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "5" },
                { name: "orders left", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Order 2: sell 4 → total 9",
          body: "4 is still the tallest pile, so the next ball sells for 4: `total = 5 + 4 = 9`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "inventory",
              values: [2, 4],
              states: { 0: "muted", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "total += inventory[i]", left: "5", op: "+", right: "4", result: "9" },
          ],
        },
        {
          title: "Order 2: pile 4 → 3",
          body: "Again the sold pile loses one ball: `inventory = [2, 3]`, and 2 orders remain.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "inventory",
              values: [2, 3],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "9" },
                { name: "orders left", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Orders 3 and 4: 3 then 2",
          body:
            "The last two orders sell for 3 and 2: `9 + 3 = 12`, then `12 + 2 = 14`.\n\nThe final inventory is `[1, 2]` - every ball was picked from the current maximum.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "inventory",
              values: [1, 2],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "9", op: "+", right: "3", result: "12" },
            { kind: "calc", left: "12", op: "+", right: "2", result: "14" },
          ],
        },
        {
          title: "Return 14",
          body: "`orders` can be 10^9 and there can be 10^5 colors - selling one ball at a time is far too slow.",
          pseudoLine: 6,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "Worst case is orders × n comparisons: 10^9 × 10^5 is hopeless. The next approaches sell whole layers at once.",
          },
          visual: [{ kind: "answer", label: "return", value: "14", sub: "5 + 4 + 3 + 2" }],
        },
      ],
    },
    {
      id: "sort-levels",
      name: "Sort and sell from the top",
      tagline: "Sort the piles, then sell whole horizontal layers from the tallest down - arithmetic series instead of single balls.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "inv = sorted(inventory); n = len(inv)",
        "total = 0",
        "for i from n-1 down to 0:",
        "    h = inv[i]; low = inv[i-1] if i > 0 else 0",
        "    width = n - i                # piles at least h high",
        "    band = (h - low) * width     # balls between low and h",
        "    if band < orders:           # sell the whole band",
        "        total += width * (h + low + 1) * (h - low) // 2",
        "        orders -= band",
        "    else:                       # sell only part of it",
        "        q, r = divmod(orders, width)",
        "        total += width * (h + h - q + 1) * q // 2 + r * (h - q)",
        "        return total % (10^9 + 7)",
        "return total % (10^9 + 7)",
      ],
      code: `def max_profit(inventory, orders):
    MOD = 10**9 + 7
    inv = sorted(inventory)
    n = len(inv)
    total = 0
    for i in range(n - 1, -1, -1):
        h = inv[i]
        low = inv[i - 1] if i > 0 else 0
        width = n - i
        band = (h - low) * width
        if band < orders:
            total += width * (h + low + 1) * (h - low) // 2
            orders -= band
        else:
            q, r = divmod(orders, width)
            total += width * (h + (h - q + 1)) * q // 2 + r * (h - q)
            return total % MOD
    return total % MOD`,
      steps: [
        {
          title: "Sort the piles",
          body:
            "Sorted, the piles form a staircase. Instead of selling one ball at a time, sell horizontal **layers**: between two heights every ball is worth at least the lower height.\n\nFor `[2, 5]`: `n = 2`, `orders = 4`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "inv (sorted)", values: [2, 5] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "orders", value: "4" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Top layer: 5 down to 2",
          body:
            "Start at the tallest pile `h = 5`. The next pile below is `low = 2`, and `width = n - i = 1` pile reaches this high.\n\nSo the layer between 2 and 5 holds `(5 - 2) × 1 = 3` balls.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "inv",
              values: [2, 5],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "h − low", left: "5", op: "−", right: "2", result: "3" },
            { kind: "calc", label: "band = 3 × width", left: "3", op: "×", right: "1", result: "3" },
          ],
        },
        {
          title: "3 < 4 → sell the whole layer",
          body: "The layer holds 3 balls and we need 4 orders, so every ball in it is sold: the heights 5, 4 and 3, one ball each.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "inv", values: [2, 5], states: { 1: "active" } },
            {
              kind: "calc",
              label: "band < orders",
              left: "3",
              op: "<",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "sell the whole band",
            },
          ],
        },
        {
          title: "Layer value: 5 + 4 + 3 = 12",
          body:
            "An arithmetic series: `(5 + 3) × 3 / 2 = 12`.\n\nBoth piles are now level at 2, `total = 12`, and `orders = 4 - 3 = 1`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "inv", values: [2, 2], states: { 0: "visited", 1: "visited" } },
            { kind: "calc", label: "total", left: "0", op: "+", right: "12", result: "12" },
            {
              kind: "vars",
              items: [
                { name: "orders", value: "1" },
                { name: "total", value: "12" },
              ],
            },
          ],
        },
        {
          title: "Next layer: 2 down to 0",
          body: "Now `i = 0`: `h = 2`, `low = 0`, and `width = 2` piles reach this high. The layer holds `(2 - 0) × 2 = 4` balls.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "inv", values: [2, 2], pointers: [{ name: "i", index: 0 }] },
            { kind: "calc", label: "h − low", left: "2", op: "−", right: "0", result: "2" },
            { kind: "calc", label: "band = 2 × width", left: "2", op: "×", right: "2", result: "4" },
          ],
        },
        {
          title: "4 ≥ 1 → sell only part",
          body: "Only one order is left, so the layer cannot be emptied. `band < orders` is False, and the else branch sells just what is needed.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "band < orders",
              left: "4",
              op: "<",
              right: "1",
              result: "False",
              verdictText: "take the else branch",
            },
          ],
        },
        {
          title: "divmod(1, 2) = (0, 1)",
          body: "Split the remaining orders by the width: `q = 0` full levels and `r = 1` extra ball.\n\nSo one ball sells at price `h - q = 2`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "q", value: "0", state: "new" },
                { name: "r", value: "1", state: "new" },
                { name: "price", value: "2" },
              ],
            },
            { kind: "calc", label: "h − q", left: "2", op: "−", right: "0", result: "2" },
          ],
        },
        {
          title: "One ball at 2 → 14",
          body: "`total += 1 × 2 = 2`, so `12 + 2 = 14`. Every order is filled without ever touching a single ball by hand.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "12", op: "+", right: "2", result: "14" },
            { kind: "answer", label: "return", value: "14", sub: "O(n log n) - layers instead of single balls" },
          ],
        },
      ],
    },
    {
      id: "count-levels",
      name: "Count the levels",
      tagline: "Bucket the piles by height, then walk levels downward selling every ball at the current price - no sorting at all.",
      time: "O(n + max(inventory))",
      space: "O(max(inventory))",
      pseudocode: [
        "freq = [0] * (max(inventory) + 1)",
        "for c in inventory: freq[c] += 1",
        "total = 0; width = 0",
        "for level from max(inventory) down to 1:",
        "    width += freq[level]",
        "    sold = min(width, orders)",
        "    total += sold * level",
        "    orders -= sold",
        "    if orders == 0: return total % (10^9 + 7)",
        "return total % (10^9 + 7)",
      ],
      code: `def max_profit(inventory, orders):
    MOD = 10**9 + 7
    top = max(inventory)
    freq = [0] * (top + 1)
    for c in inventory:
        freq[c] += 1
    total = 0
    width = 0
    for level in range(top, 0, -1):
        width += freq[level]
        sold = min(width, orders)
        total += sold * level
        orders -= sold
        if orders == 0:
            return total % MOD
    return total % MOD`,
      steps: [
        {
          title: "One bucket per height",
          body: "`top = max(inventory) = 5`, so `freq` has 6 slots (0..5). Slot `v` will count how many piles are exactly `v` high.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "inventory", values: [2, 5] },
            { kind: "array", label: "freq", values: [0, 0, 0, 0, 0, 0], indexLabels: [0, 1, 2, 3, 4, 5] },
            { kind: "vars", items: [{ name: "top", value: "5" }] },
          ],
        },
        {
          title: "Fill the buckets",
          body: "One pile of height 2 and one of height 5: `freq = [0, 0, 1, 0, 0, 1]`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [0, 0, 1, 0, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 2: "active", 5: "active" },
            },
          ],
        },
        {
          title: "Level 5: width 1, sell at 5",
          body: "Walk down from 5. At level 5 one pile is at least this high: `width = 1`. We sell `min(1, 4) = 1` ball for 5.\n\n`total = 5`, `orders = 3`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [0, 0, 1, 0, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 5: "active" },
            },
            { kind: "calc", label: "sold = min(width, orders)", left: "1", op: "min", right: "4", result: "1" },
            { kind: "calc", label: "value", left: "1", op: "×", right: "5", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "5" },
                { name: "orders", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Levels 4 and 3: +4, +3",
          body: "No pile starts at 4 or 3, so `width` stays 1. One ball sells at each level: `total = 5 + 4 + 3 = 12`.\n\n`orders` drops to 1.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [0, 0, 1, 0, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 3: "visited", 4: "visited", 5: "visited" },
            },
            { kind: "calc", left: "5", op: "+", right: "4", result: "9" },
            { kind: "calc", left: "9", op: "+", right: "3", result: "12" },
            {
              kind: "vars",
              items: [
                { name: "orders", value: "1" },
                { name: "total", value: "12" },
              ],
            },
          ],
        },
        {
          title: "Level 2: width grows to 2",
          body: "`freq[2] = 1` joins the walk: `width = 1 + 1 = 2`. Two piles are now at least 2 high.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [0, 0, 1, 0, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 2: "active" },
            },
            { kind: "calc", label: "width", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Only 1 order left: sell at 2",
          body: "`sold = min(2, 1) = 1`: one ball at price 2. `total = 12 + 2 = 14`, and `orders` hits 0.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "sold", left: "2", op: "min", right: "1", result: "1" },
            { kind: "calc", label: "total", left: "12", op: "+", right: "2", result: "14" },
            { kind: "vars", items: [{ name: "orders", value: "0", state: "new" }] },
          ],
        },
        {
          title: "Return 14",
          body: "The level walk is O(n + max(inventory)) time and O(max(inventory)) memory - linear when pile sizes are small, wasteful when they reach 10^9.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "14", sub: "O(n + max(inventory))" }],
        },
      ],
    },
    {
      id: "binary-search-level",
      name: "Binary search the cutoff price",
      tagline: "Guess a price level: count how many balls are worth at least that much, and binary search for the first level that cannot be fully sold.",
      time: "O(n log max(inventory))",
      space: "O(1)",
      pseudocode: [
        "count(x) = sum of c - x + 1 for c >= x",
        "lo, hi = 1, max(inventory) + 1",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    if count(mid) <= orders: hi = mid",
        "    else: lo = mid + 1",
        "x = lo",
        "total = 0",
        "for c in inventory:",
        "    if c >= x: total += (c + x) * (c - x + 1) // 2",
        "total += (x - 1) * (orders - count(x))",
        "return total % (10^9 + 7)",
      ],
      code: `def max_profit(inventory, orders):
    MOD = 10**9 + 7
    def count(x):  # balls worth at least x
        return sum(c - x + 1 for c in inventory if c >= x)
    lo, hi = 1, max(inventory) + 1
    while lo < hi:
        mid = (lo + hi) // 2
        if count(mid) <= orders:
            hi = mid
        else:
            lo = mid + 1
    x = lo
    total = 0
    for c in inventory:
        if c >= x:
            total += (c + x) * (c - x + 1) // 2
    total += (x - 1) * (orders - count(x))
    return total % MOD`,
      steps: [
        {
          title: "Search the price level",
          body:
            "`count(x)` = how many balls are worth **at least** x. Selling down to level x means exactly `count(x)` balls are gone.\n\n`count` shrinks as x grows, so binary search for the first level that is not fully sold: `lo = 1`, `hi = max + 1 = 6`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "inventory", values: [2, 5] },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "6" },
                { name: "orders", value: "4" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 6) // 2 = 3",
          body: "Compute the midpoint first - the next steps all act on it.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "mid", left: "7", op: "÷", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "6" },
                { name: "mid", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "count(3) = 3",
          body: "Only the 5-pile reaches 3: it contributes `5 - 3 + 1 = 3` balls. The 2-pile is below 3 and contributes nothing.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "inventory", values: [2, 5], states: { 0: "out", 1: "active" } },
            { kind: "calc", label: "count(3)", left: "5", op: "−", right: "3", result: "2" },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "3 ≤ 4 → move hi down",
          body: "Three balls cover 3 of the 4 orders, so level 3 is fully sold and the cutoff is at most 3: `hi = mid = 3`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "≤",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "hi = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mid = 2: count(2) = 5",
          body: "The new midpoint is `(1 + 3) // 2 = 2`. Both piles reach 2: `(5 - 2 + 1) + (2 - 2 + 1) = 4 + 1 = 5`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "inventory", values: [2, 5], states: { 0: "active", 1: "active" } },
            { kind: "calc", label: "count(2)", left: "4", op: "+", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "mid", value: "2", state: "new" }] },
          ],
        },
        {
          title: "5 > 4 → move lo up",
          body: "Five balls is more than the customer wants, so level 2 is not fully sold: `lo = mid + 1 = 3`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "5", op: ">", right: "4", result: "True", verdictText: "lo = 3" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3", state: "new" },
                { name: "hi", value: "3" },
              ],
            },
          ],
        },
        {
          title: "lo = hi = 3 → cutoff is 3",
          body: "The search stops: `x = 3` is the first level that is not fully sold. The 3 balls worth 3 or more are all sold; whatever remains sells at `x - 1 = 2`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3" },
                { name: "hi", value: "3" },
                { name: "x", value: "3", state: "new" },
              ],
            },
            { kind: "calc", label: "price of the rest", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Sum the series above 3",
          body: "For the 5-pile, sell 5 + 4 + 3 = `(5 + 3) × (5 - 3 + 1) / 2 = 8 × 3 / 2 = 12`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "array", label: "inventory", values: [2, 5], states: { 0: "out", 1: "active" } },
            { kind: "calc", left: "5", op: "+", right: "3", result: "8" },
            { kind: "calc", left: "8", op: "×", right: "3", result: "24" },
            { kind: "calc", left: "24", op: "÷", right: "2", result: "12" },
          ],
        },
        {
          title: "Finish at level 2: +2",
          body: "`count(3) = 3` balls were sold above, so 1 order remains and sells at price 2.\n\n`total = 12 + 2 = 14`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "orders − count(3)", left: "4", op: "−", right: "3", result: "1" },
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
          ],
        },
        {
          title: "Return 14",
          body: "Each `count` is O(n) and the search runs O(log max) times: O(n log max), no matter how large `orders` is.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "14", sub: "O(n log max(inventory))" }],
        },
      ],
    },
  ],
};
