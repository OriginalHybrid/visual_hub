import type { Lesson } from "../../lib/types";

export const maxPointsOnALine: Lesson = {
  question: 149,
  statement:
    "Given an array of `points` where `points[i] = [x, y]`, return the maximum number of points that lie on the same straight line.",
  example: {
    input: "points = [[1,1],[2,2],[3,3]]",
    output: "3",
    explanation: "All three points lie on the line y = x.",
  },
  tags: ["Array", "Hash Table", "Math", "Geometry"],
  approaches: [
    {
      id: "every-pair",
      name: "Every pair + cross product",
      tagline: "For each pair of points, count how many points lie on the line through them.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "best = max duplicates        # one point is a line of 1",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        if points[i] == points[j]: continue",
        "        count = 0",
        "        for k in range(n):",
        "            cross = (x2-x1)*(y3-y1) - (y2-y1)*(x3-x1)",
        "            if cross == 0: count += 1",
        "        best = max(best, count)",
        "return best",
      ],
      code: `def max_points(points):
    n = len(points)
    best = max(points.count(p) for p in points)
    for i in range(n):
        for j in range(i + 1, n):
            x1, y1 = points[i]
            x2, y2 = points[j]
            if x1 == x2 and y1 == y2:
                continue
            count = 0
            for k in range(n):
                x3, y3 = points[k]
                cross = (x2 - x1) * (y3 - y1) - (y2 - y1) * (x3 - x1)
                if cross == 0:
                    count += 1
            best = max(best, count)
    return best`,
      steps: [
        {
          title: "best starts at the largest duplicate count",
          body:
            "A line needs at least one point, and identical points always sit on the same line - so `best` starts at the highest multiplicity (1 here).\n\nThen every pair of distinct points defines a line; for each pair we count all points with `cross == 0`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(2, 2)", "(3, 3)"],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            { kind: "vars", items: [{ name: "best", value: "1" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: "Pair i = 0, j = 1: direction (1, 1)",
          body:
            "Take `points[0] = (1,1)` and `points[1] = (2,2)`. The direction of their line is `dx = 2 − 1 = 1`, `dy = 2 − 1 = 1`.\n\nEvery other point will be tested against this direction.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(2, 2)", "(3, 3)"],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x1, y1", value: "1, 1" },
                { name: "x2, y2", value: "2, 2" },
                { name: "dx", value: "1" },
                { name: "dy", value: "1" },
              ],
            },
          ],
        },
        {
          title: "k = 0: cross = 1·0 − 1·0 = 0",
          body:
            "For a third point `k`, the cross product `(x2−x1)(y3−y1) − (y2−y1)(x3−x1)` is zero exactly when all three points are collinear.\n\n`k = 0` is `(1,1)`: `1·(1−1) − 1·(1−1) = 0` → on the line, count 1.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(2, 2)", "(3, 3)"],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 0 },
              ],
            },
            {
              kind: "calc",
              left: "1·0",
              op: "−",
              right: "1·0",
              result: "0",
              verdict: "match",
              verdictText: "cross = 0 → on the line",
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "k = 1: cross = 1·1 − 1·1 = 0",
          body:
            "`k = 1` is `(2,2)`, one step up and right: `1·1 − 1·1 = 0` → on the line, count 2.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(2, 2)", "(3, 3)"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 1 },
              ],
            },
            {
              kind: "calc",
              left: "1·1",
              op: "−",
              right: "1·1",
              result: "0",
              verdict: "match",
              verdictText: "cross = 0 → on the line",
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "k = 2: cross = 1·2 − 1·2 = 0",
          body:
            "`k = 2` is `(3,3)`, two steps away: `1·2 − 1·2 = 0` → on the line too.\n\nAll three points share this line, so `count = 3`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(2, 2)", "(3, 3)"],
              states: { 0: "active", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2 },
              ],
            },
            {
              kind: "calc",
              left: "1·2",
              op: "−",
              right: "1·2",
              result: "0",
              verdict: "match",
              verdictText: "cross = 0 → on the line",
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "best = max(1, 3) = 3",
          body:
            "The line through points 0 and 1 holds 3 points, so `best` becomes 3.\n\nThe remaining pairs `(0,2)` and `(1,2)` hold 3 and 2 points - neither beats it, but the loops check them anyway.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(2, 2)", "(3, 3)"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "After every pair is examined, `best` is the answer: the line `y = x` contains all three points.\n\nThis is O(n³) - n² pairs times n checks - simple and exact, but too slow for large inputs.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(2, 2)", "(3, 3)"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "the line through all three points" },
          ],
        },
      ],
    },
    {
      id: "slope-count",
      name: "Count slopes (float)",
      tagline: "Anchor each point and count how many others share its slope - the reference approach.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for i, start in enumerate(points):",
        "    slopes, same = {}, 1",
        "    for j in range(i + 1, n):",
        "        dx = points[j][0] - start[0]",
        "        dy = points[j][1] - start[1]",
        "        if dx == 0 and dy == 0:",
        "            same += 1",
        "        else:",
        "            slope = inf if dx == 0 else dy / dx",
        "            slopes[slope] = slopes.get(slope, 0) + 1",
        "    current = same",
        "    for count in slopes.values():",
        "        current = max(current, count + same)",
        "    best = max(best, current)",
        "return best",
      ],
      code: `def max_points(points):
    best = 0
    for i, start in enumerate(points):
        slopes, same = {}, 1
        for j in range(i + 1, len(points)):
            dx = points[j][0] - start[0]
            dy = points[j][1] - start[1]
            if dx == 0 and dy == 0:
                same += 1
            else:
                slope = float("inf") if dx == 0 else dy / dx
                slopes[slope] = slopes.get(slope, 0) + 1
        current = same
        for count in slopes.values():
            current = max(current, count + same)
        best = max(best, current)
    return best`,
      steps: [
        {
          title: "Anchor at point 0",
          body:
            "Counting slopes flips the question: instead of every triple, fix one anchor and ask how many other points share the same slope away from it.\n\nFor `i = 0` the map `slopes` is empty and `same = 1` counts the anchor itself.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(2, 2)", "(3, 3)"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "slopes", entries: [], emptyHint: "no slopes yet" },
            {
              kind: "vars",
              items: [
                { name: "same", value: "1" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 1: dx = 1, dy = 1",
          body:
            "The slope to `(2,2)` is `dy / dx`: rise 1, run 1.\n\nCompute the differences first - the division comes next.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(2, 2)", "(3, 3)"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "dx", value: "1" },
                { name: "dy", value: "1" },
              ],
            },
          ],
        },
        {
          title: "slope = 1 / 1 = 1.0 → count 1",
          body:
            "`1 / 1 = 1.0`. The dictionary entry for slope `1.0` is created with count 1.\n\nA vertical line would take the `inf` branch (`dx == 0`), but not here.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(2, 2)", "(3, 3)"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "/", right: "1", result: "1.0" },
            { kind: "hash", label: "slopes", entries: [{ key: "1.0", value: "1", state: "new" }] },
          ],
        },
        {
          title: "j = 2: dx = 2, dy = 2 → slope 1.0 again",
          body:
            "To `(3,3)` the differences are `2` and `2`, and `2 / 2 = 1.0` - the same slope. The existing count is incremented to 2.\n\nSame line, different distance: a slope ignores length.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(2, 2)", "(3, 3)"],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "dx", value: "2" }, { name: "dy", value: "2" }] },
            { kind: "calc", left: "2", op: "/", right: "2", result: "1.0" },
            { kind: "hash", label: "slopes", entries: [{ key: "1.0", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Line size = count + same = 2 + 1 = 3",
          body:
            "The best line through the anchor has the largest slope count plus the anchor itself (and any duplicates): `2 + 1 = 3`.\n\n`best` becomes 3.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            { kind: "hash", label: "slopes", entries: [{ key: "1.0", value: "2", state: "found" }] },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "a line of 3 points",
            },
            {
              kind: "vars",
              items: [
                { name: "current", value: "3" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Anchor at point 1: slope 1.0 → count 1",
          body:
            "Move the anchor to `(2,2)`: only `(3,3)` remains, and `1 / 1 = 1.0` again. The map restarts empty for each anchor and now holds one entry.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(2, 2)", "(3, 3)"],
              states: { 0: "out", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "hash", label: "slopes", entries: [{ key: "1.0", value: "1", state: "new" }] },
            { kind: "calc", left: "1", op: "/", right: "1", result: "1.0" },
          ],
        },
        {
          title: "Size 2 does not beat best = 3",
          body:
            "This anchor's line holds `1 + 1 = 2` points. `max(3, 2)` keeps 3.\n\nAnchor `(3,3)` has no later points and also yields 1, so `best` stays 3.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < best 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "Every anchor has been tried; the answer is 3.\n\nOne anchor costs O(n) slope updates, so all anchors cost O(n²) - much better than O(n³). The float key is the weak spot: equal slopes must survive division exactly.",
          pseudoLine: 16,
          codeLine: 17,
          visual: [
            { kind: "hash", label: "slopes (last anchor)", entries: [], emptyHint: "no later points" },
            { kind: "answer", label: "return", value: "3", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "normalized-slope",
      name: "Normalized slope (gcd)",
      tagline: "Reduce every direction by its gcd so equal slopes always produce the exact same key.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for i, (x1, y1) in enumerate(points):",
        "    slopes, same = {}, 1",
        "    for x2, y2 in points[i + 1:]:",
        "        dx, dy = x2 - x1, y2 - y1",
        "        if dx == 0 and dy == 0:",
        "            same += 1",
        "            continue",
        "        g = gcd(abs(dx), abs(dy))",
        "        dx, dy = dx // g, dy // g",
        "        if dx < 0 or (dx == 0 and dy < 0):",
        "            dx, dy = -dx, -dy",
        "        slopes[(dx, dy)] = slopes.get((dx, dy), 0) + 1",
        "    best = max(best, same + max(slopes.values(), default=0))",
        "return best",
      ],
      code: `from math import gcd

def max_points(points):
    best = 0
    for i, (x1, y1) in enumerate(points):
        slopes, same = {}, 1
        for x2, y2 in points[i + 1:]:
            dx, dy = x2 - x1, y2 - y1
            if dx == 0 and dy == 0:
                same += 1
                continue
            g = gcd(abs(dx), abs(dy))
            dx, dy = dx // g, dy // g
            if dx < 0 or (dx == 0 and dy < 0):
                dx, dy = -dx, -dy
            slopes[(dx, dy)] = slopes.get((dx, dy), 0) + 1
        best = max(best, same + max(slopes.values(), default=0))
    return best`,
      steps: [
        {
          title: "Anchor at point 0",
          body:
            "We keep the slope idea but change the key: instead of a float ratio, store the direction as an exact pair of integers.\n\nAt `i = 0` the anchor is `(1,1)`, `slopes` is empty, and `same = 1`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(2, 2)", "(3, 3)"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "slopes", entries: [], emptyHint: "no directions yet" },
            { kind: "vars", items: [{ name: "same", value: "1" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "j = 1: dx = 1, dy = 1",
          body:
            "The direction to `(2,2)` is `dx = 2 − 1 = 1`, `dy = 2 − 1 = 1`.\n\nThese raw differences are not used directly - first they are reduced.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(2, 2)", "(3, 3)"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "dx", value: "1" }, { name: "dy", value: "1" }] },
          ],
        },
        {
          title: "gcd(1, 1) = 1 → direction (1, 1)",
          body:
            "`g = gcd(|1|, |1|) = 1`, so dividing changes nothing: both components stay 1 and the key is `(1, 1)`.\n\nThe key is a *direction*, not a length - `(2,2)` and `(5,5)` will reduce to the same pair.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(2, 2)", "(3, 3)"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "g", value: "gcd(1, 1) = 1" },
                { name: "dx", value: "1 // 1 = 1" },
                { name: "dy", value: "1 // 1 = 1" },
                { name: "sign", value: "already +" },
              ],
            },
          ],
        },
        {
          title: "Store key (1, 1) → count 1",
          body:
            "The reduced pair becomes a dictionary key and its count starts at 1.\n\nUnlike a float ratio, an integer tuple is stored exactly - two equal directions are guaranteed equal keys.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "slopes", entries: [{ key: "(1, 1)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "j = 2: dx = 2, dy = 2",
          body:
            "The direction to `(3,3)` is `dx = 2`, `dy = 2`. A float solution would divide now; we reduce instead.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(2, 2)", "(3, 3)"],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "dx", value: "2" }, { name: "dy", value: "2" }] },
          ],
        },
        {
          title: "gcd(2, 2) = 2 → (2, 2) reduces to (1, 1)",
          body:
            "`g = gcd(2, 2) = 2`, so both components are divided by 2: `(2, 2)` becomes `(1, 1)`.\n\nWithout this step the point `(3,3)` would look like a brand-new slope and the line would be undercounted.",
          pseudoLine: 10,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Why the sign check",
            text: "A direction and its opposite are the same line. Flipping to dx > 0 (or dx == 0 and dy > 0) makes (2, 2) and (-2, -2) share one key.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "g", value: "gcd(2, 2) = 2" },
                { name: "dx", value: "2 // 2 = 1" },
                { name: "dy", value: "2 // 2 = 1" },
                { name: "sign", value: "already +" },
              ],
            },
          ],
        },
        {
          title: "Same key → count 2",
          body:
            "The reduced key matches the existing row, so its count becomes 2. Points at completely different distances now agree on one direction.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "slopes",
              entries: [{ key: "(1, 1)", value: "2", state: "found" }],
            },
          ],
        },
        {
          title: "Line size = same + max count = 3",
          body:
            "`same + max(counts) = 1 + 2 = 3`, so `best` becomes 3.\n\nEvery slope row counts points on one line through the anchor; adding `same` includes the anchor and its duplicates.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            { kind: "hash", label: "slopes", entries: [{ key: "(1, 1)", value: "2", state: "found" }] },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "a line of 3 points",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Anchor at point 1: size 2 → best stays 3",
          body:
            "Move the anchor to `(2,2)`: the direction to `(3,3)` reduces to `(1, 1)` with count 1, so that line holds `1 + 1 = 2` points. `max(3, 2)` keeps 3.\n\nAnchor `(3,3)` has no later points and contributes 1.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(2, 2)", "(3, 3)"],
              states: { 0: "out", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "hash", label: "slopes", entries: [{ key: "(1, 1)", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "The answer is 3.\n\nEach anchor does O(n) gcd reductions, so the total is O(n²) - and because keys are exact integer pairs, no rounding can ever merge or split two slopes.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(2, 2)", "(3, 3)"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
