import type { Lesson } from "../../lib/types";

export const perfectRectangle: Lesson = {
  question: 391,
  statement:
    "Given `rectangles` where `rectangles[i] = [x1, y1, x2, y2]` is an axis-aligned rectangle with bottom-left `(x1, y1)` and top-right `(x2, y2)`, return `true` if the rectangles together form an exact cover of a rectangular region - no overlaps, no gaps, one solid rectangle.",
  example: {
    input: "rectangles = [[1,1,3,3],[3,1,4,2],[3,2,4,4],[1,3,3,4]]",
    output: "true",
    explanation:
      "The four rectangles tile the 3 × 3 square [1,4] × [1,4] exactly - their areas 4 + 1 + 2 + 2 sum to 9 = 3 × 3.",
  },
  tags: ["Array", "Line Sweep", "Hash Table"],
  approaches: [
    {
      id: "pairwise-overlap",
      name: "Area + pairwise overlap",
      tagline: "One bounding box, one area sum, then prove no two rectangles overlap.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "find bounding box: left, bottom, right, top",
        "area = sum of (x2-x1) * (y2-y1) over all rectangles",
        "if area != (right-left) * (top-bottom): return False",
        "for each pair (a, b):",
        "    if a and b overlap: return False",
        "return True",
      ],
      code: `def is_rectangle_cover(rectangles):
    left = min(r[0] for r in rectangles)
    bottom = min(r[1] for r in rectangles)
    right = max(r[2] for r in rectangles)
    top = max(r[3] for r in rectangles)

    area = 0
    for x1, y1, x2, y2 in rectangles:
        area += (x2 - x1) * (y2 - y1)
    if area != (right - left) * (top - bottom):
        return False

    for i in range(len(rectangles)):
        for j in range(i + 1, len(rectangles)):
            a, b = rectangles[i], rectangles[j]
            if (min(a[2], b[2]) > max(a[0], b[0]) and
                    min(a[3], b[3]) > max(a[1], b[1])):
                return False
    return True`,
      steps: [
        {
          title: "Bounding box first",
          body:
            "Four sides, each an extreme over every rectangle: `left = min x1 = 1`, `bottom = min y1 = 1`, `right = max x2 = 4`, `top = max y2 = 4`.\n\nThe box is `[1,4] × [1,4]` - 3 wide and 3 tall - so the target area is 3 × 3 = 9. Lines 2-5 compute one side each.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [1, 1, 3, 3],
                [3, 1, 4, 2],
                [3, 2, 4, 4],
                [1, 3, 3, 4],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "0,3": "active",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "1,3": "active",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
                "2,3": "active",
                "3,0": "active",
                "3,1": "active",
                "3,2": "active",
                "3,3": "active",
              },
              caption: "rows are rectangles · columns are x1, y1, x2, y2",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "bottom", value: "1" },
                { name: "right", value: "4" },
                { name: "top", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Add the four areas",
          body:
            "Each rectangle contributes `(x2 - x1) * (y2 - y1)`:\n\n`2·2 + 1·1 + 1·2 + 2·1 = 4 + 1 + 2 + 2 = 9`.\n\nEvery row is used exactly once, so the running total ends at 9.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [1, 1, 3, 3],
                [3, 1, 4, 2],
                [3, 2, 4, 4],
                [1, 3, 3, 4],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "2,3": "visited",
                "3,0": "visited",
                "3,1": "visited",
                "3,2": "visited",
                "3,3": "visited",
              },
              caption: "every rectangle contributes its area",
            },
            {
              kind: "vars",
              items: [
                { name: "R0", value: "2×2 = 4" },
                { name: "R1", value: "1×1 = 1" },
                { name: "R2", value: "1×2 = 2" },
                { name: "R3", value: "2×1 = 2" },
                { name: "area", value: "9", state: "found" },
              ],
            },
          ],
        },
        {
          title: "9 != 9 is false → keep going",
          body:
            "Compare the summed area with the box area: `9 != 9` evaluates to `False`, so the early return on line 11 never runs.\n\nEqual area is necessary but not sufficient - an overlap can hide a gap of exactly the same size. The other given example is rejected right here: areas 4 + 1 + 1 + 2 = 8, but the box is 9.",
          pseudoLine: 3,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Area alone cannot say yes",
            text: "[[1,1,3,3],[3,1,4,2],[1,3,2,4],[3,2,4,4]] has no pairwise overlap either, yet it is not a cover - only the area check catches it.",
          },
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [1, 1, 3, 3],
                [3, 1, 4, 2],
                [3, 2, 4, 4],
                [1, 3, 3, 4],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "2,3": "visited",
                "3,0": "visited",
                "3,1": "visited",
                "3,2": "visited",
                "3,3": "visited",
              },
            },
            {
              kind: "calc",
              label: "area vs box",
              left: "9",
              op: "!=",
              right: "9",
              result: "False",
              verdict: "match",
              verdictText: "equal → no early exit",
            },
          ],
        },
        {
          title: "Pair (0, 1): overlap width",
          body:
            "Two rectangles overlap only when both ranges overlap. For x: `min(3, 4) = 3` and `max(1, 3) = 3`, so the shared width is 3 - 3 = 0. For y: `min(3, 2) - max(1, 1) = 1`.\n\nWidth 0 means `3 > 3` is false → the `and` is false → no overlap. Keep the pair.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [1, 1, 3, 3],
                [3, 1, 4, 2],
                [3, 2, 4, 4],
                [1, 3, 3, 4],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "0,3": "active",
                "1,0": "compare",
                "1,1": "compare",
                "1,2": "compare",
                "1,3": "compare",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "2,3": "muted",
                "3,0": "muted",
                "3,1": "muted",
                "3,2": "muted",
                "3,3": "muted",
              },
              caption: "comparing rows 0 and 1",
            },
            {
              kind: "vars",
              items: [
                { name: "overlap width", value: "min(3,4) − max(1,3) = 0" },
                { name: "overlap height", value: "min(3,2) − max(1,1) = 1" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "width 0 → no overlap",
            },
          ],
        },
        {
          title: "All six pairs are clean",
          body:
            "The loops continue over (0,2), (0,3), (1,2), (1,3) and (2,3). Every pair is separated on at least one axis, so the overlap test is false each time.\n\n6 pairs checked, 0 overlaps - line 18 never fires.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [1, 1, 3, 3],
                [3, 1, 4, 2],
                [3, 2, 4, 4],
                [1, 3, 3, 4],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "2,3": "visited",
                "3,0": "visited",
                "3,1": "visited",
                "3,2": "visited",
                "3,3": "visited",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "pairs checked", value: "6" },
                { name: "overlaps", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Inside one box, pairwise-disjoint rectangles whose areas sum to the box area must cover it completely - an uncovered part would be an open region of area 0, which cannot exist.\n\nSo line 19 returns `True`.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [1, 1, 3, 3],
                [3, 1, 4, 2],
                [3, 2, 4, 4],
                [1, 3, 3, 4],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "0,3": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "1,3": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
                "2,3": "found",
                "3,0": "found",
                "3,1": "found",
                "3,2": "found",
                "3,3": "found",
              },
            },
            { kind: "answer", label: "return", value: "true", sub: "no overlap · area 9 = 9" },
          ],
        },
      ],
    },
    {
      id: "corner-parity",
      name: "Corner parity + area",
      tagline: "Toggle every corner like a light switch - only the four box corners stay on.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "find bounding box: left, bottom, right, top",
        "area = 0, corners = set()",
        "for each rectangle:",
        "    area += (x2 - x1) * (y2 - y1)",
        "    for p in its 4 corners:",
        "        if p in corners: remove p",
        "        else: add p",
        "if area != (right-left) * (top-bottom): return False",
        "return corners == the 4 box corners",
      ],
      code: `def is_rectangle_cover(rectangles):
    left = min(r[0] for r in rectangles)
    bottom = min(r[1] for r in rectangles)
    right = max(r[2] for r in rectangles)
    top = max(r[3] for r in rectangles)

    area = 0
    corners = set()
    for x1, y1, x2, y2 in rectangles:
        area += (x2 - x1) * (y2 - y1)
        for p in [(x1, y1), (x1, y2), (x2, y1), (x2, y2)]:
            if p in corners:
                corners.remove(p)
            else:
                corners.add(p)

    if area != (right - left) * (top - bottom):
        return False
    return corners == {(left, bottom), (left, top), (right, bottom), (right, top)}`,
      steps: [
        {
          title: "Box, area and a toggle set",
          body:
            "Same bounding box `[1,4] × [1,4]`. Alongside the running area we keep `corners`: the set of points seen an **odd** number of times as a corner.\n\nThe rule is a light switch - seeing a point again turns it off.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [1, 1, 3, 3],
                [3, 1, 4, 2],
                [3, 2, 4, 4],
                [1, 3, 3, 4],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "0,3": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "1,3": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "2,3": "muted",
                "3,0": "muted",
                "3,1": "muted",
                "3,2": "muted",
                "3,3": "muted",
              },
              caption: "left = 1, bottom = 1, right = 4, top = 4",
            },
            { kind: "hash", label: "corners", entries: [], emptyHint: "no corners yet" },
            { kind: "vars", items: [{ name: "area", value: "0" }] },
          ],
        },
        {
          title: "Rectangle 0: four corners on",
          body:
            "`[1,1,3,3]` gives `(1,1), (1,3), (3,1), (3,3)`. The set is empty, so all four are inserted and `area` grows by 2 × 2 = 4.\n\nEach corner now waits for a partner.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [1, 1, 3, 3],
                [3, 1, 4, 2],
                [3, 2, 4, 4],
                [1, 3, 3, 4],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "0,3": "active",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "1,3": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "2,3": "muted",
                "3,0": "muted",
                "3,1": "muted",
                "3,2": "muted",
                "3,3": "muted",
              },
              caption: "processing row 0",
            },
            {
              kind: "hash",
              label: "corners",
              entries: [
                { key: "(1, 1)", value: "odd", state: "new" },
                { key: "(1, 3)", value: "odd", state: "new" },
                { key: "(3, 1)", value: "odd", state: "new" },
                { key: "(3, 3)", value: "odd", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "area", value: "0 + 4 = 4" }] },
          ],
        },
        {
          title: "Rectangle 1: (3,1) cancels",
          body:
            "`[3,1,4,2]` toggles `(3,1), (3,2), (4,1), (4,2)`. `(3,1)` is already in the set - both rectangles touch there - so it is **removed**. The other three are added. `area` becomes 4 + 1 = 5.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [1, 1, 3, 3],
                [3, 1, 4, 2],
                [3, 2, 4, 4],
                [1, 3, 3, 4],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "1,3": "active",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "2,3": "muted",
                "3,0": "muted",
                "3,1": "muted",
                "3,2": "muted",
                "3,3": "muted",
              },
              caption: "processing row 1",
            },
            {
              kind: "hash",
              label: "corners",
              entries: [
                { key: "(1, 1)", value: "odd" },
                { key: "(1, 3)", value: "odd" },
                { key: "(3, 1)", value: "even", state: "muted" },
                { key: "(3, 3)", value: "odd" },
                { key: "(3, 2)", value: "odd", state: "new" },
                { key: "(4, 1)", value: "odd", state: "new" },
                { key: "(4, 2)", value: "odd", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "area", value: "4 + 1 = 5" }] },
          ],
        },
        {
          title: "Rectangle 2: two more cancellations",
          body:
            "`[3,2,4,4]` toggles `(3,2), (3,4), (4,2), (4,4)`. `(3,2)` and `(4,2)` are already odd from R1 → both are removed; `(3,4)` and `(4,4)` are new. `area` becomes 5 + 2 = 7.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [1, 1, 3, 3],
                [3, 1, 4, 2],
                [3, 2, 4, 4],
                [1, 3, 3, 4],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
                "2,3": "active",
                "3,0": "muted",
                "3,1": "muted",
                "3,2": "muted",
                "3,3": "muted",
              },
              caption: "processing row 2",
            },
            {
              kind: "hash",
              label: "corners",
              entries: [
                { key: "(1, 1)", value: "odd" },
                { key: "(1, 3)", value: "odd" },
                { key: "(3, 1)", value: "even", state: "muted" },
                { key: "(3, 3)", value: "odd" },
                { key: "(3, 2)", value: "even", state: "muted" },
                { key: "(4, 1)", value: "odd" },
                { key: "(4, 2)", value: "even", state: "muted" },
                { key: "(3, 4)", value: "odd", state: "new" },
                { key: "(4, 4)", value: "odd", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "area", value: "5 + 2 = 7" }] },
          ],
        },
        {
          title: "Rectangle 3 clears the middle",
          body:
            "`[1,3,3,4]` toggles `(1,3), (1,4), (3,3), (3,4)` - all four are already in the set, so all four vanish. `area` becomes 7 + 2 = 9.\n\nOnly `(1,1), (4,1), (1,4), (4,4)` remain odd - exactly the corners of the box.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [1, 1, 3, 3],
                [3, 1, 4, 2],
                [3, 2, 4, 4],
                [1, 3, 3, 4],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "2,3": "visited",
                "3,0": "active",
                "3,1": "active",
                "3,2": "active",
                "3,3": "active",
              },
              caption: "processing row 3",
            },
            {
              kind: "hash",
              label: "corners",
              entries: [
                { key: "(1, 1)", value: "odd", state: "found" },
                { key: "(1, 3)", value: "even", state: "muted" },
                { key: "(3, 1)", value: "even", state: "muted" },
                { key: "(3, 3)", value: "even", state: "muted" },
                { key: "(3, 2)", value: "even", state: "muted" },
                { key: "(4, 1)", value: "odd", state: "found" },
                { key: "(4, 2)", value: "even", state: "muted" },
                { key: "(3, 4)", value: "even", state: "muted" },
                { key: "(4, 4)", value: "odd", state: "found" },
                { key: "(1, 4)", value: "odd", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "area", value: "7 + 2 = 9" }] },
          ],
        },
        {
          title: "Area check: 9 == 9",
          body:
            "`area` equals the box area, so line 18 does not return. The other given example stops here: 4 + 1 + 1 + 2 = 8 ≠ 9.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              label: "area vs box",
              left: "9",
              op: "==",
              right: "9",
              result: "True",
              verdict: "match",
              verdictText: "no early exit",
            },
            { kind: "vars", items: [{ name: "area", value: "9", state: "found" }] },
          ],
        },
        {
          title: "Corner check: exactly the box corners",
          body:
            "The odd set `{(1,1), (1,4), (4,1), (4,4)}` equals the four bounding-box corners → `True`.\n\nWhy it works: an overlap cancels a point that should stay odd, and a gap leaves an extra odd point - either way the set stops matching the box corners.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "corners (odd points only)",
              entries: [
                { key: "(1, 1)", value: "odd", state: "found" },
                { key: "(1, 4)", value: "odd", state: "found" },
                { key: "(4, 1)", value: "odd", state: "found" },
                { key: "(4, 4)", value: "odd", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "corner-mask",
      name: "Corner bitmask",
      tagline: "Tag each corner with its role - BL, BR, TL, TR - and reject a point that gets the same role twice.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "find bounding box: left, bottom, right, top",
        "roles = {}    # point -> bit mask",
        "for each rectangle:",
        "    for each corner with its bit (BL 1, BR 2, TL 4, TR 8):",
        "        if the bit is already set at this point: return False",
        "        set the bit",
        "for each point strictly inside the box:",
        "    if its mask is not a pass-through (3, 5, 10, 12, 15): return False",
        "return True",
      ],
      code: `def is_rectangle_cover(rectangles):
    left = min(r[0] for r in rectangles)
    bottom = min(r[1] for r in rectangles)
    right = max(r[2] for r in rectangles)
    top = max(r[3] for r in rectangles)

    roles = {}
    for x1, y1, x2, y2 in rectangles:
        for p, bit in ((x1, y1, 1), (x2, y1, 2), (x1, y2, 4), (x2, y2, 8)):
            if roles.get(p, 0) & bit:
                return False
            roles[p] = roles.get(p, 0) | bit

    for (px, py), mask in roles.items():
        if left < px < right and bottom < py < top:
            if mask not in (3, 5, 10, 12, 15):
                return False
    return True`,
      steps: [
        {
          title: "Four corner roles, four bits",
          body:
            "Instead of plain parity, remember **which** corner of a rectangle each point is: bottom-left 1, bottom-right 2, top-left 4, top-right 8. `roles[p]` is the OR of every bit seen at `p`.\n\nA point may never receive the same bit twice - that would mean two rectangles cover the same quadrant.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [1, 1, 3, 3],
                [3, 1, 4, 2],
                [3, 2, 4, 4],
                [1, 3, 3, 4],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "0,3": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "1,3": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "2,3": "muted",
                "3,0": "muted",
                "3,1": "muted",
                "3,2": "muted",
                "3,3": "muted",
              },
              caption: "left = 1, bottom = 1, right = 4, top = 4",
            },
            { kind: "hash", label: "roles", entries: [], emptyHint: "no corners tagged yet" },
            {
              kind: "vars",
              items: [
                { name: "BL", value: "1" },
                { name: "BR", value: "2" },
                { name: "TL", value: "4" },
                { name: "TR", value: "8" },
              ],
            },
          ],
        },
        {
          title: "Rectangle 0 sets four bits",
          body:
            "`[1,1,3,3]`: `(1,1) → 1`, `(3,1) → 2`, `(1,3) → 4`, `(3,3) → 8`. Nothing existed before, so each point gets exactly one bit.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [1, 1, 3, 3],
                [3, 1, 4, 2],
                [3, 2, 4, 4],
                [1, 3, 3, 4],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "0,3": "active",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "1,3": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "2,3": "muted",
                "3,0": "muted",
                "3,1": "muted",
                "3,2": "muted",
                "3,3": "muted",
              },
            },
            {
              kind: "hash",
              label: "roles",
              entries: [
                { key: "(1, 1)", value: "1", state: "new" },
                { key: "(3, 1)", value: "2", state: "new" },
                { key: "(1, 3)", value: "4", state: "new" },
                { key: "(3, 3)", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Rectangle 1: (3,1) gets 2 | 1",
          body:
            "R1's bottom-left `(3,1)` is R0's bottom-right - the point already holds 2. Test the new bit first: `2 & 1 = 0` → not a duplicate, so store `2 | 1 = 3`.\n\nThe other corners are new: `(3,2) → 4`, `(4,1) → 2`, `(4,2) → 8`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [1, 1, 3, 3],
                [3, 1, 4, 2],
                [3, 2, 4, 4],
                [1, 3, 3, 4],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "1,3": "active",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "2,3": "muted",
                "3,0": "muted",
                "3,1": "muted",
                "3,2": "muted",
                "3,3": "muted",
              },
            },
            {
              kind: "hash",
              label: "roles",
              entries: [
                { key: "(1, 1)", value: "1" },
                { key: "(3, 1)", value: "2 | 1 = 3", state: "active" },
                { key: "(1, 3)", value: "4" },
                { key: "(3, 3)", value: "8" },
                { key: "(3, 2)", value: "4", state: "new" },
                { key: "(4, 1)", value: "2", state: "new" },
                { key: "(4, 2)", value: "8", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: "&", right: "1", result: "0", verdict: "match", verdictText: "no repeated role" },
            { kind: "calc", left: "2", op: "|", right: "1", result: "3" },
          ],
        },
        {
          title: "Rectangle 2 merges along the right edge",
          body:
            "`[3,2,4,4]`: `(3,2)` already holds 4 → `4 | 1 = 5`; `(4,2)` already holds 8 → `8 | 2 = 10`; `(3,4)` and `(4,4)` are fresh (4 and 8).\n\nNo bit repeats - the boundary just passes through these points.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [1, 1, 3, 3],
                [3, 1, 4, 2],
                [3, 2, 4, 4],
                [1, 3, 3, 4],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
                "2,3": "active",
                "3,0": "muted",
                "3,1": "muted",
                "3,2": "muted",
                "3,3": "muted",
              },
            },
            {
              kind: "hash",
              label: "roles",
              entries: [
                { key: "(1, 1)", value: "1" },
                { key: "(3, 1)", value: "3" },
                { key: "(1, 3)", value: "4" },
                { key: "(3, 3)", value: "8" },
                { key: "(3, 2)", value: "4 | 1 = 5", state: "active" },
                { key: "(4, 1)", value: "2" },
                { key: "(4, 2)", value: "8 | 2 = 10", state: "active" },
                { key: "(3, 4)", value: "4", state: "new" },
                { key: "(4, 4)", value: "8", state: "new" },
              ],
            },
            { kind: "calc", left: "8", op: "|", right: "2", result: "10" },
          ],
        },
        {
          title: "Rectangle 3 completes the ring",
          body:
            "`[1,3,3,4]`: `(1,3)`: `4 | 1 = 5`; `(3,3)`: `8 | 2 = 10`; `(1,4) → 4`; `(3,4)`: `4 | 8 = 12`.\n\nStill no duplicate bit, so the early return never fires.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [1, 1, 3, 3],
                [3, 1, 4, 2],
                [3, 2, 4, 4],
                [1, 3, 3, 4],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "2,3": "visited",
                "3,0": "active",
                "3,1": "active",
                "3,2": "active",
                "3,3": "active",
              },
            },
            {
              kind: "hash",
              label: "roles",
              entries: [
                { key: "(1, 1)", value: "1" },
                { key: "(3, 1)", value: "3" },
                { key: "(1, 3)", value: "4 | 1 = 5", state: "active" },
                { key: "(3, 3)", value: "8 | 2 = 10", state: "active" },
                { key: "(3, 2)", value: "5" },
                { key: "(4, 1)", value: "2" },
                { key: "(4, 2)", value: "10" },
                { key: "(3, 4)", value: "4 | 8 = 12", state: "active" },
                { key: "(4, 4)", value: "8" },
                { key: "(1, 4)", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Interior masks: 5 and 10 are pass-throughs",
          body:
            "Only points strictly inside the box are inspected: `(3,2)` has mask 5 = BL|TL (a vertical edge passing through) and `(3,3)` has mask 10 = BR|TR (another vertical pass). Both are in the allowed set `{3, 5, 10, 12, 15}`.\n\nA mask like 9 = BL|TR would mean two rectangles touching only diagonally - a gap - and would be rejected here.",
          pseudoLine: 8,
          codeLine: 16,
          note: {
            kind: "warn",
            title: "Why this catches the second example",
            text: "For [[1,1,3,3],[3,1,4,2],[1,3,2,4],[3,2,4,4]] the interior point (2,3) ends with mask 2 - a lone corner - which is not a pass-through, so the answer is False.",
          },
          visual: [
            {
              kind: "hash",
              label: "interior points",
              entries: [
                { key: "(3, 2)", value: "5 = 1 | 4", state: "found" },
                { key: "(3, 3)", value: "10 = 2 | 8", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "allowed", value: "3, 5, 10, 12, 15" }],
            },
            { kind: "calc", left: "10", op: "∈", right: "{3,5,10,12,15}", result: "True", verdict: "match", verdictText: "valid pass-through" },
          ],
        },
        {
          title: "Return True",
          body:
            "Every role was unique and every interior point is a full pass-through, so the rectangles form one perfect rectangle.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "roles (final)",
              entries: [
                { key: "(1, 1)", value: "1", state: "found" },
                { key: "(3, 1)", value: "3", state: "found" },
                { key: "(1, 3)", value: "5", state: "found" },
                { key: "(3, 3)", value: "10", state: "found" },
                { key: "(3, 2)", value: "5", state: "found" },
                { key: "(4, 1)", value: "2", state: "found" },
                { key: "(4, 2)", value: "10", state: "found" },
                { key: "(3, 4)", value: "12", state: "found" },
                { key: "(4, 4)", value: "8", state: "found" },
                { key: "(1, 4)", value: "4", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
