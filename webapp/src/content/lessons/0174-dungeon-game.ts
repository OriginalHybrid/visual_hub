import type { Lesson } from "../../lib/types";

export const dungeonGame: Lesson = {
  question: 174,
  statement:
    "A knight starts in the top-left room of an `m × n` dungeon and must reach the princess in the bottom-right room, moving only right or down. Each room has a value: negative rooms damage the knight, positive rooms heal him. His health must stay above 0 at every moment - return the minimum initial health he needs.",
  example: {
    input: "dungeon = [[-2,-3,3],[-5,-10,1],[10,30,-5]]",
    output: "7",
    explanation: "With 7 HP the route → → ↓ ↓ (-2, -3, 3, 1, -5) survives: health goes 5, 2, 5, 6, 1.",
  },
  tags: ["Array", "Dynamic Programming", "Matrix"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force paths",
      tagline: "Walk every route, track the worst dip, keep the smallest starting health.",
      time: "O(2^(m+n))",
      space: "O(m+n)",
      pseudocode: [
        "walk(i, j, hp, lowest):",
        "    hp += dungeon[i][j]",
        "    lowest = min(lowest, hp)",
        "    if (i, j) is the princess room:",
        "        return 1 - lowest",
        "    need = infinity",
        "    if i+1 < m: need = min(need, walk(i+1, j, hp, lowest))",
        "    if j+1 < n: need = min(need, walk(i, j+1, hp, lowest))",
        "    return need",
        "return max(1, walk(0, 0, 0, 0))",
      ],
      code: `def calculate_minimum_hp(dungeon):
    m, n = len(dungeon), len(dungeon[0])

    def walk(i, j, hp, lowest):
        hp += dungeon[i][j]
        lowest = min(lowest, hp)
        if i == m - 1 and j == n - 1:
            return 1 - lowest
        need = float('inf')
        if i + 1 < m:
            need = min(need, walk(i + 1, j, hp, lowest))
        if j + 1 < n:
            need = min(need, walk(i, j + 1, hp, lowest))
        return need

    return max(1, walk(0, 0, 0, 0))`,
      steps: [
        {
          title: "Six routes, six health bills",
          body:
            "Every route from the entrance to the princess has exactly `m - 1 + n - 1 = 4` moves: 2 downs and 2 rights, so there are C(4, 2) = **6 routes**.\n\nThe brute force walks all of them. Along each route it tracks the running health `hp` and the **lowest** value it ever reaches; a route whose dip is `-7` needs `1 - (-7) = 8` starting health. The answer is the smallest such need over all routes.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "dungeon",
              rows: [
                [-2, -3, 3],
                [-5, -10, 1],
                [10, 30, -5],
              ],
              states: { "0,0": "active", "2,2": "compare" },
              caption: "start (0,0) → princess (2,2), only → and ↓ allowed",
            },
            {
              kind: "vars",
              items: [
                { name: "m × n", value: "3 × 3" },
                { name: "routes", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Route ↓ ↓ → →: hp after each room",
          body:
            "Follow `(-2) → (-5) → (10) → (30) → (-5)`, adding every room to the health. The running values are `-2, -7, 3, 33, 28`.\n\nThe lowest point is **-7**, right after the second room - that is the moment the starting health has to cover.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dungeon",
              rows: [
                [-2, -3, 3],
                [-5, -10, 1],
                [10, 30, -5],
              ],
              states: { "0,0": "visited", "1,0": "visited", "2,0": "visited", "2,1": "visited", "2,2": "active" },
              caption: "the route ↓ ↓ → →",
            },
            {
              kind: "array",
              label: "running hp",
              values: [-2, -7, 3, 33, 28],
              states: { 1: "active" },
              caption: "hp after entering each room of the route",
            },
            { kind: "vars", items: [{ name: "lowest", value: "-7", state: "active" }] },
          ],
        },
        {
          title: "The dip -7 → start with 8",
          body:
            "To keep the worst moment at 1 or more, the entrance health must be `1 - (-7) = 8`.\n\nCheck: 8 → 6 → 1 → 11 → 41 → 36. The knight survives, barely, at the second room.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dungeon",
              rows: [
                [-2, -3, 3],
                [-5, -10, 1],
                [10, 30, -5],
              ],
              states: { "0,0": "visited", "1,0": "compare", "2,0": "visited", "2,1": "visited", "2,2": "active" },
              caption: "the dip happens entering (1,0)",
            },
            { kind: "calc", label: "initial health needed", left: "1", op: "−", right: "(−7)", result: "8" },
            { kind: "vars", items: [{ name: "best", value: "8" }] },
          ],
        },
        {
          title: "Route → → ↓ ↓ dips to -6",
          body:
            "Another route: `(-2) → (-3) → (3) → (1) → (-5)`, running `-2, -5, -2, -1, -6`.\n\nIts worst dip is **-6**, one room later but one point shallower.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dungeon",
              rows: [
                [-2, -3, 3],
                [-5, -10, 1],
                [10, 30, -5],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,2": "visited", "2,2": "active" },
              caption: "the route → → ↓ ↓",
            },
            {
              kind: "array",
              label: "running hp",
              values: [-2, -5, -2, -1, -6],
              states: { 4: "active" },
              caption: "hp after entering each room of the route",
            },
            { kind: "vars", items: [{ name: "lowest", value: "-6", state: "active" }] },
          ],
        },
        {
          title: "This route only needs 7",
          body:
            "`1 - (-6) = 7` - one HP cheaper than the previous route, so `best` improves from 8 to 7.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dungeon",
              rows: [
                [-2, -3, 3],
                [-5, -10, 1],
                [10, 30, -5],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,2": "visited", "2,2": "compare" },
            },
            {
              kind: "calc",
              label: "initial health needed",
              left: "1",
              op: "−",
              right: "(−6)",
              result: "7",
              verdict: "match",
              verdictText: "7 < 8 → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "7", state: "found" }] },
          ],
        },
        {
          title: "All six routes compared",
          body:
            "The other four routes are greedier: they dive through the -10 room before finding any healing. The table lists every route's requirement - the minimum is **7**.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "initial health needed per route",
              entries: [
                { key: "→→↓↓", value: "7 HP", state: "found" },
                { key: "↓↓→→", value: "8 HP" },
                { key: "→↓↓→", value: "16 HP" },
                { key: "↓→↓→", value: "18 HP" },
                { key: "→↓→↓", value: "20 HP" },
                { key: "↓→→↓", value: "22 HP" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "routes tried", value: "6" },
                { name: "best", value: "7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 7",
          body:
            "The cheapest route is `→ → ↓ ↓`, needing 7 HP at the entrance.\n\nTrying every route is exponential - a 10 × 10 dungeon already has C(18, 9) = 48,620 routes. The next approaches reuse the work done for shared suffixes.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "dungeon",
              rows: [
                [-2, -3, 3],
                [-5, -10, 1],
                [10, 30, -5],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,2": "found", "2,2": "found" },
              caption: "the winning route",
            },
            { kind: "answer", label: "return", value: "7", sub: "the → → ↓ ↓ route needs 7 HP" },
          ],
        },
      ],
    },
    {
      id: "memoized",
      name: "Memoized recursion",
      tagline: "Ask backwards - health needed on entry - and cache each room's answer.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "need(i, j):                       # min health when entering (i, j)",
        "    if (i, j) in memo: return memo[(i, j)]",
        "    if (i, j) is the princess room:",
        "        result = max(1, 1 - dungeon[i][j])",
        "    else:",
        "        down  = need(i+1, j) if i+1 < m else infinity",
        "        right = need(i, j+1) if j+1 < n else infinity",
        "        result = max(1, min(down, right) - dungeon[i][j])",
        "    memo[(i, j)] = result",
        "    return result",
        "return need(0, 0)",
      ],
      code: `def calculate_minimum_hp(dungeon):
    m, n = len(dungeon), len(dungeon[0])
    memo = {}

    def need(i, j):
        if (i, j) in memo:
            return memo[(i, j)]
        if i == m - 1 and j == n - 1:
            result = max(1, 1 - dungeon[i][j])
        else:
            down = need(i + 1, j) if i + 1 < m else float('inf')
            right = need(i, j + 1) if j + 1 < n else float('inf')
            result = max(1, min(down, right) - dungeon[i][j])
        memo[(i, j)] = result
        return result

    return need(0, 0)`,
      steps: [
        {
          title: "Flip the question: need on entry",
          body:
            "Walking forward forces us to track two things at once - current health and the worst dip - and different routes share long suffixes. Flip the direction: `need(i, j)` is the minimum health required **when entering** room `(i, j)` so that the rest of the dungeon is survivable.\n\nIt depends only on the two rooms you can move to, so each answer is built from the answers below and to the right.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dungeon",
              rows: [
                [-2, -3, 3],
                [-5, -10, 1],
                [10, 30, -5],
              ],
              states: { "2,2": "active" },
              caption: "the only room with no moves left is the base case",
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no room solved yet" },
          ],
        },
        {
          title: "Princess room needs 6",
          body:
            "Entering the last room with `h` HP leaves `h - 5`, which must be at least 1 - so `h ≥ 6`.\n\n`max(1, 1 - (-5)) = 6`. This base case is the seed of every other room.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dungeon",
              rows: [
                [-2, -3, 3],
                [-5, -10, 1],
                [10, 30, -5],
              ],
              states: { "2,2": "found" },
            },
            { kind: "calc", label: "need(2, 2)", left: "1", op: "−", right: "(−5)", result: "6" },
            { kind: "hash", label: "memo", entries: [{ key: "(2,2)", value: "6", state: "new" }] },
          ],
        },
        {
          title: "(2,1): 6 − 30 = -24 → clamp",
          body:
            "From `(2,1)` the only move is right into the princess room, which needs 6. The room itself heals 30: `6 - 30 = -24`.\n\nNegative need means even 0 HP would survive the rest - but health must always be at least 1, so clamp: `max(1, -24) = 1`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dungeon",
              rows: [
                [-2, -3, 3],
                [-5, -10, 1],
                [10, 30, -5],
              ],
              states: { "2,1": "active", "2,2": "compare" },
            },
            {
              kind: "calc",
              label: "min(down, right) − dungeon",
              left: "min(∞, 6)",
              op: "−",
              right: "30",
              result: "−24",
              verdict: "too-small",
              verdictText: "−24 < 1 → clamp to 1",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2,2)", value: "6" },
                { key: "(2,1)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(1,2): 6 − 1 = 5",
          body:
            "`(1,2)` also leads only to the princess room: `min(6, ∞) - 1 = 5`, already positive - no clamp needed.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dungeon",
              rows: [
                [-2, -3, 3],
                [-5, -10, 1],
                [10, 30, -5],
              ],
              states: { "1,2": "active", "2,2": "compare" },
            },
            { kind: "calc", label: "min(down, right) − dungeon", left: "min(6, ∞)", op: "−", right: "1", result: "5" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2,2)", value: "6" },
                { key: "(2,1)", value: "1" },
                { key: "(1,2)", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(1,1): min(1, 5) + 10 = 11",
          body:
            "The first room with a real choice: down needs 1, right needs 5, so take the cheaper way, `min(1, 5) = 1`. Then pay the demon's 10 damage: `1 - (-10) = 11`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dungeon",
              rows: [
                [-2, -3, 3],
                [-5, -10, 1],
                [10, 30, -5],
              ],
              states: { "1,1": "active", "2,1": "compare", "1,2": "compare" },
              caption: "down = 1 vs right = 5",
            },
            { kind: "calc", label: "min(down, right) − dungeon", left: "min(1, 5)", op: "−", right: "(−10)", result: "11" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2,2)", value: "6" },
                { key: "(2,1)", value: "1" },
                { key: "(1,2)", value: "5" },
                { key: "(1,1)", value: "11", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Cache hit at (1,0)",
          body:
            "`need(1,0)` asks for its right neighbour `(1,1)` - and the memo already has it: the lookup returns 11 instantly, without re-walking the rooms below.\n\nThat is the point of caching: each room is computed once. `max(1, min(1, 11) - (-5)) = 6` finishes the cell.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dungeon",
              rows: [
                [-2, -3, 3],
                [-5, -10, 1],
                [10, 30, -5],
              ],
              states: { "1,0": "active", "1,1": "found", "2,0": "compare", "2,1": "muted", "1,2": "muted", "2,2": "muted" },
              caption: "(1,1) is served from the cache",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2,2)", value: "6" },
                { key: "(2,1)", value: "1" },
                { key: "(2,0)", value: "1" },
                { key: "(1,2)", value: "5" },
                { key: "(1,1)", value: "11", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Top row: 2 then 5",
          body:
            "The top row mirrors the bottom. `(0,2)` only sees the room below: `min(5, ∞) - 3 = 2`.\n\nThen `(0,1)` takes `min(11, 2) = 2` from its two options and adds 3: `2 - (-3) = 5`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "memo values",
              rows: [
                ["·", 5, 2],
                [6, 11, 5],
                [1, 1, 6],
              ],
              states: { "0,1": "active", "1,1": "compare", "0,2": "compare" },
            },
            { kind: "calc", label: "need(0, 2)", left: "min(5, ∞)", op: "−", right: "3", result: "2" },
            { kind: "calc", label: "need(0, 1)", left: "min(11, 2)", op: "−", right: "(−3)", result: "5" },
          ],
        },
        {
          title: "Entrance: min(6, 5) + 2 = 7",
          body:
            "`need(1,0) = 6` and `need(0,1) = 5`, so the cheaper first move goes right. Add the entrance demon: `5 - (-2) = 7`.\n\nThe memo now holds one number per room - exactly the DP table the next approach fills directly.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "memo values",
              rows: [
                [7, 5, 2],
                [6, 11, 5],
                [1, 1, 6],
              ],
              states: { "0,0": "found" },
              caption: "min health needed when entering each room",
            },
            {
              kind: "calc",
              label: "need(0, 0)",
              left: "min(6, 5)",
              op: "−",
              right: "(−2)",
              result: "7",
              verdict: "match",
              verdictText: "the answer",
            },
            { kind: "answer", label: "return", value: "7", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "2D DP table",
      tagline: "Fill the need table iteratively from the princess corner backwards.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "dp = m × n table",
        "for i from m-1 down to 0:",
        "    for j from n-1 down to 0:",
        "        if (i, j) is the princess room:",
        "            dp[i][j] = max(1, 1 - dungeon[i][j])",
        "            continue",
        "        down, right = neighbours (infinity outside the grid)",
        "        dp[i][j] = max(1, min(down, right) - dungeon[i][j])",
        "return dp[0][0]",
      ],
      code: `def calculate_minimum_hp(dungeon):
    m, n = len(dungeon), len(dungeon[0])
    dp = [[0] * n for _ in range(m)]
    for i in range(m - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            if i == m - 1 and j == n - 1:
                dp[i][j] = max(1, 1 - dungeon[i][j])
                continue
            down = dp[i + 1][j] if i + 1 < m else float('inf')
            right = dp[i][j + 1] if j + 1 < n else float('inf')
            dp[i][j] = max(1, min(down, right) - dungeon[i][j])
    return dp[0][0]`,
      steps: [
        {
          title: "Same recurrence, filled bottom-up",
          body:
            "`dp[i][j]` means the same as `need(i, j)`: the minimum health when entering the room. Each cell only reads the cell below and the cell to the right, so filling from the bottom-right corner backwards with two loops visits every dependency before it is used.\n\nThe table starts empty - the princess room is the only cell with no dependencies.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              caption: "dp[i][j] = min health when entering (i, j)",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2 → 0" },
                { name: "j", value: "2 → 0" },
              ],
            },
          ],
        },
        {
          title: "Princess: 1 − (−5) = 6",
          body:
            "The only cell with no neighbours is the princess room. After surviving its -5 the knight must still have 1 HP, so `dp[2][2] = max(1, 1 - (-5)) = 6`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", 6],
              ],
              states: { "2,2": "found" },
            },
            { kind: "calc", label: "dp[2][2]", left: "1", op: "−", right: "(−5)", result: "6" },
          ],
        },
        {
          title: "Bottom row: −24 and −9 → both 1",
          body:
            "Right to left along the last row. `(2,1)` only has 6 to its right: `6 - 30 = -24`, clamped to 1. `(2,0)` only has that 1 to its right: `1 - 10 = -9`, clamped to 1.\n\nBoth rooms heal, so they need almost nothing - the floor of 1 keeps them honest.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                [1, 1, 6],
              ],
              states: { "2,0": "active", "2,1": "found", "2,2": "compare" },
            },
            {
              kind: "calc",
              label: "dp[2][1]",
              left: "min(∞, 6)",
              op: "−",
              right: "30",
              result: "−24",
              verdict: "too-small",
              verdictText: "−24 < 1 → write 1",
            },
            {
              kind: "calc",
              label: "dp[2][0]",
              left: "min(∞, 1)",
              op: "−",
              right: "10",
              result: "−9",
              verdict: "too-small",
              verdictText: "−9 < 1 → write 1",
            },
          ],
        },
        {
          title: "(1,2): 6 − 1 = 5",
          body:
            "First cell of the middle row, right to left: below is the princess room (6), right does not exist. `min(6, ∞) - 1 = 5`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["·", "·", "·"],
                ["·", "·", 5],
                [1, 1, 6],
              ],
              states: { "1,2": "active", "2,2": "compare" },
            },
            { kind: "calc", label: "dp[1][2]", left: "min(6, ∞)", op: "−", right: "1", result: "5" },
          ],
        },
        {
          title: "(1,1): min(1, 5) + 10 = 11",
          body:
            "Below is 1, right is 5 - the cheaper way is 1. The -10 room must be paid for: `max(1, 1 - (-10)) = 11`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["·", "·", "·"],
                ["·", 11, 5],
                [1, 1, 6],
              ],
              states: { "1,1": "active", "2,1": "compare", "1,2": "compare" },
              caption: "down = 1 vs right = 5",
            },
            { kind: "calc", label: "dp[1][1]", left: "min(1, 5)", op: "−", right: "(−10)", result: "11" },
          ],
        },
        {
          title: "(1,0): min(1, 11) + 5 = 6",
          body:
            "Below is 1, right is the fresh 11 - take 1. Then the -5 room: `max(1, 1 - (-5)) = 6`.\n\nThe middle row is done: `[6, 11, 5]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["·", "·", "·"],
                [6, 11, 5],
                [1, 1, 6],
              ],
              states: { "1,0": "active", "2,0": "compare", "1,1": "compare" },
            },
            { kind: "calc", label: "dp[1][0]", left: "min(1, 11)", op: "−", right: "(−5)", result: "6" },
          ],
        },
        {
          title: "(0,2): 5 − 3 = 2",
          body:
            "Top-right corner: no right neighbour, only the 5 below. `min(5, ∞) - 3 = 2`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["·", "·", 2],
                [6, 11, 5],
                [1, 1, 6],
              ],
              states: { "0,2": "active", "1,2": "compare" },
            },
            { kind: "calc", label: "dp[0][2]", left: "min(5, ∞)", op: "−", right: "3", result: "2" },
          ],
        },
        {
          title: "(0,1): min(11, 2) + 3 = 5",
          body:
            "Below is 11, right is 2 - take 2. Then the -3 room: `max(1, 2 - (-3)) = 5`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["·", 5, 2],
                [6, 11, 5],
                [1, 1, 6],
              ],
              states: { "0,1": "active", "1,1": "compare", "0,2": "compare" },
            },
            { kind: "calc", label: "dp[0][1]", left: "min(11, 2)", op: "−", right: "(−3)", result: "5" },
          ],
        },
        {
          title: "(0,0): min(6, 5) + 2 = 7",
          body:
            "The entrance takes the cheaper of 6 (down) and 5 (right), then pays its own -2: `max(1, 5 - (-2)) = 7`.\n\nThe full table holds the need of every room - and `dp[0][0]` is the answer.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                [7, 5, 2],
                [6, 11, 5],
                [1, 1, 6],
              ],
              states: { "0,0": "found" },
              caption: "min health needed when entering each room",
            },
            {
              kind: "calc",
              label: "dp[0][0]",
              left: "min(6, 5)",
              op: "−",
              right: "(−2)",
              result: "7",
              verdict: "match",
              verdictText: "the answer",
            },
            { kind: "answer", label: "return", value: "7", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-row",
      name: "Rolling row DP",
      tagline: "Keep one row of the table and overwrite it in place - O(n) memory.",
      time: "O(m · n)",
      space: "O(n)",
      pseudocode: [
        "dp = [infinity] * n",
        "dp[n-1] = 1                  # health needed after the exit",
        "for i from m-1 down to 0:",
        "    dp[n-1] = max(dp[n-1] - dungeon[i][n-1], 1)",
        "    for j from n-2 down to 0:",
        "        dp[j] = max(min(dp[j], dp[j+1]) - dungeon[i][j], 1)",
        "return dp[0]",
      ],
      code: `def calculate_minimum_hp(dungeon):
    m, n = len(dungeon), len(dungeon[0])
    dp = [float('inf')] * n
    dp[-1] = 1
    for i in range(m - 1, -1, -1):
        dp[-1] = max(dp[-1] - dungeon[i][-1], 1)
        for j in range(n - 2, -1, -1):
            dp[j] = max(min(dp[j], dp[j + 1]) - dungeon[i][j], 1)
    return dp[0]`,
      steps: [
        {
          title: "One row of the table is enough",
          body:
            "The 2D table is filled row by row from the bottom. When computing `(i, j)`, the cell below `dp[i+1][j]` has not been overwritten yet - it still sits at `dp[j]` - while the cell to the right `dp[i][j+1]` was just written at `dp[j+1]`.\n\nSo a single array plays both roles at different moments. Seed `dp[-1] = 1`: the health needed after leaving the dungeon.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dungeon",
              rows: [
                [-2, -3, 3],
                [-5, -10, 1],
                [10, 30, -5],
              ],
              states: { "2,2": "active" },
            },
            {
              kind: "array",
              label: "dp (start)",
              values: ["∞", "∞", 1],
              states: { 2: "active" },
              caption: "dp[j] = need of the cell below, until overwritten",
            },
          ],
        },
        {
          title: "Row 2, last column: 1 − (−5) = 6",
          body:
            "For the princess room the value in `dp[-1]` is the exit sentinel 1: `max(1 - (-5), 1) = 6`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp (before the write)",
              values: ["∞", "∞", 1],
              states: { 2: "active" },
            },
            { kind: "calc", left: "1", op: "−", right: "(−5)", result: "6" },
          ],
        },
        {
          title: "j = 1: min(∞, 6) − 30 = −24 → 1",
          body:
            "`dp[1]` is still ∞ (below), `dp[2] = 6` (right, just written). The min is 6; after the demon's 30 damage `6 - 30 = -24`, clamped to 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp (before the write)",
              values: ["∞", "∞", 6],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "calc",
              left: "min(∞, 6)",
              op: "−",
              right: "30",
              result: "−24",
              verdict: "too-small",
              verdictText: "−24 < 1 → write 1",
            },
          ],
        },
        {
          title: "j = 0: min(∞, 1) − 10 = −9 → 1",
          body:
            "Same on the left edge: below does not exist, right is 1. `1 - 10 = -9`, clamped to 1.\n\nAfter this row `dp = [1, 1, 6]` - exactly the last row of the 2D table.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp (before the write)",
              values: ["∞", 1, 6],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "calc",
              left: "min(∞, 1)",
              op: "−",
              right: "10",
              result: "−9",
              verdict: "too-small",
              verdictText: "−9 < 1 → write 1",
            },
          ],
        },
        {
          title: "Row 1, last column: 6 − 1 = 5",
          body:
            "Now `dp[-1] = 6` holds the need below. The room heals 1: `max(6 - 1, 1) = 5`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp (before the write)",
              values: [1, 1, 6],
              states: { 2: "active" },
            },
            { kind: "calc", left: "6", op: "−", right: "1", result: "5" },
          ],
        },
        {
          title: "j = 1: min(1, 5) + 10 = 11",
          body:
            "Below is `dp[1] = 1`, right is `dp[2] = 5` - the cheaper is 1. Then the demon -10: `1 - (-10) = 11`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp (before the write)",
              values: [1, 1, 5],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "min(1, 5)", op: "−", right: "(−10)", result: "11" },
          ],
        },
        {
          title: "j = 0: min(1, 11) + 5 = 6",
          body:
            "Below `dp[0] = 1`, right `dp[1] = 11` → take 1. The demon -5 adds 5: `1 - (-5) = 6`.\n\nRow 1 done: `dp = [6, 11, 5]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp (before the write)",
              values: [1, 11, 5],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "min(1, 11)", op: "−", right: "(−5)", result: "6" },
          ],
        },
        {
          title: "Row 0: three writes finish the job",
          body:
            "Last column: `max(5 - 3, 1) = 2`. Then `j = 1`: `min(11, 2) + 3 = 5`. Finally `j = 0`: `min(6, 5) + 2 = 7`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "dp[2]", left: "5", op: "−", right: "3", result: "2" },
            { kind: "calc", label: "dp[1]", left: "min(11, 2)", op: "−", right: "(−3)", result: "5" },
            { kind: "calc", label: "dp[0]", left: "min(6, 5)", op: "−", right: "(−2)", result: "7" },
            {
              kind: "array",
              label: "dp (final)",
              values: [7, 5, 2],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "the whole table reduced to one row",
            },
          ],
        },
        {
          title: "Return dp[0] = 7",
          body:
            "The array shrank the whole table to three numbers, and `dp[0]` is the answer: **7**.\n\nEvery cell is still visited once, so time stays `O(m·n)` while memory drops to `O(n)`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp (final)",
              values: [7, 5, 2],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: "7", sub: "O(m·n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
