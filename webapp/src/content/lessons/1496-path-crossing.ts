import type { Lesson } from "../../lib/types";

export const pathCrossing: Lesson = {
  question: 1496,
  statement:
    "You start at the origin `(0, 0)` of an infinite 2D grid. Given a string `path` made of `'N'`, `'S'`, `'E'` and `'W'`, walk one unit per character. Return `true` if the walk ever visits a point it has already visited, otherwise `false`.",
  example: {
    input: 'path = "NESWW"',
    output: "true",
    explanation:
      "The walk is (0,0) → (0,1) → (1,1) → (1,0) → (0,0). The last step returns to the start, so the path crosses itself.",
  },
  tags: ["String", "Hash Table"],
  approaches: [
    {
      id: "scan-list",
      name: "Scan a list of points",
      tagline: "Remember every point in a plain list and rescan the list after each step.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "visited = [(0, 0)]",
        "x = y = 0",
        "for c in path:",
        "    move x or y by 1",
        "    if (x, y) in visited:      # linear scan",
        "        return True",
        "    visited.append((x, y))",
        "return False",
      ],
      code: `def is_path_crossing(path):
    visited = [(0, 0)]
    x = y = 0
    for c in path:
        if c == 'N':
            y += 1
        elif c == 'S':
            y -= 1
        elif c == 'E':
            x += 1
        else:  # 'W'
            x -= 1
        if (x, y) in visited:
            return True
        visited.append((x, y))
    return False`,
      steps: [
        {
          title: "Start at the origin",
          body:
            "The walk begins at `(0, 0)`, so the list `visited` already holds that starting point - coming back to it later would mean a crossing.\n\n`x` and `y` track the current position; both start at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["N", "E", "S", "W", "W"],
              chars: true,
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "visited (list)",
              values: ["(0, 0)"],
              states: { 0: "visited" },
              caption: "the start point is recorded before any move",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "0" },
              ],
            },
          ],
        },
        {
          title: "N: y = 0 + 1 = 1",
          body:
            "`'N'` moves up, so only `y` changes: `y = 0 + 1 = 1`. The new point is `(0, 1)`.\n\nCompute the position first - the next step checks whether it was seen before.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["N", "E", "S", "W", "W"],
              chars: true,
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active" },
            },
            { kind: "calc", label: "y (north)", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Scan for (0, 1): miss, append",
          body:
            "`(x, y) in visited` walks the list entry by entry. It holds only `(0, 0)`, which is not `(0, 1)` - one comparison, no match.\n\nSo append the new point: `visited = [(0, 0), (0, 1)]`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "visited (list)",
              values: ["(0, 0)", "(0, 1)"],
              states: { 0: "compare", 1: "active" },
              caption: "(0, 0) compared with (0, 1) → no match · (0, 1) appended",
            },
            {
              kind: "vars",
              items: [
                { name: "lookup", value: "miss", state: "muted" },
                { name: "x", value: "0" },
                { name: "y", value: "1" },
              ],
            },
          ],
        },
        {
          title: "E: x = 0 + 1 = 1",
          body:
            "`'E'` moves right: `x = 0 + 1 = 1`. The point becomes `(1, 1)`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["N", "E", "S", "W", "W"],
              chars: true,
              pointers: [{ name: "i", index: 1 }],
              states: { 0: "muted", 1: "active" },
            },
            { kind: "calc", label: "x (east)", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "y", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Scan for (1, 1): miss, append",
          body:
            "Two stored points are compared - `(0, 0)` and `(0, 1)` - and neither equals `(1, 1)`.\n\nAppend it. The list grows by one every step, which is exactly why this version is quadratic.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "visited (list)",
              values: ["(0, 0)", "(0, 1)", "(1, 1)"],
              states: { 0: "compare", 1: "compare", 2: "active" },
              caption: "two comparisons → no match · (1, 1) appended",
            },
            {
              kind: "vars",
              items: [
                { name: "lookup", value: "miss", state: "muted" },
                { name: "x", value: "1" },
                { name: "y", value: "1" },
              ],
            },
          ],
        },
        {
          title: "S: y = 1 − 1 = 0",
          body:
            "`'S'` moves down: `y = 1 - 1 = 0`. The point is now `(1, 0)`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["N", "E", "S", "W", "W"],
              chars: true,
              pointers: [{ name: "i", index: 2 }],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            { kind: "calc", label: "y (south)", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "y", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Scan for (1, 0): miss, append",
          body:
            "Three comparisons against `(0, 0)`, `(0, 1)`, `(1, 1)` - all different from `(1, 0)`.\n\nAppend it: the list now holds all four distinct points.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "visited (list)",
              values: ["(0, 0)", "(0, 1)", "(1, 1)", "(1, 0)"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "active" },
              caption: "three comparisons → no match · (1, 0) appended",
            },
          ],
        },
        {
          title: "W: x = 1 − 1 = 0",
          body:
            "`'W'` moves left: `x = 1 - 1 = 0`. With `y = 0`, the walk is back at `(0, 0)`.\n\nThe arithmetic is done - the next step runs the lookup.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["N", "E", "S", "W", "W"],
              chars: true,
              pointers: [{ name: "i", index: 3 }],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
            },
            { kind: "calc", label: "x (west)", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Scan for (0, 0): match at entry 0",
          body:
            "The scan starts at the front of the list: `(0, 0)` compared with `(0, 0)` - equal, on the very first comparison.\n\nThat point was visited before, so the path crosses itself.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "visited (list)",
              values: ["(0, 0)", "(0, 1)", "(1, 1)", "(1, 0)"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [{ name: "match", index: 0, tone: "mint" }],
              caption: "first comparison already matches",
            },
            {
              kind: "calc",
              left: "(0, 0)",
              op: "==",
              right: "(0, 0)",
              result: "True",
              verdict: "match",
              verdictText: "already visited",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The function returns `True` and the last `'W'` is never processed. When no crossing exists, every step scans every earlier point - about `n²/2` comparisons in total.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "True", sub: "crossed at (0, 0)" }],
        },
      ],
    },
    {
      id: "sort-trail",
      name: "Sort the trail",
      tagline: "Record every point of the walk, sort them, and look for equal neighbours.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "points = [(0, 0)]",
        "x = y = 0",
        "for c in path:",
        "    move x or y by 1",
        "    points.append((x, y))",
        "points.sort()",
        "for i in 1 .. len(points) - 1:",
        "    if points[i] == points[i - 1]:",
        "        return True",
        "return False",
      ],
      code: `def is_path_crossing(path):
    points = [(0, 0)]
    x = y = 0
    for c in path:
        if c == 'N':
            y += 1
        elif c == 'S':
            y -= 1
        elif c == 'E':
            x += 1
        else:  # 'W'
            x -= 1
        points.append((x, y))
    points.sort()
    for i in range(1, len(points)):
        if points[i] == points[i - 1]:
            return True
    return False`,
      steps: [
        {
          title: "Record the origin",
          body:
            "This version does no checking while walking: it records every point in a list, starting with `(0, 0)`.\n\nA repeated point will appear twice in that list - the sort at the end will place the copies side by side.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["N", "E", "S", "W", "W"],
              chars: true,
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "points",
              values: ["(0, 0)"],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "0" },
              ],
            },
          ],
        },
        {
          title: "N → append (0, 1)",
          body:
            "`y = 0 + 1 = 1`, so the new point is `(0, 1)`; append it. No lookup, no early exit - just recording.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["N", "E", "S", "W", "W"],
              chars: true,
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active" },
            },
            { kind: "calc", label: "y (north)", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "array",
              label: "points",
              values: ["(0, 0)", "(0, 1)"],
              states: { 0: "visited", 1: "active" },
            },
          ],
        },
        {
          title: "E → append (1, 1)",
          body: "`x = 0 + 1 = 1` → `(1, 1)` is appended.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["N", "E", "S", "W", "W"],
              chars: true,
              pointers: [{ name: "i", index: 1 }],
              states: { 0: "muted", 1: "active" },
            },
            { kind: "calc", label: "x (east)", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "array",
              label: "points",
              values: ["(0, 0)", "(0, 1)", "(1, 1)"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
          ],
        },
        {
          title: "S → append (1, 0)",
          body: "`y = 1 - 1 = 0` → `(1, 0)` is appended.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["N", "E", "S", "W", "W"],
              chars: true,
              pointers: [{ name: "i", index: 2 }],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            { kind: "calc", label: "y (south)", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "array",
              label: "points",
              values: ["(0, 0)", "(0, 1)", "(1, 1)", "(1, 0)"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
          ],
        },
        {
          title: "W → append (0, 0) again",
          body:
            "`x = 1 - 1 = 0`, so the point is `(0, 0)` - the **second** copy of it in the list.\n\nNothing notices yet: this approach only compares after sorting.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["N", "E", "S", "W", "W"],
              chars: true,
              pointers: [{ name: "i", index: 3 }],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
            },
            { kind: "calc", label: "x (west)", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "array",
              label: "points",
              values: ["(0, 0)", "(0, 1)", "(1, 1)", "(1, 0)", "(0, 0)"],
              states: { 0: "compare", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
              caption: "(0, 0) recorded twice",
            },
          ],
        },
        {
          title: "Last W → append (−1, 0)",
          body:
            "`x = 0 - 1 = -1` → `(-1, 0)` is appended and the path is consumed. Six points are recorded for five moves plus the start.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["N", "E", "S", "W", "W"],
              chars: true,
              pointers: [{ name: "i", index: 4 }],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active" },
            },
            { kind: "calc", label: "x (west)", left: "0", op: "−", right: "1", result: "−1" },
            {
              kind: "array",
              label: "points",
              values: ["(0, 0)", "(0, 1)", "(1, 1)", "(1, 0)", "(0, 0)", "(−1, 0)"],
              states: { 0: "compare", 4: "compare", 5: "active" },
            },
          ],
        },
        {
          title: "Sort the trail",
          body:
            "`points.sort()` orders tuples lexicographically - by `x`, then by `y`.\n\nAny point visited twice is now adjacent to itself: the two copies of `(0, 0)` sit at indexes 1 and 2.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "sorted points",
              values: ["(−1, 0)", "(0, 0)", "(0, 0)", "(0, 1)", "(1, 0)", "(1, 1)"],
              states: { 1: "compare", 2: "compare" },
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "duplicate copies are neighbours now",
            },
          ],
        },
        {
          title: "i = 1: (0, 0) vs (−1, 0) → not equal",
          body:
            "Compare each point with the previous one. `(0, 0)` and `(-1, 0)` differ, so move on.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "sorted points",
              values: ["(−1, 0)", "(0, 0)", "(0, 0)", "(0, 1)", "(1, 0)", "(1, 1)"],
              states: { 0: "compare", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [{ name: "equal?", value: "False", state: "muted" }],
            },
          ],
        },
        {
          title: "i = 2: (0, 0) vs (0, 0) → equal",
          body:
            "The next pair is two copies of `(0, 0)` - equal. A point was visited twice, so the path crossed itself.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "sorted points",
              values: ["(−1, 0)", "(0, 0)", "(0, 0)", "(0, 1)", "(1, 0)", "(1, 1)"],
              states: { 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "(0, 0)",
              op: "==",
              right: "(0, 0)",
              result: "True",
              verdict: "match",
              verdictText: "duplicate found",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The first equal neighbour pair is enough - return `True`. Sorting costs `O(n log n)` once, then the scan is linear; the walk itself is never interrupted.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: "True", sub: "duplicate (0, 0) after sorting" },
          ],
        },
      ],
    },
    {
      id: "hash-set",
      name: "Hash set",
      tagline: "Keep visited points in a set: each new point is one O(1) membership test.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "visited = {(0, 0)}",
        "x = y = 0",
        "for c in path:",
        "    move x or y by 1",
        "    if (x, y) in visited:",
        "        return True",
        "    visited.add((x, y))",
        "return False",
      ],
      code: `def is_path_crossing(path):
    visited = {(0, 0)}
    x = y = 0
    for c in path:
        if c == 'N':
            y += 1
        elif c == 'S':
            y -= 1
        elif c == 'E':
            x += 1
        else:  # 'W'
            x -= 1
        if (x, y) in visited:
            return True
        visited.add((x, y))
    return False`,
      steps: [
        {
          title: "Start: visited = {(0, 0)}",
          body:
            "Same walk, but the visited points live in a **set**: membership is O(1) on average instead of a scan.\n\nThe start point is inserted immediately, `x = y = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["N", "E", "S", "W", "W"],
              chars: true,
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "visited",
              entries: [{ key: "(0,0)", value: "start" }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "0" },
              ],
            },
          ],
        },
        {
          title: "N: y = 0 + 1 = 1",
          body:
            "`'N'` moves up: `y = 0 + 1 = 1`. The new point is `(0, 1)` - compute it first, check it next.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["N", "E", "S", "W", "W"],
              chars: true,
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active" },
            },
            { kind: "calc", label: "y (north)", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "1" },
              ],
            },
          ],
        },
        {
          title: "(0, 1) in visited? → miss, add",
          body:
            "One set lookup: `(0, 1)` is not there. Add it - the set now holds two points.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "(0,0)", value: "seen" },
                { key: "(0,1)", value: "added", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "lookup", value: "miss", state: "muted" }],
            },
          ],
        },
        {
          title: "E: x = 0 + 1 = 1",
          body: "`'E'` moves right: `x = 0 + 1 = 1`, so the point is `(1, 1)`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["N", "E", "S", "W", "W"],
              chars: true,
              pointers: [{ name: "i", index: 1 }],
              states: { 0: "muted", 1: "active" },
            },
            { kind: "calc", label: "x (east)", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "y", value: "1" },
              ],
            },
          ],
        },
        {
          title: "(1, 1) in visited? → miss, add",
          body:
            "Not in the set → add it. Three points are stored, no scanning involved.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "(0,0)", value: "seen" },
                { key: "(0,1)", value: "seen" },
                { key: "(1,1)", value: "added", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "lookup", value: "miss", state: "muted" }],
            },
          ],
        },
        {
          title: "S: y = 1 − 1 = 0",
          body: "`'S'` moves down: `y = 1 - 1 = 0`, so the point is `(1, 0)`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["N", "E", "S", "W", "W"],
              chars: true,
              pointers: [{ name: "i", index: 2 }],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            { kind: "calc", label: "y (south)", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "y", value: "0" },
              ],
            },
          ],
        },
        {
          title: "(1, 0) in visited? → miss, add",
          body:
            "Miss again → add it. The set now holds all four distinct points of the square.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "(0,0)", value: "seen" },
                { key: "(0,1)", value: "seen" },
                { key: "(1,1)", value: "seen" },
                { key: "(1,0)", value: "added", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "lookup", value: "miss", state: "muted" }],
            },
          ],
        },
        {
          title: "W: x = 1 − 1 = 0",
          body:
            "`'W'` moves left: `x = 1 - 1 = 0`. With `y = 0` the walk stands on `(0, 0)` again.\n\nArithmetic done - now the lookup.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["N", "E", "S", "W", "W"],
              chars: true,
              pointers: [{ name: "i", index: 3 }],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
            },
            { kind: "calc", label: "x (west)", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "0" },
              ],
            },
          ],
        },
        {
          title: "(0, 0) in visited? → HIT",
          body:
            "The set already contains `(0, 0)` - it was added at the very start. One O(1) lookup replaces the whole scan.\n\nA point was visited twice, so the path crosses itself.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "(0,0)", value: "already there!", state: "found" },
                { key: "(0,1)", value: "seen" },
                { key: "(1,1)", value: "seen" },
                { key: "(1,0)", value: "seen" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "lookup", value: "hit", state: "found" }],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Every character costs one move plus one set operation: `O(n)` time and `O(n)` space - the optimal approach.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "the grid walked",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "found", "1,1": "visited" },
              caption: "x → right, y ↑ up · (0, 0) was visited twice",
            },
            { kind: "answer", label: "return", value: "True", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
