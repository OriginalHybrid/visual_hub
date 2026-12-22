import type { Lesson } from "../../lib/types";

// Canonical example: towers = [[1,2,5],[2,1,7],[3,1,9]], radius = 2 → [2,1] with quality 13.
const towers = [
  [1, 2, 5],
  [2, 1, 7],
  [3, 1, 9],
];

// Quality window x = 0..4, rows y = 3, 2, 1, 0.
const heatmap = [
  [2, 2, 4, 3, 0],
  [2, 7, 8, 7, 3],
  [4, 8, 13, 12, 6],
  [0, 3, 6, 6, 3],
];

// Accumulated quality after each tower is poured into the grid (same window).
const afterA = [
  [2, 2, 2, 0, 0],
  [2, 5, 2, 1, 0],
  [2, 2, 2, 0, 0],
  [0, 1, 0, 0, 0],
];
const afterB = [
  [2, 2, 4, 0, 0],
  [2, 7, 5, 3, 0],
  [4, 5, 9, 3, 2],
  [0, 3, 3, 2, 0],
];
const afterC = [
  [2, 2, 4, 3, 0],
  [2, 7, 8, 7, 3],
  [4, 8, 13, 12, 6],
  [0, 3, 6, 6, 3],
];

// Bounding-box scan of the canonical example: rows y = 2 and 1, columns x = 1..3.
const boxGrid = [
  [7, 8, 7],
  [8, 13, 12],
];

