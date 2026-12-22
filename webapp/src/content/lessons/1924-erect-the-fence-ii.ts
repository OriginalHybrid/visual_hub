import type { Lesson } from "../../lib/types";

export const erectTheFenceII: Lesson = {
  question: 1924,
  statement:
    "Given `trees[i] = [x_i, y_i]` - the positions of trees in a garden - return the smallest circle that encloses every tree as `[x, y, r]` (center and radius). A tree on the border counts as enclosed, and answers within 10⁻⁵ are accepted.",
  example: {
    input: "trees = [[1,1],[2,2],[2,0],[2,4],[3,3],[4,2]]",
    output: "[2.00000,2.00000,2.00000]",
    explanation:
      "Center (2,2), radius 2: (2,0), (2,4) and (4,2) sit exactly on the border, (1,1) and (3,3) are √2 away, and (2,2) is the center.",
  },
  tags: ["Array", "Math", "Geometry", "Randomized"],
  approaches: [
    {
      id: "every-candidate",
      name: "Every candidate circle",
      tagline:
        "The smallest fence is pinned by 2 or 3 trees - build every such circle and keep the smallest that covers all.",
      time: "O(n⁴)",
      space: "O(1)",
      pseudocode: [
        "best = (anything, r = ∞)",
        "for k in (1, 2, 3):",
        "    for sub in combinations(trees, k):",
        "        x, y, r = smallest circle through sub",
        "        if r < best.r and every tree is within r of (x, y):",
        "            best = (x, y, r)",
        "return best",
      ],
      code: `import itertools, math
def circle(a, b=None, c=None):
    if b is None:
        return a[0], a[1], 0.0
    if c is None:
        x, y = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
        return x, y, math.dist((x, y), a)
    d = 2 * (a[0]*(b[1]-c[1]) + b[0]*(c[1]-a[1]) + c[0]*(a[1]-b[1]))
    if abs(d) < 1e-12:
        far = max(itertools.combinations((a, b, c), 2), key=lambda e: math.dist(*e))
        return circle(*far)
    u = [p[0]**2 + p[1]**2 for p in (a, b, c)]
    x = (u[0]*(b[1]-c[1]) + u[1]*(c[1]-a[1]) + u[2]*(a[1]-b[1])) / d
    y = (u[0]*(c[0]-b[0]) + u[1]*(a[0]-c[0]) + u[2]*(b[0]-a[0])) / d
    return x, y, math.dist((x, y), a)
def solve(trees):
    pts = [tuple(p) for p in trees]
    best = (0.0, 0.0, float("inf"))
    for k in (1, 2, 3):
        for sub in itertools.combinations(pts, k):
            x, y, r = circle(*sub)
            if r < best[2] and all(math.dist((x, y), p) <= r + 1e-9 for p in pts):
                best = (x, y, r)
    return list(best)`,
      steps: [
        {
          title: "Only 2 or 3 trees pin the fence",
          body:
            "Take any enclosing circle and shrink it while every tree stays inside. It can only stop when 2 trees sit on a diameter or 3 trees sit on the border - so the optimal circle is among the circles through 1, 2 or 3 trees.\n\nThere are 6 singles + 15 pairs + 20 triples = **41 candidates**. Build each one, keep the smallest that covers all 6 trees.",
          pseudoLine: 2,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "candidates", value: "41" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Single tree: r = 0, (2,2) rejected",
          body:
            "`k = 1` first: the circle at (1,1) with radius 0 covers only a tree sitting exactly on (1,1).\n\nMeasure before deciding - distance from (1,1) to (2,2) is √(1² + 1²) = √2 ≈ 1.41, which is bigger than 0, so this candidate is thrown away.",
          pseudoLine: 5,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "check", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "√(1² + 1²)",
              op: ">",
              right: "0",
              result: "outside",
              verdict: "too-big",
              verdictText: "1.41 > r = 0 → reject",
            },
          ],
        },
        {
          title: "Pair (1,1)-(2,2): r ≈ 0.71",
          body:
            "A pair fixes a diameter: the center is the midpoint and the radius is half the distance.\n\nMidpoint (1.5,1.5); |P0P1| = √2, so r = √2 / 2 ≈ 0.71.",
          pseudoLine: 4,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "active", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "diameter", tone: "mint" }],
            },
            {
              kind: "calc",
              label: "r = |P0P1| / 2",
              left: "√2",
              op: "/",
              right: "2",
              result: "0.71",
            },
            {
              kind: "vars",
              items: [
                { name: "center", value: "(1.5, 1.5)" },
                { name: "r", value: "0.71" },
              ],
            },
          ],
        },
        {
          title: "Check (2,0): 1.58 > 0.71",
          body:
            "Does this circle enclose every tree? Test (2,0): √(0.5² + 1.5²) = √2.5 ≈ 1.58.\n\nThat is larger than the radius, so the candidate is discarded - `best` is untouched.",
          pseudoLine: 5,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "active", 1: "active", 2: "compare" },
            },
            {
              kind: "calc",
              left: "√(0.5² + 1.5²)",
              op: ">",
              right: "0.71",
              result: "outside",
              verdict: "too-big",
              verdictText: "1.58 > 0.71 → reject",
            },
          ],
        },
        {
          title: "Pair (2,0)-(2,4): r = 2",
          body:
            "Many pairs later, the trees at (2,0) and (2,4) give midpoint (2,2) and half-distance 4 / 2 = 2.\n\nA larger radius is fine - what matters is being the smallest circle that covers everything.",
          pseudoLine: 4,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 2: "active", 3: "active" },
              connectors: [{ from: 2, to: 3, label: "diameter", tone: "mint" }],
            },
            { kind: "calc", label: "r = |P2P3| / 2", left: "4", op: "/", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "center", value: "(2, 2)" },
                { name: "r", value: "2" },
              ],
            },
          ],
        },
        {
          title: "All 6 enclosed → best = [2,2,2]",
          body:
            "Distances from (2,2): (1,1) → √2 ≈ 1.41, (2,2) → 0, (3,3) → √2 ≈ 1.41, (4,2) → 2. Every one is ≤ 2.\n\nThis candidate is valid and 2 < ∞, so it becomes `best`.",
          pseudoLine: 6,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "found", 4: "visited", 5: "visited" },
            },
            {
              kind: "hash",
              label: "distance to (2,2)",
              entries: [
                { key: "(1,1)", value: "1.41" },
                { key: "(2,2)", value: "0" },
                { key: "(3,3)", value: "1.41" },
                { key: "(4,2)", value: "2" },
              ],
            },
            {
              kind: "calc",
              left: "max distance",
              op: "≤",
              right: "2",
              result: "yes",
              verdict: "match",
              verdictText: "all 6 trees enclosed → best = [2,2,2]",
            },
          ],
        },
        {
          title: "Collinear triple → farthest pair",
          body:
            "Triples can be degenerate: (1,1), (2,2), (3,3) lie on one line, so the circumcircle formula would divide by d = 0.\n\nThe fix is to fall back to the farthest pair, (1,1)-(3,3): center (2,2), r = √2 ≈ 1.41. Then (4,2) is 2 away - still outside, so this candidate fails too.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "active", 1: "active", 4: "active", 5: "compare" },
              connectors: [{ from: 0, to: 4, label: "farthest pair", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "d",
              op: "=",
              right: "0",
              result: "collinear",
              verdictText: "use the farthest pair",
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "1.41",
              result: "outside",
              verdict: "too-big",
              verdictText: "(4,2) misses the circle → reject",
            },
          ],
        },
        {
          title: "A smaller triple still fails",
          body:
            "The triple (1,1), (2,2), (2,0) has circumcenter (2,1) and r = 1 - smaller than 2.\n\nBut (2,4) is 3 away from (2,1): the circle misses a tree, so it is rejected. A small radius is useless if it does not enclose everything.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "active", 1: "active", 2: "active", 3: "compare" },
            },
            { kind: "calc", label: "circumcircle", left: "r", op: "=", right: "1", result: "center (2,1)" },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "1",
              result: "outside",
              verdict: "too-big",
              verdictText: "(2,4) is not covered → reject",
            },
          ],
        },
        {
          title: "Return the best",
          body:
            "All 41 candidates are checked the same way; none beats r = 2 while covering every tree. The minimum enclosing circle is center (2,2), radius 2.\n\nThree nested candidate loops times an O(n) check makes this O(n⁴) - the next approaches shrink that dramatically.",
          pseudoLine: 7,
          codeLine: 24,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[2.0, 2.0, 2.0]",
              sub: "center (2,2) · radius 2 · O(n⁴)",
            },
          ],
        },
      ],
    },
    {
      id: "incremental",
      name: "Grow the circle",
      tagline:
        "Keep one circle and rebuild it only when a tree falls outside - each rebuild puts the offending tree on the boundary.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "circle = first tree, r = 0",
        "for i, p in enumerate(points):",
        "    if p inside circle: continue",
        "    circle = p, r = 0",
        "    for j < i:",
        "        if points[j] inside circle: continue",
        "        circle = diameter circle of p and points[j]",
        "        for k < j:",
        "            if points[k] outside circle:",
        "                circle = circumcircle of p, points[j], points[k]",
        "return circle",
      ],
      code: `import itertools, math
def circle(a, b, c=None):
    if c is None:
        x, y = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
        return x, y, math.dist((x, y), a)
    d = 2 * (a[0]*(b[1]-c[1]) + b[0]*(c[1]-a[1]) + c[0]*(a[1]-b[1]))
    if abs(d) < 1e-12:
        far = max(itertools.combinations((a, b, c), 2), key=lambda e: math.dist(*e))
        return circle(*far)
    u = [p[0]**2 + p[1]**2 for p in (a, b, c)]
    x = (u[0]*(b[1]-c[1]) + u[1]*(c[1]-a[1]) + u[2]*(a[1]-b[1])) / d
    y = (u[0]*(c[0]-b[0]) + u[1]*(a[0]-c[0]) + u[2]*(b[0]-a[0])) / d
    return x, y, math.dist((x, y), a)
def solve(trees):
    pts = [tuple(p) for p in trees]
    cx, cy, r = pts[0][0], pts[0][1], 0.0
    for i, p in enumerate(pts):
        if math.dist((cx, cy), p) <= r + 1e-9:
            continue
        cx, cy, r = p[0], p[1], 0.0
        for j in range(i):
            q = pts[j]
            if math.dist((cx, cy), q) <= r + 1e-9:
                continue
            cx, cy, r = circle(p, q)
            for k in range(j):
                s = pts[k]
                if math.dist((cx, cy), s) > r + 1e-9:
                    cx, cy, r = circle(p, q, s)
    return [cx, cy, r]`,
      steps: [
        {
          title: "Start: circle at the first tree",
          body:
            "The incremental idea: keep one circle that covers the trees seen so far. It starts as the degenerate circle at (1,1) with radius 0.\n\nAt any moment the circle is pinned by at most 3 of the seen trees - that invariant is what makes the rebuild loops work.",
          pseudoLine: 1,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "center", value: "(1, 1)" },
                { name: "r", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: how far is (2,2)?",
          body:
            "Measure before deciding: distance from the center (1,1) to (2,2) is √(1² + 1²) = √2 ≈ 1.41.\n\nThe radius is 0, so the tree is far outside and the circle must be rebuilt.",
          pseudoLine: 3,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "distance", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "√(1² + 1²)",
              op: ">",
              right: "0",
              result: "outside",
              verdict: "too-big",
              verdictText: "1.41 > r = 0",
            },
          ],
        },
        {
          title: "Rebuild with (2,2) on the boundary",
          body:
            "Reset the circle to (2,2) with r = 0, then walk the earlier trees. (1,1) is outside, so it joins the boundary - two points fix a diameter circle.\n\nMidpoint (1.5,1.5), r = |P0P1| / 2 = √2 / 2 ≈ 0.71.",
          pseudoLine: 7,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "active", 1: "active" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "r = |P0P1| / 2", left: "√2", op: "/", right: "2", result: "0.71" },
            {
              kind: "vars",
              items: [
                { name: "center", value: "(1.5, 1.5)" },
                { name: "r", value: "0.71" },
              ],
            },
          ],
        },
        {
          title: "i = 2: (2,0) is outside again",
          body:
            "Distance from (1.5,1.5) to (2,0): √(0.5² + 1.5²) = √2.5 ≈ 1.58 > 0.71.\n\nSo (2,0) also forces a rebuild.",
          pseudoLine: 3,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "√(0.5² + 1.5²)",
              op: ">",
              right: "0.71",
              result: "outside",
              verdict: "too-big",
              verdictText: "1.58 > 0.71",
            },
          ],
        },
        {
          title: "Rebuild: pair (2,0) with (1,1)",
          body:
            "Reset to (2,0), then j = 0: (1,1) is outside, so take the diameter circle of those two - center (1.5,0.5), r = √2 / 2 ≈ 0.71.\n\nThe inner loop now checks every earlier tree against this new circle.",
          pseudoLine: 7,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "active", 2: "active" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "r = |P2P0| / 2", left: "√2", op: "/", right: "2", result: "0.71" },
            {
              kind: "vars",
              items: [
                { name: "center", value: "(1.5, 0.5)" },
                { name: "r", value: "0.71" },
              ],
            },
          ],
        },
        {
          title: "j = 1: (2,2) is outside → rebuild",
          body:
            "Distance from (1.5,0.5) to (2,2): √(0.5² + 1.5²) = √2.5 ≈ 1.58 > 0.71.\n\nThe pair circle is not enough either, so (2,2) joins the boundary as a third point.",
          pseudoLine: 6,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "visited", 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "√(0.5² + 1.5²)",
              op: ">",
              right: "0.71",
              result: "outside",
              verdict: "too-big",
              verdictText: "1.58 > 0.71",
            },
          ],
        },
        {
          title: "Pair (2,0)-(2,2): center (2,1), r = 1",
          body:
            "Distance 2 → radius 1, midpoint (2,1). The innermost loop then checks the remaining earlier tree: (1,1) is exactly 1 away - on the border, so it counts as inside.\n\nThe circle (2,1,1) is consistent with all trees seen so far.",
          pseudoLine: 7,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "compare", 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 1, tone: "mint" }],
              connectors: [{ from: 1, to: 2, label: "diameter", tone: "mint" }],
            },
            { kind: "calc", label: "r = |P2P1| / 2", left: "2", op: "/", right: "2", result: "1" },
            {
              kind: "calc",
              left: "distance to (1,1)",
              op: "≤",
              right: "1",
              result: "inside",
              verdict: "match",
              verdictText: "on the border - still covered",
            },
          ],
        },
        {
          title: "i = 3: (2,4) is 3 away",
          body: "Distance from (2,1) to (2,4) is exactly 3 > 1 - outside again, so the outer loop rebuilds once more.",
          pseudoLine: 3,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "1",
              result: "outside",
              verdict: "too-big",
              verdictText: "3 > r = 1",
            },
          ],
        },
        {
          title: "Rebuild: pair (2,4)-(1,1) → r ≈ 1.58",
          body:
            "Reset to (2,4); j = 0 says (1,1) is outside → diameter circle: midpoint (1.5,2.5), r = √10 / 2 ≈ 1.58.",
          pseudoLine: 7,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "active", 3: "active" },
              pointers: [{ name: "i", index: 3 }, { name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "r = |P3P0| / 2", left: "√10", op: "/", right: "2", result: "1.58" },
            {
              kind: "vars",
              items: [
                { name: "center", value: "(1.5, 2.5)" },
                { name: "r", value: "1.58" },
              ],
            },
          ],
        },
        {
          title: "j = 1 inside, j = 2 outside",
          body:
            "Against (1.5,2.5): (2,2) is √0.5 ≈ 0.71 away - inside, skip. (2,0) is √6.5 ≈ 2.55 away - outside, so the boundary grows to three trees.",
          pseudoLine: 6,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "active" },
              pointers: [{ name: "i", index: 3 }, { name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "√0.5", op: "≤", right: "1.58", result: "inside", verdict: "match" },
            {
              kind: "calc",
              left: "√6.5",
              op: ">",
              right: "1.58",
              result: "outside",
              verdict: "too-big",
              verdictText: "2.55 > 1.58 → third boundary tree",
            },
          ],
        },
        {
          title: "Triple → center (2,2), r = 2",
          body:
            "Three boundary trees fix the circumcircle. For (2,4), (2,0), (1,1) it is exactly center (2,2), radius 2 - and the earlier trees are √2 and 0 away, both inside.\n\nThe rebuild settles on (2,2,2).",
          pseudoLine: 10,
          codeLine: 29,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "active", 1: "compare", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 3 }, { name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "circumcircle", left: "r", op: "=", right: "2", result: "center (2,2)" },
            {
              kind: "calc",
              left: "√2",
              op: "≤",
              right: "2",
              result: "inside",
              verdict: "match",
              verdictText: "earlier trees still covered",
            },
          ],
        },
        {
          title: "i = 4, 5: both inside → done",
          body:
            "Finally (3,3) is √2 ≈ 1.41 away and (4,2) is exactly 2 - inside or on the border. No further rebuild happens, so the answer is [2, 2, 2].\n\nA rebuild can rescan everything, so the worst case is O(n³).",
          pseudoLine: 11,
          codeLine: 30,
          visual: [
            {
              kind: "array",
              label: "trees",
              values: ["(1,1)", "(2,2)", "(2,0)", "(2,4)", "(3,3)", "(4,2)"],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "found", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "answer",
              label: "return",
              value: "[2.0, 2.0, 2.0]",
              sub: "center (2,2) · radius 2 · O(n³)",
            },
          ],
        },
      ],
    },
    {
      id: "welzl",
      name: "Welzl (randomized)",
      tagline:
        "Shuffle, then recurse: a tree inside changes nothing, a tree outside joins the boundary set (at most 3).",
      time: "Expected O(n)",
      space: "O(n)",
      pseudocode: [
        "shuffle points",
        "welzl(i, boundary):",
        "    if i == 0 or len(boundary) == 3:",
        "        return circle through boundary",
        "    p = points[i-1]",
        "    c = welzl(i-1, boundary)",
        "    if p inside c: return c",
        "    return welzl(i-1, boundary + [p])",
        "return welzl(n, [])",
      ],
      code: `import itertools, math, random, sys
def circle(a, b=None, c=None):
    if b is None:
        return a[0], a[1], 0.0
    if c is None:
        x, y = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
        return x, y, math.dist((x, y), a)
    d = 2 * (a[0]*(b[1]-c[1]) + b[0]*(c[1]-a[1]) + c[0]*(a[1]-b[1]))
    if abs(d) < 1e-12:
        far = max(itertools.combinations((a, b, c), 2), key=lambda e: math.dist(*e))
        return circle(*far)
    u = [p[0]**2 + p[1]**2 for p in (a, b, c)]
    x = (u[0]*(b[1]-c[1]) + u[1]*(c[1]-a[1]) + u[2]*(a[1]-b[1])) / d
    y = (u[0]*(c[0]-b[0]) + u[1]*(a[0]-c[0]) + u[2]*(b[0]-a[0])) / d
    return x, y, math.dist((x, y), a)
def solve(trees):
    sys.setrecursionlimit(10000)
    pts = [tuple(p) for p in trees]
    random.shuffle(pts)
    def welzl(i, boundary):
        if i == 0 or len(boundary) == 3:
            return circle(*boundary) if boundary else (0.0, 0.0, 0.0)
        p = pts[i - 1]
        c = welzl(i - 1, boundary)
        if math.dist(c[:2], p) <= c[2] + 1e-9:
            return c
        return welzl(i - 1, boundary + [p])
    x, y, r = welzl(len(pts), [])
    return [x, y, r]`,
      steps: [
        {
          title: "Shuffle, then recurse from the last tree",
          body:
            "Welzl's algorithm is the same incremental rebuild written recursively: `welzl(i, boundary)` solves the first `i` shuffled trees assuming every tree in `boundary` must stay on the circle.\n\nOne possible shuffle: (2,0), (3,3), (4,2), (1,1), (2,4), (2,2) - the call starts with `i = 6` and an empty boundary.",
          pseudoLine: 1,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "pts (shuffled)",
              values: ["(2,0)", "(3,3)", "(4,2)", "(1,1)", "(2,4)", "(2,2)"],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "welzl", args: "i=6 · boundary=[]", state: "active" }],
            },
          ],
        },
        {
          title: "The chain bottoms out, then (2,0) rebuilds",
          body:
            "With no points left, the base case returns the empty circle (0,0,0). Unwinding, the first tree is (2,0): distance √(2² + 0²) = 2 > 0, so it must lie on the boundary.\n\nThe call `welzl(0, [(2,0)])` returns the point circle (2,0) with r = 0.",
          pseudoLine: 8,
          codeLine: 27,
          visual: [
            {
              kind: "array",
              label: "pts (shuffled)",
              values: ["(2,0)", "(3,3)", "(4,2)", "(1,1)", "(2,4)", "(2,2)"],
              states: { 0: "active" },
              pointers: [{ name: "p", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "welzl", args: "i=0 · boundary=[(2,0)]", state: "active" },
                { name: "welzl", args: "i=1 · boundary=[]", state: "waiting" },
                { name: "welzl", args: "i=2 · boundary=[]", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "√(2² + 0²)",
              op: ">",
              right: "0",
              result: "outside",
              verdict: "too-big",
              verdictText: "add (2,0) to the boundary",
            },
          ],
        },
        {
          title: "(3,3) is outside too → two boundary points",
          body:
            "Next tree (3,3): distance √10 ≈ 3.16 from (2,0). Recurse with boundary [(3,3)]; inside that call (2,0) is outside again, so the boundary becomes [(3,3),(2,0)].\n\nTwo boundary points fix a diameter: center (2.5,1.5), r = √2.5 ≈ 1.58.",
          pseudoLine: 4,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "pts (shuffled)",
              values: ["(2,0)", "(3,3)", "(4,2)", "(1,1)", "(2,4)", "(2,2)"],
              states: { 0: "active", 1: "active" },
              pointers: [{ name: "p", index: 1 }, { name: "q", index: 0, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "diameter", tone: "mint" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "welzl", args: "i=0 · boundary=[(3,3),(2,0)]", state: "returning" },
                { name: "welzl", args: "i=1 · boundary=[(3,3)]", state: "waiting" },
                { name: "welzl", args: "i=2 · boundary=[]", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "√10",
              op: ">",
              right: "0",
              result: "outside",
              verdict: "too-big",
              verdictText: "(3,3) needs the boundary",
            },
            { kind: "calc", label: "r = |(3,3)(2,0)| / 2", left: "√2.5", op: "=", right: "r", result: "1.58" },
          ],
        },
        {
          title: "Unwind: (4,2) and (1,1) sit exactly on it",
          body:
            "Going back up: (4,2) is √(1.5² + 0.5²) = √2.5 ≈ 1.58 away - exactly the radius, so it is inside. The same holds for (1,1): √(1.5² + 0.5²) = √2.5.\n\nNothing changes; both calls return the circle unchanged.",
          pseudoLine: 7,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "pts (shuffled)",
              values: ["(2,0)", "(3,3)", "(4,2)", "(1,1)", "(2,4)", "(2,2)"],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "compare" },
              pointers: [{ name: "p", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "welzl", args: "i=4 · boundary=[]", state: "active" },
                { name: "welzl", args: "i=3 · boundary=[]", state: "waiting" },
                { name: "welzl", args: "i=2 · boundary=[]", state: "returning" },
              ],
            },
            { kind: "calc", left: "√2.5", op: "≤", right: "1.58", result: "inside", verdict: "match" },
            { kind: "calc", left: "√2.5", op: "≤", right: "1.58", result: "inside", verdict: "match" },
          ],
        },
        {
          title: "(2,4) breaks it → new boundary",
          body:
            "The next tree up is (2,4): √(0.5² + 2.5²) = √6.5 ≈ 2.55 > 1.58. It cannot be inside a circle that does not put it on the boundary, so recurse with boundary [(2,4)].",
          pseudoLine: 8,
          codeLine: 27,
          visual: [
            {
              kind: "array",
              label: "pts (shuffled)",
              values: ["(2,0)", "(3,3)", "(4,2)", "(1,1)", "(2,4)", "(2,2)"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "p", index: 4 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "welzl", args: "i=5 · boundary=[(2,4)]", state: "active" },
                { name: "welzl", args: "i=6 · boundary=[]", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "√6.5",
              op: ">",
              right: "1.58",
              result: "outside",
              verdict: "too-big",
              verdictText: "add (2,4) to the boundary",
            },
          ],
        },
        {
          title: "Inside, (2,0) forces the final pair",
          body:
            "In the boundary-[(2,4)] chain the base circle is just (2,4) with r = 0. When (2,0) is reached its distance is 4 > 0, so the boundary becomes [(2,4),(2,0)].\n\nDiameter circle: center (2,2), r = 2 - the answer.",
          pseudoLine: 4,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "pts (shuffled)",
              values: ["(2,0)", "(3,3)", "(4,2)", "(1,1)", "(2,4)", "(2,2)"],
              states: { 0: "active", 4: "active" },
              pointers: [{ name: "p", index: 0 }, { name: "q", index: 4, tone: "mint" }],
              connectors: [{ from: 0, to: 4, label: "diameter", tone: "mint" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "welzl", args: "i=0 · boundary=[(2,4),(2,0)]", state: "returning" },
                { name: "welzl", args: "i=1 · boundary=[(2,4)]", state: "waiting" },
                { name: "welzl", args: "i=2 · boundary=[(2,4)]", state: "waiting" },
              ],
            },
            { kind: "calc", left: "4", op: ">", right: "0", result: "outside", verdict: "too-big" },
            { kind: "calc", label: "r = 4 / 2", left: "4", op: "/", right: "2", result: "2" },
          ],
        },
        {
          title: "Everything unwinds inside → [2,2,2]",
          body:
            "On the way back each remaining tree is checked against r = 2: (3,3) → √2 ≈ 1.41, (4,2) → 2, (1,1) → √2, (2,2) → 0. All are ≤ 2, so no call rebuilds again.\n\nWhy is this fast? With a random order, tree `i` triggers a rebuild with probability at most 3/i, so the expected work is linear - the shuffle is the whole trick.",
          pseudoLine: 9,
          codeLine: 28,
          visual: [
            {
              kind: "array",
              label: "pts (shuffled)",
              values: ["(2,0)", "(3,3)", "(4,2)", "(1,1)", "(2,4)", "(2,2)"],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            { kind: "calc", left: "√2", op: "≤", right: "2", result: "inside", verdict: "match", verdictText: "every unwind check passes" },
            {
              kind: "answer",
              label: "return",
              value: "[2.0, 2.0, 2.0]",
              sub: "center (2,2) · radius 2 · expected O(n)",
            },
          ],
        },
      ],
    },
  ],
};
