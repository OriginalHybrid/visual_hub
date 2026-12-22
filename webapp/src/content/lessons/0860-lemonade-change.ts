import type { Lesson } from "../../lib/types";

export const lemonadeChange: Lesson = {
  question: 860,
  statement:
    "At a lemonade stand each lemonade costs `$5`. Customers queue up and each pays with a `$5`, `$10` or `$20` bill. You start with an empty cash box and must give every customer their exact change before serving the next one - return `true` if all customers can be served.",
  example: {
    input: "bills = [5,5,5,10,20]",
    output: "true",
    explanation:
      "The $10 customer gets one $5 back, then the $20 customer gets a $10 and a $5.",
  },
  tags: ["Array", "Greedy", "Simulation"],
  approaches: [
    {
      id: "subset-search",
      name: "Try every change combination",
      tagline:
        "Keep the collected bills in a list and search every subset for one that adds up to the change owed.",
      time: "O(n · 2ⁿ) per customer",
      space: "O(n)",
      pseudocode: [
        "till = []",
        "for bill in bills:",
        "    change = bill - 5",
        "    paid = (change == 0)",
        "    for every subset mask of till:",
        "        if paid: break",
        "        total = sum of bills in mask",
        "        if total == change:",
        "            remove those bills from till",
        "            paid = True",
        "    if not paid:",
        "        return False",
        "    till.append(bill)",
        "return True",
      ],
      code: `def lemonade_change(bills):
    till = []
    for bill in bills:
        change = bill - 5
        paid = change == 0
        for mask in range(1, 1 << len(till)):
            if paid:
                break
            total = sum(till[k] for k in range(len(till)) if mask >> k & 1)
            if total == change:
                for k in range(len(till) - 1, -1, -1):
                    if mask >> k & 1:
                        till.pop(k)
                paid = True
        if not paid:
            return False
        till.append(bill)
    return True`,
      steps: [
        {
          title: "Customer 1 pays $5",
          body:
            "Each customer hands over one bill and is owed `bill - 5` back. The first bill is $5, so the change owed is `5 - 5 = 0`.\n\nThe till starts empty - there is nothing to search yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "bills",
              values: [5, 5, 5, 10, 20],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "till", entries: [], emptyHint: "empty" },
            { kind: "calc", left: "5", op: "−", right: "5", result: "0" },
          ],
        },
        {
          title: "Change 0 → no search",
          body:
            "With zero change `paid` is already True, so the subset loop breaks immediately and the $5 simply joins the till. The next two customers pay $5 as well, so after three bills the till holds `[5, 5, 5]`.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "bills",
              values: [5, 5, 5, 10, 20],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "hash", label: "till", entries: [{ key: "5", value: "× 3" }] },
          ],
        },
        {
          title: "Customer 4 pays $10",
          body:
            "Now `change = 10 - 5 = 5` - real change is owed, so the subset search runs over the till `[5, 5, 5]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "bills",
              values: [5, 5, 5, 10, 20],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "hash", label: "till", entries: [{ key: "5", value: "× 3" }] },
            { kind: "calc", left: "10", op: "−", right: "5", result: "5" },
          ],
        },
        {
          title: "Mask 001 sums to 5",
          body:
            "Masks are tried from 1 upward; bit `k` marks the bill at index `k` as used. Mask `001` selects the first $5 bill and its sum is 5 - exactly the change.\n\nThat bill is removed (the till drops to `[5, 5]`) and `paid` becomes True.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "till",
              entries: [{ key: "5", value: "× 2" }],
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "001" },
                { name: "total", value: "5" },
                { name: "change", value: "5" },
              ],
            },
            {
              kind: "calc",
              left: "5",
              op: "==",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "mask 001 makes the change",
            },
          ],
        },
        {
          title: "Customer 5 pays $20",
          body:
            "The last customer needs `20 - 5 = 15`. The till is now `[5, 5, 10]` - the $10 bill was added after the previous customer was served.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "bills",
              values: [5, 5, 5, 10, 20],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "hash",
              label: "till",
              entries: [
                { key: "5", value: "× 2" },
                { key: "10", value: "× 1" },
              ],
            },
            { kind: "calc", left: "20", op: "−", right: "5", result: "15" },
          ],
        },
        {
          title: "Masks 1-4 fall short",
          body:
            "`001` and `010` sum to 5, `011` sums to 10, `100` sums to 10 - none reaches 15. Every mask is distinct, so no bill is ever used twice.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "subset sums",
              entries: [
                { key: "001", value: "5", state: "muted" },
                { key: "010", value: "5", state: "muted" },
                { key: "011", value: "10", state: "muted" },
                { key: "100", value: "10", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "change", value: "15" }] },
          ],
        },
        {
          title: "Mask 101 = 5 + 10 → pay",
          body:
            "Mask `101` uses bills 0 and 2: `5 + 10 = 15`, exactly the change. Both bills leave the till, which keeps only the other $5.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "till",
              entries: [{ key: "5", value: "× 1", state: "found" }],
            },
            {
              kind: "calc",
              left: "10",
              op: "+",
              right: "5",
              result: "15",
              verdict: "match",
              verdictText: "mask 101 pays the change",
            },
          ],
        },
        {
          title: "Every customer served",
          body:
            "All five customers got their change, so the function returns True.\n\nThe search is correct but wasteful: it re-scans the whole till for every customer. The greedy approaches need only counters.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "bills",
              values: [5, 5, 5, 10, 20],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "all customers served" },
          ],
        },
      ],
    },
    {
      id: "greedy-counts",
      name: "Greedy with bill counts",
      tagline:
        "Count each bill in a dictionary and pay change with the largest coins first - the standard coin-greedy loop.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "counts = {5: 0, 10: 0, 20: 0}",
        "for bill in bills:",
        "    counts[bill] += 1",
        "    change = bill - 5",
        "    for coin in (20, 10, 5):",
        "        if change == 0: break",
        "        if change >= coin:",
        "            take = min(counts[coin], change // coin)",
        "            counts[coin] -= take",
        "            change -= coin * take",
        "    if change != 0:",
        "        return False",
        "return True",
      ],
      code: `def lemonade_change(bills):
    counts = {5: 0, 10: 0, 20: 0}
    for bill in bills:
        counts[bill] += 1
        change = bill - 5
        for coin in (20, 10, 5):
            if change == 0:
                break
            if change >= coin:
                take = min(counts[coin], change // coin)
                counts[coin] -= take
                change -= coin * take
        if change != 0:
            return False
    return True`,
      steps: [
        {
          title: "First three customers pay $5",
          body:
            "The greedy version keeps a count per bill. After the first three customers `counts = {5: 3, 10: 0, 20: 0}`. Each time `change = 5 - 5 = 0`, so the coin loop breaks before taking anything.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "5", value: "3" },
                { key: "10", value: "0" },
                { key: "20", value: "0" },
              ],
            },
            { kind: "calc", left: "5", op: "−", right: "5", result: "0" },
          ],
        },
        {
          title: "$10 arrives: change = 5",
          body:
            "The $10 bill is added to the counts and the change owed is computed: `10 - 5 = 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bills",
              values: [5, 5, 5, 10, 20],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "5", value: "3" },
                { key: "10", value: "1" },
                { key: "20", value: "0" },
              ],
            },
            { kind: "calc", left: "10", op: "−", right: "5", result: "5" },
          ],
        },
        {
          title: "Coins 20 and 10 are too big",
          body:
            "The coin loop goes from largest to smallest. For the $20 coin `5 >= 20` is False, and for $10 `5 >= 10` is False - only the $5 coin can help.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "coin 20", value: "5 < 20 · skip", state: "muted" },
                { name: "coin 10", value: "5 < 10 · skip", state: "muted" },
                { name: "coin 5", value: "5 ≥ 5 · take", state: "active" },
              ],
            },
            {
              kind: "calc",
              left: "5",
              op: "<",
              right: "10",
              result: "True",
              verdict: "too-small",
              verdictText: "change is smaller than both coins",
            },
          ],
        },
        {
          title: "Take one $5: min(3, 1) = 1",
          body:
            "For the $5 coin, `take = min(counts[5], 5 // 5) = min(3, 1) = 1`. Give that bill back: `counts[5]` becomes 2 and the change drops to `5 - 5 = 0`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "5", value: "2", state: "active" },
                { key: "10", value: "1" },
                { key: "20", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "take", value: "min(3, 1) = 1" }] },
            { kind: "calc", left: "5", op: "−", right: "5", result: "0" },
          ],
        },
        {
          title: "$20 arrives: change = 15",
          body: "The last customer pays $20, so `change = 20 - 5 = 15`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bills",
              values: [5, 5, 5, 10, 20],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "5", value: "2" },
                { key: "10", value: "1" },
                { key: "20", value: "1" },
              ],
            },
            { kind: "calc", left: "20", op: "−", right: "5", result: "15" },
          ],
        },
        {
          title: "Coin 10: min(1, 1) = 1",
          body:
            "The $20 coin is too big for 15, but $10 fits: `take = min(1, 15 // 10) = 1`. Give it back - `counts[10]` becomes 0 and the change drops to `15 - 10 = 5`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "5", value: "2" },
                { key: "10", value: "0", state: "active" },
                { key: "20", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "take", value: "min(1, 1) = 1" }] },
            { kind: "calc", left: "15", op: "−", right: "10", result: "5" },
          ],
        },
        {
          title: "Coin 5: min(2, 1) = 1",
          body:
            "One more $5 coin: `take = min(2, 5 // 5) = 1`. The change is now `5 - 5 = 0` and the till keeps `counts = {5: 1, 10: 0, 20: 1}`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "5", value: "1", state: "active" },
                { key: "10", value: "0" },
                { key: "20", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "take", value: "min(2, 1) = 1" }] },
            { kind: "calc", left: "5", op: "−", right: "5", result: "0" },
          ],
        },
        {
          title: "All change paid → True",
          body:
            "After every customer `change` reached 0, so the final check `if change != 0` never fires and the function returns True.\n\nLargest coin first is the right greedy order here: a $10 bill is only ever useful for a $20 customer, while $5 bills are needed by everyone.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "counts (final)",
              entries: [
                { key: "5", value: "1" },
                { key: "10", value: "0" },
                { key: "20", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "greedy from the largest coin" },
          ],
        },
      ],
    },
    {
      id: "two-counters",
      name: "Two counters",
      tagline:
        "Only $5 and $10 bills can ever be given back - track two counters and prefer $10 + $5 for a $20.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "five = ten = 0",
        "for bill in bills:",
        "    change = bill - 5",
        "    if bill == 5:",
        "        five += 1",
        "    elif bill == 10:",
        "        if five == 0: return False",
        "        five -= 1",
        "        ten += 1",
        "    else:                    # bill == 20",
        "        if ten > 0 and five > 0:",
        "            ten -= 1",
        "            five -= 1",
        "        elif five >= 3:",
        "            five -= 3",
        "        else:",
        "            return False",
        "return True",
      ],
      code: `def lemonade_change(bills):
    five = ten = 0
    for bill in bills:
        change = bill - 5
        if bill == 5:
            five += 1
        elif bill == 10:
            if five == 0:
                return False
            five -= 1
            ten += 1
        else:
            if ten > 0 and five > 0:
                ten -= 1
                five -= 1
            elif five >= 3:
                five -= 3
            else:
                return False
    return True`,
      steps: [
        {
          title: "Customer 1: change = 0",
          body:
            "The optimal version tracks only `five` and `ten` - $20 bills are never handed back as change. The first customer owes `5 - 5 = 0`, so there is nothing to decide yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "bills",
              values: [5, 5, 5, 10, 20],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "five", value: "0" },
                { name: "ten", value: "0" },
              ],
            },
            { kind: "calc", left: "5", op: "−", right: "5", result: "0" },
          ],
        },
        {
          title: "Three $5 bills → five = 3",
          body:
            "Each $5 customer simply adds a bill: after three of them `five = 3` and `ten = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bills",
              values: [5, 5, 5, 10, 20],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "five", value: "3" },
                { name: "ten", value: "0" },
              ],
            },
          ],
        },
        {
          title: "$10: change = 5",
          body: "A $10 bill is owed `10 - 5 = 5` back - one $5 bill.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "bills",
              values: [5, 5, 5, 10, 20],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "five", value: "3" },
                { name: "ten", value: "0" },
              ],
            },
            { kind: "calc", left: "10", op: "−", right: "5", result: "5" },
          ],
        },
        {
          title: "Pay one $5 → five = 2, ten = 1",
          body:
            "`five = 3` is not 0, so the $5 is handed back: `five` drops to 2. The $10 bill itself stays in the box, so `ten` becomes 1.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "bills",
              values: [5, 5, 5, 10, 20],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "five", value: "2", state: "active" },
                { name: "ten", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "$20: change = 15",
          body: "The last customer needs `20 - 5 = 15` - the hardest change to make.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "bills",
              values: [5, 5, 5, 10, 20],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "five", value: "2" },
                { name: "ten", value: "1" },
              ],
            },
            { kind: "calc", left: "20", op: "−", right: "5", result: "15" },
          ],
        },
        {
          title: "Prefer $10 + $5 over three $5s",
          body:
            "Both counters are positive, so give the $10 and one $5: `10 + 5 = 15`. `ten` becomes 0 and `five` becomes 1.\n\nIf there were no $10, the `elif five >= 3` branch would pay three $5s instead.",
          pseudoLine: 11,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Why spend the $10 first?",
            text: "A $5 bill is useful for both $10 and $20 customers, a $10 bill only for $20 customers. Saving the more flexible bill is always at least as good.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "ten > 0 and five > 0", value: "True → give 10 + 5", state: "found" },
                { name: "five", value: "2 → 1" },
                { name: "ten", value: "1 → 0" },
              ],
            },
            {
              kind: "calc",
              left: "10",
              op: "+",
              right: "5",
              result: "15",
              verdict: "match",
              verdictText: "exactly the change owed",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Every customer was served and no counter ever went negative, so the function returns True. After the last customer `five = 1` and `ten = 0` - two counters were enough for the whole queue.",
          pseudoLine: 18,
          codeLine: 20,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "five", value: "1" },
                { name: "ten", value: "0" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
