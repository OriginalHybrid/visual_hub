import type { Lesson } from "../../lib/types";

export const paintHouseII: Lesson = {
  question: 265,
  statement:
    "There are `n` houses in a row and `k` colors. Painting house `i` with color `j` costs `costs[i][j]`. Paint every house so that no two adjacent houses share a color, and return the minimum total cost.",
  example: {
    input: "costs = [[1,5,3],[2,9,4]]",
    output: "5",
    explanation: "Paint house 0 with color 0 (cost 1) and house 1 with color 2 (cost 4): 1 + 4 = 5.",
  },
  tags: ["Array", "Dynamic Programming", "Matrix"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute-force recursion",
      tagline: "Try every color for every house, skipping the previous house's color, and keep the cheapest total.",
      time: "O(k · (k-1)^(n-1))",
      space: "O(n)",
      pseudocode: [
        "paint(house, prev):",
        "    if house == n: return 0",
        "    best = inf",
        "    for color in 0..k-1:",
        "        if color == prev: continue",
        "        best = min(best, costs[house][color] + paint(house+1, color))",
        "    return best",
        "return paint(0, -1)",
      ],
      code: `def min_cost_ii(costs):
    n, k = len(costs), len(costs[0])

    def paint(house, prev):
        if house == n:
            return 0
        best = float("inf")
        for color in range(k):
            if color == prev:
                continue
            best = min(best, costs[house][color] + paint(house + 1, color))
        return best

    return paint(0, -1)`,
      steps: [
        {
          title: "Every coloring is a path",
          body:
            "A coloring picks one color per house, with adjacent houses different. The recursion tries them all: at each house it loops over every allowed color and keeps the cheapest continuation.\n\nThe example has 2 houses and 3 colors: 3 × 2 = 6 valid colorings.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [1, 5, 3],
                [2, 9, 4],
              ],
              states: { "0,0": "active" },
              caption: "one color per row · neighbours must differ",
            },
            {
              kind: "vars",
              items: [
                { name: "houses", value: "2" },
                { name: "colors", value: "3" },
                { name: "colorings", value: "6" },
              ],
            },
          ],
        },
        {
          title: "House 1 cannot reuse color 0",
          body:
            "Fix house 0 to color 0 (`cost = 1`). At house 1 the loop hits `color == prev` for color 0 and skips it.\n\nThe allowed options are 9 (color 1) and 4 (color 2).",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [1, 5, 3],
                [2, 9, 4],
              ],
              states: { "0,0": "active", "1,0": "out", "1,1": "compare", "1,2": "compare" },
              caption: "row 1, color 0 is forbidden",
            },
            {
              kind: "vars",
              items: [
                { name: "house", value: "1" },
                { name: "prev", value: "0" },
                { name: "allowed", value: "9, 4" },
              ],
            },
          ],
        },
        {
          title: "Finish the branch: 1 + min(9, 4) = 5",
          body:
            "The cheapest allowed color at house 1 is 4, so this branch totals `1 + 4 = 5`.\n\n`best` becomes 5 - the bar every other branch must beat.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [1, 5, 3],
                [2, 9, 4],
              ],
              states: { "0,0": "active", "1,0": "out", "1,1": "compare", "1,2": "compare" },
            },
            { kind: "calc", label: "branch (0, 0)", left: "1", op: "+", right: "min(9, 4)", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "House 0 color 1 → 7",
          body:
            "Now house 0 uses color 1 (cost 5). House 1 may use 2 or 4, so the branch totals `5 + min(2, 4) = 5 + 2 = 7`.\n\n7 is worse than 5 - `best` does not change.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [1, 5, 3],
                [2, 9, 4],
              ],
              states: { "0,1": "active", "1,0": "compare", "1,1": "out", "1,2": "compare" },
            },
            {
              kind: "calc",
              label: "branch (0, 1)",
              left: "5",
              op: "+",
              right: "min(2, 4)",
              result: "7",
              verdict: "too-big",
              verdictText: "7 > best 5",
            },
            { kind: "vars", items: [{ name: "best", value: "5" }] },
          ],
        },
        {
          title: "House 0 color 2 → 5",
          body:
            "Last branch: house 0 color 2 (cost 3), house 1 then picks `min(2, 9) = 2`, totalling `3 + 2 = 5`.\n\nIt ties the current best, so `best` stays 5.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [1, 5, 3],
                [2, 9, 4],
              ],
              states: { "0,2": "active", "1,0": "compare", "1,1": "compare", "1,2": "out" },
            },
            {
              kind: "calc",
              label: "branch (0, 2)",
              left: "3",
              op: "+",
              right: "min(2, 9)",
              result: "5",
              verdict: "match",
              verdictText: "ties best = 5",
            },
            { kind: "vars", items: [{ name: "best", value: "5" }] },
          ],
        },
        {
          title: "Return the minimum: 5",
          body:
            "All six colorings scored 10, 5, 7, 9, 5 and 12 - the smallest is 5, reached by (house 0 → color 0, house 1 → color 2) and by (2, 0).\n\nThe recursion is correct but explores every coloring: k · (k−1)^(n−1) paths.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [1, 5, 3],
                [2, 9, 4],
              ],
              states: { "0,0": "found", "0,2": "found", "1,0": "found", "1,2": "found" },
              caption: "the two colorings that tie at 5",
            },
            { kind: "answer", label: "return", value: "5", sub: "exponential without memoization" },
          ],
        },
      ],
    },
    {
      id: "dp-cheapest-other",
      name: "DP · cheapest other color",
      tagline: "dp[color] = best cost ending in that color; each house adds the cheapest color different from its own.",
      time: "O(n · k²)",
      space: "O(k)",
      pseudocode: [
        "dp = costs[0]",
        "for house in 1..n-1:",
        "    new = [0] * k",
        "    for color in 0..k-1:",
        "        best_other = min(dp[c] for c != color)",
        "        new[color] = costs[house][color] + best_other",
        "    dp = new",
        "return min(dp)",
      ],
      code: `def min_cost_ii(costs):
    n, k = len(costs), len(costs[0])
    dp = costs[0][:]
    for house in range(1, n):
        new_dp = [0] * k
        for color in range(k):
            best_other = min(dp[c] for c in range(k) if c != color)
            new_dp[color] = costs[house][color] + best_other
        dp = new_dp
    return min(dp)`,
      steps: [
        {
          title: "dp[color] = best cost ending there",
          body:
            "After each house, `dp[color]` is the cheapest total when that house is painted `color`. The first house has no constraint, so `dp = costs[0] = [1, 5, 3]`.\n\nFor every later house we build a fresh `new_dp` from the old one.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [1, 5, 3],
                [2, 9, 4],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "array", label: "dp (after house 0)", values: [1, 5, 3], states: { 0: "visited", 1: "visited", 2: "visited" } },
          ],
        },
        {
          title: "Color 0: cheapest other is min(5, 3) = 3",
          body:
            "To paint house 1 color 0, house 0 must be color 1 or 2. Those dp values are 5 and 3, so the cheapest predecessor is 3.\n\nNothing is written yet - first the min.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [1, 5, 3],
                [2, 9, 4],
              ],
              states: { "0,1": "compare", "0,2": "compare", "1,0": "active" },
              caption: "previous row, all colors except 0",
            },
            { kind: "array", label: "dp (after house 0)", values: [1, 5, 3], states: { 1: "compare", 2: "compare" } },
            { kind: "calc", label: "best other for color 0", left: "min", op: "of", right: "5, 3", result: "3" },
          ],
        },
        {
          title: "Write new_dp[0] = 2 + 3 = 5",
          body: "Add the house cost: `2 + 3 = 5`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [1, 5, 3],
                [2, 9, 4],
              ],
              states: { "1,0": "active" },
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
            { kind: "array", label: "new_dp", values: [5, "·", "·"], states: { 0: "found" } },
          ],
        },
        {
          title: "Color 1: min(1, 3) = 1 → 9 + 1 = 10",
          body:
            "Now the other colors are 0 and 2, with dp values 1 and 3. The cheapest is 1, so `new_dp[1] = 9 + 1 = 10`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [1, 5, 3],
                [2, 9, 4],
              ],
              states: { "0,0": "compare", "0,2": "compare", "1,1": "active" },
            },
            { kind: "calc", label: "best other for color 1", left: "min", op: "of", right: "1, 3", result: "1" },
            { kind: "calc", left: "9", op: "+", right: "1", result: "10" },
            { kind: "array", label: "new_dp", values: [5, 10, "·"], states: { 1: "found" } },
          ],
        },
        {
          title: "Color 2: min(1, 5) = 1 → 4 + 1 = 5",
          body:
            "The other colors are 0 and 1, worth 1 and 5. Cheapest is 1, so `new_dp[2] = 4 + 1 = 5`.\n\n`new_dp = [5, 10, 5]` is complete.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [1, 5, 3],
                [2, 9, 4],
              ],
              states: { "0,0": "compare", "0,1": "compare", "1,2": "active" },
            },
            { kind: "calc", label: "best other for color 2", left: "min", op: "of", right: "1, 5", result: "1" },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            { kind: "array", label: "new_dp", values: [5, 10, 5], states: { 2: "found" } },
          ],
        },
        {
          title: "Roll to dp, return min = 5",
          body:
            "`dp = new_dp` and the loop ends (there was only one more house). The answer is `min([5, 10, 5]) = 5`.\n\nEach house costs k writes, each preceded by a scan of k - O(n · k²).",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [1, 5, 3],
                [2, 9, 4],
              ],
              states: { "1,0": "found", "1,1": "found", "1,2": "found" },
            },
            { kind: "array", label: "dp (final)", values: [5, 10, 5], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "calc", label: "answer", left: "min", op: "of", right: "5, 10, 5", result: "5", verdict: "match", verdictText: "cheapest coloring" },
            { kind: "answer", label: "return", value: "5", sub: "O(n·k²) time · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "min-second-min",
      name: "Min + second min",
      tagline: "The cheapest other color is either the row minimum or, for the minimum's own color, the second minimum.",
      time: "O(n · k)",
      space: "O(k)",
      pseudocode: [
        "dp = costs[0]",
        "for house in 1..n-1:",
        "    smallest = second = inf; idx = -1",
        "    for color in 0..k-1:",
        "        if dp[color] < smallest:",
        "            second, smallest, idx = smallest, dp[color], color",
        "        elif dp[color] < second:",
        "            second = dp[color]",
        "    for color in 0..k-1:",
        "        other = second if color == idx else smallest",
        "        dp[color] = costs[house][color] + other",
        "return min(dp)",
      ],
      code: `def min_cost_ii(costs):
    n, k = len(costs), len(costs[0])
    dp = costs[0][:]
    for house in range(1, n):
        smallest = second = float("inf")
        idx = -1
        for color in range(k):
            if dp[color] < smallest:
                second, smallest, idx = smallest, dp[color], color
            elif dp[color] < second:
                second = dp[color]
        for color in range(k):
            other = second if color == idx else smallest
            dp[color] = costs[house][color] + other
    return min(dp)`,
      steps: [
        {
          title: "Only two numbers matter per row",
          body:
            "For the next house the best predecessor of a color is the cheapest **other** color. Across all colors that is either the row minimum - or, when the color itself is the minimum, the row second minimum.\n\nSo one scan can record `smallest`, `second` and the index `idx` of the smallest. Start from `dp = [1, 5, 3]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [1, 5, 3],
                [2, 9, 4],
              ],
              states: { "0,0": "active" },
            },
            { kind: "array", label: "dp (after house 0)", values: [1, 5, 3] },
            {
              kind: "vars",
              items: [
                { name: "smallest", value: "∞" },
                { name: "second", value: "∞" },
                { name: "idx", value: "·" },
              ],
            },
          ],
        },
        {
          title: "Color 0: 1 becomes the smallest",
          body:
            "`dp[0] = 1 < ∞`, so `smallest = 1` and `idx = 0`. The old smallest (∞) slides into `second`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [1, 5, 3],
                [2, 9, 4],
              ],
              states: { "0,0": "active" },
            },
            { kind: "array", label: "dp (after house 0)", values: [1, 5, 3], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "smallest", value: "1", state: "new" },
                { name: "second", value: "∞" },
                { name: "idx", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Color 1: 5 is a new second",
          body:
            "`5 < 1` is false, but `5 < ∞` - so `second = 5`. The smallest is still 1 at color 0.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [1, 5, 3],
                [2, 9, 4],
              ],
              states: { "0,0": "compare", "0,1": "active" },
            },
            { kind: "array", label: "dp (after house 0)", values: [1, 5, 3], states: { 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "smallest", value: "1" },
                { name: "second", value: "5", state: "new" },
                { name: "idx", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Color 2: 3 replaces the second",
          body:
            "`3 < 1` is false again, but `3 < 5` - so `second` drops to 3.\n\nThe row's two cheapest values are 1 (color 0) and 3 (color 2).",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [1, 5, 3],
                [2, 9, 4],
              ],
              states: { "0,0": "compare", "0,1": "compare", "0,2": "active" },
            },
            { kind: "array", label: "dp (after house 0)", values: [1, 5, 3], states: { 2: "active" } },
            {
              kind: "vars",
              items: [
                { name: "smallest", value: "1" },
                { name: "second", value: "3", state: "new" },
                { name: "idx", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Color 0 is idx → use second 3",
          body:
            "For color 0 the cheapest other color must not be color 0, so the minimum is forbidden: use `second = 3`.\n\n`dp[0] = 2 + 3 = 5`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [1, 5, 3],
                [2, 9, 4],
              ],
              states: { "1,0": "active" },
            },
            { kind: "calc", label: "color 0 uses second", left: "2", op: "+", right: "3", result: "5" },
            { kind: "array", label: "dp (new)", values: [5, "·", "·"], states: { 0: "found" } },
          ],
        },
        {
          title: "Colors 1 and 2 → use smallest 1",
          body:
            "Neither color is `idx`, so both may use the global minimum 1: `9 + 1 = 10` and `4 + 1 = 5`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [1, 5, 3],
                [2, 9, 4],
              ],
              states: { "1,1": "active", "1,2": "active" },
            },
            { kind: "calc", left: "9", op: "+", right: "1", result: "10" },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            { kind: "array", label: "dp (new)", values: [5, 10, 5], states: { 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Answer: min = 5",
          body:
            "One scan for the two minima plus one write per color - O(n · k) total, with only O(k) memory. The answer is `min([5, 10, 5]) = 5`.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [1, 5, 3],
                [2, 9, 4],
              ],
              states: { "1,0": "found", "1,2": "found" },
              caption: "winning pair: house 0 color 0, house 1 color 2",
            },
            { kind: "calc", label: "answer", left: "min", op: "of", right: "5, 10, 5", result: "5", verdict: "match", verdictText: "cheapest coloring" },
            { kind: "answer", label: "return", value: "5", sub: "O(n·k) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
