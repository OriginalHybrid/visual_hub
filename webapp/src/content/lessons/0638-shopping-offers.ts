import type { Lesson } from "../../lib/types";

export const shoppingOffers: Lesson = {
  question: 638,
  statement:
    "A shop sells `n` items with prices `price[i]`. Some `special` offers bundle items cheaper: `special[j] = [q0, q1, …, q(n-1), cost]` means you get `q0` of item 0, `q1` of item 1, … for `cost`. Given how many of each item you `needs`, return the minimum cost to buy exactly that many. Each offer may be used any number of times, but only if it does not exceed what you still need - you never buy extra items.",
  example: {
    input: "price = [2, 5], special = [[3, 0, 5], [1, 2, 10]], needs = [3, 2]",
    output: "14",
    explanation:
      "Take offer [1, 2] for 10, then buy the 2 remaining item-0s at 2 each: 10 + 4 = 14. Without offers: 3·2 + 2·5 = 16.",
  },
  tags: ["Array", "Dynamic Programming", "Backtracking", "Memoization"],
  approaches: [
    {
      id: "recurse-offers",
      name: "Recurse over offers",
      tagline: "For each offer decide: skip it, or take it (again) if it fits - and pay full price when offers run out.",
      time: "Exponential (no memo)",
      space: "O(m + Σ needs) stack",
      pseudocode: [
        "def shop(i, needs):",
        "    if i == len(special):",
        "        return sum(price[j] * needs[j] for j)",
        "    best = shop(i + 1, needs)          # skip offer i",
        "    rest = needs - special[i]         # or take it",
        "    if all(r >= 0 for r in rest):",
        "        best = min(best, special[i][-1] + shop(i, rest))",
        "    return best",
        "return shop(0, needs)",
      ],
      code: `def shopping_offers(price, special, needs):
    def shop(i, needs):
        if i == len(special):
            return sum(p * q for p, q in zip(price, needs))
        best = shop(i + 1, needs)
        rest = [needs[j] - special[i][j] for j in range(len(needs))]
        if all(r >= 0 for r in rest):
            best = min(best, special[i][-1] + shop(i, rest))
        return best
    return shop(0, needs)`,
      steps: [
        {
          title: "shop(0, [3,2]): skip offer 0",
          body:
            "`shop(i, needs)` is the cheapest way to satisfy `needs` using offers `i … m-1`; paying full price for the rest is always allowed. The first branch is the lazy one: skip offer `i` and let the next level decide.\n\nWith `i = 0` and `needs = [3, 2]` this sets `best = shop(1, [3, 2])` - nothing has been bought yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "needs",
              values: [3, 2],
              indexLabels: ["A", "B"],
              states: { 0: "active", 1: "active" },
              caption: "item A costs 2, item B costs 5",
            },
            {
              kind: "matrix",
              label: "special",
              rows: [
                [3, 0, 5],
                [1, 2, 10],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "each row: A, B, then the offer's price",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "shop(1, [3,2])", args: "skipping offer 0", state: "active" },
                { name: "shop(0, [3,2])", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "shop(1, [3,2]): skip offer 1 too",
          body:
            "One level down the same line runs again: `best = shop(2, [3, 2])`. Skipping every offer is the path that walks off the end of the list.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "special",
              rows: [
                [3, 0, 5],
                [1, 2, 10],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "shop(2, [3,2])", args: "no offers left", state: "active" },
                { name: "shop(1, [3,2])", args: "waiting", state: "waiting" },
                { name: "shop(0, [3,2])", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "No offers left → full price 16",
          body:
            "`i == len(special)` becomes `2 == 2` → true. Pay the regular price for everything still needed: `3·2 + 2·5 = 6 + 10 = 16`.\n\nSo the all-skip branch is worth 16 - the first `best` that every caller above can compare against.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "needs",
              values: [3, 2],
              indexLabels: ["A", "B"],
              states: { 0: "visited", 1: "visited" },
            },
            { kind: "calc", label: "regular price", left: "3·2 + 2·5", op: "=", right: "6 + 10", result: "16" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "shop(2, [3,2])", args: "return 16", state: "returning" },
                { name: "shop(1, [3,2])", args: "waiting", state: "waiting" },
                { name: "shop(0, [3,2])", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back in shop(1): take offer 1",
          body:
            "`shop(1, [3,2])` resumes with `best = 16`. Now the other branch: use offer `[1, 2]` for 10. Subtract its items from the needs: `[3,2] − [1,2] = [2,0]`.\n\nThat subtraction is just arithmetic - whether the offer is allowed is decided next.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "special",
              rows: [
                [3, 0, 5],
                [1, 2, 10],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            { kind: "calc", label: "needs − offer", left: "[3,2]", op: "−", right: "[1,2]", result: "[2,0]" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "16" },
                { name: "rest", value: "(2, 0)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "No negative → affordable, recurse",
          body:
            "Every entry of `[2, 0]` is ≥ 0, so the offer fits. Recurse with the **same** offer index - offers may repeat - and add the offer's price: the candidate is `10 + shop(1, [2,0])`.\n\n`best` will become the smaller of 16 and that candidate.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "all(r >= 0)", value: "true", state: "found" },
                { name: "candidate", value: "10 + shop(1, [2,0])" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "shop(1, [2,0])", args: "after taking offer 1", state: "active" },
                { name: "shop(1, [3,2])", args: "waiting", state: "waiting" },
                { name: "shop(0, [3,2])", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "shop(1, [2,0]): base case = 4",
          body:
            "Inside the new call, skipping offer 1 again reaches the end of the offer list. The base case charges full price: `2·2 + 0·5 = 4`.\n\nSo `best = 4` before anything else is tried here.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "needs",
              values: [2, 0],
              indexLabels: ["A", "B"],
              states: { 0: "visited", 1: "visited" },
            },
            { kind: "calc", label: "regular price", left: "2·2 + 0·5", op: "=", right: "4 + 0", result: "4" },
          ],
        },
        {
          title: "Offer 1 on [2,0]: [1,−2] → reject",
          body:
            "Try offer `[1, 2]` once more: `[2,0] − [1,2] = [1,−2]`. The `−2` means the offer asks for two B's we do not have, so it is skipped and `shop(1, [2,0])` returns 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "needs − offer", left: "[2,0]", op: "−", right: "[1,2]", result: "[1,−2]", verdict: "too-big", verdictText: "negative → offer rejected" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "shop(1, [2,0])", args: "return 4", state: "returning" },
                { name: "shop(1, [3,2])", args: "waiting", state: "waiting" },
                { name: "shop(0, [3,2])", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "min(16, 10 + 4) = 14",
          body:
            "The recursion returned 4, so taking offer 1 costs `10 + 4 = 14`. Compare with the skip branch: `best = min(16, 14) = 14`.\n\n`shop(1, [3,2])` returns 14 to its caller.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "candidate", left: "10", op: "+", right: "4", result: "14" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "14", state: "found" },
                { name: "min(16, 14)", value: "14" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "shop(1, [3,2])", args: "return 14", state: "returning" },
                { name: "shop(0, [3,2])", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "shop(0): take offer 0",
          body:
            "Back at the top with `best = 14`. Try offer 0: `[3,2] − [3,0] = [0,2]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "special",
              rows: [
                [3, 0, 5],
                [1, 2, 10],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "calc", label: "needs − offer", left: "[3,2]", op: "−", right: "[3,0]", result: "[0,2]" },
            { kind: "vars", items: [{ name: "best", value: "14" }] },
          ],
        },
        {
          title: "Fits → 5 + shop(0, [0,2])",
          body:
            "No negatives again, so recurse: `5 + shop(0, [0,2])`. Note the offer index stays 0 - in the worst case the same offer keeps being taken until the needs run out.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "all(r >= 0)", value: "true", state: "found" },
                { name: "candidate", value: "5 + shop(0, [0,2])" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "shop(0, [0,2])", args: "after taking offer 0", state: "active" },
                { name: "shop(0, [3,2])", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "shop(0, [0,2]) → 10",
          body:
            "Skipping down to `shop(2, [0,2])` gives the base case `0·2 + 2·5 = 10`. Neither offer fits on the way back up: `[0,2] − [3,0] = [−3,2]` and `[0,2] − [1,2] = [−1,0]`.\n\nSo this whole branch returns 10 and the candidate for offer 0 is `5 + 10 = 15`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "regular price", left: "0·2 + 2·5", op: "=", right: "0 + 10", result: "10" },
            { kind: "calc", left: "[0,2]", op: "−", right: "[1,2]", result: "[−1,0]", verdict: "too-big", verdictText: "reject" },
            { kind: "calc", left: "[0,2]", op: "−", right: "[3,0]", result: "[−3,2]", verdict: "too-big", verdictText: "reject" },
          ],
        },
        {
          title: "min(14, 15) = 14 → answer",
          body:
            "Offer 0's branch costs `5 + 10 = 15`, worse than the 14 we already had. So `shop(0, [3,2]) = min(14, 15) = 14`.\n\nEvery combination was explored, so 14 really is the cheapest basket: one offer `[1,2]` plus two single A's.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "candidate", left: "5", op: "+", right: "10", result: "15" },
            { kind: "vars", items: [{ name: "best = min(14, 15)", value: "14", state: "found" }] },
            { kind: "answer", label: "return", value: "14", sub: "10 (offer [1,2]) + 2·2" },
          ],
        },
      ],
    },
    {
      id: "memo-needs",
      name: "Memoized DFS over needs",
      tagline: "Stop choosing offers in a fixed order: from any needs vector take the cheapest of full price or one offer + the best of the remainder, and cache it.",
      time: "O(m · n · Π(needs[j]+1))",
      space: "O(Π(needs[j]+1))",
      pseudocode: [
        "memo = {}",
        "def solve(needs):",
        "    if needs in memo: return memo[needs]",
        "    best = regular(needs)",
        "    for offer in special:",
        "        rest = needs - offer[:-1]",
        "        if all(r >= 0 for r in rest):",
        "            best = min(best, offer[-1] + solve(rest))",
        "    memo[needs] = best",
        "    return best",
        "return solve(tuple(needs))",
      ],
      code: `def shopping_offers(price, special, needs):
    memo = {}
    def solve(needs):
        if needs in memo:
            return memo[needs]
        best = sum(p * q for p, q in zip(price, needs))
        for offer in special:
            rest = tuple(needs[j] - offer[j] for j in range(len(needs)))
            if all(r >= 0 for r in rest):
                best = min(best, offer[-1] + solve(rest))
        memo[needs] = best
        return best
    return solve(tuple(needs))`,
      steps: [
        {
          title: "solve((3,2)): memo miss",
          body:
            "The previous approach re-solved the same `needs` vector over and over, because offer order does not matter to the final cost. `memo` remembers each answer by its vector.\n\nFirst call: `(3, 2)` is not in `memo`, so we compute it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "needs",
              values: [3, 2],
              indexLabels: ["A", "B"],
              states: { 0: "active", 1: "active" },
            },
            { kind: "hash", label: "memo (needs → cost)", entries: [], emptyHint: "nothing cached yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve((3,2))", args: "memo miss", state: "active" }],
            },
          ],
        },
        {
          title: "Regular price first: 16",
          body:
            "Before any offer, price the whole basket at full price: `3·2 + 2·5 = 6 + 10 = 16`. This is always a valid upper bound - and often already optimal.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "regular price", left: "3·2 + 2·5", op: "=", right: "6 + 10", result: "16" },
            { kind: "vars", items: [{ name: "best", value: "16", state: "active" }] },
          ],
        },
        {
          title: "Offer 0: [3,2] − [3,0] = [0,2]",
          body:
            "Now try each offer in turn. Offer 0 is `[3, 0]` for 5: subtract it from the needs to get the remainder `[0, 2]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "special",
              rows: [
                [3, 0, 5],
                [1, 2, 10],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "calc", label: "needs − offer", left: "[3,2]", op: "−", right: "[3,0]", result: "[0,2]" },
          ],
        },
        {
          title: "Fits → 5 + solve((0,2))",
          body:
            "`[0, 2]` has no negative entry, so the offer can be taken. Its branch is worth `5 + solve((0, 2))` - one recursive call on a smaller vector.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [{ name: "all(r >= 0)", value: "true", state: "found" }, { name: "candidate", value: "5 + solve((0,2))" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve((0,2))", args: "after offer 0", state: "active" },
                { name: "solve((3,2))", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "solve((0,2)): regular is 10",
          body:
            "A new vector, another memo miss. Full price for `(0, 2)` is `0·2 + 2·5 = 10`, so `best = 10` here.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "needs",
              values: [0, 2],
              indexLabels: ["A", "B"],
              states: { 0: "muted", 1: "active" },
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "(0,2) not cached yet" },
            { kind: "calc", left: "0·2 + 2·5", op: "=", right: "0 + 10", result: "10" },
          ],
        },
        {
          title: "Neither offer fits (0,2)",
          body:
            "Offer 0 needs `[3,0]`: `[0,2] − [3,0] = [−3,2]`. Offer 1 needs `[1,2]`: `[0,2] − [1,2] = [−1,0]`. Both go negative, so both are rejected and `best` stays 10.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "[0,2]", op: "−", right: "[3,0]", result: "[−3,2]", verdict: "too-big", verdictText: "reject" },
            { kind: "calc", left: "[0,2]", op: "−", right: "[1,2]", result: "[−1,0]", verdict: "too-big", verdictText: "reject" },
          ],
        },
        {
          title: "memo[(0,2)] = 10 → best = 15",
          body:
            "Store the answer: `memo[(0, 2)] = 10`. Back in `solve((3,2))` the candidate is `5 + 10 = 15`, so `best = min(16, 15) = 15`.\n\nAny later request for `(0, 2)` - in any order of offers - is now a single dictionary lookup.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "(0,2)", value: "10", state: "new" }] },
            { kind: "calc", label: "candidate", left: "5", op: "+", right: "10", result: "15" },
            { kind: "vars", items: [{ name: "best = min(16, 15)", value: "15", state: "active" }] },
          ],
        },
        {
          title: "Offer 1: [3,2] − [1,2] = [2,0]",
          body:
            "Continue the loop with offer 1: `[3,2] − [1,2] = [2,0]` - no negatives, so recurse.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "special",
              rows: [
                [3, 0, 5],
                [1, 2, 10],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            { kind: "calc", label: "needs − offer", left: "[3,2]", op: "−", right: "[1,2]", result: "[2,0]" },
            { kind: "vars", items: [{ name: "best", value: "15" }] },
          ],
        },
        {
          title: "Fits → 10 + solve((2,0))",
          body: "Affordable, so the candidate becomes `10 + solve((2, 0))`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve((2,0))", args: "after offer 1", state: "active" },
                { name: "solve((3,2))", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "solve((2,0)): regular = 4",
          body: "Another miss, another full-price baseline: `2·2 + 0·5 = 4`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "needs",
              values: [2, 0],
              indexLabels: ["A", "B"],
              states: { 0: "active", 1: "muted" },
            },
            { kind: "calc", left: "2·2 + 0·5", op: "=", right: "4 + 0", result: "4" },
          ],
        },
        {
          title: "Both offers fail → memo[(2,0)] = 4",
          body:
            "`[2,0] − [3,0] = [−1,0]` and `[2,0] − [1,2] = [1,−2]` both contain a negative, so no offer fits. Store and return 4.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "[2,0]", op: "−", right: "[3,0]", result: "[−1,0]", verdict: "too-big", verdictText: "reject" },
            { kind: "calc", left: "[2,0]", op: "−", right: "[1,2]", result: "[1,−2]", verdict: "too-big", verdictText: "reject" },
            { kind: "hash", label: "memo", entries: [{ key: "(0,2)", value: "10" }, { key: "(2,0)", value: "4", state: "new" }] },
          ],
        },
        {
          title: "min(15, 14) = 14 → answer",
          body:
            "The last candidate is `10 + 4 = 14`, so `best = min(15, 14) = 14` and `memo[(3,2)] = 14`.\n\nEvery distinct needs vector is solved once; there are at most `(3+1)·(2+1) = 12` of them here.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "candidate", left: "10", op: "+", right: "4", result: "14" },
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "(3,2)", value: "14", state: "found" },
                { key: "(0,2)", value: "10", state: "found" },
                { key: "(2,0)", value: "4", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "14", sub: "memoized DFS · 12 states at most" },
          ],
        },
      ],
    },
    {
      id: "prune-memo",
      name: "Prune useless offers + memo",
      tagline: "An offer that costs at least as much as its items at full price can never help - drop it, then run the memoized DFS on what is left.",
      time: "O(m′ · n · Π(needs[j]+1))",
      space: "O(Π(needs[j]+1))",
      pseudocode: [
        "useful = []",
        "for o in special:",
        "    if o[-1] < sum(price[j] * o[j] for j): useful.append(o)",
        "memo = {}",
        "def solve(needs):",
        "    if needs in memo: return memo[needs]",
        "    best = regular(needs)",
        "    for offer in useful:",
        "        rest = needs - offer[:-1]",
        "        if all(r >= 0 for r in rest):",
        "            best = min(best, offer[-1] + solve(rest))",
        "    memo[needs] = best",
        "    return best",
        "return solve(tuple(needs))",
      ],
      code: `def shopping_offers(price, special, needs):
    useful = []
    for o in special:
        if o[-1] < sum(p * q for p, q in zip(price, o[:-1])):
            useful.append(o)
    memo = {}
    def solve(needs):
        if needs in memo:
            return memo[needs]
        best = sum(p * q for p, q in zip(price, needs))
        for offer in useful:
            rest = tuple(needs[j] - offer[j] for j in range(len(needs)))
            if all(r >= 0 for r in rest):
                best = min(best, offer[-1] + solve(rest))
        memo[needs] = best
        return best
    return solve(tuple(needs))`,
      steps: [
        {
          title: "Offer 0: 3·2 + 0·5 = 6 vs 5",
          body:
            "An offer is only worth trying if it is cheaper than buying its contents normally. For offer 0 the items alone cost `3·2 + 0·5 = 6`, and the offer asks 5.\n\n`6 > 5`, so it saves one unit - keep it. If it had cost 6 or more, taking it could never beat the regular price and we would drop it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "special",
              rows: [
                [3, 0, 5],
                [1, 2, 10],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "vars", items: [{ name: "regular(offer 0)", value: "3·2 + 0·5 = 6" }, { name: "offer price", value: "5" }] },
            { kind: "calc", left: "6", op: ">", right: "5", result: "True", verdict: "match", verdictText: "keep offer 0" },
          ],
        },
        {
          title: "Offer 1: 1·2 + 2·5 = 12 vs 10",
          body:
            "Same test for offer 1: its items cost `1·2 + 2·5 = 12` at full price, the offer is 10. `12 > 10` → keep.\n\nBoth offers survive, so this example explores the same tree - but in general pruning removes whole branches before the DFS starts.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "special",
              rows: [
                [3, 0, 5],
                [1, 2, 10],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            { kind: "vars", items: [{ name: "regular(offer 1)", value: "1·2 + 2·5 = 12" }, { name: "offer price", value: "10" }] },
            { kind: "calc", left: "12", op: ">", right: "10", result: "True", verdict: "match", verdictText: "keep offer 1" },
          ],
        },
        {
          title: "solve((3,2)): regular 16, then offers",
          body:
            "The DFS is exactly the memoized one from the previous approach, now looping over `useful` only. Start with `best = 16` and an empty `memo`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "needs",
              values: [3, 2],
              indexLabels: ["A", "B"],
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", label: "regular price", left: "3·2 + 2·5", op: "=", right: "6 + 10", result: "16" },
            { kind: "hash", label: "memo", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "Offer 0 → solve((0,2)) = 10 → 15",
          body:
            "`[3,2] − [3,0] = [0,2]` fits. Solving `(0, 2)`: regular is 10 and neither offer fits, so it returns 10. Candidate: `5 + 10 = 15`; `memo[(0,2)] = 10`, `best = min(16, 15) = 15`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "[3,2]", op: "−", right: "[3,0]", result: "[0,2]" },
            { kind: "calc", label: "solve((0,2))", left: "0·2 + 2·5", op: "=", right: "10", result: "10" },
            { kind: "calc", label: "candidate", left: "5", op: "+", right: "10", result: "15" },
            { kind: "vars", items: [{ name: "best", value: "15", state: "active" }] },
          ],
        },
        {
          title: "Offer 1 → solve((2,0)) = 4 → 14",
          body:
            "`[3,2] − [1,2] = [2,0]` fits. `(2, 0)` costs 4 at most - regular `2·2`, no offer fits - so the candidate is `10 + 4 = 14` and `best = min(15, 14) = 14`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "[3,2]", op: "−", right: "[1,2]", result: "[2,0]" },
            { kind: "calc", label: "solve((2,0))", left: "2·2 + 0·5", op: "=", right: "4", result: "4" },
            { kind: "calc", label: "candidate", left: "10", op: "+", right: "4", result: "14" },
            { kind: "vars", items: [{ name: "best", value: "14", state: "found" }] },
          ],
        },
        {
          title: "memo[(3,2)] = 14 → answer",
          body:
            "No offer left to try, so store the winner and return it: `memo[(3,2)] = 14`.\n\nWith the pruning the loop per state is shorter, and hopeless offers never create states at all - the fastest of the three approaches.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "(3,2)", value: "14", state: "found" },
                { key: "(0,2)", value: "10", state: "found" },
                { key: "(2,0)", value: "4", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "14", sub: "pruned offers + memo" },
          ],
        },
      ],
    },
  ],
};
