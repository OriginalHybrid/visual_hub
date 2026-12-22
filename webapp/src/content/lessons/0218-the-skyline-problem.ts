import type { Lesson } from "../../lib/types";

const BUILDINGS = [
  [2, 9, 10],
  [3, 7, 15],
  [5, 12, 12],
  [15, 20, 10],
  [19, 24, 8],
];

const XS = [2, 3, 5, 7, 9, 12, 15, 19, 20, 24];

const EVENTS = [
  "2 S10",
  "3 S15",
  "5 S12",
  "7 E15",
  "9 E10",
  "12 E12",
  "15 S10",
  "19 S8",
  "20 E10",
  "24 E8",
];

const SKYLINE = "[[2,10],[3,15],[7,12],[12,0],[15,10],[20,8],[24,0]]";

export const skylineProblem: Lesson = {
  question: 218,
  statement:
    "Given `buildings` as `[left, right, height]` triples, return the skyline formed by their silhouettes: the key points `[x, height]` from left to right where the outline changes. A building spans every x with `left <= x < right`.",
  example: {
    input: "buildings = [[2,9,10],[3,7,15],[5,12,12],[15,20,10],[19,24,8]]",
    output: SKYLINE,
    explanation:
      "At x = 2 the first roof starts at 10; at x = 3 the 15-building joins; at x = 7 it ends and the height falls to 12, and so on. Every listed point is a place where the maximum height changes.",
  },
  tags: ["Array", "Divide and Conquer", "Sweep Line", "Heap", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force over x",
      tagline: "For every edge coordinate, rescan all buildings and keep the tallest one covering it.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "xs = sorted set of every left and right edge",
        "res, prev = [], 0",
        "for x in xs:",
        "    height = max h of buildings covering x (l <= x < r), else 0",
        "    if height != prev:",
        "        res.append([x, height])",
        "        prev = height",
        "return res",
      ],
      code: `def get_skyline(buildings):
    xs = sorted({x for l, r, h in buildings for x in (l, r)})
    res, prev = [], 0
    for x in xs:
        height = max((h for l, r, h in buildings if l <= x < r), default=0)
        if height != prev:
            res.append([x, height])
            prev = height
    return res`,
      steps: [
        {
          title: "Every edge is a candidate",
          body:
            "The outline can only change where a building starts or ends, so collect every left and right edge: `2, 3, 5, 7, 9, 12, 15, 19, 20, 24`.\n\nFor each x the naive version rescans **all** buildings and asks which ones cover it (`l <= x < r`, right end exclusive).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "buildings",
              rows: BUILDINGS,
              caption: "each row is [left, right, height]",
            },
            {
              kind: "array",
              label: "xs",
              values: XS,
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "0" },
                { name: "res", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "x = 2: one roof covers it",
          body:
            "Only `[2,9,10]` satisfies `l <= 2 < r`, so `height = max([10]) = 10`.\n\nThen compare: `10 != prev (0)` → record `[2,10]` and set `prev = 10`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "buildings",
              rows: BUILDINGS,
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "row 0 covers x = 2",
            },
            {
              kind: "array",
              label: "xs",
              values: XS,
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "max height", value: "10" },
                { name: "prev", value: "0" },
                { name: "10 ≠ 0", value: "emit [2,10]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 3: a taller roof joins",
          body:
            "Now two buildings cover x = 3: heights 10 and 15 → `max = 15`.\n\nSince `15 != prev (10)`, record `[3,15]`; `prev` becomes 15.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "buildings",
              rows: BUILDINGS,
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
              },
              caption: "rows 0 and 1 cover x = 3",
            },
            {
              kind: "array",
              label: "xs",
              values: XS,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "max height", value: "15" },
                { name: "prev", value: "10" },
                { name: "15 ≠ 10", value: "emit [3,15]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 5: 12 joins, 15 still wins",
          body:
            "Three buildings cover x = 5 with heights 10, 15 and 12 → `max = 15`.\n\nThat equals `prev`, so the outline did not change and **nothing is recorded**.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "buildings",
              rows: BUILDINGS,
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
              caption: "rows 0-2 cover x = 5",
            },
            {
              kind: "array",
              label: "xs",
              values: XS,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "5" },
                { name: "max height", value: "15" },
                { name: "prev", value: "15" },
                { name: "15 = 15", value: "skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x = 7: who still covers 7?",
          body:
            "Building `[3,7,15]` ends at 7 - and the right end is exclusive, so at x = 7 it no longer covers anything. The covering set shrinks to `[2,9,10]` and `[5,12,12]`.\n\nCompute the maximum **before** deciding anything: `max(10, 12) = 12`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "buildings",
              rows: BUILDINGS,
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "1,0": "out",
                "1,1": "out",
                "1,2": "out",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
              caption: "row 1 ended at 7 · rows 0 and 2 still cover",
            },
            {
              kind: "array",
              label: "xs",
              values: XS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "7" },
                { name: "covering", value: "10, 12" },
                { name: "max height", value: "12" },
                { name: "prev", value: "15" },
              ],
            },
          ],
        },
        {
          title: "12 ≠ 15 → record [7,12]",
          body:
            "Compare the freshly computed 12 with `prev = 15`: they differ, so the outline drops and we append `[7,12]`. `prev` becomes 12.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "xs",
              values: XS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "12 ≠ 15", value: "emit [7,12]", state: "found" },
                { name: "prev", value: "12" },
                { name: "res", value: "[[2,10],[3,15],[7,12]]" },
              ],
            },
          ],
        },
        {
          title: "x = 12: the last roof ends",
          body:
            "At x = 9 only `[5,12,12]` covered it, still height 12 → no change. At x = 12 even that building ends, so the covering set is empty and `height = 0`.\n\n`0 != prev (12)` → record `[12,0]` - the skyline touches the ground.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "buildings",
              rows: BUILDINGS,
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
              caption: "no building covers x = 12",
            },
            {
              kind: "array",
              label: "xs",
              values: XS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "x", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "max height", value: "0" },
                { name: "prev", value: "12" },
                { name: "0 ≠ 12", value: "emit [12,0]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 15: a new building starts",
          body:
            "`[15,20,10]` covers x = 15 (left end inclusive) → `max = 10`.\n\n`10 != prev (0)` → record `[15,10]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "buildings",
              rows: BUILDINGS,
              states: { "3,0": "active", "3,1": "active", "3,2": "active" },
              caption: "row 3 covers x = 15",
            },
            {
              kind: "array",
              label: "xs",
              values: XS,
              states: { 6: "active" },
              pointers: [{ name: "x", index: 6 }],
            },
            {
              kind: "vars",
              items: [
                { name: "max height", value: "10" },
                { name: "prev", value: "0" },
                { name: "10 ≠ 0", value: "emit [15,10]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 20: D ends → height 8",
          body:
            "At x = 19 the 8-building joined, but `max(10, 8) = 10` - unchanged. Now `[15,20,10]` ends at 20, leaving only `[19,24,8]` → `height = 8 != prev (10)` → record `[20,8]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "buildings",
              rows: BUILDINGS,
              states: { "4,0": "active", "4,1": "active", "4,2": "active" },
              caption: "only row 4 covers x = 20",
            },
            {
              kind: "array",
              label: "xs",
              values: XS,
              states: { 7: "visited", 8: "active" },
              pointers: [{ name: "x", index: 8 }],
            },
            {
              kind: "vars",
              items: [
                { name: "max height", value: "8" },
                { name: "prev", value: "10" },
                { name: "8 ≠ 10", value: "emit [20,8]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 24: nothing covers it",
          body:
            "The last building ends at 24 (right end exclusive again) → `height = 0`, and `0 != prev (8)` → record `[24,0]`.\n\nThe outline is back on the ground and no candidate x remains.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "xs",
              values: XS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "active" },
              pointers: [{ name: "x", index: 9 }],
            },
            {
              kind: "vars",
              items: [
                { name: "max height", value: "0" },
                { name: "prev", value: "8" },
                { name: "0 ≠ 8", value: "emit [24,0]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the skyline",
          body:
            "The loop is over, so `res` - every point where the height changed - is returned.\n\nCost: up to 2n coordinates, each scanning n buildings → O(n²).",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "res (silhouette heights)",
              values: [10, 15, 12, 0, 10, 8, 0],
              caption: "left to right at x = 2, 3, 7, 12, 15, 20, 24",
            },
            { kind: "answer", label: "return", value: SKYLINE, sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "divide-and-conquer",
      name: "Divide & conquer",
      tagline: "Split the buildings, get each half's skyline, then merge them like merge sort.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "get_skyline(buildings):",
        "    if only one building:",
        "        return [[left, h], [right, 0]]",
        "    split buildings in half",
        "    left  = get_skyline(first half)",
        "    right = get_skyline(second half)",
        "    return merge(left, right)",
        "merge(a, b):",
        "    res = []; i = j = 0; h1 = h2 = 0",
        "    while a or b still has points:",
        "        x = smallest next x among a[i], b[j]",
        "        update h1 and h2 from every point at x",
        "        h = max(h1, h2)",
        "        if h differs from res[-1]: append [x, h]",
        "    return res",
      ],
      code: `def get_skyline(buildings):
    if len(buildings) == 1:
        l, r, h = buildings[0]
        return [[l, h], [r, 0]]
    mid = len(buildings) // 2
    return merge(get_skyline(buildings[:mid]),
                 get_skyline(buildings[mid:]))

def merge(a, b):
    res, i, j, h1, h2 = [], 0, 0, 0, 0
    while i < len(a) or j < len(b):
        if j == len(b) or (i < len(a) and a[i][0] < b[j][0]):
            x, h1 = a[i]; i += 1
        elif i == len(a) or b[j][0] < a[i][0]:
            x, h2 = b[j]; j += 1
        else:
            x, h1 = a[i]; i += 1
            x, h2 = b[j]; j += 1
        h = max(h1, h2)
        if not res or res[-1][1] != h:
            res.append([x, h])
    return res`,
      steps: [
        {
          title: "Split the buildings in half",
          body:
            "Divide and conquer: the skyline of many buildings is the merge of two smaller skylines.\n\nWith 5 buildings, `mid = 5 // 2 = 2`: the left call handles the first two, the right call the last three.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "buildings",
              rows: BUILDINGS,
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "3,0": "visited",
                "3,1": "visited",
                "3,2": "visited",
                "4,0": "visited",
                "4,1": "visited",
                "4,2": "visited",
              },
              caption: "left half: rows 0-1 · right half: rows 2-4",
            },
            { kind: "vars", items: [{ name: "mid", value: "2" }] },
          ],
        },
        {
          title: "Base case: one building → two points",
          body:
            "A single building `[2,9,10]` is already a skyline: enter at its left edge with height 10, leave at its right edge dropping to 0 → `[[2,10],[9,0]]`.\n\nThis is the recursion's stop condition.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "skyline([2,9,10])",
              values: [10, 0],
              caption: "x = 2 → 10, then x = 9 → 0 · point = [x, height]",
            },
            {
              kind: "vars",
              items: [
                { name: "l", value: "2" },
                { name: "r", value: "9" },
                { name: "h", value: "10" },
              ],
            },
          ],
        },
        {
          title: "B alone → [[3,15],[7,0]]",
          body: "Same base case for `[3,7,15]`: height 15 between 3 and 7, then back to 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "skyline([3,7,15])",
              values: [15, 0],
              caption: "x = 3 → 15, then x = 7 → 0",
            },
          ],
        },
        {
          title: "Merge at x = 2: max(10, 0)",
          body:
            "The merge walks both skylines in x order. At x = 2 only the left one has a point, so `h1 = 10` while `h2` is still 0.\n\nCompute `max(10, 0) = 10` - the result is empty so far, so append `[2,10]`.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "bars",
              label: "a (from A)",
              values: [10, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "points at x = 2, 9",
            },
            {
              kind: "bars",
              label: "b (from B)",
              values: [15, 0],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
              caption: "points at x = 3, 7",
            },
            {
              kind: "vars",
              items: [
                { name: "h1", value: "10" },
                { name: "h2", value: "0" },
                { name: "h = max", value: "10" },
                { name: "res", value: "[[2,10]]" },
              ],
            },
          ],
        },
        {
          title: "x = 3: B starts → max(10, 15)",
          body:
            "Next x is 3, from b: `h2` becomes 15 while `h1` stays 10 (the last height seen from a).\n\n`max(10, 15) = 15 ≠ 10` → append `[3,15]`.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "bars",
              label: "a (from A)",
              values: [10, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              caption: "points at x = 2, 9",
            },
            {
              kind: "bars",
              label: "b (from B)",
              values: [15, 0],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
              caption: "points at x = 3, 7",
            },
            {
              kind: "vars",
              items: [
                { name: "h1", value: "10" },
                { name: "h2", value: "15" },
                { name: "h = max", value: "15" },
                { name: "res", value: "[[2,10],[3,15]]" },
              ],
            },
          ],
        },
        {
          title: "x = 7: b drops to 0 → max(10, 0)",
          body:
            "At x = 7 the last point of b sets `h2 = 0`, but `h1` is still 10 from a → `max(10, 0) = 10 ≠ 15` → append `[7,10]`.\n\nAt x = 9 a drops to 0 as well: `max(0, 0) = 0` → append `[9,0]`. Left half done: `[[2,10],[3,15],[7,10],[9,0]]`.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "bars",
              label: "a (from A)",
              values: [10, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              caption: "points at x = 2, 9",
            },
            {
              kind: "bars",
              label: "b (from B)",
              values: [15, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
              caption: "points at x = 3, 7",
            },
            {
              kind: "vars",
              items: [
                { name: "h1", value: "10" },
                { name: "h2", value: "0" },
                { name: "h = max", value: "10 at x=7 · 0 at x=9" },
              ],
            },
          ],
        },
        {
          title: "Right half: one point is skipped",
          body:
            "Merging the last three buildings gives `[[5,12],[12,0],[15,10],[20,8],[24,0]]`.\n\nWatch x = 19: E starts at height 8, but D is still up at 10, so `max(10, 8) = 10` equals the last recorded height → nothing is appended. Only genuine changes survive.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "bars",
              label: "right skyline (heights)",
              values: [12, 0, 10, 8, 0],
              caption: "left to right at x = 5, 12, 15, 20, 24",
            },
            {
              kind: "vars",
              items: [
                { name: "at x = 19", value: "max(10, 8) = 10" },
                { name: "last recorded", value: "10" },
                { name: "decision", value: "skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Final merge at x = 7: max(10, 12)",
          body:
            "Now merge the two halves. At x = 7 the left half drops to 10, but the right half still has the 12-building up.\n\n`max(10, 12) = 12 ≠ 15` → append `[7,12]`. This is why the merge takes the max - trusting either side alone would give the wrong outline.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "bars",
              label: "left",
              values: [10, 15, 10, 0],
              caption: "points at x = 2, 3, 7, 9",
            },
            {
              kind: "bars",
              label: "right",
              values: [12, 0, 10, 8, 0],
              caption: "points at x = 5, 12, 15, 20, 24",
            },
            {
              kind: "vars",
              items: [
                { name: "h1", value: "10" },
                { name: "h2", value: "12" },
                { name: "h = max", value: "12" },
                { name: "last recorded", value: "15" },
              ],
            },
          ],
        },
        {
          title: "Return the skyline",
          body:
            "Every merge keeps only points where the maximum height changes, so the final list is exactly the outline.\n\nO(n log n) time and O(n) space.",
          pseudoLine: 15,
          codeLine: 22,
          visual: [
            {
              kind: "bars",
              label: "res (silhouette heights)",
              values: [10, 15, 12, 0, 10, 8, 0],
              caption: "left to right at x = 2, 3, 7, 12, 15, 20, 24",
            },
            { kind: "answer", label: "return", value: SKYLINE, sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sweep-line-heap",
      name: "Sweep line + max-heap",
      tagline: "Walk the edges left to right, keep live heights in a heap, emit whenever the tallest changes.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "events = []",
        "for l, r, h in buildings:",
        "    events.append((l, -h, r))    # start",
        "    events.append((r, 0, 0))     # end",
        "events.sort()                   # x first, starts before ends",
        "heap, res = [], []",
        "for x, neg_h, r in events:",
        "    if neg_h: push (-h, r)       # max-heap via negation",
        "    while heap top ends at or before x: pop",
        "    height = -heap[0][0] if heap else 0",
        "    if height != last recorded: append [x, height]",
        "return res",
      ],
      code: `import heapq

def get_skyline(buildings):
    events = []
    for l, r, h in buildings:
        events.append((l, -h, r))
        events.append((r, 0, 0))
    events.sort()
    heap, res = [], []
    for x, neg_h, r in events:
        if neg_h:
            heapq.heappush(heap, (neg_h, r))
        while heap and heap[0][1] <= x:
            heapq.heappop(heap)
        height = -heap[0][0] if heap else 0
        if not res or res[-1][1] != height:
            res.append([x, height])
    return res`,
      steps: [
        {
          title: "Two events per building",
          body:
            "Each building becomes a start event `(l, -h, r)` and an end marker `(r, 0, 0)`. Sorting by the tuple orders by x; at the same x a start (negative) sorts before an end, and among starts the taller building comes first.\n\n5 buildings → 10 sorted events.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "buildings",
              rows: BUILDINGS,
              caption: "each row is [left, right, height]",
            },
            {
              kind: "array",
              label: "events",
              values: EVENTS,
              states: { 0: "active" },
              pointers: [{ name: "event", index: 0 }],
              caption: "x, S/E, height",
            },
            {
              kind: "vars",
              items: [
                { name: "heap", value: "[]" },
                { name: "res", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "x = 2: push 10",
          body:
            "A start event pushes `(10, 9)` - height 10, right end 9 - into the heap (stored negated, so the tallest sits on top).\n\nTop height is 10 and the last recorded height is 0: `10 != 0` → append `[2,10]`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "events",
              values: EVENTS,
              states: { 0: "active" },
              pointers: [{ name: "event", index: 0 }],
            },
            {
              kind: "hash",
              label: "heap (tallest on top)",
              entries: [{ key: "10", value: "ends at 9", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "top height", value: "10" },
                { name: "last recorded", value: "0" },
                { name: "10 ≠ 0", value: "emit [2,10]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 3: push 15",
          body:
            "Push `(15, 7)`. The new top is 15, which differs from the last recorded 10 → append `[3,15]`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "events",
              values: EVENTS,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "event", index: 1 }],
            },
            {
              kind: "hash",
              label: "heap (tallest on top)",
              entries: [
                { key: "15", value: "ends at 7", state: "active" },
                { key: "10", value: "ends at 9" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "top height", value: "15" },
                { name: "last recorded", value: "10" },
                { name: "15 ≠ 10", value: "emit [3,15]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 5: push 12 - top unchanged",
          body:
            "Push `(12, 12)`. The top is still 15, equal to the last recorded height → nothing is appended.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "events",
              values: EVENTS,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "event", index: 2 }],
            },
            {
              kind: "hash",
              label: "heap (tallest on top)",
              entries: [
                { key: "15", value: "ends at 7", state: "active" },
                { key: "12", value: "ends at 12", state: "new" },
                { key: "10", value: "ends at 9" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "top height", value: "15" },
                { name: "last recorded", value: "15" },
                { name: "15 = 15", value: "skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x = 7: event first, then pop",
          body:
            "The end marker at 7 is processed first - no push. Then expired heights are removed: the top `(15, 7)` ends at 7 and `7 <= 7`, so it is popped.\n\nThe new top is 12: `12 != 15` → append `[7,12]`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "events",
              values: EVENTS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "event", index: 3 }],
            },
            {
              kind: "hash",
              label: "heap after popping",
              entries: [
                { key: "12", value: "ends at 12", state: "active" },
                { key: "10", value: "ends at 9" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "7" },
                { name: "top end", value: "7 ≤ 7 → pop 15" },
                { name: "new top", value: "12" },
                { name: "12 ≠ 15", value: "emit [7,12]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 9: expired but buried",
          body:
            "The end marker at 9 belongs to the 10-building - but the heap top is 12, ending at 12. Since `12 > 9`, the while loop stops: the 10 stays in the heap, expired but buried.\n\nTop height is still 12, equal to the last recorded height → nothing is appended.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "events",
              values: EVENTS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "event", index: 4 }],
            },
            {
              kind: "hash",
              label: "heap",
              entries: [
                { key: "12", value: "ends at 12", state: "active" },
                { key: "10", value: "ends at 9 · buried", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "9" },
                { name: "top end", value: "12" },
                { name: "12 ≤ 9?", value: "False → no pop" },
                { name: "decision", value: "skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x = 12: two pops in one go",
          body:
            "Now the top really is expired: pop `(12, 12)`. Then the buried `(10, 9)` surfaces - and `9 <= 12` too, so it is popped as well.\n\nThe heap is empty → height 0, and `0 != 12` → append `[12,0]`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "events",
              values: EVENTS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "event", index: 5 }],
            },
            { kind: "hash", label: "heap", entries: [], emptyHint: "empty after two pops" },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "12, then 10" },
                { name: "height", value: "0" },
                { name: "0 ≠ 12", value: "emit [12,0]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 15: push 10",
          body: "Push `(10, 20)`. Top height 10 differs from 0 → append `[15,10]`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "events",
              values: EVENTS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "event", index: 6 }],
            },
            {
              kind: "hash",
              label: "heap (tallest on top)",
              entries: [{ key: "10", value: "ends at 20", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "top height", value: "10" },
                { name: "last recorded", value: "0" },
                { name: "10 ≠ 0", value: "emit [15,10]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 19: push 8 under 10",
          body: "Push `(8, 24)`. The top is still 10, equal to the last recorded height → skip.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "events",
              values: EVENTS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "active" },
              pointers: [{ name: "event", index: 7 }],
            },
            {
              kind: "hash",
              label: "heap (tallest on top)",
              entries: [
                { key: "10", value: "ends at 20", state: "active" },
                { key: "8", value: "ends at 24", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "top height", value: "10" },
                { name: "last recorded", value: "10" },
                { name: "10 = 10", value: "skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x = 20: pop 10 → top 8",
          body: "The end marker at 20 pops `(10, 20)`; the next top is 8 → `8 != 10` → append `[20,8]`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "events",
              values: EVENTS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "active" },
              pointers: [{ name: "event", index: 8 }],
            },
            {
              kind: "hash",
              label: "heap after popping",
              entries: [{ key: "8", value: "ends at 24", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "10" },
                { name: "height", value: "8" },
                { name: "8 ≠ 10", value: "emit [20,8]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 24: last end → return",
          body:
            "Pop `(8, 24)`; the heap is empty → height 0 ≠ 8 → append `[24,0]`. No events remain, so the loop ends and `res` is returned.\n\nEvery event is pushed once and popped once, each in O(log n): O(n log n) time, O(n) space.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "events",
              values: EVENTS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "active" },
              pointers: [{ name: "event", index: 9 }],
            },
            { kind: "hash", label: "heap", entries: [], emptyHint: "empty - all buildings swept" },
            { kind: "answer", label: "return", value: SKYLINE, sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
