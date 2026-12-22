import type { Lesson } from "../../lib/types";

export const brickWall: Lesson = {
  question: 554,
  statement:
    "There is a brick wall made of rows of bricks. Every row has the same total width, but the bricks inside a row may differ in width. Draw one vertical line from top to bottom that crosses the fewest bricks and return that number. The line may not run along the wall's edges.",
  example: {
    input: "wall = [[1,2,2,1],[3,1,2],[1,3,2],[2,4],[3,1,2],[1,3,1,1]]",
    output: "2",
    explanation: "A line at x = 4 passes through a joint in 4 of the 6 rows, so it only crosses the bricks of rows 0 and 3.",
  },
  tags: ["Array", "Hash Table"],
  approaches: [
    /* ------------------------------------------------------------------ */
    /* 1. Brute force: try every column                                    */
    /* ------------------------------------------------------------------ */
    {
      id: "every-column",
      name: "Try every column",
      tagline: "For each possible x, walk every row and count the bricks the line actually passes through.",
      time: "O(total width × bricks)",
      space: "O(1)",
      pseudocode: [
        "total, best = sum(wall[0]), len(wall)",
        "for x in 1 .. total-1:",
        "    crossed = 0",
        "    for row in wall:",
        "        width = 0",
        "        for brick in row:",
        "            if width < x < width + brick: crossed += 1; break",
        "            width += brick",
        "    best = min(best, crossed)",
        "return best",
      ],
      code: `def least_bricks(wall):
    total, best = sum(wall[0]), len(wall)
    for x in range(1, total):
        crossed = 0
        for row in wall:
            width = 0
            for brick in row:
                if width < x < width + brick:
                    crossed += 1
                    break
                width += brick
        best = min(best, crossed)
    return best`,
      steps: [
        {
          title: "Every interior column is a candidate",
          body:
            "The wall is 6 units wide, so the line can stand at `x = 1, 2, 3, 4` or `5` - the two outer edges are not allowed. For a fixed `x`, a row is crossed exactly when `x` falls **strictly inside** one of its bricks: `width < x < width + brick`.\n\nTry every `x`, count crossed rows, keep the smallest count. Start at `x = 1` with `best = 6` - the worst case, one brick per row.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "wall",
              rows: [
                [1, 2, 2, 1],
                [3, 1, 2, ""],
                [1, 3, 2, ""],
                [2, 4, "", ""],
                [3, 1, 2, ""],
                [1, 3, 1, 1],
              ],
              caption: "6 rows, each 6 units wide",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "total", value: "6" },
                { name: "best", value: "6" },
              ],
            },
          ],
        },
        {
          title: "x = 1 · walk row 0",
          body:
            "Row 0 is `[1, 2, 2, 1]`. Walk it left to right, keeping `width` = the left edge of the current brick.\n\nBrick 1 spans `0 → 1`: is `0 < 1 < 1`? No. Brick 2 spans `1 → 3`: is `1 < 1 < 3`? No - same joint. Brick 3 spans `3 → 5`: `3 < 1` fails. Brick 4 spans `5 → 6`: fails too. Row 0 is **not** crossed by `x = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "wall[0]",
              values: [1, 2, 2, 1],
              indexLabels: [1, 3, 5, 6],
              states: { 0: "active", 1: "active" },
              caption: "labels = right edge of each brick; x = 1 sits on the joint after brick 1",
            },
            {
              kind: "calc",
              label: "right edge of brick 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "x = 1 lands on the edge, not strictly inside",
            },
          ],
        },
        {
          title: "x = 1 crosses 3 rows",
          body:
            "Same check for every row: rows 1, 3 and 4 have a brick straddling `x = 1`, while rows 0, 2 and 5 have a joint there. So `crossed = 3` and `best` drops from 6 to 3.\n\nThe tally `x → crossed` keeps the result of each column tried so far.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "wall",
              rows: [
                [1, 2, 2, 1],
                [3, 1, 2, ""],
                [1, 3, 2, ""],
                [2, 4, "", ""],
                [3, 1, 2, ""],
                [1, 3, 1, 1],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "0,3": "muted",
                "1,0": "active",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "3,0": "active",
                "4,0": "active",
                "5,0": "muted",
                "5,1": "muted",
                "5,2": "muted",
                "5,3": "muted",
              },
              caption: "active = brick containing x = 1 · muted = rows with a joint there",
            },
            {
              kind: "hash",
              label: "crossed per x",
              entries: [{ key: "x = 1", value: "3 rows", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "crossed", value: "3" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 2 crosses 5 rows",
          body:
            "Move the line to `x = 2`. Only row 3 has a joint there - its first brick ends exactly at 2 - so 5 of the 6 rows are crossed. That is worse than 3, and `best` stays 3.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "wall",
              rows: [
                [1, 2, 2, 1],
                [3, 1, 2, ""],
                [1, 3, 2, ""],
                [2, 4, "", ""],
                [3, 1, 2, ""],
                [1, 3, 1, 1],
              ],
              states: {
                "0,1": "active",
                "1,0": "active",
                "2,1": "active",
                "3,0": "muted",
                "3,1": "muted",
                "4,0": "active",
                "5,1": "active",
              },
              caption: "only row 3 is missed by x = 2",
            },
            {
              kind: "hash",
              label: "crossed per x",
              entries: [
                { key: "x = 1", value: "3 rows" },
                { key: "x = 2", value: "5 rows", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "crossed", value: "5" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "x = 3 crosses 3 rows",
          body:
            "At `x = 3`, rows 0, 1 and 4 have a joint, the other three rows are crossed: `crossed = 3`, a tie with the best so far. No update.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "wall",
              rows: [
                [1, 2, 2, 1],
                [3, 1, 2, ""],
                [1, 3, 2, ""],
                [2, 4, "", ""],
                [3, 1, 2, ""],
                [1, 3, 1, 1],
              ],
              states: {
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "2,1": "active",
                "3,1": "active",
                "4,0": "muted",
                "4,1": "muted",
                "5,1": "active",
              },
              caption: "joints in rows 0, 1, 4 · crossed in rows 2, 3, 5",
            },
            {
              kind: "hash",
              label: "crossed per x",
              entries: [
                { key: "x = 1", value: "3 rows" },
                { key: "x = 2", value: "5 rows" },
                { key: "x = 3", value: "3 rows", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "crossed", value: "3" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "x = 4 crosses only 2",
          body:
            "`x = 4` is a joint in rows 1, 2, 4 and 5 - four rows. Only rows 0 and 3 are crossed, so `crossed = 2` is a new best.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "wall",
              rows: [
                [1, 2, 2, 1],
                [3, 1, 2, ""],
                [1, 3, 2, ""],
                [2, 4, "", ""],
                [3, 1, 2, ""],
                [1, 3, 1, 1],
              ],
              states: {
                "0,2": "active",
                "1,1": "muted",
                "1,2": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "3,1": "active",
                "4,1": "muted",
                "4,2": "muted",
                "5,1": "muted",
                "5,2": "muted",
              },
              caption: "x = 4 misses 4 rows · rows 0 and 3 are crossed",
            },
            {
              kind: "hash",
              label: "crossed per x",
              entries: [
                { key: "x = 1", value: "3 rows" },
                { key: "x = 2", value: "5 rows" },
                { key: "x = 3", value: "3 rows" },
                { key: "x = 4", value: "2 rows", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "4" },
                { name: "crossed", value: "2" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 5 crosses 4 rows",
          body:
            "The last column: rows 0 and 5 have a joint at 5, so 4 rows are crossed. `best` stays 2.\n\nEvery interior column has now been tested.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "wall",
              rows: [
                [1, 2, 2, 1],
                [3, 1, 2, ""],
                [1, 3, 2, ""],
                [2, 4, "", ""],
                [3, 1, 2, ""],
                [1, 3, 1, 1],
              ],
              states: {
                "0,2": "muted",
                "0,3": "muted",
                "1,2": "active",
                "2,2": "active",
                "3,1": "active",
                "4,2": "active",
                "5,2": "muted",
                "5,3": "muted",
              },
              caption: "x = 5 · joints in rows 0 and 5",
            },
            {
              kind: "hash",
              label: "crossed per x",
              entries: [
                { key: "x = 1", value: "3 rows" },
                { key: "x = 2", value: "5 rows" },
                { key: "x = 3", value: "3 rows" },
                { key: "x = 4", value: "2 rows", state: "found" },
                { key: "x = 5", value: "4 rows", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "5" },
                { name: "crossed", value: "4" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "The smallest count over all columns is 2, reached at `x = 4`.\n\nTrying every column is correct but expensive: for each of the ~total-width lines we may walk every brick, so the cost multiplies width by bricks.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "crossed per x (final)",
              entries: [
                { key: "x = 1", value: "3 rows" },
                { key: "x = 2", value: "5 rows" },
                { key: "x = 3", value: "3 rows" },
                { key: "x = 4", value: "2 rows", state: "found" },
                { key: "x = 5", value: "4 rows" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "line at x = 4" },
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    /* 2. Sort all edges                                                   */
    /* ------------------------------------------------------------------ */
    {
      id: "sort-edges",
      name: "Sort all edges",
      tagline: "Collect every brick edge, sort them, and the longest run of equal positions is the best line.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "edges = []",
        "for row in wall:",
        "    width = 0",
        "    for brick in row[:-1]:",
        "        width += brick",
        "        edges.append(width)",
        "edges.sort()",
        "best, run = 0, 0",
        "for i, e in enumerate(edges):",
        "    run = run + 1 if e == edges[i-1] else 1",
        "    best = max(best, run)",
        "return len(wall) - best",
      ],
      code: `def least_bricks(wall):
    edges = []
    for row in wall:
        width = 0
        for brick in row[:-1]:
            width += brick
            edges.append(width)
    edges.sort()
    best, run = 0, 0
    for i, e in enumerate(edges):
        run = run + 1 if i > 0 and e == edges[i - 1] else 1
        best = max(best, run)
    return len(wall) - best`,
      steps: [
        {
          title: "A line only helps on a joint",
          body:
            "Instead of testing columns blindly, flip the question: a line at `x` avoids a brick in a row exactly when `x` is one of that row's **joints** - a boundary between two bricks. The wall's outer edges do not count.\n\nSo collect every joint, and find the position shared by the most rows.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "wall",
              rows: [
                [1, 2, 2, 1],
                [3, 1, 2, ""],
                [1, 3, 2, ""],
                [2, 4, "", ""],
                [3, 1, 2, ""],
                [1, 3, 1, 1],
              ],
              caption: "every row is 6 wide · joints are between bricks",
            },
            { kind: "vars", items: [{ name: "rows", value: "6" }] },
          ],
        },
        {
          title: "Row 0: joints 1, 3, 5",
          body:
            "Accumulate widths along row 0: `0 + 1 = 1`, `1 + 2 = 3`, `3 + 2 = 5`. The last brick is skipped - its right edge is the wall's edge, not a valid line.\n\nSo row 0 contributes the joints `1, 3, 5`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "wall[0]",
              values: [1, 2, 2, 1],
              indexLabels: [1, 3, 5, 6],
              states: { 0: "active", 1: "active", 2: "active", 3: "muted" },
              caption: "the muted last brick ends at the wall edge",
            },
            {
              kind: "calc",
              label: "last kept joint",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
            },
            { kind: "vars", items: [{ name: "edges", value: "[1, 3, 5]" }] },
          ],
        },
        {
          title: "All 13 joints, row by row",
          body:
            "Repeat for every row: row 1 adds 3, 4; row 2 adds 1, 4; row 3 adds 2; row 4 adds 3, 4; row 5 adds 1, 4, 5. Thirteen joints in total.\n\nThe small label under each joint is the row it came from.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "edges (row by row)",
              values: [1, 3, 5, 3, 4, 1, 4, 2, 3, 4, 1, 4, 5],
              indexLabels: [0, 0, 0, 1, 1, 2, 2, 3, 4, 4, 5, 5, 5],
              caption: "joint width · source row",
            },
          ],
        },
        {
          title: "Sort them",
          body:
            "Sorting groups equal joints together: `[1,1,1, 2, 3,3,3, 4,4,4,4, 5,5]`.\n\nNow rows sharing a joint are neighbours, so the best line is simply the longest run of equal values.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "edges (sorted)",
              values: [1, 1, 1, 2, 3, 3, 3, 4, 4, 4, 4, 5, 5],
              states: { 7: "compare", 8: "compare", 9: "compare", 10: "compare" },
              caption: "equal joints are now adjacent",
            },
          ],
        },
        {
          title: "Longest run: four 4s",
          body:
            "Scan and count the run length: three 1s, one 2, three 3s, **four 4s**, two 5s. The maximum run is 4 at `x = 4`, meaning four rows have a joint there.\n\n`run` resets to 1 whenever the value changes, and `best` keeps the largest run seen.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "edges (sorted)",
              values: [1, 1, 1, 2, 3, 3, 3, 4, 4, 4, 4, 5, 5],
              window: { from: 7, to: 10 },
              states: { 7: "found", 8: "found", 9: "found", 10: "found" },
              caption: "the longest run · x = 4 appears in 4 rows",
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "4" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Answer: 6 − 4 = 2",
          body:
            "A line at `x = 4` misses the 4 rows that have a joint there and crosses the remaining 2. Return `6 - 4 = 2`.\n\nSorting costs `O(n log n)` for n bricks - better than testing every column, but we still reorder all joints.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "rows − rows with a joint",
              left: "6",
              op: "−",
              right: "4",
              result: "2",
              verdict: "match",
              verdictText: "bricks crossed at x = 4",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    /* 3. Edge-gap counter                                                 */
    /* ------------------------------------------------------------------ */
    {
      id: "edge-counter",
      name: "Count joints in a map",
      tagline: "One pass over the bricks: every joint width is a key, its row count is the value. The best line is the most common joint.",
      time: "O(n)",
      space: "O(m)",
      pseudocode: [
        "gaps = {}",
        "for row in wall:",
        "    width = 0",
        "    for brick in row[:-1]:",
        "        width += brick",
        "        gaps[width] = gaps.get(width, 0) + 1",
        "return len(wall) - max(gaps.values(), default=0)",
      ],
      code: `def least_bricks(wall):
    gaps = {}
    for row in wall:
        width = 0
        for brick in row[:-1]:
            width += brick
            gaps[width] = gaps.get(width, 0) + 1
    return len(wall) - max(gaps.values(), default=0)`,
      steps: [
        {
          title: "Count joints, not columns",
          body:
            "Same idea as sorting, but with a dictionary: `gaps[x]` = how many rows have a joint at `x`. One pass over the bricks fills it, then the most common joint is the best line.\n\nAnswer = `rows - max(gaps)`: the rows without a joint there are exactly the bricks the line crosses.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "wall",
              rows: [
                [1, 2, 2, 1],
                [3, 1, 2, ""],
                [1, 3, 2, ""],
                [2, 4, "", ""],
                [3, 1, 2, ""],
                [1, 3, 1, 1],
              ],
              caption: "6 rows · every joint width becomes a key",
            },
            { kind: "hash", label: "gaps", entries: [], emptyHint: "no joints counted yet" },
            { kind: "vars", items: [{ name: "rows", value: "6" }] },
          ],
        },
        {
          title: "Row 0: 3 + 2 = 5",
          body:
            "Walk row 0 accumulating widths: `0 + 1 = 1` → `gaps[1] = 1`, `1 + 2 = 3` → `gaps[3] = 1`, `3 + 2 = 5` → `gaps[5] = 1`.\n\nEach joint is one key; the value counts rows, not bricks.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "wall",
              rows: [
                [1, 2, 2, 1],
                [3, 1, 2, ""],
                [1, 3, 2, ""],
                [2, 4, "", ""],
                [3, 1, 2, ""],
                [1, 3, 1, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "0,3": "muted" },
              caption: "row 0 · the last brick ends at the wall edge",
            },
            { kind: "calc", label: "last joint of row 0", left: "3", op: "+", right: "2", result: "5" },
            {
              kind: "hash",
              label: "gaps",
              entries: [
                { key: "1", value: "1", state: "new" },
                { key: "3", value: "1", state: "new" },
                { key: "5", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 1: 3 + 1 = 4",
          body:
            "Row 1 is `[3, 1, 2]`: `0 + 3 = 3` → `gaps[3]` becomes 2, because rows 0 and 1 both have a joint at 3. Then `3 + 1 = 4` → `gaps[4] = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "wall",
              rows: [
                [1, 2, 2, 1],
                [3, 1, 2, ""],
                [1, 3, 2, ""],
                [2, 4, "", ""],
                [3, 1, 2, ""],
                [1, 3, 1, 1],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "0,3": "muted",
                "1,0": "active",
                "1,1": "active",
                "1,2": "muted",
              },
              caption: "row 1 · joints at 3 and 4",
            },
            { kind: "calc", label: "second joint of row 1", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "hash",
              label: "gaps",
              entries: [
                { key: "1", value: "1" },
                { key: "3", value: "2", state: "new" },
                { key: "4", value: "1", state: "new" },
                { key: "5", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Row 2: 1 + 3 = 4",
          body:
            "Row 2 is `[1, 3, 2]`: `0 + 1 = 1` → `gaps[1] = 2`, then `1 + 3 = 4` → `gaps[4] = 2`.\n\nNow 1 and 4 are each shared by two rows.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "wall",
              rows: [
                [1, 2, 2, 1],
                [3, 1, 2, ""],
                [1, 3, 2, ""],
                [2, 4, "", ""],
                [3, 1, 2, ""],
                [1, 3, 1, 1],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "0,3": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "active",
                "2,1": "active",
                "2,2": "muted",
              },
              caption: "row 2 · joints at 1 and 4",
            },
            { kind: "calc", label: "second joint of row 2", left: "1", op: "+", right: "3", result: "4" },
            {
              kind: "hash",
              label: "gaps",
              entries: [
                { key: "1", value: "2", state: "new" },
                { key: "3", value: "2" },
                { key: "4", value: "2", state: "new" },
                { key: "5", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Row 3: 0 + 2 = 2",
          body:
            "Row 3 is `[2, 4]` - a single joint: `0 + 2 = 2` → `gaps[2] = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "wall",
              rows: [
                [1, 2, 2, 1],
                [3, 1, 2, ""],
                [1, 3, 2, ""],
                [2, 4, "", ""],
                [3, 1, 2, ""],
                [1, 3, 1, 1],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "0,3": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "3,0": "active",
                "3,1": "muted",
              },
              caption: "row 3 · one joint at 2",
            },
            { kind: "calc", label: "only joint of row 3", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "hash",
              label: "gaps",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "1", state: "new" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
                { key: "5", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Row 4: 3 + 1 = 4",
          body:
            "Row 4 is `[3, 1, 2]`: `gaps[3]` becomes 3 and `gaps[4]` becomes 3 - a three-way tie at the top is building.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "wall",
              rows: [
                [1, 2, 2, 1],
                [3, 1, 2, ""],
                [1, 3, 2, ""],
                [2, 4, "", ""],
                [3, 1, 2, ""],
                [1, 3, 1, 1],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "0,3": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "3,0": "muted",
                "3,1": "muted",
                "4,0": "active",
                "4,1": "active",
                "4,2": "muted",
              },
              caption: "row 4 · joints at 3 and 4",
            },
            { kind: "calc", label: "second joint of row 4", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "hash",
              label: "gaps",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "1" },
                { key: "3", value: "3", state: "new" },
                { key: "4", value: "3", state: "new" },
                { key: "5", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Row 5: 4 + 1 = 5",
          body:
            "Row 5 is `[1, 3, 1, 1]`: `gaps[1]` becomes 3, `gaps[4]` becomes **4**, `gaps[5]` becomes 2.\n\nThe joint at 4 is now shared by four rows - the largest count in the map.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "wall",
              rows: [
                [1, 2, 2, 1],
                [3, 1, 2, ""],
                [1, 3, 2, ""],
                [2, 4, "", ""],
                [3, 1, 2, ""],
                [1, 3, 1, 1],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "0,3": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "3,0": "muted",
                "3,1": "muted",
                "4,0": "muted",
                "4,1": "muted",
                "4,2": "muted",
                "5,0": "active",
                "5,1": "active",
                "5,2": "active",
                "5,3": "muted",
              },
              caption: "row 5 · joints at 1, 4, 5",
            },
            { kind: "calc", label: "second joint of row 5", left: "4", op: "+", right: "1", result: "5" },
            {
              kind: "hash",
              label: "gaps",
              entries: [
                { key: "1", value: "3", state: "new" },
                { key: "2", value: "1" },
                { key: "3", value: "3" },
                { key: "4", value: "4", state: "new" },
                { key: "5", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Answer: 6 − 4 = 2",
          body:
            "The largest count is `gaps[4] = 4`. Six rows minus the four rows with a joint at 4 leaves 2 bricks crossed.\n\nOne pass over all bricks - `O(n)` time, `O(m)` space for the `m` distinct joints.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "wall at x = 4",
              rows: [
                [1, 2, 2, 1],
                [3, 1, 2, ""],
                [1, 3, 2, ""],
                [2, 4, "", ""],
                [3, 1, 2, ""],
                [1, 3, 1, 1],
              ],
              states: {
                "0,2": "active",
                "1,1": "found",
                "2,1": "found",
                "3,1": "active",
                "4,1": "found",
                "5,1": "found",
              },
              caption: "found = joint at 4 · active = brick crossed",
            },
            {
              kind: "hash",
              label: "gaps",
              entries: [
                { key: "1", value: "3" },
                { key: "2", value: "1" },
                { key: "3", value: "3" },
                { key: "4", value: "4", state: "found" },
                { key: "5", value: "2" },
              ],
            },
            {
              kind: "calc",
              label: "rows − max joint count",
              left: "6",
              op: "−",
              right: "4",
              result: "2",
              verdict: "match",
              verdictText: "bricks crossed at x = 4",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(m) space" },
          ],
        },
      ],
    },
  ],
};
