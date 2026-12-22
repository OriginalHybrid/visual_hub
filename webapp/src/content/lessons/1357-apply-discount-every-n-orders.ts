import type { Lesson } from "../../lib/types";

export const applyDiscountEveryNOrders: Lesson = {
  question: 1357,
  statement:
    "Design a `Cashier` class for a supermarket. The catalog is given as parallel `products` and `prices` arrays, and each bill arrives as parallel `product` and `amount` arrays. Every `n`th customer paying gets `discount` percent off the subtotal - `getBill` returns the amount actually paid.",
  example: {
    input:
      "Cashier(3, 50, [1,2,3,4,5,6,7], [100,200,300,400,300,200,100]); getBill([1,2], [1,2]); getBill([3,7], [10,10]); getBill([1,2,3,4,5,6,7], [1,1,1,1,1,1,1])",
    output: "500.0, 4000.0, 800.0",
    explanation:
      "Customers 1 and 2 pay full price: 100·1 + 200·2 = 500 and 300·10 + 100·10 = 4000. Customer 3 is a multiple of n = 3, so the 1600 subtotal is halved: 1600 × (100 − 50) / 100 = 800.",
  },
  tags: ["Array", "Hash Table", "Design"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Keep the catalog as two lists and search for each product ID with a nested loop.",
      time: "O(p · m) per bill",
      space: "O(1)",
      pseudocode: [
        "# __init__: store n, discount, products, prices; served = 0",
        "def getBill(product, amount):",
        "    served += 1",
        "    subtotal = 0",
        "    for j, p in enumerate(product):",
        "        find i where products[i] == p",
        "        subtotal += prices[i] * amount[j]",
        "    if served % n == 0:",
        "        subtotal *= (100 - discount) / 100",
        "    return subtotal",
      ],
      code: `class Cashier:
    def __init__(self, n, discount, products, prices):
        self.n = n
        self.discount = discount
        self.products = products
        self.prices = prices
        self.served = 0

    def getBill(self, product, amount):
        self.served += 1
        subtotal = 0
        for j, p in enumerate(product):
            for i, prod in enumerate(self.products):
                if prod == p:
                    subtotal += self.prices[i] * amount[j]
                    break
        if self.served % self.n == 0:
            subtotal *= (100 - self.discount) / 100
        return subtotal`,
      steps: [
        {
          title: "Setup: every 3rd customer discounts",
          body:
            "`n = 3` means the 3rd, 6th, 9th ... customer gets `discount = 50` percent off. The catalog is kept as two parallel lists and `served` counts customers.\n\nIn this approach the price lookup is a plain scan over `products` - no extra structure at all.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "products → prices",
              entries: [
                { key: "1", value: "100" },
                { key: "2", value: "200" },
                { key: "3", value: "300" },
                { key: "4", value: "400" },
                { key: "5", value: "300" },
                { key: "6", value: "200" },
                { key: "7", value: "100" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "discount", value: "50" },
                { name: "served", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Customer 1 arrives",
          body:
            "`getBill([1, 2], [1, 2])` - two products, bought 1 and 2 times. First bump the customer counter: `served = 1`.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            { kind: "array", label: "product", values: [1, 2] },
            { kind: "array", label: "amount", values: [1, 2] },
            { kind: "vars", items: [{ name: "served", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Scan products for 1",
          body:
            "Walk `products` from index 0: `products[0] = 1` - a match, so stop. The price lives at the same index: `prices[0] = 100`.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "products",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "prices",
              entries: [
                { key: "1", value: "100", state: "found" },
                { key: "2", value: "200", state: "muted" },
                { key: "3", value: "300", state: "muted" },
                { key: "4", value: "400", state: "muted" },
                { key: "5", value: "300", state: "muted" },
                { key: "6", value: "200", state: "muted" },
                { key: "7", value: "100", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "p", value: "1" }] },
          ],
        },
        {
          title: "100 × 1 = 100",
          body:
            "`prices[0] * amount[0] = 100 * 1 = 100`, so the running total becomes `subtotal = 0 + 100 = 100`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "100", op: "×", right: "1", result: "100" },
            { kind: "vars", items: [{ name: "subtotal", value: "100", state: "active" }] },
          ],
        },
        {
          title: "Next product: 2 → 200",
          body:
            "`j = 1`, product 2. The scan runs again and finds `products[1] = 2`, so the price is 200. Multiply: `200 * 2 = 400`, then `subtotal = 100 + 400 = 500`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "products",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "200", op: "×", right: "2", result: "400" },
            { kind: "calc", left: "100", op: "+", right: "400", result: "500" },
            { kind: "vars", items: [{ name: "subtotal", value: "500", state: "found" }] },
          ],
        },
        {
          title: "served = 1 → no discount",
          body:
            "`1 % 3 = 1`, not zero, so the discount `if` is skipped entirely. This customer pays full price.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "mod",
              right: "3",
              result: "1",
              verdict: "too-small",
              verdictText: "1 ≠ 0 · no discount",
            },
          ],
        },
        {
          title: "Return 500.0",
          body: "The first bill is `500.0`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "500.0", sub: "customer 1 · no discount" }],
        },
        {
          title: "Customer 2: [3, 7] × [10, 10]",
          body:
            "`served = 2`. The scans find 3 at index 2 (price 300) and 7 at index 6 (price 100): `300*10 + 100*10 = 4000`.\n\n`2 % 3 = 2`, so still no discount - the bill is `4000.0`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "products",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 2: "active", 6: "active" },
              pointers: [
                { name: "3", index: 2 },
                { name: "7", index: 6, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3000", op: "+", right: "1000", result: "4000" },
            {
              kind: "vars",
              items: [
                { name: "served", value: "2" },
                { name: "subtotal", value: "4000", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Customer 3: 3 % 3 = 0",
          body:
            "`served = 3`, and `3 % 3 = 0` - the discount branch finally runs.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "mod",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "3rd customer → discount",
            },
          ],
        },
        {
          title: "1600 → 800",
          body:
            "The seven items cost `100 + 200 + 300 + 400 + 300 + 200 + 100 = 1600`. With 50 percent off: `1600 * 0.5 = 800`.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "every item of the 3rd bill",
              entries: [
                { key: "1", value: "100", state: "active" },
                { key: "2", value: "200", state: "active" },
                { key: "3", value: "300", state: "active" },
                { key: "4", value: "400", state: "active" },
                { key: "5", value: "300", state: "active" },
                { key: "6", value: "200", state: "active" },
                { key: "7", value: "100", state: "active" },
              ],
            },
            { kind: "calc", left: "1600", op: "×", right: "0.5", result: "800" },
          ],
        },
        {
          title: "Return 800.0",
          body:
            "The third bill is `800.0`. Correct, but every lookup re-walks the catalog - the next approach removes that inner loop.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "800.0", sub: "third call: 1600 halved" }],
        },
      ],
    },
    {
      id: "hash-map",
      name: "Hash map lookup",
      tagline: "Build product → price once in the constructor, then every lookup is O(1).",
      time: "O(m) setup · O(p) per bill",
      space: "O(m)",
      pseudocode: [
        "price = {p: v for p, v in zip(products, prices)}",
        "served = 0",
        "def getBill(product, amount):",
        "    served += 1",
        "    subtotal = sum(price[p] * a for p, a in zip(product, amount))",
        "    if served % n == 0:",
        "        subtotal *= (100 - discount) / 100",
        "    return subtotal",
      ],
      code: `class Cashier:
    def __init__(self, n, discount, products, prices):
        self.n = n
        self.discount = discount
        self.price = dict(zip(products, prices))
        self.served = 0

    def getBill(self, product, amount):
        self.served += 1
        subtotal = sum(self.price[p] * a for p, a in zip(product, amount))
        if self.served % self.n == 0:
            subtotal *= (100 - self.discount) / 100
        return subtotal`,
      steps: [
        {
          title: "Build the price map once",
          body:
            "`zip(products, prices)` pairs each ID with its price, and `dict` turns those pairs into a hash map. The constructor runs once; every bill afterwards reuses it.\n\nThis is the reference approach: O(m) setup, then O(p) per bill.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "price",
              entries: [
                { key: "1", value: "100", state: "new" },
                { key: "2", value: "200", state: "new" },
                { key: "3", value: "300", state: "new" },
                { key: "4", value: "400", state: "new" },
                { key: "5", value: "300", state: "new" },
                { key: "6", value: "200", state: "new" },
                { key: "7", value: "100", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "discount", value: "50" },
                { name: "served", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Customer 1: served = 1",
          body:
            "First bump the counter: `served = 1`. Then `zip([1, 2], [1, 2])` pairs each product with its amount: `(1, 1)` and `(2, 2)` - one pair per purchased product.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "array", label: "product", values: [1, 2] },
            { kind: "array", label: "amount", values: [1, 2] },
            { kind: "vars", items: [{ name: "served", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Look up, then multiply",
          body:
            "Each ID indexes the map directly - no scan. `price[1] = 100` and `price[2] = 200`, so the products contribute `100 * 1 = 100` and `200 * 2 = 400`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "price",
              entries: [
                { key: "1", value: "100", state: "found" },
                { key: "2", value: "200", state: "found" },
                { key: "3", value: "300", state: "muted" },
                { key: "4", value: "400", state: "muted" },
                { key: "5", value: "300", state: "muted" },
                { key: "6", value: "200", state: "muted" },
                { key: "7", value: "100", state: "muted" },
              ],
            },
            { kind: "calc", left: "100", op: "×", right: "1", result: "100" },
            { kind: "calc", left: "200", op: "×", right: "2", result: "400" },
          ],
        },
        {
          title: "Sum: 100 + 400 = 500",
          body:
            "`sum` adds the two products: `subtotal = 500`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "100", op: "+", right: "400", result: "500" },
            { kind: "vars", items: [{ name: "subtotal", value: "500", state: "found" }] },
          ],
        },
        {
          title: "served = 1 → no discount",
          body:
            "`1 % 3 = 1`, so the `if` is skipped and the subtotal is returned unchanged.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "mod",
              right: "3",
              result: "1",
              verdict: "too-small",
              verdictText: "1 ≠ 0 · full price",
            },
          ],
        },
        {
          title: "Customer 2: 3000 + 1000",
          body:
            "`getBill([3, 7], [10, 10])`: lookups give 300 and 100, so the subtotal is `300*10 + 100*10 = 4000`.\n\n`served = 2` and `2 % 3 = 2` - still no discount, bill `4000.0`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "price",
              entries: [
                { key: "3", value: "300", state: "found" },
                { key: "7", value: "100", state: "found" },
              ],
            },
            { kind: "calc", left: "3000", op: "+", right: "1000", result: "4000" },
            { kind: "vars", items: [{ name: "served", value: "2" }] },
          ],
        },
        {
          title: "Customer 3: served = 3 → discount",
          body:
            "The counter reaches a multiple of `n`: `3 % 3 = 0`. This is the first time the discount branch runs.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "mod",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "3rd customer → discount",
            },
            { kind: "vars", items: [{ name: "served", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Subtotal of the seven items",
          body:
            "`price[1..7]` sums to `100 + 200 + 300 + 400 + 300 + 200 + 100 = 1600` - seven O(1) lookups instead of seven scans.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "price",
              entries: [
                { key: "1", value: "100", state: "active" },
                { key: "2", value: "200", state: "active" },
                { key: "3", value: "300", state: "active" },
                { key: "4", value: "400", state: "active" },
                { key: "5", value: "300", state: "active" },
                { key: "6", value: "200", state: "active" },
                { key: "7", value: "100", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "subtotal", value: "1600", state: "found" }] },
          ],
        },
        {
          title: "Apply 50%: 1600 × 0.5 = 800",
          body:
            "`subtotal *= (100 - 50) / 100` multiplies by `0.5`: the customer pays `800.0`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [{ kind: "calc", left: "1600", op: "×", right: "0.5", result: "800" }],
        },
        {
          title: "Return 800.0",
          body:
            "Every bill is now one pass over its items with constant-time lookups - the optimal shape for this problem.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "800.0",
              sub: "O(m) setup · O(p) per bill",
            },
          ],
        },
      ],
    },
    {
      id: "direct-address-array",
      name: "Direct-address array",
      tagline: "Product IDs are small integers, so index a plain list by ID instead of hashing.",
      time: "O(m) setup · O(p) per bill",
      space: "O(200)",
      pseudocode: [
        "price = [0] * 201            # index = product id",
        "for p, v in zip(products, prices):",
        "    price[p] = v",
        "served = 0",
        "def getBill(product, amount):",
        "    served += 1",
        "    subtotal = sum(price[p] * a for p, a in zip(product, amount))",
        "    if served % n == 0:",
        "        subtotal *= (100 - discount) / 100",
        "    return subtotal",
      ],
      code: `class Cashier:
    def __init__(self, n, discount, products, prices):
        self.n = n
        self.discount = discount
        self.price = [0] * 201
        for p, v in zip(products, prices):
            self.price[p] = v
        self.served = 0

    def getBill(self, product, amount):
        self.served += 1
        subtotal = sum(self.price[p] * a for p, a in zip(product, amount))
        if self.served % self.n == 0:
            subtotal *= (100 - self.discount) / 100
        return subtotal`,
      steps: [
        {
          title: "Index by product ID",
          body:
            "Product IDs are bounded (`1 <= products[i] <= 200`), so a 201-slot list can map ID → price by direct indexing. `price[5]` is simply the 5th slot - no hashing, no search.\n\nAll slots start at 0.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "price",
              values: [0, 100, 200, 300, 400, 300, 200, 100],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "muted" },
              caption: "index = product ID · only slots 0..7 shown of 201",
            },
          ],
        },
        {
          title: "Fill it: price[3] = 300",
          body:
            "The constructor walks the parallel lists once: `for p, v in zip(products, prices): price[p] = v`.\n\nProduct 3 has price 300, so slot 3 is written - the other slots are untouched.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "price",
              values: [0, 100, 200, 300, 400, 300, 200, 100],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 3: "active" },
              pointers: [{ name: "p", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "3" },
                { name: "v", value: "300" },
              ],
            },
          ],
        },
        {
          title: "Lookup is one index",
          body:
            "For a bill item with ID 7 and amount 10: `price[7] = 100`, so it contributes `100 * 10 = 1000`. One list access replaces the whole inner scan of the first approach.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "price",
              values: [0, 100, 200, 300, 400, 300, 200, 100],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 7: "found" },
              pointers: [{ name: "p", index: 7 }],
            },
            { kind: "calc", left: "100", op: "×", right: "10", result: "1000" },
          ],
        },
        {
          title: "Customer 3: subtotal 1600",
          body:
            "Third customer, so `served = 3`. Summing the seven items: `100 + 200 + 300 + 400 + 300 + 200 + 100 = 1600`, each term one array access.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "price",
              values: [0, 100, 200, 300, 400, 300, 200, 100],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 1: "active", 2: "active", 3: "active", 4: "active", 5: "active", 6: "active", 7: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "served", value: "3" },
                { name: "subtotal", value: "1600", state: "found" },
              ],
            },
          ],
        },
        {
          title: "3 % 3 = 0 → discount",
          body: "A multiple of `n` - the discount branch runs.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "mod",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "3rd customer → discount",
            },
          ],
        },
        {
          title: "1600 × 0.5 = 800",
          body: "`(100 - 50) / 100 = 0.5`, so the customer pays `800.0`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [{ kind: "calc", left: "1600", op: "×", right: "0.5", result: "800" }],
        },
        {
          title: "Return 800.0",
          body:
            "Same complexity as the hash map, but with the smallest constant: an integer index into a list is the cheapest lookup there is.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "800.0",
              sub: "O(m) setup · O(p) per bill",
            },
          ],
        },
      ],
    },
  ],
};
