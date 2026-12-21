import type { Lesson } from "../../lib/types";

export const paintHouse: Lesson = {
  question: 256,
  statement:
    "There is a row of `n` houses and each must be painted one of three colors: red, blue or green. `costs[i][c]` is the price of painting house `i` with color `c`, and no two adjacent houses may share a color. Return the minimum total cost of painting every house.",
  example: {
    input: "costs = [[17, 2, 17], [16, 16, 5], [14, 3, 19]]",
    output: "10",
    explanation: "Paint house 0 blue (2), house 1 green (5), house 2 blue (3): 2 + 5 + 3 = 10.",
  },
  tags: ["Array", "Dynamic Programming", "Matrix"],
  approaches: [
    {
      id: "brute-force-recursion",
      name: "Brute force recursion",
      tagline: "Try every legal color for every house and keep the cheapest total.",
      time: "O(3 · 2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "paint(i, color):",
        "    if i == n: return 0",
        "    best = inf",
        "    for c in 0..2:",
        "        if c != color:",
        "            best = min(best, paint(i + 1, c))",
        "    return costs[i][color] + best",
        "return min(paint(0, c) for c in 0..2)",
      ],
      code: `def min_cost(costs):
    def paint(i, color):
        if i == len(costs):
            return 0
        best = float("inf")
        for c in range(3):
            if c != color:
                best = min(best, paint(i + 1, c))
        return costs[i][color] + best

    return min(paint(0, c) for c in range(3))`,
      steps: [
        {
          title: "A choice tree: 3 colors, then 2",
          body:
            "`paint(i, color)` answers: what is the cheapest way to paint houses `i..n-1`, given that house `i` gets `color`? Its children are the two other colors for house `i + 1`.\n\nWith `n = 3` there are 3 · 2 · 2 = **12 legal colorings** - the recursion explores them all.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [17, 2, 17],
                [16, 16, 5],
                [14, 3, 19],
              ],
              caption: "rows = houses · columns = red, blue, green",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "paint(0, red)", args: "i = 0", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "colorings", value: "12" },
              ],
            },
          ],
        },
        {
          title: "Base case: past the last house",
          body:
            "When `i == n` there is nothing left to paint, so `paint` returns 0. Every branch of the recursion eventually adds this 0.\n\nThat is the only value that does not come from the cost matrix.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [17, 2, 17],
                [16, 16, 5],
                [14, 3, 19],
              ],
              states: { "2,0": "muted", "2,1": "muted", "2,2": "muted" },
              caption: "all three houses already painted",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "paint(3, red)", args: "i = 3 = n", state: "done" }] },
            { kind: "vars", items: [{ name: "paint(3, red)", value: "0", state: "found" }] },
          ],
        },
        {
          title: "House 2, blue: 3 + min(0, 0)",
          body:
            "From the last house the two children are both `paint(3, ...) = 0`, so `paint(2, blue) = costs[2][blue] + min(0, 0) = 3`.\n\nBlue is the cheapest color for house 2 - but a choice made here also constrains nothing after it, since it is the last house.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [17, 2, 17],
                [16, 16, 5],
                [14, 3, 19],
              ],
              states: { "2,1": "active" },
              caption: "painting house 2 blue",
            },
            { kind: "calc", label: "cheaper child", left: "0", op: "vs", right: "0", result: "0" },
            { kind: "calc", label: "add the cell", left: "3", op: "+", right: "0", result: "3" },
            { kind: "frames", label: "call stack", frames: [{ name: "paint(2, blue)", args: "returns 3", state: "returning" }] },
          ],
        },
        {
          title: "House 1, green: 5 + min(14, 3)",
          body:
            "Now `paint(1, green)` needs the best of its two children: house 2 red costs 14, house 2 blue costs 3, so the cheaper is 3.\n\n`5 + 3 = 8`. Green is a bargain for house 1 this time.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [17, 2, 17],
                [16, 16, 5],
                [14, 3, 19],
              ],
              states: { "1,2": "active", "2,0": "compare", "2,1": "compare" },
              caption: "painting house 1 green",
            },
            { kind: "calc", label: "cheaper child", left: "14", op: "vs", right: "3", result: "3" },
            { kind: "calc", label: "add the cell", left: "5", op: "+", right: "3", result: "8" },
            { kind: "frames", label: "call stack", frames: [{ name: "paint(1, green)", args: "returns 8", state: "returning" }] },
          ],
        },
        {
          title: "House 0, blue: 2 + min(19, 8)",
          body:
            "For house 0 blue, the children are house 1 red and house 1 green. Red costs `16 + min(3, 19) = 19`; green costs 8, re-computed from scratch even though we just did it.\n\n`2 + min(19, 8) = 2 + 8 = 10`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [17, 2, 17],
                [16, 16, 5],
                [14, 3, 19],
              ],
              states: { "0,1": "active", "1,0": "compare", "1,2": "compare" },
              caption: "painting house 0 blue",
            },
            { kind: "calc", label: "cheaper child", left: "19", op: "vs", right: "8", result: "8" },
            { kind: "calc", label: "add the cell", left: "2", op: "+", right: "8", result: "10" },
          ],
        },
        {
          title: "Best of the three first colors → 10",
          body:
            "Finally `min(paint(0, red), paint(0, blue), paint(0, green)) = min(25, 10, 36) = 10`.\n\nCorrect - but the same sub-branches were computed over and over. That repetition is what the next approach removes.",
          pseudoLine: 8,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "Why it explodes",
            text: "Each house doubles the branches, so the work grows like 2ⁿ. With 30 houses that is roughly a billion calls.",
          },
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [17, 2, 17],
                [16, 16, 5],
                [14, 3, 19],
              ],
              states: { "0,0": "muted", "0,1": "found", "0,2": "muted" },
              caption: "best first color: blue",
            },
            { kind: "calc", label: "cheapest start", left: "25", op: "vs", right: "10", result: "10", verdict: "match", verdictText: "36 is larger too" },
            { kind: "answer", label: "return", value: "10", sub: "2 + 5 + 3 = 10" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-table",
      name: "Bottom-up DP table",
      tagline: "Fill a table: dp[i][c] = costs[i][c] + the cheaper of the other two colors in row i-1.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dp = copy of costs",
        "for i in 1..n-1:",
        "    dp[i][0] += min(dp[i-1][1], dp[i-1][2])",
        "    dp[i][1] += min(dp[i-1][0], dp[i-1][2])",
        "    dp[i][2] += min(dp[i-1][0], dp[i-1][1])",
        "return min(dp[n-1])",
      ],
      code: `def min_cost(costs):
    dp = [row[:] for row in costs]
    for i in range(1, len(costs)):
        dp[i][0] += min(dp[i - 1][1], dp[i - 1][2])
        dp[i][1] += min(dp[i - 1][0], dp[i - 1][2])
        dp[i][2] += min(dp[i - 1][0], dp[i - 1][1])
    return min(dp[-1])`,
      steps: [
        {
          title: "dp[i][c]: cheapest through house i",
          body:
            "Flip the recursion upside down. `dp[i][c]` is the cheapest way to paint houses `0..i` when house `i` uses color `c`.\n\nStart with `dp` = a copy of `costs`, since house 0 has no predecessor to avoid.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "dp (starts as costs)",
              rows: [
                [17, 2, 17],
                [16, 16, 5],
                [14, 3, 19],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited" },
              caption: "row 0 is already final · rows = houses · columns = red, blue, green",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "House 1, red: min(2, 17) then + 16",
          body:
            "To end on red at house 1, house 0 must be blue or green: `min(2, 17) = 2`.\n\nAdd the red cost: `16 + 2 = 18`. Write 18 into dp[1][red].",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [17, 2, 17],
                [16, 16, 5],
                [14, 3, 19],
              ],
              states: { "1,0": "active", "0,1": "compare", "0,2": "compare" },
            },
            { kind: "calc", label: "cheaper previous", left: "2", op: "vs", right: "17", result: "2" },
            { kind: "calc", label: "add the cell", left: "16", op: "+", right: "2", result: "18" },
          ],
        },
        {
          title: "House 1, blue: min(17, 17) then + 16",
          body:
            "Blue at house 1 forbids blue at house 0, so take `min(dp[0][red], dp[0][green]) = min(17, 17) = 17`.\n\n`16 + 17 = 33` - blue is expensive here.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [17, 2, 17],
                [18, 16, 5],
                [14, 3, 19],
              ],
              states: { "1,1": "active", "0,0": "compare", "0,2": "compare" },
            },
            { kind: "calc", label: "cheaper previous", left: "17", op: "vs", right: "17", result: "17" },
            { kind: "calc", label: "add the cell", left: "16", op: "+", right: "17", result: "33" },
          ],
        },
        {
          title: "House 1, green: min(17, 2) then + 5",
          body:
            "Green at house 1 takes `min(dp[0][red], dp[0][blue]) = min(17, 2) = 2`, then adds the green cost: `5 + 2 = 7`.\n\nRow 1 is complete: [18, 33, 7].",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [17, 2, 17],
                [18, 33, 5],
                [14, 3, 19],
              ],
              states: { "1,2": "active", "0,0": "compare", "0,1": "compare" },
            },
            { kind: "calc", label: "cheaper previous", left: "17", op: "vs", right: "2", result: "2" },
            { kind: "calc", label: "add the cell", left: "5", op: "+", right: "2", result: "7" },
          ],
        },
        {
          title: "House 2, red: min(33, 7) then + 14",
          body:
            "Same rule one row down: red forbids red, so `min(dp[1][blue], dp[1][green]) = min(33, 7) = 7`.\n\n`14 + 7 = 21`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [17, 2, 17],
                [18, 33, 7],
                [14, 3, 19],
              ],
              states: { "2,0": "active", "1,1": "compare", "1,2": "compare" },
            },
            { kind: "calc", label: "cheaper previous", left: "33", op: "vs", right: "7", result: "7" },
            { kind: "calc", label: "add the cell", left: "14", op: "+", right: "7", result: "21" },
          ],
        },
        {
          title: "House 2, blue: min(18, 7) then + 3",
          body:
            "Blue at house 2 takes `min(dp[1][red], dp[1][green]) = min(18, 7) = 7`.\n\n`3 + 7 = 10` - the cheapest ending so far.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [17, 2, 17],
                [18, 33, 7],
                [21, 3, 19],
              ],
              states: { "2,1": "active", "1,0": "compare", "1,2": "compare" },
            },
            { kind: "calc", label: "cheaper previous", left: "18", op: "vs", right: "7", result: "7" },
            { kind: "calc", label: "add the cell", left: "3", op: "+", right: "7", result: "10" },
          ],
        },
        {
          title: "House 2, green: min(18, 33) then + 19",
          body:
            "Green at house 2 takes `min(dp[1][red], dp[1][blue]) = min(18, 33) = 18`.\n\n`19 + 18 = 37`. The last row is [21, 10, 37].",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [17, 2, 17],
                [18, 33, 7],
                [21, 10, 19],
              ],
              states: { "2,2": "active", "1,0": "compare", "1,1": "compare" },
            },
            { kind: "calc", label: "cheaper previous", left: "18", op: "vs", right: "33", result: "18" },
            { kind: "calc", label: "add the cell", left: "19", op: "+", right: "18", result: "37" },
          ],
        },
        {
          title: "Answer: min of the last row = 10",
          body:
            "The last house can end in any color, so `min(21, 10, 37) = 10`.\n\nEvery cell was written once: O(n) time and O(n) space.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                [17, 2, 17],
                [18, 33, 7],
                [21, 10, 37],
              ],
              states: { "2,0": "muted", "2,1": "found", "2,2": "muted" },
            },
            { kind: "calc", label: "min of last row", left: "21", op: "vs", right: "10", result: "10", verdict: "match", verdictText: "37 is larger too" },
            { kind: "answer", label: "return", value: "10", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-variables",
      name: "Rolling variables",
      tagline: "Each row only needs the previous row - keep three numbers instead of the whole table.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "r, b, g = costs[0]",
        "for i in 1..n-1:",
        "    nr = costs[i][0] + min(b, g)",
        "    nb = costs[i][1] + min(r, g)",
        "    ng = costs[i][2] + min(r, b)",
        "    r, b, g = nr, nb, ng",
        "return min(r, b, g)",
      ],
      code: `def min_cost(costs):
    r, b, g = costs[0]
    for i in range(1, len(costs)):
        nr = costs[i][0] + min(b, g)
        nb = costs[i][1] + min(r, g)
        ng = costs[i][2] + min(r, b)
        r, b, g = nr, nb, ng
    return min(r, b, g)`,
      steps: [
        {
          title: "Three numbers: r, b, g",
          body:
            "Look at the recurrence again: row `i` only reads row `i - 1`. So keep just three numbers - the best cost ending in red, blue or green for the house just processed.\n\nAfter house 0: `r, b, g = 17, 2, 17`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [17, 2, 17],
                [16, 16, 5],
                [14, 3, 19],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "row 0 fills the three rolling values",
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "17" },
                { name: "b", value: "2" },
                { name: "g", value: "17" },
              ],
            },
          ],
        },
        {
          title: "House 1 red: 16 + min(2, 17)",
          body:
            "Red forbids red, so use blue and green from the previous house: `min(2, 17) = 2`.\n\n`nr = 16 + 2 = 18`. Nothing is overwritten yet - `r` still holds 17.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [17, 2, 17],
                [16, 16, 5],
                [14, 3, 19],
              ],
              states: { "1,0": "active", "0,1": "compare", "0,2": "compare" },
            },
            { kind: "calc", label: "cheaper previous", left: "2", op: "vs", right: "17", result: "2" },
            { kind: "calc", label: "candidate red", left: "16", op: "+", right: "2", result: "18" },
            {
              kind: "vars",
              items: [
                { name: "r", value: "17" },
                { name: "b", value: "2" },
                { name: "g", value: "17" },
                { name: "nr", value: "18", state: "new" },
              ],
            },
          ],
        },
        {
          title: "House 1 blue: 16 + min(17, 17)",
          body:
            "Blue uses red and green from the previous house: `min(17, 17) = 17`.\n\n`nb = 16 + 17 = 33`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [17, 2, 17],
                [16, 16, 5],
                [14, 3, 19],
              ],
              states: { "1,1": "active", "0,0": "compare", "0,2": "compare" },
            },
            { kind: "calc", label: "cheaper previous", left: "17", op: "vs", right: "17", result: "17" },
            { kind: "calc", label: "candidate blue", left: "16", op: "+", right: "17", result: "33" },
            {
              kind: "vars",
              items: [
                { name: "r", value: "17" },
                { name: "b", value: "2" },
                { name: "g", value: "17" },
                { name: "nr", value: "18" },
                { name: "nb", value: "33", state: "new" },
              ],
            },
          ],
        },
        {
          title: "House 1 green: 5 + min(17, 2)",
          body:
            "Green uses red and blue: `min(17, 2) = 2`.\n\n`ng = 5 + 2 = 7`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [17, 2, 17],
                [16, 16, 5],
                [14, 3, 19],
              ],
              states: { "1,2": "active", "0,0": "compare", "0,1": "compare" },
            },
            { kind: "calc", label: "cheaper previous", left: "17", op: "vs", right: "2", result: "2" },
            { kind: "calc", label: "candidate green", left: "5", op: "+", right: "2", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "nr", value: "18" },
                { name: "nb", value: "33" },
                { name: "ng", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Rotate: r, b, g = 18, 33, 7",
          body:
            "Only now are the old values replaced, all at once. The three candidates become the new row.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [17, 2, 17],
                [16, 16, 5],
                [14, 3, 19],
              ],
              states: { "1,0": "found", "1,1": "found", "1,2": "found" },
              caption: "row 1 summarized into three numbers",
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "18", state: "new" },
                { name: "b", value: "33", state: "new" },
                { name: "g", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "House 2 red: 14 + min(33, 7)",
          body:
            "Repeat with the new row: `min(33, 7) = 7`.\n\n`nr = 14 + 7 = 21`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [17, 2, 17],
                [16, 16, 5],
                [14, 3, 19],
              ],
              states: { "2,0": "active", "1,1": "compare", "1,2": "compare" },
            },
            { kind: "calc", label: "cheaper previous", left: "33", op: "vs", right: "7", result: "7" },
            { kind: "calc", label: "candidate red", left: "14", op: "+", right: "7", result: "21" },
            {
              kind: "vars",
              items: [
                { name: "r", value: "18" },
                { name: "b", value: "33" },
                { name: "g", value: "7" },
                { name: "nr", value: "21", state: "new" },
              ],
            },
          ],
        },
        {
          title: "House 2 blue: 3 + min(18, 7)",
          body:
            "`min(18, 7) = 7`, so `nb = 3 + 7 = 10`.\n\nRemember this one - it is the smallest total any ending reaches.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [17, 2, 17],
                [16, 16, 5],
                [14, 3, 19],
              ],
              states: { "2,1": "active", "1,0": "compare", "1,2": "compare" },
            },
            { kind: "calc", label: "cheaper previous", left: "18", op: "vs", right: "7", result: "7" },
            { kind: "calc", label: "candidate blue", left: "3", op: "+", right: "7", result: "10" },
            {
              kind: "vars",
              items: [
                { name: "nr", value: "21" },
                { name: "nb", value: "10", state: "new" },
              ],
            },
          ],
        },
        {
          title: "House 2 green: 19 + min(18, 33)",
          body:
            "`min(18, 33) = 18`, so `ng = 19 + 18 = 37`.\n\nThe three candidates for the last row are 21, 10 and 37.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [17, 2, 17],
                [16, 16, 5],
                [14, 3, 19],
              ],
              states: { "2,2": "active", "1,0": "compare", "1,1": "compare" },
            },
            { kind: "calc", label: "cheaper previous", left: "18", op: "vs", right: "33", result: "18" },
            { kind: "calc", label: "candidate green", left: "19", op: "+", right: "18", result: "37" },
            {
              kind: "vars",
              items: [
                { name: "nr", value: "21" },
                { name: "nb", value: "10" },
                { name: "ng", value: "37", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return min(21, 10, 37) = 10",
          body:
            "Rotate one last time and take the minimum. The whole table collapsed to three numbers - O(1) space, O(n) time.\n\nThis is the expected interview solution.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "r", value: "21" },
                { name: "b", value: "10", state: "found" },
                { name: "g", value: "37" },
              ],
            },
            { kind: "calc", label: "answer", left: "21", op: "vs", right: "10", result: "10", verdict: "match", verdictText: "37 is larger too" },
            { kind: "answer", label: "return", value: "10", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
