import type { Lesson } from "../../lib/types";

export const maximumNumberOfDarts: Lesson = {
  question: 1453,
  statement:
    "Given the positions of `darts` on a plane and the radius `r` of a circular dartboard, return the maximum number of darts that can be covered by one circle of radius `r`. A dart exactly on the edge counts as covered.",
  example: {
    input: "darts = [[-2,0],[2,0],[0,2],[0,-2]], r = 2",
    output: "4",
    explanation:
      "A circle centred at (0, 0) with radius 2 reaches all four darts - each one is exactly 2 away.",
  },
  tags: ["Array", "Math", "Geometry"],
  approaches: [
    {
      id: "pair-centers",
      name: "Circle through two darts",
      tagline: "Slide the circle until two darts sit on its edge, then try both centres for every pair.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "best = 1",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        d = dist(darts[i], darts[j])",
        "        if d > 2*r or d == 0: continue",
        "        mid = midpoint(i, j)",
        "        h = sqrt(r² - (d/2)²)",
        "        for centre in (mid ± h · perpendicular):",
        "            best = max(best, darts within r of centre)",
        "return best",
      ],
      code: `import math

def num_points(darts, r):
    n = len(darts)
    best = 1
    for i in range(n):
        for j in range(i + 1, n):
            x1, y1 = darts[i]
            x2, y2 = darts[j]
            d = math.hypot(x2 - x1, y2 - y1)
            if d > 2 * r or d == 0:
                continue
            mx, my = (x1 + x2) / 2, (y1 + y2) / 2
            h = math.sqrt(max(0.0, r * r - (d / 2) ** 2))
            ux, uy = (x2 - x1) / d, (y2 - y1) / d
            for cx, cy in ((mx - h * uy, my + h * ux), (mx + h * uy, my - h * ux)):
                count = sum(math.hypot(x - cx, y - cy) <= r + 1e-9 for x, y in darts)
                best = max(best, count)
    return best`,
      steps: [
        {
          title: "An optimal circle touches two darts",
          body:
            "If a circle covers some darts, slide it until two of them sit exactly on its edge - the covered set never shrinks. So every candidate circle is defined by a **pair** of darts.\n\nFor each pair we build the (up to two) circles of radius `r` through both and count what they cover. `best` starts at 1: a single dart always fits.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "darts",
              values: ["(-2, 0)", "(2, 0)", "(0, 2)", "(0, -2)"],
              caption: "cell i = dart i as (x, y)",
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "2" },
                { name: "n", value: "4" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pair (0, 1): d = 4",
          body:
            "First just measure the two darts: `d = dist((-2,0), (2,0)) = 4`. A radius-2 circle can hold both only if `d <= 2r = 4` - here it is exactly 4, so a circle exists.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "darts",
              values: ["(-2, 0)", "(2, 0)", "(0, 2)", "(0, -2)"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "distance", left: "d", op: "=", right: "√(4² + 0²)", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "2r", value: "4" },
                { name: "d ≤ 2r", value: "True" },
              ],
            },
          ],
        },
        {
          title: "h = 0: both centres are (0, 0)",
          body:
            "The centre lies on the perpendicular bisector, at distance `h = √(r² − (d/2)²)` from the midpoint.\n\nHere `h = √(2² − 2²) = 0`, so the two candidate centres collapse into one: the midpoint `(0, 0)`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "darts",
              values: ["(-2, 0)", "(2, 0)", "(0, 2)", "(0, -2)"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "centre offset", left: "h", op: "=", right: "√(2² − 2²)", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "(0, 0)" },
                { name: "centre 1", value: "(0, 0)" },
                { name: "centre 2", value: "(0, 0)" },
              ],
            },
          ],
        },
        {
          title: "Count from (0, 0): all four",
          body:
            "For a candidate centre we count darts with distance `<= r`. Every dart is exactly 2 away from `(0, 0)`, so all four count: `count = 4`, and `best` becomes 4.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "distance to (0, 0)",
              values: [2, 2, 2, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "each distance equals r = 2 → covered",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "4", state: "found" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pair (0, 2): d = √8",
          body:
            "Next pair: `d = √(2² + 2²) = √8 ≈ 2.83`, still below `2r = 4`, so again a circle fits both darts.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "darts",
              values: ["(-2, 0)", "(2, 0)", "(0, 2)", "(0, -2)"],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "distance", left: "d", op: "=", right: "√(2² + 2²)", result: "√8 ≈ 2.83" },
          ],
        },
        {
          title: "Two centres, h = √2",
          body:
            "`h = √(2² − 1.41²) = √2 ≈ 1.41`, so this pair gives two different centres: `(-2, 2)` and `(0, 0)`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "darts",
              values: ["(-2, 0)", "(2, 0)", "(0, 2)", "(0, -2)"],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "centre offset", left: "h", op: "=", right: "√(2² − 1.41²)", result: "≈ 1.41" },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "(-1, 1)" },
                { name: "centre 1", value: "(-2, 2)" },
                { name: "centre 2", value: "(0, 0)" },
              ],
            },
          ],
        },
        {
          title: "The (0, 0) centre wins again",
          body:
            "Counting from `(0, 0)` gives 4 again, while `(-2, 2)` covers only 2 darts. `best` stays 4.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "candidate centres",
              entries: [
                { key: "(-2, 2)", value: "2 darts", state: "muted" },
                { key: "(0, 0)", value: "4 darts", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Every pair is a chord of one circle",
          body:
            "All four darts lie on the circle centred at `(0, 0)`, so every pair re-finds it - the last pair `(2, 3)` has `d = 4`, `h = 0` and centre `(0, 0)` as well. With only four darts, 4 is the maximum possible.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "darts",
              values: ["(-2, 0)", "(2, 0)", "(0, 2)", "(0, -2)"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "4", state: "found" },
                { name: "pairs left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "All pairs were tried and none covered more than four darts - the circle at `(0, 0)` is optimal for this input.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "circle centred (0, 0), radius 2 · O(n³) time",
            },
          ],
        },
      ],
    },
    {
      id: "angular-sweep",
      name: "Angular sweep",
      tagline: "Anchor one dart on the boundary and sweep the angles where every other dart enters or leaves the circle.",
      time: "O(n² log n)",
      space: "O(n)",
      pseudocode: [
        "best = 1",
        "for i in range(n):                  # dart i sits on the boundary",
        "    events = []",
        "    for j in range(n):",
        "        if i == j or dist(i, j) > 2r: continue",
        "        phi = atan2(j.y - i.y, j.x - i.x)",
        "        theta = acos(dist(i, j) / 2r)",
        "        events += [(phi - theta, +1), (phi + theta, -1)]",
        "    sort events by angle (enters first on ties)",
        "    sweep: count starts at 1 (the anchor)",
        "    best = max(best, count)",
        "return best",
      ],
      code: `import math

def num_points(darts, r):
    best = 1
    for i in range(len(darts)):
        events = []
        for j in range(len(darts)):
            if i == j:
                continue
            d = math.dist(darts[i], darts[j])
            if d > 2 * r:
                continue
            phi = math.atan2(darts[j][1] - darts[i][1], darts[j][0] - darts[i][0])
            theta = math.acos(min(1.0, d / (2 * r)))
            events.append((phi - theta, 1))
            events.append((phi + theta, -1))
        events.sort(key=lambda e: (e[0], -e[1]))
        count = 1
        for _, delta in events:
            count += delta
            best = max(best, count)
    return best`,
      steps: [
        {
          title: "Anchor one dart on the boundary",
          body:
            "Fix a dart `i` that must sit on the circle's boundary. Then the centre is somewhere on a circle of radius `r` around `i`.\n\nEach other dart `j` covers an **arc** of that centre-circle: the angles where a centre would still reach `j`. Sweep the arcs and the deepest overlap is the answer for this anchor.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "darts",
              values: ["(-2, 0)", "(2, 0)", "(0, 2)", "(0, -2)"],
              states: { 0: "active" },
              pointers: [{ name: "anchor", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "anchor", value: "(-2, 0)" },
                { name: "r", value: "2" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "j = 1: θ = acos(4/4) = 0°",
          body:
            "`d = 4` and `phi = atan2(0, 4) = 0°`. The half-width of the arc is `theta = acos(d / 2r) = acos(1) = 0°`.\n\nSo dart 1 is covered only when the centre is exactly at angle 0° - a zero-width arc `[0°, 0°]`.",
          pseudoLine: 7,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "Where acos(d / 2r) comes from",
            text: "At the arc's edge the centre is exactly r from both darts, so the triangle anchor-centre-dart has sides r, r and d. The half-angle at the anchor satisfies cos(theta) = (d/2)/r.",
          },
          visual: [
            {
              kind: "array",
              label: "darts",
              values: ["(-2, 0)", "(2, 0)", "(0, 2)", "(0, -2)"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "anchor", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "arc half-width", left: "θ", op: "=", right: "acos(4 / 4)", result: "0°" },
            { kind: "hash", label: "arcs", entries: [{ key: "dart 1", value: "[0°, 0°]", state: "new" }] },
          ],
        },
        {
          title: "j = 2: a 90° arc",
          body:
            "`d = √8 ≈ 2.83`, `phi = 45°`, and `theta = acos(2.83 / 4) ≈ 45°`.\n\nArc: `[45° − 45°, 45° + 45°] = [0°, 90°]`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "darts",
              values: ["(-2, 0)", "(2, 0)", "(0, 2)", "(0, -2)"],
              states: { 0: "active", 1: "visited", 2: "compare" },
              pointers: [
                { name: "anchor", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "≈ 2.83" },
                { name: "φ", value: "45°" },
                { name: "θ", value: "≈ 45°" },
              ],
            },
            {
              kind: "hash",
              label: "arcs",
              entries: [
                { key: "dart 1", value: "[0°, 0°]" },
                { key: "dart 2", value: "[0°, 90°]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "j = 3: the arc below zero",
          body:
            "`phi = atan2(-2, 2) = −45°` and again `theta ≈ 45°`, so dart 3 covers `[−90°, 0°]`.\n\nAll three arcs meet at angle 0° - that is a good sign for the sweep.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "darts",
              values: ["(-2, 0)", "(2, 0)", "(0, 2)", "(0, -2)"],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "anchor", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "≈ 2.83" },
                { name: "φ", value: "−45°" },
                { name: "θ", value: "≈ 45°" },
              ],
            },
            {
              kind: "hash",
              label: "arcs",
              entries: [
                { key: "dart 1", value: "[0°, 0°]" },
                { key: "dart 2", value: "[0°, 90°]" },
                { key: "dart 3", value: "[−90°, 0°]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Six events, sorted",
          body:
            "Each arc contributes an **enter** at its start (+1) and an **exit** at its end (−1). Sort by angle; on ties put enters first, because a dart exactly on the edge still counts.\n\nAt 0° three arcs meet: two enters and two exits.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["−90° +1", "0° +1", "0° +1", "0° −1", "0° −1", "90° −1"],
              caption: "enter = +1 · exit = −1 · enters come before exits at the same angle",
            },
          ],
        },
        {
          title: "Sweep: the count peaks at 4",
          body:
            "Start `count = 1` for the anchor and walk the events: `−90°` enter → 2, `0°` enter → 3, `0°` enter → 4, then the exits bring it back down.\n\nThe peak is 4 - that many darts fit in one circle while dart 0 stays on the boundary.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["−90° +1", "0° +1", "0° +1", "0° −1", "0° −1", "90° −1"],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "sweep", index: 2 }],
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "best = 4",
          body: "`best = max(1, 4) = 4`. The anchor at `(-2, 0)` alone already proves four darts fit.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "arcs at the peak",
              entries: [
                { key: "dart 1", value: "[0°, 0°]", state: "found" },
                { key: "dart 2", value: "[0°, 90°]", state: "found" },
                { key: "dart 3", value: "[−90°, 0°]", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "4" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Every anchor agrees → return 4",
          body:
            "By symmetry the other three anchors also peak at 4, so `best` never changes again. Each anchor costs O(n log n) events → O(n² log n) overall.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "O(n² log n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