export const coordinateWithMaximumNetworkQuality: Lesson = {
  question: 1620,
  statement:
    "Towers sit at integer points: `towers[i] = [xi, yi, qi]`. At an integer coordinate `(x, y)` a tower is reachable when its Euclidean distance is at most `radius`, and then it contributes `⌊qi / (1 + d)⌋` signal quality. Return the coordinate with the maximum total quality - ties go to the smallest `x`, then the smallest `y`.",
  example: {
    input: "towers = [[1,2,5],[2,1,7],[3,1,9]], radius = 2",
    output: "[2,1]",
    explanation:
      "At (2, 1): ⌊7 / 1⌋ + ⌊5 / (1 + √2)⌋ + ⌊9 / 2⌋ = 7 + 2 + 4 = 13 - higher than any other point.",
  },
  tags: ["Array", "Enumeration"],
  approaches: [
    {
      id: "grid-scan",
      name: "Try every coordinate",
      tagline: "For each of the 51 × 51 integer points, add up every tower's signal.",
      time: "O(51² · n)",
      space: "O(1)",
      pseudocode: [
        "best_q, best = 0, [0, 0]",
        "for x in range(51):",
        "    for y in range(51):",
        "        q = 0",
        "        for tx, ty, tq in towers:",
        "            d = sqrt((tx - x)² + (ty - y)²)",
        "            if d <= radius:",
        "                q += floor(tq / (1 + d))",
        "        if q > best_q:",
        "            best_q, best = q, [x, y]",
        "return best",
      ],
      code: `def best_coordinate(towers, radius):
    best_q, best = 0, [0, 0]
    for x in range(51):
        for y in range(51):
            q = 0
            for tx, ty, tq in towers:
                d = ((tx - x) ** 2 + (ty - y) ** 2) ** 0.5
                if d <= radius:
                    q += int(tq / (1 + d))
            if q > best_q:
                best_q, best = q, [x, y]
    return best`,
      steps: [
        {
          title: "51 × 51 candidate points",
          body:
            "Coordinates are integers from 0 to 50, so there are `51 × 51 = 2601` points to try, and at each one we must visit every tower. (A point outside that square can be clamped to it without losing quality, so nothing is missed.)\n\n`best_q = 0` with `best = [0, 0]` as the fallback: if every quality is 0, `[0, 0]` is the lexicographically smallest answer.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "towers",
              rows: towers,
              caption: "each row is [x, y, q]",
            },
            {
              kind: "vars",
              items: [
                { name: "points", value: "2601" },
                { name: "best", value: "[0, 0] · q = 0" },
              ],
            },
          ],
        },
        {
          title: "(0,0): every tower is too far",
          body:
            "Distances to the three towers are √5 ≈ 2.236, √5 ≈ 2.236 and √10 ≈ 3.162 - all greater than `radius = 2`, so each signal is 0 and `q = 0`.\n\nThe comparison `0 > 0` is false, so the best stays `[0, 0]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "(x, y)", value: "(0, 0)" },
                { name: "(1,2)", value: "d = 2.236 → 0", state: "muted" },
                { name: "(2,1)", value: "d = 2.236 → 0", state: "muted" },
                { name: "(3,1)", value: "d = 3.162 → 0", state: "muted" },
                { name: "q", value: "0" },
              ],
            },
            {
              kind: "calc",
              left: "0",
              op: ">",
              right: "0",
              result: "False",
              verdict: "too-small",
              verdictText: "q does not beat the best",
            },
          ],
        },
        {
          title: "(0,1): q = 2 + 2 + 0 = 4",
          body:
            "Tower (1,2) is √2 ≈ 1.414 away → `⌊5 / 2.414⌋ = 2`. Tower (2,1) is exactly 2 away → `⌊7 / 3⌋ = 2`. Tower (3,1) is 3 away, out of range → 0.\n\nTotal `q = 4`, and `4 > 0`, so this becomes the new best.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "(x, y)", value: "(0, 1)" },
                { name: "(1,2)", value: "d = 1.414 → 2", state: "active" },
                { name: "(2,1)", value: "d = 2.0 → 2", state: "active" },
                { name: "(3,1)", value: "d = 3.0 → 0", state: "muted" },
                { name: "q", value: "4", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: ">",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "new best: 4 at (0, 1)",
            },
          ],
        },
        {
          title: "(1,1): q = 2 + 3 + 3 = 8",
          body:
            "Now all three towers are reachable: distances 1, 1 and 2 give `⌊5/2⌋ = 2`, `⌊7/2⌋ = 3` and `⌊9/3⌋ = 3`.\n\n`8 > 4`, so the best moves to `(1, 1)` with quality 8.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "(x, y)", value: "(1, 1)" },
                { name: "(1,2)", value: "d = 1.0 → 2", state: "active" },
                { name: "(2,1)", value: "d = 1.0 → 3", state: "active" },
                { name: "(3,1)", value: "d = 2.0 → 3", state: "active" },
                { name: "q", value: "8", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "8",
              op: ">",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "new best: 8 at (1, 1)",
            },
          ],
        },
        {
          title: "(2,1): q = 2 + 7 + 4 = 13",
          body:
            "The middle point is the sweet spot: `⌊5/2.414⌋ = 2` from (1,2), `⌊7/1⌋ = 7` from the tower right here, and `⌊9/2⌋ = 4` from (3,1).\n\n`13 > 8` - a new best, and this one will hold.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "(x, y)", value: "(2, 1)" },
                { name: "(1,2)", value: "d = 1.414 → 2", state: "active" },
                { name: "(2,1)", value: "d = 0.0 → 7", state: "found" },
                { name: "(3,1)", value: "d = 1.0 → 4", state: "active" },
                { name: "q", value: "13", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "13",
              op: ">",
              right: "8",
              result: "True",
              verdict: "match",
              verdictText: "new best: 13 at (2, 1)",
            },
          ],
        },
        {
          title: "(3,1): q = 0 + 3 + 9 = 12",
          body:
            "Tower (1,2) is now √5 ≈ 2.236 away - out of range. The other two give `⌊7/2⌋ = 3` and `⌊9/1⌋ = 9`, so `q = 12`.\n\n`12 > 13` is false: the best stays at `(2, 1)`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "(x, y)", value: "(3, 1)" },
                { name: "(1,2)", value: "d = 2.236 → 0", state: "muted" },
                { name: "(2,1)", value: "d = 1.0 → 3", state: "active" },
                { name: "(3,1)", value: "d = 0.0 → 9", state: "found" },
                { name: "q", value: "12" },
              ],
            },
            {
              kind: "calc",
              left: "12",
              op: ">",
              right: "13",
              result: "False",
              verdict: "too-small",
              verdictText: "keep the current best",
            },
          ],
        },
        {
          title: "The scan ends: 13 wins",
          body:
            "The remaining points are all checked the same way and none beats 13. Because the update uses strict `>`, a later point with an equal quality would never replace an earlier one - the scan order x then y already enforces the tie-break.\n\nThis window shows the quality of every point near the towers.",
          pseudoLine: 11,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why the tie-break is free",
            text: "Points are visited with x ascending and y ascending inside each x. Keeping only strictly greater qualities means the first maximizer - the lexicographically smallest - survives.",
          },
          visual: [
            {
              kind: "matrix",
              label: "quality, x = 0..4",
              rows: heatmap,
              states: { "2,2": "found" },
              caption: "rows are y = 3, 2, 1, 0 · max = 13 at (x=2, y=1)",
            },
          ],
        },
        {
          title: "Return [2, 1]",
          body: "The best coordinate found over all 2601 points is `(2, 1)` with total quality 13.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "[2, 1]", sub: "max network quality = 13" }],
        },
      ],
    },
    {
      id: "bounding-box",
      name: "Scan the towers' bounding box",
      tagline: "Points outside the box can always slide toward it without losing signal.",
      time: "O(box_w · box_h · n)",
      space: "O(1)",
      pseudocode: [
        "min_x, max_x = min/max tower x",
        "min_y, max_y = min/max tower y",
        "best_q, best = 0, [0, 0]",
        "for x in range(min_x, max_x + 1):",
        "    for y in range(min_y, max_y + 1):",
        "        q = quality of every tower at (x, y)",
        "        if q > best_q:",
        "            best_q, best = q, [x, y]",
        "return best",
      ],
      code: `def best_coordinate(towers, radius):
    min_x = min(tx for tx, ty, tq in towers)
    max_x = max(tx for tx, ty, tq in towers)
    min_y = min(ty for tx, ty, tq in towers)
    max_y = max(ty for tx, ty, tq in towers)
    best_q, best = 0, [0, 0]
    for x in range(min_x, max_x + 1):
        for y in range(min_y, max_y + 1):
            q = 0
            for tx, ty, tq in towers:
                d = ((tx - x) ** 2 + (ty - y) ** 2) ** 0.5
                if d <= radius:
                    q += int(tq / (1 + d))
            if q > best_q:
                best_q, best = q, [x, y]
    return best`,
      steps: [
        {
          title: "Shrink the search to a 3 × 2 box",
          body:
            "If a point lies outside the rectangle spanned by the towers, moving it to the nearest edge makes it closer to every tower - distances only shrink, so its quality cannot drop.\n\nSo the best point is inside the box: `x` from 1 to 3, `y` from 1 to 2 - just 6 points instead of 2601.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "towers",
              rows: towers,
              caption: "each row is [x, y, q]",
            },
            {
              kind: "vars",
              items: [
                { name: "box", value: "x 1..3 · y 1..2" },
                { name: "points", value: "3 × 2 = 6" },
                { name: "full scan", value: "2601" },
              ],
            },
          ],
        },
        {
          title: "(1,1): q = 2 + 3 + 3 = 8",
          body:
            "The first box point: distances 1, 1, 2 to the three towers give `2 + 3 + 3 = 8`.\n\n`8 > 0`, so the best becomes `(1, 1)`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "(x, y)", value: "(1, 1)" },
                { name: "(1,2)", value: "d = 1.0 → 2", state: "active" },
                { name: "(2,1)", value: "d = 1.0 → 3", state: "active" },
                { name: "(3,1)", value: "d = 2.0 → 3", state: "active" },
                { name: "q", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(1,2): q = 5 + 2 + 0 = 7",
          body:
            "Sitting on tower (1,2) gives its full quality 5, but the other towers are farther: 2 from (2,1) and 0 from (3,1) (√5 > 2).\n\n`7 > 8` is false, so the best is unchanged.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "(x, y)", value: "(1, 2)" },
                { name: "(1,2)", value: "d = 0.0 → 5", state: "found" },
                { name: "(2,1)", value: "d = 1.414 → 2", state: "active" },
                { name: "(3,1)", value: "d = 2.236 → 0", state: "muted" },
                { name: "q", value: "7" },
              ],
            },
            { kind: "calc", left: "7", op: ">", right: "8", result: "False" },
          ],
        },
        {
          title: "(2,1): q = 2 + 7 + 4 = 13",
          body:
            "`⌊5/2.414⌋ = 2`, `⌊7/1⌋ = 7`, `⌊9/2⌋ = 4` → `q = 13`, the value the earlier full scan also found.\n\n`13 > 8` - new best.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "(x, y)", value: "(2, 1)" },
                { name: "(1,2)", value: "d = 1.414 → 2", state: "active" },
                { name: "(2,1)", value: "d = 0.0 → 7", state: "found" },
                { name: "(3,1)", value: "d = 1.0 → 4", state: "active" },
                { name: "q", value: "13", state: "new" },
              ],
            },
            { kind: "calc", left: "13", op: ">", right: "8", result: "True", verdict: "match", verdictText: "new best" },
          ],
        },
        {
          title: "Last three points: 8, 12, 7",
          body:
            "`(2,2)` gives 8, `(3,1)` gives 12 and `(3,2)` gives 7 - none beats 13. The whole heatmap of the box is now known.\n\nSame answer as the full scan, with 6 evaluations instead of 2601.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "quality in the box",
              rows: boxGrid,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "found",
                "1,2": "visited",
              },
              caption: "rows y = 2 and 1 · columns x = 1..3",
            },
          ],
        },
        {
          title: "Return [2, 1]",
          body: "The maximum in the box is 13 at `(2, 1)`, and the box argument guarantees nothing outside can beat it.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "[2, 1]", sub: "max network quality = 13" }],
        },
      ],
    },
    {
      id: "per-tower-grid",
      name: "Pour each tower into a grid",
      tagline: "Flip the loops: each tower only touches its own (2r+1)² neighbourhood.",
      time: "O(n · r² + 51²)",
      space: "O(51²)",
      pseudocode: [
        "grid = 51 × 51 zeros",
        "for tx, ty, tq in towers:",
        "    for x in tx-radius .. tx+radius:",
        "        for y in ty-radius .. ty+radius:",
        "            d = sqrt((tx - x)² + (ty - y)²)",
        "            if d <= radius:",
        "                grid[x][y] += floor(tq / (1 + d))",
        "best_q, best = 0, [0, 0]",
        "for x in range(51):",
        "    for y in range(51):",
        "        if grid[x][y] > best_q:",
        "            best_q, best = grid[x][y], [x, y]",
        "return best",
      ],
      code: `def best_coordinate(towers, radius):
    grid = [[0] * 51 for _ in range(51)]
    r2 = radius * radius
    for tx, ty, tq in towers:
        for x in range(max(0, tx - radius), min(50, tx + radius) + 1):
            for y in range(max(0, ty - radius), min(50, ty + radius) + 1):
                d2 = (tx - x) ** 2 + (ty - y) ** 2
                if d2 <= r2:
                    grid[x][y] += int(tq / (1 + d2 ** 0.5))
    best_q, best = 0, [0, 0]
    for x in range(51):
        for y in range(51):
            if grid[x][y] > best_q:
                best_q, best = grid[x][y], [x, y]
    return best`,
      steps: [
        {
          title: "A grid of totals",
          body:
            "Instead of asking 'what is the quality at this point?' 2601 times, start with an all-zero grid and let each tower add its signal to the points it can reach.\n\nA tower only affects its `(2r+1) × (2r+1)` bounding square - here `5 × 5 = 25` points instead of 2601.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "towers",
              rows: towers,
              caption: "each row is [x, y, q]",
            },
            {
              kind: "vars",
              items: [
                { name: "grid", value: "51 × 51 zeros" },
                { name: "r²", value: "2² = 4" },
              ],
            },
          ],
        },
        {
          title: "Tower (1,2) adds its 5s",
          body:
            "Walk the 5 × 5 square around `(1, 2)`, keep the points with `d² ≤ 4`, and add `⌊5 / (1 + d)⌋`. At the tower itself that is `⌊5/1⌋ = 5`; at distance 1 it is 2; at distance √2 it is 2; at distance 2 it is 1.\n\nThe window shows the running totals - most of the grid is still 0.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid, x = 0..4",
              rows: afterA,
              states: { "1,1": "found" },
              caption: "rows y = 3, 2, 1, 0 · tower (1,2) is at row 1, col 1",
            },
            { kind: "vars", items: [{ name: "processed", value: "1 / 3 towers" }] },
          ],
        },
        {
          title: "Tower (2,1) adds its 7s",
          body:
            "Same procedure around `(2, 1)`: `⌊7/1⌋ = 7` at the tower, 3 at distance 1, 2 at distance √2, 2 at distance 2. Overlapping cells simply add.\n\nFor example `grid[2][1]` becomes `2 + 7 = 9`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid, x = 0..4",
              rows: afterB,
              states: { "2,2": "found" },
              caption: "rows y = 3, 2, 1, 0 · tower (2,1) is at row 2, col 2",
            },
            { kind: "vars", items: [{ name: "processed", value: "2 / 3 towers" }] },
          ],
        },
        {
          title: "Tower (3,1) adds its 9s",
          body:
            "The last tower contributes `⌊9/1⌋ = 9` at `(3, 1)`, 4 at distance 1, 3 at distance √2 and 3 at distance 2. The grid now holds the exact quality of every point - no distance is ever computed twice.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid, x = 0..4",
              rows: afterC,
              states: { "2,3": "found" },
              caption: "rows y = 3, 2, 1, 0 · tower (3,1) is at row 2, col 3",
            },
            { kind: "vars", items: [{ name: "processed", value: "3 / 3 towers" }] },
          ],
        },
        {
          title: "One pass for the maximum: 13",
          body:
            "Scan the finished grid in x-then-y order with strict `>`. The first point reaching 13 is `(2, 1)`; the next best, `(3, 1)`, has only 12, so nothing replaces it.\n\nTotal work: `3 × 25 = 75` point updates (only the in-circle ones do arithmetic) plus one 2601-cell sweep - much less than `2601 × 3 = 7803` tower visits.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid, x = 0..4",
              rows: afterC,
              states: { "2,2": "found", "2,3": "compare" },
              caption: "13 at (x=2, y=1) beats 12 at (x=3, y=1)",
            },
            { kind: "calc", left: "13", op: ">", right: "12", result: "True" },
          ],
        },
        {
          title: "Return [2, 1]",
          body:
            "The grid maximum is 13 at `(2, 1)`. With a large radius the square covers almost the whole grid and the advantage shrinks - but with many towers and a small radius this is the fastest version.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "[2, 1]", sub: "max network quality = 13" }],
        },
      ],
    },
  ],
};
