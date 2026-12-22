import type { Lesson } from "../../lib/types";

export const minimumTimeForKVirusVariantsToSpread: Lesson = {
  question: 1956,
  statement:
    "There are `n` unique virus variants on an infinite 2D grid: `points[i] = [xi, yi]` is where variant `i` starts on day 0. Every day, each infected cell spreads its variant to the four neighboring cells (up, down, left, right). Given `k`, return the minimum number of days until some point contains at least `k` different variants.",
  example: {
    input: "points = [[1,1],[6,1]], k = 2",
    output: "3",
    explanation: "On day 3, (3,1) is 2 steps from (1,1) and 3 steps from (6,1) - and (4,1) works too.",
  },
  tags: ["Array", "Binary Search", "Geometry", "Line Sweep"],
  approaches: [
    {
      id: "brute-scan",
      name: "Scan every day, every point",
      tagline: "Grow the diamonds one day at a time and test every grid point until k variants overlap.",
      time: "O(D · A · n)",
      space: "O(1)",
      pseudocode: [
        "for d in 0, 1, 2, ...:",
        "    for each point p in the bounding box of points:",
        "        reach = number of variants within Manhattan distance d of p",
        "        if reach >= k: return d",
        "    # nothing found today: try d + 1",
      ],
      code: `def min_days(points, k):
    xs = [x for x, _ in points]
    ys = [y for _, y in points]
    d = 0
    while True:
        for x in range(min(xs), max(xs) + 1):
            for y in range(min(ys), max(ys) + 1):
                reach = sum(1 for px, py in points
                            if abs(px - x) + abs(py - y) <= d)
                if reach >= k:
                    return d
        d += 1`,
      steps: [
        {
          title: "Day 0: each variant is one cell",
          body:
            "After `d` days a variant can reach exactly the cells within Manhattan distance `d` of its origin - a diamond that grows one ring per day. On day 0 the diamond is just the origin cell.\n\nWe only test cells inside the bounding box of the origins: moving a test point toward that box never increases its distance to any origin.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["", "", "", "", "", "", "", ""],
                ["", "A", "", "", "", "", "B", ""],
                ["", "", "", "", "", "", "", ""],
              ],
              states: { "1,1": "found", "1,6": "found" },
              caption: "rows: y = 0..2 · columns: x = 0..7",
            },
            { kind: "vars", items: [{ name: "d", value: "0" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "Test (1,1): only A is in reach",
          body:
            "Distance to variant A is `|1−1| + |1−1| = 0 ≤ 0`, but distance to B is `|1−6| + |1−1| = 5 > 0`. So `reach = 1` - not enough for k = 2.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["", "", "", "", "", "", "", ""],
                ["", "A", "", "", "", "", "B", ""],
                ["", "", "", "", "", "", "", ""],
              ],
              states: { "1,1": "compare", "1,6": "found" },
              caption: "testing the cell (1,1)",
            },
            {
              kind: "calc",
              label: "distance to B",
              left: "|1−6|",
              op: "+",
              right: "|1−1|",
              result: "5",
              verdict: "too-big",
              verdictText: "5 > d = 0 → B out of reach",
            },
            { kind: "vars", items: [{ name: "reach", value: "1" }] },
          ],
        },
        {
          title: "No cell has both → next day",
          body:
            "Every cell on day 0 is within reach of at most one variant, so the inner loops finish without returning and `d` grows to 1.\n\nThe same test then repeats for every cell, every day.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["", "", "", "", "", "", "", ""],
                ["", "A", "", "", "", "", "B", ""],
                ["", "", "", "", "", "", "", ""],
              ],
              states: { "1,1": "found", "1,6": "found" },
              caption: "no cell reaches 2 variants on day 0",
            },
            { kind: "vars", items: [{ name: "d", value: "1" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "Days 1 and 2: diamonds stay apart",
          body:
            "The origins are 5 apart, and a cell shared by two diamonds needs both distances ≤ d, so `2d ≥ 5` is required.\n\nWith `d = 2`: 2 × 2 = 4 < 5 - still no shared cell.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "max reach of two diamonds",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "too-small",
              verdictText: "4 < 5 → no overlap at d = 2",
            },
            { kind: "vars", items: [{ name: "d", value: "2" }, { name: "gap", value: "5" }] },
          ],
        },
        {
          title: "Day 3: (3,1) reaches both",
          body:
            "Try the cell (3,1). To A: `|3−1| + |1−1| = 2`. To B: `|3−6| + |1−1| = 3`. Both are ≤ 3, so this cell contains both variants.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["", "", "", "", "", "", "", ""],
                ["", "A", "", "", "", "", "B", ""],
                ["", "", "", "", "", "", "", ""],
              ],
              states: { "1,1": "found", "1,3": "active", "1,6": "found" },
              caption: "testing the cell (3,1) on day 3",
            },
            {
              kind: "calc",
              label: "distance to A",
              left: "|3−1|",
              op: "+",
              right: "|1−1|",
              result: "2",
              verdict: "match",
              verdictText: "2 ≤ d = 3",
            },
            {
              kind: "calc",
              label: "distance to B",
              left: "|3−6|",
              op: "+",
              right: "|1−1|",
              result: "3",
              verdict: "match",
              verdictText: "3 ≤ d = 3",
            },
            { kind: "vars", items: [{ name: "reach", value: "2" }] },
          ],
        },
        {
          title: "reach = k → return 3",
          body:
            "`reach = 2 >= k`, so the function returns the current day: 3. It is minimal because days 0-2 were fully checked.\n\nThat is the literal solution - correct, but it tests every cell of the box on every day.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(D · A · n) time · O(1) space" }],
        },
      ],
    },
    {
      id: "binary-search-corners",
      name: "Binary search + corner candidates",
      tagline: "Rotate 45°, binary search the days, and test only the corners where squares could meet.",
      time: "O(n³ log C)",
      space: "O(n)",
      pseudocode: [
        "pts = [(x + y, x - y) for each point]        # rotate 45°",
        "lo, hi = 0, ceil(max(u-range, v-range) / 2)",
        "while lo < hi:",
        "    d = (lo + hi) // 2",
        "    if can_meet(d): hi = d",
        "    else: lo = d + 1",
        "return lo",
        "",
        "can_meet(d):",
        "    for u in {u_i - d, u_i + d}:",
        "        for v in {v_j - d, v_j + d}:",
        "            if #{i: max(|u_i - u|, |v_i - v|) <= d} >= k: return True",
        "    return False",
      ],
      code: `def min_days(points, k):
    pts = [(x + y, x - y) for x, y in points]
    us = [u for u, _ in pts]
    vs = [v for _, v in pts]
    lo, hi = 0, (max(max(us) - min(us), max(vs) - min(vs)) + 1) // 2
    while lo < hi:
        d = (lo + hi) // 2
        if can_meet(us, vs, k, d):
            hi = d
        else:
            lo = d + 1
    return lo

def can_meet(us, vs, k, d):
    us_edges = {u + s * d for u in us for s in (-1, 1)}
    vs_edges = {v + s * d for v in vs for s in (-1, 1)}
    for u in us_edges:
        for v in vs_edges:
            reach = sum(max(abs(a - u), abs(b - v)) <= d
                        for a, b in zip(us, vs))
            if reach >= k:
                return True
    return False`,
      steps: [
        {
          title: "Rotate every point 45°",
          body:
            "Set `u = x + y` and `v = x - y`. This 45° rotation (scaled by 2) turns Manhattan distance into Chebyshev distance: `|x1−x2| + |y1−y2| = max(|u1−u2|, |v1−v2|)`.\n\nSo the diamond a variant reaches in `d` days becomes an axis-aligned square: `u ∈ [u_i−d, u_i+d]` and `v ∈ [v_i−d, v_i+d]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "points → rotated",
              entries: [
                { key: "(1,1)", value: "(2, 0)" },
                { key: "(6,1)", value: "(7, 5)" },
              ],
            },
            {
              kind: "calc",
              label: "u = x + y",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "and v = x − y = 0",
            },
          ],
        },
        {
          title: "Binary search the number of days",
          body:
            "If k squares overlap on day `d`, they still overlap on day `d+1` - squares only grow. That monotonicity is what makes binary search valid.\n\nUpper bound: half the larger span, `ceil(max(u-range, v-range) / 2)`. Here both ranges are 5.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "hi = ceil(max range / 2)",
              left: "(5 + 1)",
              op: "//",
              right: "2",
              result: "3",
            },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "3" }] },
          ],
        },
        {
          title: "d = 1: the squares miss",
          body:
            "At `d = 1` the squares are A: u[1,3], v[−1,1] and B: u[6,8], v[4,6]. The best corner candidate is (3,1) - the closest edges - yet B is still 4 away in Chebyshev distance.\n\nSo `reach = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "day-1 squares",
              entries: [
                { key: "A", value: "u[1, 3] · v[−1, 1]" },
                { key: "B", value: "u[6, 8] · v[4, 6]" },
              ],
            },
            {
              kind: "calc",
              label: "|u_B − u| at (3, 1)",
              left: "7",
              op: "−",
              right: "3",
              result: "4",
            },
            {
              kind: "calc",
              label: "|v_B − v| at (3, 1)",
              left: "5",
              op: "−",
              right: "1",
              result: "4",
              verdict: "too-big",
              verdictText: "max(4, 4) = 4 > d = 1",
            },
            { kind: "vars", items: [{ name: "reach", value: "1" }] },
          ],
        },
        {
          title: "d = 1 fails → lo = 2",
          body:
            "`can_meet(1)` is false, so the answer is strictly larger: `lo = d + 1 = 2`. The search range is now [2, 3].",
          pseudoLine: 6,
          codeLine: 11,
          visual: [{ kind: "vars", items: [{ name: "lo", value: "2" }, { name: "hi", value: "3" }, { name: "d tried", value: "1" }] }],
        },
        {
          title: "d = 2: still no overlap",
          body:
            "Now A: u[0,4], v[−2,2] and B: u[5,9], v[3,7]. The best corner (4,2) is 3 away from B - and 2 away from A - so `reach = 1` again.\n\nOne more day is not enough.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "day-2 squares",
              entries: [
                { key: "A", value: "u[0, 4] · v[−2, 2]" },
                { key: "B", value: "u[5, 9] · v[3, 7]" },
              ],
            },
            {
              kind: "calc",
              label: "|u_B − u| at (4, 2)",
              left: "7",
              op: "−",
              right: "4",
              result: "3",
            },
            {
              kind: "calc",
              label: "|v_B − v| at (4, 2)",
              left: "5",
              op: "−",
              right: "2",
              result: "3",
              verdict: "too-big",
              verdictText: "max(3, 3) = 3 > d = 2",
            },
            { kind: "vars", items: [{ name: "reach", value: "1" }] },
          ],
        },
        {
          title: "d = 2 fails → lo = 3",
          body: "Again no meeting point, so `lo` moves up. Now `lo = hi = 3` and the next midpoint is 3.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [{ kind: "vars", items: [{ name: "lo", value: "3" }, { name: "hi", value: "3" }, { name: "d tried", value: "2" }] }],
        },
        {
          title: "d = 3: the squares overlap",
          body:
            "A: u[−1,5], v[−3,3] and B: u[4,10], v[2,8]. The corner (4,2) is inside both: `max(2, 2) = 2 ≤ 3` from A and `max(3, 3) = 3 ≤ 3` from B.\n\n`reach = 2 >= k`. In original coordinates the meeting cell is (3,1): `x = (u+v)/2 = 3`, `y = (u−v)/2 = 1`.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "day-3 squares",
              entries: [
                { key: "A", value: "u[−1, 5] · v[−3, 3]" },
                { key: "B", value: "u[4, 10] · v[2, 8]" },
              ],
            },
            {
              kind: "calc",
              label: "|u_B − u| at (4, 2)",
              left: "7",
              op: "−",
              right: "4",
              result: "3",
              verdict: "match",
              verdictText: "3 ≤ d = 3",
            },
            {
              kind: "calc",
              label: "|v_B − v| at (4, 2)",
              left: "5",
              op: "−",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "3 ≤ d = 3",
            },
            { kind: "vars", items: [{ name: "to A", value: "max(2, 2) = 2" }, { name: "reach", value: "2" }] },
          ],
        },
        {
          title: "hi = 3 → answer 3",
          body:
            "`can_meet(3)` is true, so `hi = 3`. Now `lo == hi` and the loop ends, returning 3.\n\nEach check only computes distances between O(n²) candidate corners and the n variants - no grid is ever materialized.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n³ log C) time · O(n) space" }],
        },
      ],
    },
    {
      id: "binary-search-sweep",
      name: "Binary search + line sweep",
      tagline: "Same rotated squares, but count how many cover each y with a sweep instead of testing corners.",
      time: "O(n² log C)",
      space: "O(n)",
      pseudocode: [
        "pts = [(x + y, x - y) for each point]",
        "lo, hi = 0, ceil(max(u-range, v-range) / 2)",
        "while lo < hi:",
        "    d = (lo + hi) // 2",
        "    if can_meet(d): hi = d",
        "    else: lo = d + 1",
        "return lo",
        "",
        "can_meet(d):",
        "    events = +1 / -1 corner events for every square",
        "    ys = sorted set of all y0 and y1+1",
        "    for each group of events with the same x:",
        "        apply the group to delta[y]",
        "        cover = running sum of delta over ys",
        "        if max(cover) >= k: return True",
        "    return False",
      ],
      code: `def min_days(points, k):
    pts = [(x + y, x - y) for x, y in points]
    us = [u for u, _ in pts]
    vs = [v for _, v in pts]
    lo, hi = 0, (max(max(us) - min(us), max(vs) - min(vs)) + 1) // 2
    while lo < hi:
        d = (lo + hi) // 2
        if can_meet(pts, k, d):
            hi = d
        else:
            lo = d + 1
    return lo

def can_meet(pts, k, d):
    events, ys = [], set()
    for u, v in pts:
        events += [(u - d, v - d, 1), (u - d, v + d + 1, -1),
                   (u + d + 1, v - d, -1), (u + d + 1, v + d + 1, 1)]
        ys.update((v - d, v + d + 1))
    ys = sorted(ys)
    delta = {y: 0 for y in ys}
    events.sort()
    for i, (x, y, dv) in enumerate(events):
        delta[y] += dv
        if i + 1 < len(events) and events[i + 1][0] == x:
            continue
        cover = 0
        for y in ys:
            cover += delta[y]
            if cover >= k:
                return True
    return False`,
      steps: [
        {
          title: "Rotate and set the bounds",
          body:
            "Same rotation as before: each variant becomes a point `(u, v)`, and its day-`d` reach is the square `[u−d, u+d] × [v−d, v+d]`.\n\nThe binary search range is unchanged: `lo = 0`, `hi = ceil(5 / 2) = 3`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "points → rotated",
              entries: [
                { key: "(1,1)", value: "(2, 0)" },
                { key: "(6,1)", value: "(7, 5)" },
              ],
            },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "3" }] },
          ],
        },
        {
          title: "d = 1: no square overlap",
          body:
            "At `d = 1` the squares are A: u[1,3], v[−1,1] and B: u[6,8], v[4,6]. The sweep never has two active squares at the same y, so the maximum coverage is 1.\n\n`can_meet(1)` is false.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "day-1 squares",
              entries: [
                { key: "A", value: "u[1, 3] · v[−1, 1]" },
                { key: "B", value: "u[6, 8] · v[4, 6]" },
              ],
            },
            { kind: "vars", items: [{ name: "max cover", value: "1" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "d = 2: gap of 1 → lo = 3",
          body:
            "At `d = 2`, A covers u[0,4] and B covers u[5,9]: the closest edges are 5 and 4. The v ranges leave the same gap, 3 − 2 = 1. Closed intervals that are 1 apart never share a point.\n\nSo `lo = d + 1 = 3`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "u gap",
              left: "5",
              op: "−",
              right: "4",
              result: "1",
              verdict: "too-big",
              verdictText: "gap > 0 → still disjoint",
            },
            { kind: "vars", items: [{ name: "lo", value: "3" }, { name: "hi", value: "3" }] },
          ],
        },
        {
          title: "d = 3: build the events",
          body:
            "For each square, add +1 where it starts and -1 one step past where it ends, on both axes. These are the 2D difference events at the corners of each square.\n\nGrouped by x: x = −1 starts A, x = 4 starts B, x = 6 ends A, x = 11 ends B.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "events (x → y deltas)",
              entries: [
                { key: "x = −1", value: "+1 @ y −3 · −1 @ y 4", state: "new" },
                { key: "x = 4", value: "+1 @ y 2 · −1 @ y 9", state: "new" },
                { key: "x = 6", value: "−1 @ y −3 · +1 @ y 4" },
                { key: "x = 11", value: "−1 @ y 2 · +1 @ y 9" },
              ],
            },
            { kind: "array", label: "ys (compressed)", values: [-3, 2, 4, 9] },
          ],
        },
        {
          title: "Sweep x = −1: coverage 1",
          body:
            "Apply A's start: y = −3 gains +1 and y = 4 gains −1. Scanning the sorted ys as a running sum gives the coverage at every y.\n\nMaximum is 1, so no point is covered twice yet.",
          pseudoLine: 14,
          codeLine: 29,
          visual: [
            { kind: "array", label: "coverage at each y", values: [1, 1, 0, 0], indexLabels: [-3, 2, 4, 9] },
            { kind: "vars", items: [{ name: "max cover", value: "1" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "Sweep x = 4: coverage 2 → true",
          body:
            "Now B starts: y = 2 gains +1 and y = 9 gains −1. The running sum becomes 1, 1 + 1 = 2, 1, 0 - the y = 2 line is inside both squares.\n\n`max(cover) = 2 >= k`, so `can_meet(3)` returns True and `hi` becomes 3.",
          pseudoLine: 15,
          codeLine: 30,
          visual: [
            { kind: "array", label: "coverage at each y", values: [1, 2, 1, 0], indexLabels: [-3, 2, 4, 9], states: { 1: "found" } },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "2 ≥ k = 2" },
          ],
        },
        {
          title: "hi = 3 → answer 3",
          body:
            "`lo` was already 3 and `hi` is now 3, so the loop ends and returns 3.\n\nThe sweep examines each event once; a segment tree that stores range-add / global-max would make each check O(n log n) instead of O(n²) - that is the reference's competitive variant.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n² log C) time · O(n) space" }],
        },
      ],
    },
  ],
};
