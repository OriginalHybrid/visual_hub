import type { Lesson } from "../../lib/types";

export const campusBikesII: Lesson = {
  question: 1066,
  statement:
    "On a campus grid there are `n` workers and `m` bikes with `n ≤ m`, each at a coordinate `[x, y]`. Give every worker exactly one bike, never give the same bike to two workers, and minimize the sum of Manhattan distances between workers and their bikes. Return that minimum total distance.",
  example: {
    input: "workers = [[0,0],[2,1]], bikes = [[1,2],[3,3]]",
    output: "6",
    explanation:
      "Worker 0 takes bike 0: |0−1| + |0−2| = 3. Worker 1 takes bike 1: |2−3| + |1−3| = 3. Total 6. The other assignment costs 6 + 2 = 8.",
  },
  tags: ["Array", "Dynamic Programming", "Bitmask"],
  approaches: [
    {
      id: "try-every-assignment",
      name: "Try every assignment",
      tagline: "Enumerate every order of distinct bikes, score it, and keep the cheapest.",
      time: "O(m!/(m−n)! · n)",
      space: "O(m)",
      pseudocode: [
        "best = infinity",
        "for perm in permutations(range(len(bikes)), len(workers)):",
        "    total = 0",
        "    for i, bike in enumerate(perm):",
        "        total += manhattan(workers[i], bikes[bike])",
        "    best = min(best, total)",
        "return best",
      ],
      code: `from itertools import permutations

def assign_bikes(workers, bikes):
    def dist(a, b):
        return abs(a[0] - b[0]) + abs(a[1] - b[1])

    best = float("inf")
    for perm in permutations(range(len(bikes)), len(workers)):
        total = 0
        for i, bike in enumerate(perm):
            total += dist(workers[i], bikes[bike])
        best = min(best, total)
    return best`,
      steps: [
        {
          title: "Two workers, two bikes, two orders",
          body:
            "An assignment is just an ordering of distinct bikes: worker `i` gets `perm[i]`. With 2 workers and 2 bikes that is 2 · 1 = 2 orders - `(0, 1)` and `(1, 0)`.\n\nDistances never change, so compute the whole table once. Manhattan distance adds the gaps on each axis: `|x1 − x2| + |y1 − y2|`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "distances",
              rows: [
                [3, 6],
                [2, 3],
              ],
              caption: "rows = workers, columns = bikes",
            },
            {
              kind: "vars",
              items: [
                { name: "orders", value: "2" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "First order (0, 1): 3 + 3",
          body:
            "`perm = (0, 1)` sends worker 0 to bike 0 and worker 1 to bike 1. Add exactly the two highlighted cells: `3 + 3 = 6`.\n\n`total` is now 6 - nothing has been compared yet.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "distances",
              rows: [
                [3, 6],
                [2, 3],
              ],
              states: { "0,0": "compare", "1,1": "compare" },
              caption: "worker 0 → bike 0 and worker 1 → bike 1",
            },
            { kind: "calc", label: "total", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "best = min(∞, 6) = 6",
          body:
            "This is the first complete assignment, so there is nothing to beat: `best` drops from infinity to 6.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "6" },
                { name: "best", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Second order (1, 0): 6 + 2",
          body:
            "Now worker 0 takes bike 1 and worker 1 takes bike 0. The highlighted cells give `6 + 2 = 8`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "distances",
              rows: [
                [3, 6],
                [2, 3],
              ],
              states: { "0,1": "compare", "1,0": "compare" },
              caption: "worker 0 → bike 1 and worker 1 → bike 0",
            },
            { kind: "calc", label: "total", left: "6", op: "+", right: "2", result: "8" },
          ],
        },
        {
          title: "8 is worse → keep 6",
          body:
            "`min(6, 8) = 6`: the second assignment costs 2 more, so `best` does not change. Both orders have now been scored.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "6",
              op: "+",
              right: "2",
              result: "8",
              verdict: "too-big",
              verdictText: "8 > best 6 → keep 6",
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "8", state: "muted" },
                { name: "best", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 6",
          body:
            "Every assignment was scored, so `best = 6` is the minimum total. That took only 2 orders here - but 10 workers and 10 bikes give 10! = 3,628,800 orders, which is exactly why we need something smarter.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "distances",
              rows: [
                [3, 6],
                [2, 3],
              ],
              states: { "0,0": "found", "1,1": "found", "0,1": "out", "1,0": "out" },
              caption: "the winning assignment",
            },
            {
              kind: "answer",
              label: "return",
              value: "6",
              sub: "worker 0 → bike 0 (3) + worker 1 → bike 1 (3)",
            },
          ],
        },
      ],
    },
    {
      id: "greedy-nearest",
      name: "Greedy nearest bike",
      tagline: "Walk the workers in order and hand each one the closest free bike.",
      time: "O(n · m)",
      space: "O(m)",
      pseudocode: [
        "free = set(range(len(bikes)))",
        "total = 0",
        "for worker in workers:",
        "    bike = argmin over free bikes of manhattan(worker, bike)",
        "    total += manhattan(worker, bike)",
        "    free.remove(bike)",
        "return total",
      ],
      code: `def assign_bikes(workers, bikes):
    def dist(a, b):
        return abs(a[0] - b[0]) + abs(a[1] - b[1])

    free = set(range(len(bikes)))
    total = 0
    for worker in workers:
        bike = min(free, key=lambda j: dist(worker, bikes[j]))
        total += dist(worker, bike)
        free.remove(bike)
    return total`,
      steps: [
        {
          title: "Worker 0: 3 vs 6 → bike 0",
          body:
            "Give each worker the nearest bike that is still free. Worker 0 is 3 away from bike 0 and 6 from bike 1, so bike 0 wins.\n\nThis is the greedy choice: locally cheapest, decided immediately, never revisited.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "distances",
              rows: [
                [3, 6],
                [2, 3],
              ],
              states: { "0,0": "compare", "0,1": "compare" },
              caption: "row 0: 3 vs 6 for worker 0",
            },
            {
              kind: "hash",
              label: "free bikes",
              entries: [
                { key: "bike 0", value: "free" },
                { key: "bike 1", value: "free" },
              ],
            },
            { kind: "vars", items: [{ name: "chosen", value: "bike 0", state: "found" }] },
          ],
        },
        {
          title: "total = 0 + 3",
          body: "Add the chosen distance to the running total: `0 + 3 = 3`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [{ kind: "calc", label: "total", left: "0", op: "+", right: "3", result: "3" }],
        },
        {
          title: "Bike 0 leaves the pool",
          body:
            "A bike can be used once, so remove it: `free = {1}`. Worker 1 will only see what is left.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "free bikes",
              entries: [
                { key: "bike 0", value: "taken", state: "muted" },
                { key: "bike 1", value: "free" },
              ],
            },
          ],
        },
        {
          title: "Worker 1: the 2 is gone",
          body:
            "Worker 1 would love bike 0 - it is only 2 away - but bike 0 is taken. The only free bike is bike 1 at distance 3.\n\nGreedy accepts 3 even though the 2 was better, because the earlier choice is final.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "distances",
              rows: [
                [3, 6],
                [2, 3],
              ],
              states: { "1,0": "out", "1,1": "compare" },
              caption: "row 1: bike 0 unavailable, bike 1 at distance 3",
            },
            {
              kind: "hash",
              label: "free bikes",
              entries: [
                { key: "bike 0", value: "taken", state: "muted" },
                { key: "bike 1", value: "chosen", state: "found" },
              ],
            },
          ],
        },
        {
          title: "total = 3 + 3 = 6",
          body: "Add the second distance: `3 + 3 = 6`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [{ kind: "calc", label: "total", left: "3", op: "+", right: "3", result: "6" }],
        },
        {
          title: "Return 6 - but greedy can lose",
          body:
            "The total is 6, which happens to be optimal here. Greedy cannot know that, though - it never looks ahead.\n\nCounter-example: workers `[[0,0],[0,1]]`, bikes `[[0,2],[3,0]]`. Greedy gives worker 0 the bike at distance 2, leaving distance 4 for worker 1: total 6. The optimal plan is 3 + 1 = 4.",
          pseudoLine: 7,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "No optimality guarantee",
            text: "One locally cheap choice can steal the bike another worker needed much more. That is why the next approach tracks the whole assignment state.",
          },
          visual: [
            {
              kind: "matrix",
              label: "distances",
              rows: [
                [3, 6],
                [2, 3],
              ],
              states: { "0,0": "found", "1,1": "found" },
              caption: "this run: 3 + 3 = 6 (optimal by luck)",
            },
            { kind: "answer", label: "return", value: "6", sub: "here it matches the optimum - by luck" },
          ],
        },
      ],
    },
    {
      id: "bitmask-dp",
      name: "Bitmask assignment DP",
      tagline: "dp[mask] = cheapest cost after assigning exactly the bikes in mask; relax every free bike.",
      time: "O(n · m · 2^m)",
      space: "O(2^m)",
      pseudocode: [
        "dp = {0: 0}                  # mask -> min cost",
        "for worker in workers:",
        "    nxt = {}",
        "    for mask, cost in dp.items():",
        "        for j in free bikes of mask:",
        "            new_mask = mask | (1 << j)",
        "            nxt[new_mask] = min(nxt[new_mask], cost + manhattan(worker, bikes[j]))",
        "    dp = nxt",
        "return min(dp.values())",
      ],
      code: `def assign_bikes(workers, bikes):
    def dist(a, b):
        return abs(a[0] - b[0]) + abs(a[1] - b[1])

    dp = {0: 0}                      # mask -> min cost
    for worker in workers:
        nxt = {}
        for mask, cost in dp.items():
            for j in range(len(bikes)):
                if mask & (1 << j):
                    continue
                new_mask = mask | (1 << j)
                new_cost = cost + dist(worker, bikes[j])
                nxt[new_mask] = min(nxt.get(new_mask, float("inf")), new_cost)
        dp = nxt
    return min(dp.values())`,
      steps: [
        {
          title: "A mask records which bikes are taken",
          body:
            "Only `2^m = 4` bike sets exist, so encode each set as a bitmask: bit `j` set means bike `j` is used. `dp[mask]` stores the cheapest total for assigning the first `popcount(mask)` workers exactly the bikes in `mask`.\n\nStart with no bikes used and cost 0.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "∞", "∞", "∞"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 0: "active" },
              caption: "mask in binary · only mask 00 is reachable so far",
            },
            {
              kind: "hash",
              label: "bit meaning",
              entries: [
                { key: "bit 0", value: "bike 0" },
                { key: "bit 1", value: "bike 1" },
              ],
            },
          ],
        },
        {
          title: "Worker 0 → bike 0: 0 + 3",
          body:
            "From mask `00` (cost 0) try bike 0 - it is free. The new mask is `00 | 01 = 01` and the cost is `0 + 3 = 3`.\n\n`nxt[01]` was empty, so it becomes 3.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "∞", "∞", "∞"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
            {
              kind: "array",
              label: "nxt",
              values: ["∞", "3", "∞", "∞"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "Worker 0 → bike 1: 0 + 6",
          body:
            "Still from mask `00`, now try bike 1: new mask `00 | 10 = 10`, cost `0 + 6 = 6`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "∞", "∞", "∞"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "6", result: "6" },
            {
              kind: "array",
              label: "nxt",
              values: ["∞", "3", "6", "∞"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "dp = nxt",
          body:
            "Worker 0 is done. The next layer becomes the current one: `dp = {01: 3, 10: 6}` - two ways to have assigned one worker.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["∞", "3", "6", "∞"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 1: "active", 2: "active" },
              caption: "mask 01 = bike 0 used · mask 10 = bike 1 used",
            },
          ],
        },
        {
          title: "Worker 1, mask 01: bike 0 is taken",
          body:
            "This layer assigns worker 1. For mask `01`, bike 0 is already inside the mask: `01 & 01 = 01 ≠ 00`, so the inner loop skips `j = 0` with `continue`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["∞", "3", "6", "∞"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "01" },
                { name: "1 << 0", value: "01" },
                { name: "mask & bit", value: "01 → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "mask 01 + bike 1: 3 + 3",
          body:
            "Bike 1 is free: `01 | 10 = 11` and the cost is `3 + 3 = 6`. `nxt[11]` was empty, so it becomes 6.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["∞", "3", "6", "∞"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 1: "active" },
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
            {
              kind: "array",
              label: "nxt",
              values: ["∞", "∞", "∞", "6"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 3: "found" },
            },
          ],
        },
        {
          title: "mask 10 + bike 0: 6 + 2 = 8 → keep 6",
          body:
            "From mask `10` (cost 6) the only free bike is bike 0: new mask `11`, candidate `6 + 2 = 8`.\n\n`nxt[11]` already holds 6, and `min(6, 8) = 6` - the cheaper plan survives.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["∞", "3", "6", "∞"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 2: "active" },
            },
            {
              kind: "calc",
              left: "6",
              op: "+",
              right: "2",
              result: "8",
              verdict: "too-big",
              verdictText: "8 > 6 already in nxt[11]",
            },
            {
              kind: "array",
              label: "nxt",
              values: ["∞", "∞", "∞", "6"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 3: "found" },
            },
          ],
        },
        {
          title: "Done: min(dp) = 6",
          body:
            "All workers are assigned, so `dp = {11: 6}` and the answer is `min(dp.values()) = 6`.\n\nThe DP touched 2 workers × 2 bikes × 4 masks - tiny here, but it never enumerates the `m!/(m−n)!` orders, so it stays fast as both counts grow.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["∞", "∞", "∞", "6"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 3: "found" },
              caption: "only mask 11 has both bikes assigned",
            },
            {
              kind: "answer",
              label: "return",
              value: "6",
              sub: "worker 0 → bike 0 (3) · worker 1 → bike 1 (3)",
            },
          ],
        },
      ],
    },
  ],
};
