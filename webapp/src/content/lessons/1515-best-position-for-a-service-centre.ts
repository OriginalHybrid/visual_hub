import type { Lesson } from "../../lib/types";

export const bestPositionForAServiceCentre: Lesson = {
  question: 1515,
  statement:
    "Given an array `positions` where `positions[i] = [xi, yi]` is the location of the i-th delivery address, return the minimum sum of Euclidean distances from some point on the plane to every address. Answers within 10⁻⁵ of the actual answer are accepted.",
  example: {
    input: "positions = [[0,1],[1,0],[1,2],[2,1]]",
    output: "4.00000",
    explanation: "The unique best centre is (1, 1): each of the four points is exactly 1 away, so the sum is 4.",
  },
  tags: ["Math", "Geometry", "Ternary Search"],
  approaches: [
    {
      id: "hill-climbing",
      name: "Hill climbing with shrinking step",
      tagline: "Start at the centroid and try to step in four directions; keep the step only if it shortens the total, otherwise halve it.",
      time: "O(n × iterations)",
      space: "O(1)",
      pseudocode: [
        "cx, cy = average x, average y",
        "best = total(cx, cy)",
        "delta = max coordinate − min coordinate",
        "while delta > 1e−6:",
        "    for dx, dy in ((0,1), (1,0), (0,−1), (−1,0)):",
        "        cand = (cx + delta·dx, cy + delta·dy)",
        "        d = total(cand)",
        "        if d < best:",
        "            best, cx, cy = d, cand",
        "            break",
        "    else:",
        "        delta /= 2",
        "return best",
      ],
      code: `def get_min_dist_sum(positions):
    def total(px, py):
        return sum(((px - x) ** 2 + (py - y) ** 2) ** 0.5
                   for x, y in positions)

    cx = sum(x for x, _ in positions) / len(positions)
    cy = sum(y for _, y in positions) / len(positions)
    best = total(cx, cy)
    delta = max(max(x, y) for x, y in positions) - min(min(x, y) for x, y in positions)
    while delta > 1e-6:
        for dx, dy in ((0, 1), (1, 0), (0, -1), (-1, 0)):
            cand = (cx + delta * dx, cy + delta * dy)
            d = total(*cand)
            if d < best:
                best, (cx, cy) = d, cand
                break
        else:
            delta /= 2
    return best`,
      steps: [
        {
          title: "Start at the centroid",
          body:
            "The natural first guess is the average of all addresses: `cx = (0+1+1+2)/4 = 1`, `cy = (1+0+2+1)/4 = 1`.\n\nThe centroid balances the points, but it does not necessarily minimise the sum of distances - the loop will try to improve it.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "positions",
              rows: [
                [0, 1],
                [1, 0],
                [1, 2],
                [2, 1],
              ],
              caption: "each row is [x, y]",
            },
            { kind: "vars", items: [{ name: "cx", value: "1.0", state: "new" }, { name: "cy", value: "1.0", state: "new" }] },
          ],
        },
        {
          title: "Total distance at (1, 1)",
          body:
            "Each address is exactly 1 away from (1, 1): `(0,1)`, `(1,0)`, `(1,2)` and `(2,1)` all sit on a diamond of radius 1.\n\nSo `best = 1 + 1 + 1 + 1`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "positions",
              rows: [
                [0, 1],
                [1, 0],
                [1, 2],
                [2, 1],
              ],
              states: { "0,0": "compare", "0,1": "compare", "1,0": "compare", "1,1": "compare", "2,0": "compare", "2,1": "compare", "3,0": "compare", "3,1": "compare" },
              caption: "distance from (1, 1) to each row",
            },
            { kind: "calc", label: "total(1, 1)", left: "total", op: "=", right: "1 + 1 + 1 + 1", result: "4.00" },
          ],
        },
        {
          title: "Initial step: delta = 2",
          body:
            "The largest coordinate across the points is 2 and the smallest is 0, so the first step length is `2 − 0 = 2`. Cautious algorithms start big and shrink only when a move fails.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [{ kind: "calc", label: "delta", left: "2", op: "−", right: "0", result: "2.0" }],
        },
        {
          title: "Try stepping to (1, 3)",
          body:
            "First direction is `(dx, dy) = (0, 1)`, so the candidate is `(1 + 0, 1 + 2) = (1, 3)`. Its distances are `√5, 3, 1, √5`.\n\n`8.47 > best = 4.0`, so this move is rejected.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "vars", label: "distances from (1, 3)", items: [{ name: "to (0,1)", value: "2.236" }, { name: "to (1,0)", value: "3.000" }, { name: "to (1,2)", value: "1.000" }, { name: "to (2,1)", value: "2.236" }] },
            { kind: "calc", label: "total(1, 3)", left: "total", op: "=", right: "2.236 + 3 + 1 + 2.236", result: "8.47", verdictText: "8.47 > 4.00 → reject" },
          ],
        },
        {
          title: "No direction wins → delta = 1",
          body:
            "The other three directions at delta 2 are `(3, 1)`, `(1, -1)` and `(-1, 1)` - by symmetry each also totals 8.47. The `for` loop finishes without a `break`, so its `else` branch runs: `delta /= 2`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              label: "totals at delta = 2",
              items: [
                { name: "(1, 3)", value: "8.47", state: "muted" },
                { name: "(3, 1)", value: "8.47", state: "muted" },
                { name: "(1, -1)", value: "8.47", state: "muted" },
                { name: "(-1, 1)", value: "8.47", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "delta", value: "1.0", state: "new" }] },
          ],
        },
        {
          title: "At delta = 1: still no improvement",
          body:
            "The four candidates are now `(1, 2)`, `(2, 1)`, `(1, 0)`, `(0, 1)`. Each total is `√2 + 2 + 0 + √2 = 4.83`, still worse than 4.00.\n\nAgain nothing is accepted, so `delta` halves to 0.5.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "total(1, 2)", left: "total", op: "=", right: "1.414 + 2 + 0 + 1.414", result: "4.83", verdictText: "4.83 > 4.00 → reject" },
            { kind: "vars", items: [{ name: "delta", value: "0.5", state: "new" }] },
          ],
        },
        {
          title: "Smaller steps: 4.24, then 4.06",
          body:
            "At delta 0.5 the candidates total `4.24`; at delta 0.25 they total `4.06`. They approach 4.00 from above but never beat it.\n\nThis is the signature of a local minimum: every nearby point is worse.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "total at (1, 1.5)", left: "total", op: "=", right: "1.118 + 1.5 + 0.5 + 1.118", result: "4.24", verdictText: "still > 4.00" },
            { kind: "calc", label: "total at (1, 1.25)", left: "total", op: "=", right: "1.031 + 1.25 + 0.75 + 1.031", result: "4.06", verdictText: "still > 4.00" },
          ],
        },
        {
          title: "delta shrinks below 1e−6 → stop",
          body:
            "Every direction keeps losing, so `delta` keeps halving: `0.5, 0.25, 0.125, ...` until it is at most `1e−6` and the `while` condition fails.\n\nNo point within a millionth of (1, 1) is better, so the search certifies (1, 1) as the answer.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [{ kind: "vars", items: [{ name: "delta", value: "≤ 1e−6", state: "muted" }, { name: "centre", value: "(1.0, 1.0)", state: "found" }] }],
        },
        {
          title: "Return 4.0",
          body: "The best total found is the distance sum at the centre, 4.0.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "4.0", sub: "at (1, 1) · O(n × iterations) time · O(1) space" }],
        },
      ],
    },
    {
      id: "nested-ternary-search",
      name: "Nested ternary search",
      tagline: "The distance sum is convex in x and in y, so shrink a 1-D interval on x, solving y optimally at each probe.",
      time: "O(n × 100²)",
      space: "O(1)",
      pseudocode: [
        "total(x, y) = Σ √((x − px)² + (y − py)²)",
        "best_y(x):",
        "    lo, hi = min y, max y",
        "    repeat 100 times:",
        "        m1, m2 = lo + (hi − lo)/3, hi − (hi − lo)/3",
        "        if total(x, m1) < total(x, m2): hi = m2",
        "        else: lo = m1",
        "    return total(x, (lo + hi)/2)",
        "lo, hi = min x, max x",
        "repeat 100 times:",
        "    m1, m2 = lo + (hi − lo)/3, hi − (hi − lo)/3",
        "    if best_y(m1) < best_y(m2): hi = m2",
        "    else: lo = m1",
        "return best_y((lo + hi)/2)",
      ],
      code: `def get_min_dist_sum(positions):
    def total(x, y):
        return sum(((x - px) ** 2 + (y - py) ** 2) ** 0.5 for px, py in positions)

    def best_y(x):
        lo, hi = min(y for _, y in positions), max(y for _, y in positions)
        for _ in range(100):
            m1, m2 = lo + (hi - lo) / 3, hi - (hi - lo) / 3
            if total(x, m1) < total(x, m2): hi = m2
            else: lo = m1
        return total(x, (lo + hi) / 2)

    lo, hi = min(x for x, _ in positions), max(x for x, _ in positions)
    for _ in range(100):
        m1, m2 = lo + (hi - lo) / 3, hi - (hi - lo) / 3
        if best_y(m1) < best_y(m2): hi = m2
        else: lo = m1
    return best_y((lo + hi) / 2)`,
      steps: [
        {
          title: "Two nested 1-D searches",
          body:
            "For a fixed x, the sum of distances as a function of y is convex - a sum of convex functions - so ternary search can find its minimum. The same holds for x once y is optimised, so an outer ternary search wraps an inner one.\n\nThe x and y ranges only need to cover the input points: the optimum never lies outside their bounding box.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "positions",
              rows: [
                [0, 1],
                [1, 0],
                [1, 2],
                [2, 1],
              ],
            },
            { kind: "vars", items: [{ name: "x range", value: "[0, 2]" }, { name: "y range", value: "[0, 2]" }] },
          ],
        },
        {
          title: "Split x at two probes",
          body:
            "A ternary step compares two points one third in from each end. With `lo = 0, hi = 2`: `m1 = 0 + 2/3 = 0.667` and `m2 = 2 − 2/3 = 1.333`.\n\nFor each probe we must first solve the inner y search.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "m1", left: "0", op: "+", right: "(2 − 0)/3", result: "0.667" },
            { kind: "calc", label: "m2", left: "2", op: "−", right: "(2 − 0)/3", result: "1.333" },
          ],
        },
        {
          title: "Inner probe at (0.667, 0.667)",
          body:
            "Inside `best_y(0.667)` the y range [0, 2] is split the same way: `m1 = 0.667`, `m2 = 1.333`.\n\nDistances from (0.667, 0.667) to the four points are `0.745, 0.745, 1.374, 1.374`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "positions",
              rows: [
                [0, 1],
                [1, 0],
                [1, 2],
                [2, 1],
              ],
              states: { "0,0": "compare", "0,1": "compare", "1,0": "compare", "1,1": "compare", "2,0": "compare", "2,1": "compare", "3,0": "compare", "3,1": "compare" },
            },
            { kind: "calc", label: "total(0.667, 0.667)", left: "total", op: "=", right: "0.745 + 0.745 + 1.374 + 1.374", result: "4.238" },
          ],
        },
        {
          title: "Inner probe at (0.667, 1.333)",
          body:
            "The second y probe swaps which points are far and near: distances are `0.745, 1.374, 0.745, 1.374`.\n\nThe total is exactly the same, `4.238` - the diamond is symmetric about y = 1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "total(0.667, 1.333)", left: "total", op: "=", right: "0.745 + 1.374 + 0.745 + 1.374", result: "4.238" },
          ],
        },
        {
          title: "Tie → keep the left part",
          body:
            "The comparison `4.238 < 4.238` is False, so the code takes the `else` branch: `lo = m1 = 0.667`. The y interval becomes [0.667, 2].\n\nOn a tie either side is safe - both contain a minimum of a convex function.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [{ kind: "vars", items: [{ name: "y lo", value: "0.667", state: "new" }, { name: "y hi", value: "2.000" }] }],
        },
        {
          title: "Inner search settles at 4.108",
          body:
            "After 100 rounds the y interval is microscopic; the returned total is at `y = 1.0`: `0.667 + 1.054 + 1.054 + 1.333 = 4.108`.\n\nThat is the best achievable sum for `x = 0.667`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "total(0.667, 1.0)", left: "total", op: "=", right: "0.667 + 1.054 + 1.054 + 1.333", result: "4.108" },
            { kind: "vars", items: [{ name: "best_y(0.667)", value: "4.108", state: "new" }] },
          ],
        },
        {
          title: "Second probe: 4.108 again",
          body:
            "`best_y(1.333) = 4.108` by the mirror symmetry of the diamond. The outer comparison `4.108 < 4.108` is False, so `lo = 0.667`: the x interval becomes [0.667, 2].",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "outer compare", left: "4.108", op: "<", right: "4.108", result: "False", verdictText: "tie → lo = 0.667" },
            { kind: "vars", items: [{ name: "x range", value: "[0.667, 2.000]", state: "new" }] },
          ],
        },
        {
          title: "Round 2: a real comparison",
          body:
            "New probes `m1 = 1.111`, `m2 = 1.556`. Their inner optima are `4.012` and `4.288`, so now `4.012 < 4.288` is True and `hi = 1.556`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "best_y(1.111)", left: "total", op: "=", right: "1.111 + 1.006 + 1.006 + 0.889", result: "4.012" },
            { kind: "calc", label: "best_y(1.556)", left: "total", op: "=", right: "1.556 + 1.144 + 1.144 + 0.444", result: "4.288", verdictText: "4.012 < 4.288 → hi = 1.556" },
          ],
        },
        {
          title: "Round 3: 4.001 vs 4.066",
          body:
            "With x in [0.667, 1.556]: `m1 = 0.963`, `m2 = 1.259`, giving `4.001` and `4.066`.\n\nThe interval keeps collapsing toward the true best x, which the symmetry says is exactly 1.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [{ kind: "calc", label: "outer compare", left: "4.001", op: "<", right: "4.066", result: "True", verdictText: "hi = 1.259" }],
        },
        {
          title: "Converged: x = 1, y = 1",
          body:
            "After 100 rounds `x ≈ 1.000`, and evaluating `best_y` there gives `y ≈ 1.000` with total `1 + 1 + 1 + 1 = 4`.\n\nTernary search spends many evaluations but needs no derivatives and handles the flat regions gracefully.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "final", left: "total(1, 1)", op: "=", right: "1 + 1 + 1 + 1", result: "4.00" },
            { kind: "answer", label: "return", value: "4.0", sub: "O(n × 100²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "weiszfeld",
      name: "Weiszfeld's algorithm",
      tagline: "The geometric median: repeatedly average the points, weighting each one by 1 / distance to the current guess.",
      time: "O(n × iterations)",
      space: "O(1)",
      pseudocode: [
        "centre = average of all positions",
        "repeat:",
        "    num_x = num_y = den = 0",
        "    for x, y in positions:",
        "        d = √((cx − x)² + (cy − y)²)",
        "        num_x += x / d; num_y += y / d; den += 1 / d",
        "    new = (num_x / den, num_y / den)",
        "    moved = d(new, centre) × n",
        "    centre = new",
        "    until moved <= 1e−6",
        "return Σ d(centre, p)",
      ],
      code: `def get_min_dist_sum(positions):
    def dist(a, b):
        return ((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2) ** 0.5

    centre = [sum(x for x, _ in positions) / len(positions),
              sum(y for _, y in positions) / len(positions)]
    while True:
        num_x = num_y = den = 0.0
        for x, y in positions:
            d = dist(centre, (x, y))
            if d > 0:
                num_x += x / d; num_y += y / d; den += 1 / d
        if den == 0:
            break
        new = (num_x / den, num_y / den)
        moved = dist(new, centre) * len(positions)
        centre = new
        if moved <= 1e-6:
            break
    return sum(dist(centre, p) for p in positions)`,
      steps: [
        {
          title: "Start at the centroid",
          body:
            "Weiszfeld's algorithm finds the geometric median - the point minimising the sum of distances. Start from the average point, `(1, 1)`, which is only a first guess.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "positions",
              rows: [
                [0, 1],
                [1, 0],
                [1, 2],
                [2, 1],
              ],
            },
            { kind: "vars", items: [{ name: "centre", value: "(1.0, 1.0)", state: "new" }] },
          ],
        },
        {
          title: "Distance to (0, 1)",
          body:
            "Each point is weighted by `1 / d`: close points pull harder, far points barely matter. Compute the distances first.\n\n`d((1,1),(0,1)) = √(1² + 0²) = 1.00`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "positions",
              rows: [
                [0, 1],
                [1, 0],
                [1, 2],
                [2, 1],
              ],
              states: { "0,0": "compare", "0,1": "compare" },
            },
            { kind: "calc", label: "d to point 0", left: "√(1² + 0²)", op: "=", right: "√1", result: "1.00" },
          ],
        },
        {
          title: "Distance to (1, 0)",
          body: "`d((1,1),(1,0)) = √(0² + 1²) = 1.00` - the second point is also one unit away.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "positions",
              rows: [
                [0, 1],
                [1, 0],
                [1, 2],
                [2, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "compare", "1,1": "compare" },
            },
            { kind: "calc", label: "d to point 1", left: "√(0² + 1²)", op: "=", right: "√1", result: "1.00" },
          ],
        },
        {
          title: "The last two distances",
          body:
            "`d((1,1),(1,2)) = 1.00` and `d((1,1),(2,1)) = 1.00`. All four distances are equal - a very symmetric configuration.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "positions",
              rows: [
                [0, 1],
                [1, 0],
                [1, 2],
                [2, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited", "2,0": "compare", "2,1": "compare", "3,0": "compare", "3,1": "compare" },
            },
            {
              kind: "vars",
              label: "distances",
              items: [
                { name: "d0", value: "1.00" },
                { name: "d1", value: "1.00" },
                { name: "d2", value: "1.00" },
                { name: "d3", value: "1.00" },
              ],
            },
          ],
        },
        {
          title: "Accumulate the weighted sums",
          body:
            "`num_x = Σ x/d = 0 + 1 + 1 + 2 = 4`, `num_y = Σ y/d = 1 + 0 + 2 + 1 = 4`, and `den = Σ 1/d = 4`.\n\nBecause every weight is 1, this is just the plain average of the coordinates.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "num_x", value: "4.0" },
                { name: "num_y", value: "4.0" },
                { name: "den", value: "4.0" },
              ],
            },
          ],
        },
        {
          title: "Reweighted average = (1, 1)",
          body:
            "`new = (num_x / den, num_y / den) = (4/4, 4/4) = (1, 1)`.\n\nIn general a point far away gets a small weight and barely moves the average - this is why the iterate slides toward the median.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "new_x", left: "4.0", op: "/", right: "4.0", result: "1.0" },
            { kind: "calc", label: "new_y", left: "4.0", op: "/", right: "4.0", result: "1.0" },
          ],
        },
        {
          title: "How far did the centre move?",
          body:
            "`moved = d(new, centre) × n = 0 × 4 = 0`. The scale factor `n` turns the shift into a bound on how much the total distance can still change.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [{ kind: "calc", label: "moved", left: "0", op: "×", right: "4", result: "0" }],
        },
        {
          title: "0 ≤ 1e−6 → converged",
          body:
            "The shift is at most `1e−6`, so the loop breaks immediately.\n\nFor a configuration symmetric about its centre, the centroid already **is** the geometric median - the iteration confirms it instead of moving.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [{ kind: "vars", items: [{ name: "moved ≤ 1e−6", value: "True → stop", state: "found" }, { name: "centre", value: "(1.0, 1.0)", state: "found" }] }],
        },
        {
          title: "Return the total distance",
          body:
            "Sum the distances from the final centre to every point: `1 + 1 + 1 + 1 = 4`. Weiszfeld typically needs only a handful of iterations, far fewer than a full ternary grid.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            { kind: "calc", label: "total", left: "1 + 1 + 1 + 1", op: "=", right: "4", result: "4.0" },
            { kind: "answer", label: "return", value: "4.0", sub: "geometric median at (1, 1) · O(n × iterations)" },
          ],
        },
      ],
    },
  ],
};
