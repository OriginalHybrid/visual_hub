import type { Lesson } from "../../lib/types";

export const closestDessertCost: Lesson = {
  question: 1774,
  statement:
    "You are making a dessert with exactly one base and zero or more toppings, where each topping can be used at most twice. Given `baseCosts`, `toppingCosts` and `target`, return the cost closest to `target`. If several costs are equally close, return the smallest one.",
  example: {
    input: "baseCosts = [1,7], toppingCosts = [3,4], target = 10",
    output: "10",
    explanation:
      "7 + 3 = 10 hits the target exactly. 1 + 2×4 = 9 is also close, but 10 is closer.",
  },
  tags: ["Array", "Backtracking", "Binary Search"],
  approaches: [
    {
      id: "dfs-backtracking",
      name: "DFS backtracking",
      tagline: "Try 0, 1 or 2 portions of every topping for every base, tracking the best cost.",
      time: "O(n · 3^m)",
      space: "O(m)",
      pseudocode: [
        "best = infinity",
        "def dfs(i, cost):",
        "    if (abs(cost - target), cost) < (abs(best - target), best):",
        "        best = cost",
        "    if i == len(toppingCosts):",
        "        return",
        "    for portions in range(3):",
        "        dfs(i + 1, cost + portions * toppingCosts[i])",
        "for base in baseCosts:",
        "    dfs(0, base)",
        "return best",
      ],
      code: `def closest_cost(base_costs, topping_costs, target):
    best = float("inf")

    def dfs(i, cost):
        if (abs(cost - target), cost) < (abs(best - target), best):
            best = cost
        if i == len(topping_costs):
            return
        for portions in range(3):
            dfs(i + 1, cost + portions * topping_costs[i])

    for base in base_costs:
        dfs(0, base)
    return best`,
      steps: [
        {
          title: "Start: best = ∞",
          body:
            "`best` remembers the closest cost seen so far. Before any dessert is tried it is infinity, so the first candidate always wins.\n\nCanonical input: bases `[1, 7]`, toppings `[3, 4]`, target `10`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "baseCosts",
              values: [1, 7],
              pointers: [{ name: "base", index: 0 }],
            },
            {
              kind: "array",
              label: "toppingCosts",
              values: [3, 4],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "10" },
                { name: "best", value: "∞", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Base 1 → dfs(0, 1)",
          body:
            "Every call is already a complete dessert: whatever toppings are left can be used 0 times. So the first thing a call does is compare its cost with `best`.\n\n`(abs(1 - 10), 1) = (9, 1)` is smaller than `(∞, ∞)`, so `best` becomes 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, 1)", args: "i = 0 · cost = 1", state: "active" }],
            },
            {
              kind: "calc",
              left: "10",
              op: "−",
              right: "1",
              result: "9",
              verdict: "too-small",
              verdictText: "cost 1 is 9 below target → best = 1",
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "0 portions of topping 3",
          body:
            "`dfs` now branches on topping `3`: portions 0, 1 or 2. It takes 0 first: `dfs(1, 1 + 0×3) = dfs(1, 1)`.\n\nThe new call is again a dessert, but `(9, 1)` is not smaller than `(9, 1)` - `best` stays 1.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "toppingCosts",
              values: [3, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1)", args: "i = 1 · cost = 1", state: "active" },
                { name: "dfs(0, 1)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Topping 4: 0, 1, 2 portions",
          body:
            "From `dfs(1, 1)` the last topping `4` fans out into costs `1`, `5` and `9`. Each leaf updates `best` when it is closer: 5 replaces 1, then 9 replaces 5.\n\nAfter this whole subtree, `best = 9` - one away from the target.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 9)", args: "i = 2 · cost = 1 + 2×4", state: "active" },
                { name: "dfs(1, 1)", args: "waiting on the call", state: "waiting" },
                { name: "dfs(0, 1)", args: "waiting on the call", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "2×4",
              result: "9",
              verdict: "too-small",
              verdictText: "9 is 1 below target → best = 9",
            },
            { kind: "vars", items: [{ name: "best", value: "9", state: "found" }] },
          ],
        },
        {
          title: "1 portion of topping 3 → 4",
          body:
            "Backtrack to `i = 0` and take 1 portion: `dfs(1, 4)`. Its children are `4`, `8` and `12`; their distances are 6, 2 and 2 - all worse than the current distance 1.\n\nNo update: `best` stays 9.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 4)", args: "i = 1 · cost = 1 + 1×3", state: "active" },
                { name: "dfs(0, 1)", args: "waiting on the call", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "9" },
                { name: "children", value: "4, 8, 12", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "2 portions → 7, child 11 ties",
          body:
            "Last branch from the first base: `dfs(1, 7)`, children `7`, `11`, `15`. The candidate 11 is exactly as far from 10 as 9 is - but the tuple compares distance first, cost second: `(1, 11) < (1, 9)` is False.\n\nTies keep the smaller cost, so `best` stays 9.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 11)", args: "i = 2 · cost = 11", state: "active" },
                { name: "dfs(1, 7)", args: "waiting on the call", state: "waiting" },
                { name: "dfs(0, 1)", args: "waiting on the call", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "11",
              op: "−",
              right: "10",
              result: "1",
              verdictText: "same distance as 9, but 11 > 9 → rejected",
            },
            { kind: "vars", items: [{ name: "best", value: "9" }] },
          ],
        },
        {
          title: "Next base: dfs(0, 7)",
          body:
            "The first base is finished with `best = 9`. The outer loop moves to base 7: `(abs(7 - 10), 7) = (3, 7)` does not beat `(1, 9)`, so no update.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "baseCosts",
              values: [1, 7],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "base", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, 7)", args: "i = 0 · cost = 7", state: "active" }],
            },
            { kind: "vars", items: [{ name: "best", value: "9" }] },
          ],
        },
        {
          title: "0 portions of 3 → 7, no update",
          body:
            "`dfs(1, 7)` fans over topping 4 into `7`, `11`, `15`. Again 11 ties at distance 1 and loses the tie, so `best` remains 9.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 7)", args: "i = 1 · cost = 7", state: "active" },
                { name: "dfs(0, 7)", args: "waiting on the call", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "9" },
                { name: "children", value: "7, 11, 15", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "1 portion of 3 → exact 10",
          body:
            "The next branch is `dfs(1, 7 + 3) = dfs(1, 10)`. Its tuple `(0, 10)` beats `(1, 9)` - distance 0 - so `best` becomes 10.\n\nNo dessert can be closer than exact, and a tie at distance 0 would need a smaller cost, which is impossible below 10.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 10)", args: "i = 1 · cost = 10", state: "active" },
                { name: "dfs(0, 7)", args: "waiting on the call", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "7",
              op: "+",
              right: "3",
              result: "10",
              verdict: "match",
              verdictText: "exactly the target → best = 10",
            },
            { kind: "vars", items: [{ name: "best", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Return 10",
          body: "Every branch is exhausted and the closest cost is 10.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "10",
              sub: "O(n · 3^m) time · O(m) stack space",
            },
          ],
        },
      ],
    },
    {
      id: "enumerate-topping-subsets",
      name: "Enumerate topping subsets",
      tagline: "Build the set of every possible topping total once, then pair it with each base.",
      time: "O(n · 3^m)",
      space: "O(3^m)",
      pseudocode: [
        "combos = {0}",
        "for t in toppingCosts:",
        "    combos = {c + k * t for c in combos for k in range(3)}",
        "best = infinity",
        "for base in baseCosts:",
        "    for top in combos:",
        "        cost = base + top",
        "        if (abs(cost - target), cost) < (abs(best - target), best):",
        "            best = cost",
        "return best",
      ],
      code: `def closest_cost(base_costs, topping_costs, target):
    combos = {0}
    for t in topping_costs:
        combos = {c + k * t for c in combos for k in range(3)}
    best = float("inf")
    for base in base_costs:
        for top in combos:
            cost = base + top
            if (abs(cost - target), cost) < (abs(best - target), best):
                best = cost
    return best`,
      steps: [
        {
          title: "Only the empty topping total",
          body:
            "Instead of walking a tree, build every possible topping total as a set. With no toppings there is exactly one total: `0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "combos",
              values: [0],
              caption: "one total: zero toppings",
            },
            { kind: "vars", items: [{ name: "target", value: "10" }] },
          ],
        },
        {
          title: "Topping 3: add 0, 3 or 6",
          body:
            "For the first topping each old total can grow by `0×3`, `1×3` or `2×3`. From `{0}` that gives `{0, 3, 6}` - 3 totals.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "combos",
              values: [0, 3, 6],
              states: { 1: "active", 2: "active" },
            },
            {
              kind: "array",
              label: "toppingCosts",
              values: [3, 4],
              states: { 0: "active" },
              pointers: [{ name: "t", index: 0 }],
            },
          ],
        },
        {
          title: "Topping 4: nine totals",
          body:
            "Each of the 3 totals can take `0`, `1` or `2` portions of 4, so 3 × 3 = 9 combinations - and all of them are distinct: `{0, 3, 4, 6, 7, 8, 10, 11, 14}`.\n\nDuplicates would collapse in the set; here none appear.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "combos (shown sorted)",
              values: [0, 3, 4, 6, 7, 8, 10, 11, 14],
              caption: "a set has no order - sorted only for reading",
            },
            {
              kind: "array",
              label: "toppingCosts",
              values: [3, 4],
              states: { 1: "active" },
              pointers: [{ name: "t", index: 1 }],
            },
          ],
        },
        {
          title: "Base 1: first candidate 1 + 0 = 1",
          body:
            "Now every base is paired with every total. `best` starts at infinity, so the first pair `1 + 0 = 1` wins immediately: distance 9.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "baseCosts",
              values: [1, 7],
              pointers: [{ name: "base", index: 0 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
              verdict: "too-small",
              verdictText: "distance 9 → best = 1",
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Keep the closest: 1 + 8 = 9",
          body:
            "The scan continues and `best` improves whenever `(distance, cost)` gets smaller. After `1 + 8 = 9` (distance 1) nothing else for base 1 can win: `1 + 10 = 11` is equally far but larger.\n\nSet order is arbitrary, but the tuple comparison is a total order - the final `best` is always the same.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "8",
              result: "9",
              verdict: "too-small",
              verdictText: "distance 1 → best = 9",
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "10",
              result: "11",
              verdictText: "distance 1 too, but 11 > 9 → rejected",
            },
            { kind: "vars", items: [{ name: "best", value: "9" }] },
          ],
        },
        {
          title: "Base 7: 7 + 0 = 7 is farther",
          body:
            "The second base starts at 7 - distance 3, worse than 9's distance 1, so no update. The scan then tries the other totals.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "baseCosts",
              values: [1, 7],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "base", index: 1 }],
            },
            {
              kind: "calc",
              left: "7",
              op: "+",
              right: "0",
              result: "7",
              verdictText: "distance 3 > 1 → keep 9",
            },
            { kind: "vars", items: [{ name: "best", value: "9" }] },
          ],
        },
        {
          title: "7 + 3 = 10 → exact",
          body:
            "One total is `3`, and `7 + 3 = 10` hits the target exactly. Distance 0 beats everything, so `best` becomes 10.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "7",
              op: "+",
              right: "3",
              result: "10",
              verdict: "match",
              verdictText: "distance 0 → best = 10",
            },
            { kind: "vars", items: [{ name: "best", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Return 10",
          body: "Every base/total pair has been tried; the closest cost is 10.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "10",
              sub: "O(n · 3^m) time · O(3^m) space",
            },
          ],
        },
      ],
    },
    {
      id: "sort-and-binary-search",
      name: "Sort + binary search",
      tagline: "Sort the topping totals, then each base needs only the two totals around target − base.",
      time: "O(3^m log 3^m + n log 3^m)",
      space: "O(3^m)",
      pseudocode: [
        "combos = {0}",
        "for t in toppingCosts:",
        "    combos = {c + k * t for c in combos for k in range(3)}",
        "combos = sorted(combos)",
        "best = infinity",
        "for base in baseCosts:",
        "    i = bisect_left(combos, target - base)",
        "    for j in (i - 1, i):",
        "        if 0 <= j < len(combos):",
        "            cost = base + combos[j]",
        "            if (abs(cost - target), cost) < (abs(best - target), best):",
        "                best = cost",
        "return best",
      ],
      code: `import bisect

def closest_cost(base_costs, topping_costs, target):
    combos = {0}
    for t in topping_costs:
        combos = {c + k * t for c in combos for k in range(3)}
    combos = sorted(combos)
    best = float("inf")
    for base in base_costs:
        i = bisect.bisect_left(combos, target - base)
        for j in (i - 1, i):
            if 0 <= j < len(combos):
                cost = base + combos[j]
                if (abs(cost - target), cost) < (abs(best - target), best):
                    best = cost
    return best`,
      steps: [
        {
          title: "Sort the nine totals",
          body:
            "Same set as before, but now sorted: `[0, 3, 4, 6, 7, 8, 10, 11, 14]`. Sorted order is what makes binary search possible.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "combos", values: [0, 3, 4, 6, 7, 8, 10, 11, 14] },
            {
              kind: "vars",
              items: [
                { name: "target", value: "10" },
                { name: "best", value: "∞", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Base 1: ideal topping is 9",
          body:
            "For a base we want the topping total closest to `target - base = 10 - 1 = 9`.\n\n`bisect_left` returns the first index whose value is ≥ 9 - index 6 (value 10). Every index before it holds a value < 9.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "10", op: "−", right: "1", result: "9" },
            {
              kind: "array",
              label: "combos",
              values: [0, 3, 4, 6, 7, 8, 10, 11, 14],
              states: { 5: "compare", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
          ],
        },
        {
          title: "Check both neighbors",
          body:
            "The closest value to 9 must be either the first ≥ 9 (10) or the one just before it (8) - anything further left is smaller, anything further right is bigger.\n\nSo only two candidates are tried: `1 + 8 = 9` and `1 + 10 = 11`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "combos",
              values: [0, 3, 4, 6, 7, 8, 10, 11, 14],
              states: { 5: "found", 6: "found" },
              pointers: [
                { name: "j = i−1", index: 5 },
                { name: "j = i", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "8",
              result: "9",
              verdict: "too-small",
              verdictText: "distance 1",
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "10",
              result: "11",
              verdict: "too-big",
              verdictText: "distance 1",
            },
          ],
        },
        {
          title: "Tie → keep 9",
          body:
            "After the two candidates `best = 9`: `(1, 11) < (1, 9)` is False, so the larger of two equally close costs is rejected.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "vars", items: [{ name: "best", value: "9", state: "found" }] },
            {
              kind: "calc",
              left: "11",
              op: "−",
              right: "10",
              result: "1",
              verdictText: "same distance as 9 → 11 loses",
            },
          ],
        },
        {
          title: "Base 7: ideal topping is 3",
          body:
            "`target - base = 10 - 7 = 3`. `bisect_left` lands on index 1 - the value 3 itself - so the neighbors are index 0 (value 0) and index 1 (value 3).",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "10", op: "−", right: "7", result: "3" },
            {
              kind: "array",
              label: "combos",
              values: [0, 3, 4, 6, 7, 8, 10, 11, 14],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: "7 + 3 = 10 → exact",
          body:
            "Try the two candidates: `7 + 0 = 7` (distance 3) and `7 + 3 = 10` (distance 0). The second one wins, so `best` becomes 10.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "7",
              op: "+",
              right: "0",
              result: "7",
              verdictText: "distance 3 → no",
            },
            {
              kind: "calc",
              left: "7",
              op: "+",
              right: "3",
              result: "10",
              verdict: "match",
              verdictText: "distance 0 → best = 10",
            },
            { kind: "vars", items: [{ name: "best", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Return 10",
          body:
            "Each base costs one binary search plus two comparisons instead of a full scan over all totals.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "10",
              sub: "O(3^m log 3^m + n log 3^m) time · O(3^m) space",
            },
          ],
        },
      ],
    },
  ],
};
