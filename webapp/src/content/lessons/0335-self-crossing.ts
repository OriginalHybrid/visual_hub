import type { Lesson } from "../../lib/types";

export const selfCrossing: Lesson = {
  question: 335,
  statement:
    "You start at the point `(0, 0)` and walk `distance[0]` meters north, then `distance[1]` meters west, then `distance[2]` meters south, then `distance[3]` meters east, and so on, cycling through north → west → south → east. Return `true` if the path crosses itself - if any edge intersects or touches another edge.",
  example: {
    input: "distance = [2, 1, 1, 2]",
    output: "true",
    explanation:
      "The east edge at y = 1 cuts the north edge at (0, 1). For [1, 2, 3, 4] the spiral only expands, so the answer there is false.",
  },
  tags: ["Array", "Math", "Geometry"],
  approaches: [
    {
      id: "segment-intersection",
      name: "Record segments, test every pair",
      tagline: "Walk the path, keep every edge, and check all non-adjacent pairs for overlap.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dirs = north, west, south, east",
        "walk distance, build segs = (x1, y1, x2, y2)",
        "for i in 0..n-1:",
        "    for j in i+2..n-1:      # neighbours share an endpoint",
        "        if x-ranges overlap and y-ranges overlap:",
        "            return True",
        "return False",
      ],
      code: `def is_self_crossing(distance):
    dirs = [(0, 1), (-1, 0), (0, -1), (1, 0)]
    x = y = 0
    segs = []
    for i, d in enumerate(distance):
        dx, dy = dirs[i % 4]
        segs.append((x, y, x + dx * d, y + dy * d))
        x, y = x + dx * d, y + dy * d
    for i in range(len(segs)):
        for j in range(i + 2, len(segs)):
            a, b = segs[i], segs[j]
            x_hit = max(a[0], a[2]) >= min(b[0], b[2]) and max(b[0], b[2]) >= min(a[0], a[2])
            y_hit = max(a[1], a[3]) >= min(b[1], b[3]) and max(b[1], b[3]) >= min(a[1], a[3])
            if x_hit and y_hit:
                return True
    return False`,
      steps: [
        {
          title: "Walk first, record every edge",
          body:
            "Directions cycle north → west → south → east. Starting at `(0, 0)`, each move produces one axis-aligned segment.\n\n`[2, 1, 1, 2]` gives: north 2 to `(0, 2)`, west 1 to `(-1, 2)`, south 1 to `(-1, 1)`, east 2 to `(1, 1)`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "the path",
              rows: [
                ["┐", "┘", "·"],
                ["└", "┼", "E"],
                ["·", "S", "·"],
              ],
              states: { "1,1": "found", "2,1": "active", "1,2": "active" },
              caption: "S = start (0,0), E = end (1,1), ┼ = an edge crossing",
            },
            {
              kind: "hash",
              label: "segs",
              entries: [
                { key: "seg0 N", value: "(0,0) → (0,2)" },
                { key: "seg1 W", value: "(0,2) → (-1,2)" },
                { key: "seg2 S", value: "(-1,2) → (-1,1)" },
                { key: "seg3 E", value: "(-1,1) → (1,1)" },
              ],
            },
          ],
        },
        {
          title: "First non-adjacent pair: seg0 vs seg2",
          body:
            "Consecutive segments share an endpoint by construction, so only pairs at least two apart can cross. The loops start with `i = 0, j = 2`.\n\nCompare their x-ranges first: seg0 spans `x ∈ [0, 0]`, seg2 spans `x ∈ [-1, -1]`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "segs",
              entries: [
                { key: "seg0 N", value: "(0,0) → (0,2)", state: "active" },
                { key: "seg1 W", value: "(0,2) → (-1,2)", state: "muted" },
                { key: "seg2 S", value: "(-1,2) → (-1,1)", state: "active" },
                { key: "seg3 E", value: "(-1,1) → (1,1)", state: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "max(seg0.x) ≥ min(seg2.x)",
              left: "0",
              op: "≥",
              right: "-1",
              result: "True",
            },
            {
              kind: "calc",
              label: "max(seg2.x) ≥ min(seg0.x)",
              left: "-1",
              op: "≥",
              right: "0",
              result: "False",
            },
          ],
        },
        {
          title: "x-ranges miss → skip the pair",
          body:
            "Both x checks must hold, and the second one failed: the segments live in different x columns. `x_hit = False`, so the `if` can never fire - there is no need to look at y at all.\n\nAdvance `j` to 3.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "segs",
              entries: [
                { key: "seg0 N", value: "(0,0) → (0,2)", state: "active" },
                { key: "seg2 S", value: "(-1,2) → (-1,1)", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x_hit", value: "False", state: "muted" },
                { name: "y_hit", value: "not needed", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Next pair: seg0 vs seg3",
          body:
            "Now `i = 0, j = 3`: the north edge against the east edge. seg0 spans `x ∈ [0, 0]` and seg3 spans `x ∈ [-1, 1]`.\n\nCheck the x-ranges: `0 ≥ -1` and `1 ≥ 0`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "segs",
              entries: [
                { key: "seg0 N", value: "(0,0) → (0,2)", state: "active" },
                { key: "seg3 E", value: "(-1,1) → (1,1)", state: "active" },
              ],
            },
            {
              kind: "calc",
              label: "max(seg0.x) ≥ min(seg3.x)",
              left: "0",
              op: "≥",
              right: "-1",
              result: "True",
            },
            {
              kind: "calc",
              label: "max(seg3.x) ≥ min(seg0.x)",
              left: "1",
              op: "≥",
              right: "0",
              result: "True",
            },
          ],
        },
        {
          title: "y-ranges overlap too",
          body:
            "y-ranges: seg0 spans `y ∈ [0, 2]`, seg3 spans `y ∈ [1, 1]`. Compute `2 ≥ 1` and `1 ≥ 0` - both true, so the two segments share the point `(0, 1)`.\n\nFor axis-aligned segments, overlapping bounding boxes on both axes is exactly intersection.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "segs",
              entries: [
                { key: "seg0 N", value: "(0,0) → (0,2)", state: "active" },
                { key: "seg3 E", value: "(-1,1) → (1,1)", state: "active" },
              ],
            },
            {
              kind: "calc",
              label: "max(seg0.y) ≥ min(seg3.y)",
              left: "2",
              op: "≥",
              right: "1",
              result: "True",
            },
            {
              kind: "calc",
              label: "max(seg3.y) ≥ min(seg0.y)",
              left: "1",
              op: "≥",
              right: "0",
              result: "True",
            },
            {
              kind: "vars",
              items: [
                { name: "x_hit", value: "True", state: "found" },
                { name: "y_hit", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "`x_hit and y_hit` → return `True`. The path crosses itself at `(0, 1)`.\n\nFor `[1, 2, 3, 4]` every pair of segments misses and the answer is `False` - the spiral just keeps expanding.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "the path",
              rows: [
                ["┐", "┘", "·"],
                ["└", "┼", "E"],
                ["·", "S", "·"],
              ],
              states: { "1,1": "found" },
              caption: "seg3 (east) meets seg0 (north) at (0, 1)",
            },
            { kind: "answer", label: "return", value: "True", sub: "seg0 ∩ seg3 at (0, 1)" },
          ],
        },
      ],
    },
    {
      id: "case-analysis",
      name: "Case analysis",
      tagline: "A spiral can only cut itself in three shapes: turning in, touching back, or cutting out again.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i in 3..n-1:",
        "    # case 1: the new edge reaches the edge 3 steps back",
        "    if x[i] >= x[i-2] and x[i-3] >= x[i-1]: return True",
        "    # case 2: it lands exactly on the edge 4 steps back",
        "    if i >= 4 and x[i-1] == x[i-3] and x[i] + x[i-4] >= x[i-2]: return True",
        "    # case 3: it cuts back out through the edge 5 steps back",
        "    if i >= 5 and x[i-4] <= x[i-2] and x[i] + x[i-4] >= x[i-2] and x[i-1] <= x[i-3] and x[i-5] + x[i-1] >= x[i-3]: return True",
        "return False",
      ],
      code: `def is_self_crossing(x):
    for i in range(3, len(x)):
        if x[i] >= x[i - 2] and x[i - 3] >= x[i - 1]:
            return True
        if i >= 4 and x[i - 1] == x[i - 3] and x[i] + x[i - 4] >= x[i - 2]:
            return True
        if (i >= 5 and x[i - 4] <= x[i - 2] and x[i] + x[i - 4] >= x[i - 2]
                and x[i - 1] <= x[i - 3] and x[i - 5] + x[i - 1] >= x[i - 3]):
            return True
    return False`,
      steps: [
        {
          title: "The fourth edge can hit the first",
          body:
            "Check cases as the path grows. From `i = 3` on, in a spiral walk the first crossing always involves the edge 3, 4 or 5 steps back - nearer edges share an endpoint, farther ones are already enclosed.\n\nStart with `[2, 1, 1, 2]` at `i = 3`, the fourth move (east).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [2, 1, 1, 2],
              indexLabels: ["N", "W", "S", "E"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              caption: "each cell also shows its walking direction",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "cases to test", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Gather the case-1 side lengths",
          body:
            "Case 1 is the spiral turning inward. It needs four lengths, read straight off the array before any test: `x[i] = 2`, `x[i-2] = 1`, `x[i-3] = 2`, `x[i-1] = 1`.\n\n`x[i-2]` and `x[i-3]` are the old edge and its offset; `x[i]` and `x[i-1]` are the new edge and its offset.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [2, 1, 1, 2],
              indexLabels: ["N", "W", "S", "E"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "active" },
              pointers: [
                { name: "i-3", index: 0 },
                { name: "i-2", index: 1 },
                { name: "i-1", index: 2 },
                { name: "i", index: 3 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x[i]", value: "2" },
                { name: "x[i-2]", value: "1" },
                { name: "x[i-3]", value: "2" },
                { name: "x[i-1]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "First check: x[i] ≥ x[i-2]",
          body:
            "The new east edge must be long enough to reach the column of the first edge: `2 ≥ 1` → true.\n\nCompute each half of the condition separately.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [2, 1, 1, 2],
              indexLabels: ["N", "W", "S", "E"],
              states: { 1: "compare", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "2", op: "≥", right: "1", result: "True" },
          ],
        },
        {
          title: "Second check: x[i-3] ≥ x[i-1]",
          body:
            "And the first edge must be long enough to reach the row of the new one: `2 ≥ 1` → true.\n\n`x[i-3]` is the old edge's length and `x[i-1]` is the gap between the two parallel edges.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [2, 1, 1, 2],
              indexLabels: ["N", "W", "S", "E"],
              states: { 0: "compare", 2: "compare", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "2", op: "≥", right: "1", result: "True" },
          ],
        },
        {
          title: "Both hold: the edges cross",
          body:
            "`true and true` → the fourth edge cuts the first one, at `(0, 1)`. The function would `return True` right here.\n\n`≥` and not `>` on purpose: touching counts as crossing.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "the path",
              rows: [
                ["┐", "┘", "·"],
                ["└", "┼", "E"],
                ["·", "S", "·"],
              ],
              states: { "1,1": "found" },
              caption: "the east edge (i = 3) cuts the north edge (i-3 = 0)",
            },
            {
              kind: "vars",
              items: [{ name: "case 1", value: "true and true → return True", state: "found" }],
            },
          ],
        },
        {
          title: "Case 2: landing on an old edge",
          body:
            "The second shape: after a spiral, a segment can come back onto the same line as the edge 4 steps back. Take `[1, 1, 2, 1, 1]` at `i = 4`.\n\nIt crosses only when the new edge lands exactly on the old line (`x[i-1] == x[i-3]`) and reaches it (`x[i] + x[i-4] >= x[i-2]`).",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [1, 1, 2, 1, 1],
              indexLabels: ["N", "W", "S", "E", "N"],
              states: { 0: "muted", 1: "compare", 2: "muted", 3: "compare", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True" },
            { kind: "calc", left: "1 + 1", op: "≥", right: "2", result: "True" },
            {
              kind: "vars",
              items: [{ name: "note", value: "== matters: an offset would miss the line", state: "muted" }],
            },
          ],
        },
        {
          title: "Case 3: cutting back out",
          body:
            "The third shape: the spiral turns back outward and a long segment cuts through the edge 5 steps back. Take `[1, 1, 2, 2, 1, 1]` at `i = 5`.\n\nFour inequalities must all hold - each side length is worked out first:",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [1, 1, 2, 2, 1, 1],
              indexLabels: ["N", "W", "S", "E", "N", "W"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare", 4: "compare", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "vars",
              label: "case 3 conditions",
              items: [
                { name: "x[i-4] ≤ x[i-2]", value: "1 ≤ 2 · true" },
                { name: "x[i] + x[i-4] ≥ x[i-2]", value: "1 + 1 ≥ 2 · true" },
                { name: "x[i-1] ≤ x[i-3]", value: "1 ≤ 2 · true" },
                { name: "x[i-5] + x[i-1] ≥ x[i-3]", value: "1 + 1 ≥ 2 · true" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "For `[2, 1, 1, 2]` case 1 fires at `i = 3`, so `return True` is the answer. A path that never satisfies any case - like the expanding spiral `[1, 2, 3, 4]` - falls through to the final `return False`.\n\nThe scan is one pass with a constant number of comparisons per edge: O(n) time, O(1) space.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [2, 1, 1, 2],
              indexLabels: ["N", "W", "S", "E"],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "case 1 fires at i = 3 · O(1) space" },
          ],
        },
      ],
    },
  ],
};
