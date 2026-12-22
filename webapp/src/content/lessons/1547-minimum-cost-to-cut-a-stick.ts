import type { Lesson } from "../../lib/types";

export const minimumCostToCutAStick: Lesson = {
  question: 1547,
  statement:
    "You have a wooden stick of length `n` and an array `cuts` of positions that must each be cut. One cut costs the length of the stick segment being cut. You may perform the cuts in any order - return the minimum total cost of all cuts.",
  example: {
    input: "n = 7, cuts = [1, 3, 4, 5]",
    output: "16",
    explanation: "Cut at 3 (cost 7), then 1 (cost 3), 5 (cost 4) and 4 (cost 2): 7 + 3 + 4 + 2 = 16.",
  },
  tags: ["Array", "Dynamic Programming", "Sorting"],
  approaches: [
    {
      id: "all-orders",
      name: "Try every cut order",
      tagline: "Simulate all m! orders and keep the cheapest bill - the literal definition of the problem.",
      time: "O(m! · m²)",
      space: "O(m)",
      pseudocode: [
        "best = infinity",
        "for order in every permutation of cuts:",
        "    pieces = [0, n]",
        "    total = 0",
        "    for c in order:",
        "        lo, hi = ends of the piece that contains c",
        "        total += hi - lo",
        "        pieces.append(c)",
        "    best = min(best, total)",
        "return best",
      ],
      code: `from itertools import permutations

def min_cost(n, cuts):
    best = float("inf")
    for order in permutations(cuts):
        pieces = [0, n]
        total = 0
        for c in order:
            hi = min(p for p in pieces if p > c)
            lo = max(p for p in pieces if p < c)
            total += hi - lo
            pieces.append(c)
        best = min(best, total)
    return best`,
      steps: [
        {
          title: "Order changes the bill",
          body:
            "A cut is only as expensive as the piece it lands in. Cutting the middle of a long stick costs more than cutting a short one - so the same four cuts can cost different totals depending on the order.\n\nWith 4 cuts there are 4! = 24 possible orders. The plan: try them all, keep the cheapest total.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "cuts",
              values: [1, 3, 4, 5],
              caption: "the four positions that must be cut",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "orders", value: "4! = 24" },
              ],
            },
          ],
        },
        {
          title: "First order: cut at 1",
          body:
            "The first cut at 1 lands in the whole stick [0, 7], so it is billed 7.\n\nAfter it the stick is in pieces with ends 0, 1 and 7 - every later cut is billed against whichever piece contains it.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "cuts",
              values: [1, 3, 4, 5],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "piece ends",
              values: [0, 1, 7],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              label: "length of [0, 7]",
              left: "7",
              op: "−",
              right: "0",
              result: "7",
            },
          ],
        },
        {
          title: "Finish that order: total 20",
          body:
            "Cut 3 sits in [1, 7] → 6. Cut 4 sits in [3, 7] → 4. Cut 5 sits in [4, 7] → 3.\n\nTotal: 7 + 6 + 4 + 3 = 20 - that becomes the best so far.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "cuts",
              values: [1, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "cut 3 in [1, 7]", value: "6" },
                { name: "cut 4 in [3, 7]", value: "4" },
                { name: "cut 5 in [4, 7]", value: "3" },
                { name: "total", value: "20", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Better order: 3 → 1 → 5 → 4",
          body:
            "Cut the middle first: 3 costs 7. Then 1 costs 3, 5 costs 4 and 4 costs 2.\n\nTotal 16 - cutting the middle early leaves short pieces for everything else, so 16 replaces 20 as the best.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "cuts",
              values: [1, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "cut 3", value: "7" },
                { name: "cut 1", value: "3" },
                { name: "cut 5", value: "4" },
                { name: "cut 4", value: "2" },
                { name: "total", value: "16", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Order 4 → 1 → 3 → 5: 17",
          body:
            "Cutting 4 first also costs 7 and leaves pieces of length 4 and 3 - it looks great. But then 1 costs 4, 3 costs 3 and 5 costs 3: total 17.\n\nA promising first cut is not enough; only the full total counts, so 17 does not replace 16.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "cut 4", value: "7" },
                { name: "cut 1", value: "4" },
                { name: "cut 3", value: "3" },
                { name: "cut 5", value: "3" },
                { name: "total", value: "17", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Best of 24 orders: 16",
          body:
            "The loop ends and `best` holds the smallest total seen: 16.\n\nBrute force is correct but expensive - m cuts mean m! orders, and each order is simulated in O(m²).",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "16",
              sub: "minimum over all 24 orders",
            },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "A piece only knows its two ends - solve each (lo, hi) once and cache it.",
      time: "O(m³)",
      space: "O(m²)",
      pseudocode: [
        "pos = sorted(cuts + [0, n])",
        "def solve(lo, hi):",
        "    inner = cuts strictly between lo and hi",
        "    if inner is empty: return 0",
        "    best = infinity",
        "    for k in inner:",
        "        best = min(best, solve(lo, k) + solve(k, hi))",
        "    return (hi - lo) + best",
        "return solve(0, n)",
      ],
      code: `from functools import lru_cache

def min_cost(n, cuts):
    pos = sorted(cuts + [0, n])

    @lru_cache(maxsize=None)
    def solve(lo, hi):
        inner = [p for p in pos if lo < p < hi]
        if not inner:
            return 0
        best = float("inf")
        for k in inner:
            best = min(best, solve(lo, k) + solve(k, hi))
        return (hi - lo) + best

    return solve(0, n)`,
      steps: [
        {
          title: "One piece, two ends",
          body:
            "After some cuts the stick is a collection of independent pieces. The cheapest way to finish cutting one piece depends only on its two ends `lo` and `hi` - not on how we got there.\n\nThat makes a perfect memo key: `solve(lo, hi)` = cost of making every required cut strictly inside the piece.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(0, 7)", args: "inner cuts: 1, 3, 4, 5", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "pos",
              values: [0, 1, 3, 4, 5, 7],
              caption: "all cut positions plus the stick ends",
            },
          ],
        },
        {
          title: "First cut k = 3 splits the stick",
          body:
            "Pick any inner cut as the first cut of this piece. Cutting at 3 costs the whole piece length, 7, and leaves two independent subproblems: (0, 3) and (3, 7).\n\nWe must solve both and pay 7 on top. Every k is tried and the smallest total wins.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(0, 3)", args: "cuts inside: 1", state: "active" },
                { name: "solve(0, 7)", args: "waiting on k = 3", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "the cut itself",
              left: "7",
              op: "−",
              right: "0",
              result: "7",
            },
          ],
        },
        {
          title: "(0, 3): one cut → 3",
          body:
            "The only cut inside is 1. Both halves [0, 1] and [1, 3] have no cuts left, so they return 0.\n\nCost: 3 + 0 = 3. Cache `solve(0, 3) = 3` and hand it back up.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(0, 3)", args: "k = 1", state: "active" },
                { name: "solve(0, 7)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "0",
              result: "3",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "(0, 3)", value: "3", state: "new" }],
            },
          ],
        },
        {
          title: "(3, 7): try k = 4 → 7",
          body:
            "Now the right piece. Inner cuts are 4 and 5. Try k = 4 first: it splits into (3, 4), which is empty, and (4, 7), which still contains 5.\n\nsolve(4, 7) = 3, so k = 4 gives 4 + 0 + 3 = 7.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(4, 7)", args: "cut 5", state: "active" },
                { name: "solve(3, 7)", args: "k = 4", state: "waiting" },
                { name: "solve(0, 7)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "k = 4: sub-costs + cut",
              left: "0 + 3",
              op: "+",
              right: "4",
              result: "7",
            },
          ],
        },
        {
          title: "(3, 7): try k = 5 → 6",
          body:
            "k = 5: the sub-costs are solve(3, 5) = 2 and solve(5, 7) = 0, plus the cut 4.\n\n2 + 0 + 4 = 6, better than 7 - so solve(3, 7) = 6 and it is cached.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(3, 7)", args: "best k = 5", state: "active" },
                { name: "solve(0, 7)", args: "k = 3", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "k = 5: sub-costs + cut",
              left: "2 + 0",
              op: "+",
              right: "4",
              result: "6",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 3)", value: "3" },
                { key: "(3, 7)", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Back to k = 3: 3 + 6 + 7 = 16",
          body:
            "Both subproblems are cached, so the first-cut choice k = 3 costs 3 + 6 + 7 = 16.\n\nBut k = 3 was only one candidate - k = 4 and k = 5 still have to be tried before this piece is done.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "3 + 6",
              op: "+",
              right: "7",
              result: "16",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 3)", value: "3" },
                { key: "(3, 7)", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Other first cuts: 17 and 17",
          body:
            "k = 4: solve(0, 4) + solve(4, 7) + 7 = 7 + 3 + 7 = 17.\n\nk = 5: solve(0, 5) + solve(5, 7) + 7 = 10 + 0 + 7 = 17. Neither beats 16, so the minimum stays 16.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k = 4", value: "7 + 3 + 7 = 17" },
                { name: "k = 5", value: "10 + 0 + 7 = 17" },
                { name: "best", value: "16", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Answer: 16",
          body:
            "`solve(0, 7)` returns 16. Memoization guarantees each piece is solved at most once, which turns an exponential search into a polynomial one.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "16",
              sub: "solve(0, 7)",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 3)", value: "3" },
                { key: "(3, 7)", value: "6" },
                { key: "(4, 7)", value: "3" },
                { key: "(0, 4)", value: "7" },
                { key: "(0, 5)", value: "10" },
                { key: "(0, 7)", value: "16", state: "found" },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "interval-dp",
      name: "Bottom-up interval DP",
      tagline: "Same recurrence, filled by piece length - no recursion, just a table.",
      time: "O(m³)",
      space: "O(m²)",
      pseudocode: [
        "pos = sorted(cuts + [0, n])",
        "m = len(pos)",
        "dp = m × m table, all zeros",
        "for length in 2 .. m-1:",
        "    for i in 0 .. m-length-1:",
        "        j = i + length",
        "        dp[i][j] = min(dp[i][k] + dp[k][j] for k in i+1 .. j-1)",
        "        dp[i][j] += pos[j] - pos[i]",
        "return dp[0][m-1]",
      ],
      code: `def min_cost(n, cuts):
    pos = sorted(cuts + [0, n])
    m = len(pos)
    dp = [[0] * m for _ in range(m)]
    for length in range(2, m):
        for i in range(m - length):
            j = i + length
            dp[i][j] = min(dp[i][k] + dp[k][j] for k in range(i + 1, j))
            dp[i][j] += pos[j] - pos[i]
    return dp[0][m - 1]`,
      steps: [
        {
          title: "Add the ends and sort",
          body:
            "A piece is defined by its two ends, so put 0 and n into the cut list and sort: `pos = [0, 1, 3, 4, 5, 7]`.\n\nNow every piece is a range of indexes i..j, and the cuts inside it are exactly positions i+1 .. j-1.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "pos",
              values: [0, 1, 3, 4, 5, 7],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "small number = index in pos, cell = cut position",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "m", value: "6" },
              ],
            },
          ],
        },
        {
          title: "dp[i][j] = cheapest way to cut inside",
          body:
            "Define `dp[i][j]` as the minimum cost to make every cut strictly between pos[i] and pos[j].\n\nBase case: neighbours in pos have nothing between them, so dp[i][i+1] = 0. The diagonal is never used - a piece of length 0 needs no cuts.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "3", "4", "5", "7"],
                ["0", "0", "0", "·", "·", "·", "·"],
                ["1", "·", "0", "0", "·", "·", "·"],
                ["3", "·", "·", "0", "0", "·", "·"],
                ["4", "·", "·", "·", "0", "0", "·"],
                ["5", "·", "·", "·", "·", "0", "0"],
                ["7", "·", "·", "·", "·", "·", "0"],
              ],
              caption: "row and column headers are positions; dp[i][i+1] = 0",
            },
          ],
        },
        {
          title: "Length 2: one cut inside",
          body:
            "For dp[0][2] the piece is [0, 3] and the only inner cut is 1. Whatever we choose, that cut costs the piece length 3 and both sides are empty: 0 + 0 + 3 = 3.\n\nThe same pass fills dp[1][3] = 3, dp[2][4] = 2 and dp[3][5] = 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "dp[0][2]",
              left: "0 + 0",
              op: "+",
              right: "3",
              result: "3",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "3", "4", "5", "7"],
                ["0", "0", "0", "3", "·", "·", "·"],
                ["1", "·", "0", "0", "3", "·", "·"],
                ["3", "·", "·", "0", "0", "2", "·"],
                ["4", "·", "·", "·", "0", "0", "3"],
                ["5", "·", "·", "·", "·", "0", "0"],
                ["7", "·", "·", "·", "·", "·", "0"],
              ],
              states: {
                "1,3": "active",
                "2,4": "found",
                "3,5": "found",
                "4,6": "found",
              },
              caption: "length-2 pieces: one inner cut each",
            },
          ],
        },
        {
          title: "Length 3: dp[1][4] = 6",
          body:
            "Piece [1, 5], length 4, inner cuts at 3 and 4. Choose which one is cut **first**: k = 2 (position 3) gives dp[1][2] + dp[2][4] = 0 + 2; k = 3 (position 4) gives dp[1][3] + dp[3][4] = 3 + 0.\n\nBest sub-cost 2, plus the length 4 → 6.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "dp[1][4]",
              left: "min(0 + 2, 3 + 0)",
              op: "+",
              right: "4",
              result: "6",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "3", "4", "5", "7"],
                ["0", "0", "0", "3", "7", "·", "·"],
                ["1", "·", "0", "0", "3", "6", "·"],
                ["3", "·", "·", "0", "0", "2", "6"],
                ["4", "·", "·", "·", "0", "0", "3"],
                ["5", "·", "·", "·", "·", "0", "0"],
                ["7", "·", "·", "·", "·", "·", "0"],
              ],
              states: {
                "2,5": "active",
                "2,3": "compare",
                "2,4": "compare",
                "3,5": "compare",
                "4,5": "compare",
                "1,4": "found",
                "3,6": "found",
              },
              caption: "candidates live in row i and column j",
            },
          ],
        },
        {
          title: "Length 4: dp[0][4] = 10",
          body:
            "Piece [0, 5], length 5, inner cuts 1, 3, 4. k = 1: 0 + 6 = 6. k = 2: 3 + 2 = 5. k = 3: 7 + 0 = 7.\n\nThe best first cut is at position 3 (k = 2): 5 + 5 = 10.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "dp[0][4]",
              left: "min(6, 5, 7)",
              op: "+",
              right: "5",
              result: "10",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "3", "4", "5", "7"],
                ["0", "0", "0", "3", "7", "10", "·"],
                ["1", "·", "0", "0", "3", "6", "12"],
                ["3", "·", "·", "0", "0", "2", "6"],
                ["4", "·", "·", "·", "0", "0", "3"],
                ["5", "·", "·", "·", "·", "0", "0"],
                ["7", "·", "·", "·", "·", "·", "0"],
              ],
              states: {
                "1,5": "active",
                "1,2": "compare",
                "1,3": "compare",
                "1,4": "compare",
                "2,5": "compare",
                "3,5": "compare",
                "4,5": "compare",
                "2,6": "found",
              },
            },
          ],
        },
        {
          title: "Length 5: the whole stick",
          body:
            "Piece [0, 7], length 7. k = 1: 0 + 12 = 12. k = 2: 3 + 6 = 9. k = 3: 7 + 3 = 10. k = 4: 10 + 0 = 10.\n\nBest sub-cost 9 plus 7 for the first cut → 16.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "dp[0][5]",
              left: "min(12, 9, 10, 10)",
              op: "+",
              right: "7",
              result: "16",
              verdict: "match",
              verdictText: "the whole stick is done",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "3", "4", "5", "7"],
                ["0", "0", "0", "3", "7", "10", "16"],
                ["1", "·", "0", "0", "3", "6", "12"],
                ["3", "·", "·", "0", "0", "2", "6"],
                ["4", "·", "·", "·", "0", "0", "3"],
                ["5", "·", "·", "·", "·", "0", "0"],
                ["7", "·", "·", "·", "·", "·", "0"],
              ],
              states: {
                "1,6": "active",
                "1,2": "compare",
                "1,3": "compare",
                "1,4": "compare",
                "1,5": "compare",
                "2,6": "compare",
                "3,6": "compare",
                "4,6": "compare",
                "5,6": "compare",
              },
            },
          ],
        },
        {
          title: "Answer: 16",
          body:
            "The top-right corner dp[0][5] holds the answer: the cheapest way to make all cuts on the full stick.\n\nEach cell is filled once and looks at O(m) splits, so the table costs O(m³) - easily fast enough for m ≤ 102.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "16",
              sub: "dp[0][m-1]",
            },
          ],
        },
      ],
    },
  ],
};
