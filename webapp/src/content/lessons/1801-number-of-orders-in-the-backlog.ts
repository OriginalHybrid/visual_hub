import type { Lesson } from "../../lib/types";

export const numberOfOrdersInTheBacklog: Lesson = {
  question: 1801,
  statement:
    "You are given a 2D integer array `orders`, where `orders[i] = [price, amount, orderType]` places `amount` orders at `price`; `orderType` is 0 for buy orders and 1 for sell orders. A buy order matches a sell order whenever the buy price is at least the sell price. Return how many orders are left in the backlog (unmatched) modulo `10^9 + 7`.",
  example: {
    input: "orders = [[10,5,0],[15,2,1],[25,1,1],[30,4,0]]",
    output: "6",
    explanation:
      "The 4 buys at price 30 match the 2 sells at 15 and the 1 sell at 25. Left in the backlog: 1 buy at 30 and 5 buys at 10, so 6 orders.",
  },
  tags: ["Array", "Heap (Priority Queue)", "Simulation"],
  approaches: [
    {
      id: "sorted-books",
      name: "Sorted order books",
      tagline: "Simulate the book literally: keep resting orders in two sorted lists and match the fronts.",
      time: "O(n² log n)",
      space: "O(n)",
      pseudocode: [
        "buys, sells = [], []",
        "for price, amount, kind in orders:",
        "    if kind == 0:",
        "        add [price, amount] to buys, sort price descending",
        "    else:",
        "        add [price, amount] to sells, sort price ascending",
        "    while buys and sells and buys[0].price >= sells[0].price:",
        "        k = min(buys[0].amount, sells[0].amount)",
        "        subtract k from the front amounts",
        "        drop fronts that reach 0",
        "total = sum of remaining amounts",
        "return total % (10^9 + 7)",
      ],
      code: `def get_number_of_backlog_orders(orders):
    MOD = 10**9 + 7
    buys, sells = [], []          # [price, amount] still waiting
    for price, amount, kind in orders:
        if kind == 0:
            buys.append([price, amount])
            buys.sort(reverse=True)   # highest price first
        else:
            sells.append([price, amount])
            sells.sort()              # lowest price first
        while buys and sells and buys[0][0] >= sells[0][0]:
            k = min(buys[0][1], sells[0][1])
            buys[0][1] -= k
            sells[0][1] -= k
            if buys[0][1] == 0:
                buys.pop(0)
            if sells[0][1] == 0:
                sells.pop(0)
    total = sum(a for _, a in buys + sells)
    return total % MOD`,
      steps: [
        {
          title: "Two books, one matching rule",
          body:
            "Every resting order sits in one of two books: buys and sells. A trade happens when the **best** buy price is at least the **best** sell price - the highest buy meets the lowest sell.\n\nThe example places four orders: `[10,5,0]`, `[15,2,1]`, `[25,1,1]`, `[30,4,0]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "orders · [price, amount, type]",
              rows: [
                [10, 5, 0],
                [15, 2, 1],
                [25, 1, 1],
                [30, 4, 0],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "type 0 = buy · type 1 = sell",
            },
            { kind: "hash", label: "buys", entries: [], emptyHint: "no buy orders yet" },
            { kind: "hash", label: "sells", entries: [], emptyHint: "no sell orders yet" },
          ],
        },
        {
          title: "Buy 5 @ 10 joins the book",
          body:
            "Append `[10, 5]` to buys and sort by price descending. With one entry nothing moves, but the rule is now set: `buys[0]` is always the **highest** buy price.\n\nThere are no sells, so the while loop cannot run yet.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "orders · [price, amount, type]",
              rows: [
                [10, 5, 0],
                [15, 2, 1],
                [25, 1, 1],
                [30, 4, 0],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "hash",
              label: "buys · highest price first",
              entries: [{ key: "10", value: "5 orders", state: "new" }],
            },
            { kind: "hash", label: "sells · lowest price first", entries: [], emptyHint: "nothing to match against" },
          ],
        },
        {
          title: "Sell 2 @ 15 arrives",
          body:
            "Append `[15, 2]` to sells and sort ascending - the cheapest sell is at the front.\n\nNow both books are non-empty, so matching can begin.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "orders · [price, amount, type]",
              rows: [
                [10, 5, 0],
                [15, 2, 1],
                [25, 1, 1],
                [30, 4, 0],
              ],
              states: { "0,0": "muted", "0,1": "muted", "0,2": "muted", "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            { kind: "hash", label: "buys · highest price first", entries: [{ key: "10", value: "5 orders" }] },
            { kind: "hash", label: "sells · lowest price first", entries: [{ key: "15", value: "2 orders", state: "new" }] },
          ],
        },
        {
          title: "Compare the fronts: 10 ≥ 15?",
          body:
            "The buyer at 10 is **not** willing to pay 15, so no trade happens. The while condition fails and both books stay exactly as they are.\n\nThis is the only test that matters: any other buy is cheaper than 10 and any other sell is dearer than 15.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "buys · highest price first",
              entries: [{ key: "10", value: "5 orders", state: "active" }],
            },
            {
              kind: "hash",
              label: "sells · lowest price first",
              entries: [{ key: "15", value: "2 orders", state: "active" }],
            },
            { kind: "calc", left: "10", op: "≥", right: "15", result: "False", verdictText: "no match possible" },
          ],
        },
        {
          title: "Sell 1 @ 25 arrives",
          body:
            "Append `[25, 1]` and sort: sells become `[15 → 2, 25 → 1]`. The front is still 15, so the check `10 ≥ 15` still fails.\n\nThe sort is doing the work - the best sell is always at index 0, no scan needed.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "orders · [price, amount, type]",
              rows: [
                [10, 5, 0],
                [15, 2, 1],
                [25, 1, 1],
                [30, 4, 0],
              ],
              states: { "0,0": "muted", "0,1": "muted", "0,2": "muted", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            { kind: "hash", label: "buys · highest price first", entries: [{ key: "10", value: "5 orders" }] },
            {
              kind: "hash",
              label: "sells · lowest price first",
              entries: [
                { key: "15", value: "2 orders" },
                { key: "25", value: "1 order", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Buy 4 @ 30 - the book reorders",
          body:
            "Append `[30, 4]` to buys. Sorting descending puts 30 in front of 10: `[30 → 4, 10 → 5]`.\n\nThe best buy jumped from 10 to 30, so matching is finally possible.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "orders · [price, amount, type]",
              rows: [
                [10, 5, 0],
                [15, 2, 1],
                [25, 1, 1],
                [30, 4, 0],
              ],
              states: { "0,0": "muted", "0,1": "muted", "0,2": "muted", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "muted", "2,1": "muted", "2,2": "muted", "3,0": "active", "3,1": "active", "3,2": "active" },
            },
            {
              kind: "hash",
              label: "buys · highest price first",
              entries: [
                { key: "30", value: "4 orders", state: "new" },
                { key: "10", value: "5 orders" },
              ],
            },
            {
              kind: "hash",
              label: "sells · lowest price first",
              entries: [
                { key: "15", value: "2 orders" },
                { key: "25", value: "1 order" },
              ],
            },
          ],
        },
        {
          title: "30 ≥ 15 → a trade is possible",
          body:
            "The while condition is now true: the top buyer pays 30, the top seller asks 15. Any price between them would work, and the two fronts are the only pair worth considering.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "buys · highest price first",
              entries: [
                { key: "30", value: "4 orders", state: "active" },
                { key: "10", value: "5 orders" },
              ],
            },
            {
              kind: "hash",
              label: "sells · lowest price first",
              entries: [
                { key: "15", value: "2 orders", state: "active" },
                { key: "25", value: "1 order" },
              ],
            },
            { kind: "calc", left: "30", op: "≥", right: "15", result: "True", verdict: "match", verdictText: "match them" },
          ],
        },
        {
          title: "How many match? k = min(4, 2)",
          body:
            "A trade is limited by the smaller side: 4 buys want in, only 2 sells are offered, so `k = 2` orders change hands.\n\nOne side of a match always empties completely - here the sell.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "buys · highest price first",
              entries: [
                { key: "30", value: "4 orders", state: "found" },
                { key: "10", value: "5 orders" },
              ],
            },
            {
              kind: "hash",
              label: "sells · lowest price first",
              entries: [
                { key: "15", value: "2 orders", state: "found" },
                { key: "25", value: "1 order" },
              ],
            },
            { kind: "vars", items: [{ name: "k", value: "min(4, 2) = 2" }] },
          ],
        },
        {
          title: "Subtract: 4 − 2 = 2, 2 − 2 = 0",
          body:
            "Both fronts lose 2 orders. The sell reaches 0 and is popped; the buy keeps 2 orders at price 30.\n\nBooks now: buys `[30 → 2, 10 → 5]`, sells `[25 → 1]`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "buys · highest price first",
              entries: [
                { key: "30", value: "2 orders", state: "active" },
                { key: "10", value: "5 orders" },
              ],
            },
            { kind: "hash", label: "sells · lowest price first", entries: [{ key: "25", value: "1 order", state: "active" }] },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2", verdictText: "sell: 2 − 2 = 0 → popped" },
          ],
        },
        {
          title: "Again: 30 ≥ 25, k = min(2, 1) = 1",
          body:
            "The loop re-checks: 30 still covers 25, so one more order trades. The buy drops to 1, the sell to 0 and is popped.\n\nBooks now: buys `[30 → 1, 10 → 5]`, sells empty.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "buys · highest price first",
              entries: [
                { key: "30", value: "1 order", state: "found" },
                { key: "10", value: "5 orders" },
              ],
            },
            { kind: "hash", label: "sells · lowest price first", entries: [], emptyHint: "fully matched" },
            { kind: "vars", items: [{ name: "k", value: "min(2, 1) = 1" }] },
          ],
        },
        {
          title: "No sells left → the loop ends",
          body:
            "With the sell book empty the while condition is false, and the remaining orders can never trade - a sell is required for every match.\n\nSo the backlog is whatever is left in both books.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "buys · highest price first",
              entries: [
                { key: "30", value: "1 order" },
                { key: "10", value: "5 orders" },
              ],
            },
            { kind: "hash", label: "sells · lowest price first", entries: [], emptyHint: "fully matched" },
          ],
        },
        {
          title: "Total = 1 + 5 = 6",
          body:
            "Sum the amounts still waiting: `1 + 5 = 6`. Taking it modulo `10^9 + 7` changes nothing here, so the answer is 6.\n\nThe example explanation confirms it: 1 buy at 30 and 5 buys at 10.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            { kind: "calc", label: "backlog", left: "1", op: "+", right: "5", result: "6", verdict: "match", verdictText: "6 % (10⁹ + 7) = 6" },
            { kind: "answer", label: "return", value: "6", sub: "1 buy @ 30 · 5 buys @ 10" },
          ],
        },
      ],
    },
    {
      id: "two-heaps",
      name: "Two heaps",
      tagline: "Only the two best prices are ever needed - a max-heap for buys and a min-heap for sells.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "buy = max-heap, sell = min-heap",
        "for price, amount, kind in orders:",
        "    if kind == 0: push (−price, amount) into buy",
        "    else: push (price, amount) into sell",
        "    while sell and buy and sell[0].price <= −buy[0].price:",
        "        k = min(buy[0].amount, sell[0].amount)",
        "        subtract k from both tops, pop any top that reaches 0",
        "total = sum of all remaining amounts",
        "return total % (10^9 + 7)",
      ],
      code: `import heapq

def get_number_of_backlog_orders(orders):
    MOD = 10**9 + 7
    buy, sell = [], []               # max-heap, min-heap
    for price, amount, kind in orders:
        if kind == 0:
            heapq.heappush(buy, [-price, amount])
        else:
            heapq.heappush(sell, [price, amount])
        while sell and buy and sell[0][0] <= -buy[0][0]:
            k = min(buy[0][1], sell[0][1])
            buy[0][1] -= k
            sell[0][1] -= k
            if buy[0][1] == 0:
                heapq.heappop(buy)
            if sell[0][1] == 0:
                heapq.heappop(sell)
    total = sum(a for _, a in buy + sell)
    return total % MOD`,
      steps: [
        {
          title: "Heapify the two sides",
          body:
            "Python's `heapq` is a **min**-heap. For sells that is exactly right: `sell[0]` is the cheapest ask. For buys we store `−price`, so the smallest key is the **largest** price.\n\nEverything else is the same matching rule as before - only the data structure changes.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "orders · [price, amount, type]",
              rows: [
                [10, 5, 0],
                [15, 2, 1],
                [25, 1, 1],
                [30, 4, 0],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "type 0 = buy · type 1 = sell",
            },
            { kind: "hash", label: "buy max-heap", entries: [], emptyHint: "empty" },
            { kind: "hash", label: "sell min-heap", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "Buy 5 @ 10: push [−10, 5]",
          body:
            "The buy is pushed as `[-10, 5]`. Because the heap orders by the first value, `-10` being the smallest means price 10 is the current best buy.\n\nNo sells exist, so the while loop is skipped.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "orders · [price, amount, type]",
              rows: [
                [10, 5, 0],
                [15, 2, 1],
                [25, 1, 1],
                [30, 4, 0],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "hash", label: "buy max-heap · top first", entries: [{ key: "10", value: "5 orders", state: "new" }] },
            { kind: "hash", label: "sell min-heap · top first", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "Sell 2 @ 15: push [15, 2]",
          body:
            "The sell goes in unchanged: `[15, 2]`. It is the only ask, so it is the cheapest one - the top of the min-heap.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "orders · [price, amount, type]",
              rows: [
                [10, 5, 0],
                [15, 2, 1],
                [25, 1, 1],
                [30, 4, 0],
              ],
              states: { "0,0": "muted", "0,1": "muted", "0,2": "muted", "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            { kind: "hash", label: "buy max-heap · top first", entries: [{ key: "10", value: "5 orders" }] },
            { kind: "hash", label: "sell min-heap · top first", entries: [{ key: "15", value: "2 orders", state: "new" }] },
          ],
        },
        {
          title: "Check: 15 ≤ 10?",
          body:
            "The while test compares the sell top with the buy top: `sell[0].price ≤ −buy[0].price`, i.e. `15 ≤ 10`. It is false, so nothing trades.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "buy max-heap · top first", entries: [{ key: "10", value: "5 orders", state: "active" }] },
            { kind: "hash", label: "sell min-heap · top first", entries: [{ key: "15", value: "2 orders", state: "active" }] },
            { kind: "calc", left: "15", op: "≤", right: "10", result: "False", verdictText: "no match" },
          ],
        },
        {
          title: "Sell 1 @ 25: push [25, 1]",
          body:
            "A second sell lands: the heap keeps 15 on top because 15 < 25. The check `15 ≤ 10` is unchanged and still fails.\n\nUnlike a sorted list, the heap never reorders everything - it only sifts the new item to where it belongs.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "orders · [price, amount, type]",
              rows: [
                [10, 5, 0],
                [15, 2, 1],
                [25, 1, 1],
                [30, 4, 0],
              ],
              states: { "0,0": "muted", "0,1": "muted", "0,2": "muted", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            { kind: "hash", label: "buy max-heap · top first", entries: [{ key: "10", value: "5 orders" }] },
            {
              kind: "hash",
              label: "sell min-heap · top first",
              entries: [
                { key: "15", value: "2 orders" },
                { key: "25", value: "1 order", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Buy 4 @ 30: push [−30, 4]",
          body:
            "`-30` is smaller than `-10`, so the new buy sifts to the top. The best bid is now 30.\n\nThe heap found that in O(log n) without sorting the whole book.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "orders · [price, amount, type]",
              rows: [
                [10, 5, 0],
                [15, 2, 1],
                [25, 1, 1],
                [30, 4, 0],
              ],
              states: { "0,0": "muted", "0,1": "muted", "0,2": "muted", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "muted", "2,1": "muted", "2,2": "muted", "3,0": "active", "3,1": "active", "3,2": "active" },
            },
            {
              kind: "hash",
              label: "buy max-heap · top first",
              entries: [
                { key: "30", value: "4 orders", state: "new" },
                { key: "10", value: "5 orders" },
              ],
            },
            {
              kind: "hash",
              label: "sell min-heap · top first",
              entries: [
                { key: "15", value: "2 orders" },
                { key: "25", value: "1 order" },
              ],
            },
          ],
        },
        {
          title: "Check: 15 ≤ 30 → true",
          body:
            "The cheapest sell (15) is now at most the best buy (30), so the heaps' tops match. Repeat while the test stays true.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "buy max-heap · top first",
              entries: [
                { key: "30", value: "4 orders", state: "active" },
                { key: "10", value: "5 orders" },
              ],
            },
            {
              kind: "hash",
              label: "sell min-heap · top first",
              entries: [
                { key: "15", value: "2 orders", state: "active" },
                { key: "25", value: "1 order" },
              ],
            },
            { kind: "calc", left: "15", op: "≤", right: "30", result: "True", verdict: "match", verdictText: "trade" },
          ],
        },
        {
          title: "k = min(4, 2) = 2",
          body:
            "Only the smaller amount can trade: `k = 2`. Both tops lose 2 orders; the sell hits 0 and is popped, while the buy keeps `4 − 2 = 2` orders at price 30.\n\nNo re-heapify is needed for the buy - its price key did not change.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "buy max-heap · top first",
              entries: [
                { key: "30", value: "2 orders", state: "found" },
                { key: "10", value: "5 orders" },
              ],
            },
            { kind: "hash", label: "sell min-heap · top first", entries: [{ key: "25", value: "1 order" }] },
            { kind: "vars", items: [{ name: "k", value: "min(4, 2) = 2" }] },
          ],
        },
        {
          title: "Next: 25 ≤ 30 → k = min(2, 1) = 1",
          body:
            "The test is true again, now with the 25 sell: `k = min(2, 1) = 1`. The buy drops to 1 order, the sell to 0 and is popped.\n\nThe sell heap is now empty.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "buy max-heap · top first",
              entries: [
                { key: "30", value: "1 order", state: "found" },
                { key: "10", value: "5 orders" },
              ],
            },
            { kind: "hash", label: "sell min-heap · top first", entries: [], emptyHint: "fully matched" },
            { kind: "vars", items: [{ name: "k", value: "min(2, 1) = 1" }] },
          ],
        },
        {
          title: "Total = 1 + 5 = 6",
          body:
            "With no sells left, the while loop stops. Add every amount still in the heaps: `1 + 5 = 6`.\n\nEvery order is pushed once and popped at most once, and each heap operation is O(log n) - O(n log n) in total. The repeated sort in the first approach was the bottleneck.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "buy max-heap · top first",
              entries: [
                { key: "30", value: "1 order" },
                { key: "10", value: "5 orders" },
              ],
            },
            { kind: "hash", label: "sell min-heap · top first", entries: [], emptyHint: "fully matched" },
            { kind: "calc", label: "backlog", left: "1", op: "+", right: "5", result: "6", verdict: "match", verdictText: "6 % (10⁹ + 7) = 6" },
          ],
        },
        {
          title: "Return 6",
          body:
            "Modulo `10^9 + 7` leaves 6 unchanged. The two heaps always expose exactly the pair of prices a trade would use, so the simulation is optimal.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            { kind: "answer", label: "return", value: "6", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
