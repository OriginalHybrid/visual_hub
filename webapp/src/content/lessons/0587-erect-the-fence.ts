import type { Lesson } from "../../lib/types";

export const erectTheFence: Lesson = {
  question: 587,
  statement:
    "Given `points[i] = [x_i, y_i]` for trees in a garden, return the points that form the fence around all of them - the vertices of the convex hull, plus every point lying on its boundary. The answer may be returned in any order.",
  example: {
    input: "points = [[1,1],[2,2],[2,0],[2,4],[3,3],[4,2]]",
    output: "[[1,1],[2,0],[4,2],[3,3],[2,4]]",
    explanation:
      "(2,2) lies strictly inside. (3,3) sits exactly on the edge from (4,2) to (2,4), so it is part of the fence too.",
  },
  tags: ["Array", "Math", "Geometry"],
  approaches: [
    {
      id: "supporting-line",
      name: "Every point, every line",
      tagline: "A post is on the fence if some line through it leaves every other point on one side. Try them all.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "for p in points:",
        "    for q in points, q != p:",
        "        sides = [cross(p, q, r) for r != p, q]",
        "        if all sides >= 0 or all sides <= 0:",
        "            keep p",
        "            break",
        "return kept points",
      ],
      code: `def outer_trees(points):
    pts = sorted(set(map(tuple, points)))
    def cross(o, a, b):
        return (a[0]-o[0])*(b[1]-o[1]) - (a[1]-o[1])*(b[0]-o[0])
    hull = set()
    for p in pts:
        for q in pts:
            if p == q:
                continue
            sides = [cross(p, q, r) for r in pts if r != p and r != q]
            if all(s >= 0 for s in sides) or all(s <= 0 for s in sides):
                hull.add(p)
                break
    return [list(p) for p in sorted(hull)]`,
      steps: [
        {
          title: "A post needs a supporting line",
          body:
            "The definition of a convex hull, literally: `p` is on the fence when some line through `p` has every other point on one side - the whole set leans against that wall.\n\nSo for every point `p` try every partner `q`, and compute `cross(p, q, r)` for all remaining `r`. Start with `p = (1,1)` and `q = (2,0)`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "points (sorted)",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "p", index: 0 },
                { name: "q", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "test line", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "n", value: "6" }, { name: "hull", value: "{}" }] },
          ],
        },
        {
          title: "Line (1,1)→(2,0): cross each r",
          body:
            "`cross(o, a, b) = (a.x-o.x)(b.y-o.y) - (a.y-o.y)(b.x-o.x)`. With `o = (1,1)` and `a = (2,0)` it collapses to `r.x + r.y - 2` for every other point.\n\n(2,2) → 2, (2,4) → 4, (3,3) → 4, (4,2) → 4. Nothing is negative - all points are on the same side.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "active", 1: "active", 2: "compare", 3: "compare", 4: "compare", 5: "compare" },
              pointers: [
                { name: "p", index: 0 },
                { name: "q", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "sides = cross(p, q, r)",
              entries: [
                { key: "(2,2)", value: "2" },
                { key: "(2,4)", value: "4" },
                { key: "(3,3)", value: "4" },
                { key: "(4,2)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "All sides agree → keep (1,1)",
          body:
            "`all(s >= 0)` is true, so the line through `(1,1)` and `(2,0)` supports the set: `(1,1)` is on the fence. Add it to `hull` and stop testing it.\n\nThis is exactly what a convex hull is - the points that can be touched by a supporting line.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "hash",
              label: "hull",
              entries: [{ key: "(1,1)", value: "kept", state: "found" }],
            },
          ],
        },
        {
          title: "(2,2) under test, q = (1,1)",
          body:
            "Now `p = (2,2)` - the only point that is not obviously on the boundary. Try `q = (1,1)`: `cross((2,2),(1,1),r) = r.x - r.y`.\n\n(2,0) → 2, (2,4) → -2, (3,3) → 0, (4,2) → 2. Both signs appear, so this line cuts through the set.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "active", 2: "active", 1: "compare", 3: "compare", 4: "compare", 5: "compare" },
              pointers: [
                { name: "p", index: 2 },
                { name: "q", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "sides",
              entries: [
                { key: "(2,0)", value: "2" },
                { key: "(2,4)", value: "-2", state: "found" },
                { key: "(3,3)", value: "0" },
                { key: "(4,2)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Mixed → try q = (2,0)",
          body:
            "Neither `all(s >= 0)` nor `all(s <= 0)` holds, so the line through `(2,2)` and `(1,1)` is not supporting. Retry with `q = (2,0)`: `cross((2,2),(2,0),r) = 2·(r.x - 2)`.\n\n(1,1) → -2, (2,4) → 0, (3,3) → 2, (4,2) → 4 - mixed again.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 1: "active", 2: "active", 0: "compare", 3: "compare", 4: "compare", 5: "compare" },
              pointers: [
                { name: "p", index: 2 },
                { name: "q", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "sides",
              entries: [
                { key: "(1,1)", value: "-2", state: "found" },
                { key: "(2,4)", value: "0" },
                { key: "(3,3)", value: "2" },
                { key: "(4,2)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Mixed → try q = (2,4)",
          body:
            "`cross((2,2),(2,4),r) = -2·(r.x - 2)`: (1,1) → 2, (2,0) → 0, (3,3) → -2, (4,2) → -4.\n\nOne positive, one negative - the line still splits the set.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 3: "active", 2: "active", 0: "compare", 1: "compare", 4: "compare", 5: "compare" },
              pointers: [
                { name: "p", index: 2 },
                { name: "q", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "sides",
              entries: [
                { key: "(1,1)", value: "2" },
                { key: "(2,0)", value: "0" },
                { key: "(3,3)", value: "-2", state: "found" },
                { key: "(4,2)", value: "-4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Last two lines also split → (2,2) is inside",
          body:
            "`q = (3,3)` gives `r.y - r.x`: (1,1) → 0, (2,0) → -2, (2,4) → 2, (4,2) → -2. And `q = (4,2)` gives `2·(r.y - 2)`: (1,1) → -2, (2,0) → -4, (2,4) → 4, (3,3) → 2.\n\nEvery line through `(2,2)` has points on both sides, so no supporting line exists - `(2,2)` is strictly inside and never added.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "q = (3,3) → sides",
              entries: [
                { key: "(1,1)", value: "0" },
                { key: "(2,0)", value: "-2", state: "found" },
                { key: "(2,4)", value: "2" },
                { key: "(4,2)", value: "-2", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "q = (4,2) → sides",
              entries: [
                { key: "(1,1)", value: "-2", state: "found" },
                { key: "(2,0)", value: "-4", state: "found" },
                { key: "(2,4)", value: "4" },
                { key: "(3,3)", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "(2,2)", value: "no supporting line → not kept", state: "muted" }],
            },
          ],
        },
        {
          title: "Return the survivors",
          body:
            "Running the same test on every point keeps exactly five: `(1,1)`, `(2,0)`, `(2,4)`, `(3,3)` and `(4,2)` - the hull plus the post on its edge. `(2,2)` is the only point that fails.\n\nn points × n lines × n checks is O(n³) - correct but slow, and the next approach walks the fence instead.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "found", 1: "found", 2: "out", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,1],[2,0],[2,4],[3,3],[4,2]]",
              sub: "O(n³) time · any order accepted",
            },
          ],
        },
      ],
    },
    {
      id: "jarvis",
      name: "Jarvis march (gift wrapping)",
      tagline: "Walk the fence: from each post pick the most clockwise next post, then keep every point that lies on an edge.",
      time: "O(n · h)",
      space: "O(h)",
      pseudocode: [
        "pts = sorted(unique points)",
        "hull, p = [], pts[0]",
        "while True:",
        "    hull.append(p)",
        "    q = some other point",
        "    for r in pts, r != p:",
        "        turn = cross(p, q, r)",
        "        if turn < 0 or (turn == 0 and r is farther):",
        "            q = r",
        "    p = q",
        "    if p == hull[0]: break",
        "edges = list(zip(hull, hull[1:] + hull[:1]))",
        "return [r for r in pts if not all(cross(a, b, r) > 0 for a, b in edges)]",
      ],
      code: `def outer_trees(points):
    pts = sorted(set(map(tuple, points)))
    if len(pts) <= 1:
        return pts
    def cross(o, a, b):
        return (a[0]-o[0])*(b[1]-o[1]) - (a[1]-o[1])*(b[0]-o[0])
    hull, p = [], pts[0]
    while True:
        hull.append(p)
        q = next(r for r in pts if r != p)
        for r in pts:
            turn = cross(p, q, r)
            farther = (r[0]-p[0])**2 + (r[1]-p[1])**2 > (q[0]-p[0])**2 + (q[1]-p[1])**2
            if turn < 0 or (turn == 0 and farther):
                q = r
        p = q
        if p == hull[0]:
            break
    edges = list(zip(hull, hull[1:] + hull[:1]))
    return [r for r in pts if not all(cross(a, b, r) > 0 for a, b in edges)]`,
      steps: [
        {
          title: "Start at the leftmost point",
          body:
            "Gift wrapping walks around the fence without ever looking inside. Start at the leftmost point (lowest on ties) - it is guaranteed to be on the hull.\n\n`hull` is empty and `p = (1,1)`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "points (sorted)",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "active" },
              pointers: [{ name: "p", index: 0 }],
            },
            { kind: "vars", items: [{ name: "hull", value: "[]" }, { name: "p", value: "(1,1)", state: "active" }] },
          ],
        },
        {
          title: "From (1,1): (2,0) is most clockwise",
          body:
            "Try `q = (2,0)` and check every other point against the line `p → q`: `cross((1,1),(2,0),r) = r.x + r.y - 2`.\n\n(2,2) → 2, (2,4) → 4, (3,3) → 4, (4,2) → 4. All ≥ 0, so nobody lies clockwise of `(2,0)` - it stays the next post.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "active", 1: "found", 2: "compare", 3: "compare", 4: "compare", 5: "compare" },
              pointers: [
                { name: "p", index: 0 },
                { name: "q", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "next post", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "turn = cross(p, q, r)",
              entries: [
                { key: "(2,2)", value: "2" },
                { key: "(2,4)", value: "4" },
                { key: "(3,3)", value: "4" },
                { key: "(4,2)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Append (1,1), move to (2,0)",
          body:
            "`hull.append(p)` records the post, then `p = q` walks to it. The march only ever moves forward along the fence.\n\n`hull = [(1,1)]`, `p = (2,0)`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "hull",
              values: ["(1,1)"],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "points",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "p", index: 1 }],
            },
          ],
        },
        {
          title: "From (2,0): (4,2) is most clockwise",
          body:
            "With `q = (4,2)`, every other point has `cross((2,0),(4,2),r) >= 0`: (1,1) → 4, (2,2) → 4, (2,4) → 8, (3,3) → 4.\n\nSo `(4,2)` is the most clockwise direction - the next post on the fence.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 1: "active", 5: "found", 0: "compare", 2: "compare", 3: "compare", 4: "compare" },
              pointers: [
                { name: "p", index: 1 },
                { name: "q", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 5, label: "next post", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "turn = cross(p, q, r)",
              entries: [
                { key: "(1,1)", value: "4" },
                { key: "(2,2)", value: "4" },
                { key: "(2,4)", value: "8" },
                { key: "(3,3)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Append (2,0), move to (4,2)",
          body:
            "`hull = [(1,1),(2,0)]` and `p = (4,2)`. Note that `(2,2)` and `(2,4)` are not in the most clockwise direction from `(2,0)` - `(4,2)` is.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "hull",
              values: ["(1,1)", "(2,0)"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "array",
              label: "points",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "visited", 1: "visited", 5: "active" },
              pointers: [{ name: "p", index: 5 }],
            },
          ],
        },
        {
          title: "From (4,2): a tie on the top edge",
          body:
            "The next post is `(2,4)` - but `(3,3)` lies in exactly the same direction: `cross((4,2),(2,4),(3,3)) = 0`.\n\nWhen turns tie, the farther point wins (`8 > 2`), so the march jumps over `(3,3)`. It is on the fence, just not a corner - the final filter brings it back.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 5: "active", 3: "found", 4: "compare" },
              pointers: [
                { name: "p", index: 5 },
                { name: "q", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 5, to: 3, label: "same direction", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "turn", value: "0 (collinear)" },
                { name: "dist² to (3,3)", value: "2" },
                { name: "dist² to (2,4)", value: "8" },
                { name: "farther wins", value: "(2,4)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Close the loop",
          body:
            "From `(2,4)`, all turns against `q = (1,1)` are ≥ 0 ((2,0) → 4, (2,2) → 2, (3,3) → 4, (4,2) → 8), so the march returns to where it started: `p == hull[0]` → stop.\n\nThe corner hull is `[(1,1),(2,0),(4,2),(2,4)]`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "hull (corners)",
              values: ["(1,1)", "(2,0)", "(4,2)", "(2,4)"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "points",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "active", 1: "visited", 3: "visited", 5: "visited", 2: "muted", 4: "compare" },
            },
          ],
        },
        {
          title: "Keep the posts between the corners",
          body:
            "The fence contains more than corners. For each hull edge `a → b` (counter-clockwise), a point is strictly inside iff `cross(a, b, r) > 0` for every edge.\n\n`(2,2)` scores 2, 4, 4, 2 - all positive → inside. `(3,3)` scores 0 against the edge `(4,2)→(2,4)` → not strictly inside → kept.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "found", 1: "found", 2: "out", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "(2,2) vs all edges", value: "2, 4, 4, 2 → inside" },
                { name: "(3,3) vs edge (4,2)→(2,4)", value: "0 → on the fence", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the fence",
          body:
            "Every point that is not strictly inside the hull is on the fence: `[[1,1],[2,0],[2,4],[3,3],[4,2]]`.\n\nThe march visits each hull corner once and the filter checks every point against every edge - O(n · h), much better than O(n³).",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "fence",
              values: ["(1,1)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,1],[2,0],[2,4],[3,3],[4,2]]",
              sub: "O(n · h) time · any order accepted",
            },
          ],
        },
      ],
    },
    {
      id: "monotone-chain",
      name: "Monotone chain",
      tagline: "Sort once, sweep left-to-right for the lower hull and right-to-left for the upper, popping every clockwise turn.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "pts = sorted(unique points)",
        "lower = []",
        "for p in pts:",
        "    while len(lower) >= 2 and cross(lower[-2], lower[-1], p) < 0:",
        "        lower.pop()",
        "    lower.append(p)",
        "upper = []",
        "for p in reversed(pts):",
        "    while len(upper) >= 2 and cross(upper[-2], upper[-1], p) < 0:",
        "        upper.pop()",
        "    upper.append(p)",
        "hull = lower[:-1] + upper[:-1]",
        "if hull[1] == hull[-1]: hull = hull[:len(hull)//2 + 1]",
        "return hull",
      ],
      code: `def outer_trees(points):
    pts = sorted(set(map(tuple, points)))
    if len(pts) <= 1:
        return pts
    def cross(o, a, b):
        return (a[0]-o[0])*(b[1]-o[1]) - (a[1]-o[1])*(b[0]-o[0])
    lower = []
    for p in pts:
        while len(lower) >= 2 and cross(lower[-2], lower[-1], p) < 0:
            lower.pop()
        lower.append(p)
    upper = []
    for p in reversed(pts):
        while len(upper) >= 2 and cross(upper[-2], upper[-1], p) < 0:
            upper.pop()
        upper.append(p)
    hull = lower[:-1] + upper[:-1]
    if hull[1] == hull[-1]:            # every point was collinear
        hull = hull[:len(hull) // 2 + 1]
    return hull`,
      steps: [
        {
          title: "Sorted order, empty lower hull",
          body:
            "The lower hull is the bottom boundary from the leftmost point to the rightmost. Sweeping the sorted points and appending them builds it - the `while` loop is the only thing that ever removes a point.\n\nStart with `lower = []`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "pts (sorted, deduped)",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              pointers: [{ name: "p", index: 0 }],
            },
            { kind: "stack", label: "lower", items: [], topLabel: "empty" },
          ],
        },
        {
          title: "First two points are appended",
          body:
            "`(1,1)` then `(2,0)`: with fewer than two points on the stack there is no turn to check, so both are appended unchecked.\n\n`lower = [(1,1),(2,0)]`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "pts",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "p", index: 1 }],
            },
            {
              kind: "stack",
              label: "lower",
              items: [{ value: "(1,1)" }, { value: "(2,0)", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "p = (2,2): cross = 2 → keep",
          body:
            "The check is `cross(lower[-2], lower[-1], p) < 0`: a negative value means a clockwise turn, i.e. the middle point is a dent.\n\nCompute first: `cross((1,1),(2,0),(2,2)) = (1)(1) - (-1)(1) = 2`. Not negative → no pop; `(2,2)` is appended.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pts",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "p", index: 2 }],
            },
            {
              kind: "stack",
              label: "lower",
              items: [{ value: "(1,1)" }, { value: "(2,0)" }, { value: "(2,2)", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", label: "cross", left: "2", op: "≥", right: "0", result: "no pop", verdictText: "left turn → append (2,2)" },
          ],
        },
        {
          title: "p = (2,4): cross = 0 → keep too",
          body:
            "`cross((2,0),(2,2),(2,4)) = (0)(2) - (2)(0) = 0`.\n\nZero is collinear, and the condition is strictly `< 0`, so nothing is popped. That single detail is what keeps `(3,3)` later - the fence includes collinear posts.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pts",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "p", index: 3 }],
            },
            {
              kind: "stack",
              label: "lower",
              items: [{ value: "(1,1)" }, { value: "(2,0)" }, { value: "(2,2)" }, { value: "(2,4)", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", label: "cross", left: "0", op: "≥", right: "0", result: "no pop", verdictText: "collinear is not a dent" },
          ],
        },
        {
          title: "p = (3,3): cross = -2 → pop (2,4)",
          body:
            "`cross((2,2),(2,4),(3,3)) = (0)(1) - (2)(1) = -2`.\n\nNegative: the path `(2,2) → (2,4) → (3,3)` turns clockwise, so `(2,4)` is a dent of the lower hull. Pop it and check again.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "pts",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out", 4: "active" },
              pointers: [{ name: "p", index: 4 }],
            },
            {
              kind: "stack",
              label: "lower",
              items: [{ value: "(1,1)" }, { value: "(2,0)" }, { value: "(2,2)" }, { value: "(2,4)", state: "out" }],
              topLabel: "popped",
            },
            { kind: "calc", label: "cross", left: "-2", op: "<", right: "0", result: "pop", verdict: "too-small", verdictText: "clockwise turn → pop (2,4)" },
          ],
        },
        {
          title: "Still p = (3,3): cross = -2 → pop (2,2)",
          body:
            "The new top pair is `(2,0),(2,2)`: `cross((2,0),(2,2),(3,3)) = (0)(3) - (2)(1) = -2`.\n\nStill negative - `(2,2)` is a dent as well. Pop again.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "pts",
              values: ["(1,1)", "(2,0)", "(2,2)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "out", 4: "active" },
              pointers: [{ name: "p", index: 4 }],
            },
            {
              kind: "stack",
              label: "lower",
              items: [{ value: "(1,1)" }, { value: "(2,0)" }, { value: "(2,2)", state: "out" }],
              topLabel: "popped",
            },
            { kind: "calc", label: "cross", left: "-2", op: "<", right: "0", result: "pop", verdict: "too-small", verdictText: "clockwise turn → pop (2,2)" },
          ],
        },
        {
          title: "Now cross = 4 → append (3,3)",
          body:
            "With the stack down to `(1,1),(2,0)`: `cross((1,1),(2,0),(3,3)) = (1)(2) - (-1)(2) = 4`.\n\nPositive - a left turn - so the popping stops and `(3,3)` is appended. `lower = [(1,1),(2,0),(3,3)]`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "stack",
              label: "lower",
              items: [{ value: "(1,1)" }, { value: "(2,0)" }, { value: "(3,3)", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", label: "cross", left: "4", op: "≥", right: "0", result: "no pop", verdictText: "left turn → append (3,3)" },
          ],
        },
        {
          title: "p = (4,2): pop (3,3), then append",
          body:
            "`cross((2,0),(3,3),(4,2)) = (1)(2) - (3)(2) = -4` → pop `(3,3)`. Recompute: `cross((1,1),(2,0),(4,2)) = (1)(1) - (-1)(3) = 4` → keep.\n\n`lower = [(1,1),(2,0),(4,2)]` - the bottom of the fence is done.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "stack",
              label: "lower",
              items: [{ value: "(1,1)" }, { value: "(2,0)" }, { value: "(4,2)", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", label: "first check", left: "-4", op: "<", right: "0", result: "pop", verdict: "too-small", verdictText: "pop (3,3)" },
            { kind: "calc", label: "after pop", left: "4", op: "≥", right: "0", result: "no pop", verdictText: "append (4,2)" },
          ],
        },
        {
          title: "Upper hull: the same sweep backwards",
          body:
            "Now iterate `reversed(pts)` from the rightmost point. Near the end, `p = (1,1)` pops twice: `cross((2,2),(2,0),(1,1)) = -2` and `cross((2,4),(2,2),(1,1)) = -2`, then `cross((3,3),(2,4),(1,1)) = 5` keeps `(1,1)`.\n\n`upper = [(4,2),(3,3),(2,4),(1,1)]` - the top of the fence, walked right to left.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "stack",
              label: "upper",
              items: [
                { value: "(4,2)" },
                { value: "(3,3)" },
                { value: "(2,4)" },
                { value: "(1,1)", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "calc", label: "at p = (1,1)", left: "5", op: "≥", right: "0", result: "no pop", verdictText: "append (1,1)" },
          ],
        },
        {
          title: "Join the halves → 5 points",
          body:
            "Each half ends where the other begins, so the last point of each is dropped: `lower[:-1] + upper[:-1]` = `[(1,1),(2,0)] + [(4,2),(3,3),(2,4)]`.\n\nHere `hull[1] = (2,0)` differs from `hull[-1] = (2,4)`, so the all-collinear guard in lines 18-19 does nothing. Sorting costs O(n log n); both sweeps are O(n).",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "hull",
              values: ["(1,1)", "(2,0)", "(4,2)", "(3,3)", "(2,4)"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,1],[2,0],[4,2],[3,3],[2,4]]",
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
