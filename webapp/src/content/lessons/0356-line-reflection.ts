import type { Lesson } from "../../lib/types";

export const lineReflection: Lesson = {
  question: 356,
  statement:
    "Given points in the plane, return `true` if some line parallel to the y-axis reflects the whole set of points onto itself, and `false` otherwise. A reflection keeps every y-coordinate and maps `x` to `mid - x`, where `mid` is twice the x-position of the line.",
  example: {
    input: "points = [[1,1],[-1,1],[1,0],[-1,0]]",
    output: "true",
    explanation: "The points mirror across x = 0: (1,1) ↔ (-1,1) and (1,0) ↔ (-1,0), since mid = -1 + 1 = 0.",
  },
  tags: ["Array", "Hash Table", "Math"],
  approaches: [
    {
      id: "linear-scan",
      name: "Brute force (linear scan)",
      tagline: "Find the only possible line, then search the whole list for every mirror point.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "mid = min(x) + max(x)          # the line is x = mid / 2",
        "for each point (x, y):",
        "    mirror = (mid - x, y)",
        "    if mirror is not in points: return False",
        "return True",
      ],
      code: `def is_reflected(points):
    mid = min(x for x, y in points) + max(x for x, y in points)
    for x, y in points:
        if [mid - x, y] not in points:
            return False
    return True`,
      steps: [
        {
          title: "The mirror line is forced",
          body:
            "If a line reflects the set onto itself, it reverses the order of x: the leftmost point must land on the rightmost one. So the line sits exactly halfway, and `mid = min(x) + max(x)` is **twice** its position.\n\nHere the extremes are `-1` and `1`, so we compute `mid = -1 + 1 = 0` before touching any point. The line can only be `x = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Why the line is forced",
            text: "Reflection is a bijection that reverses x-order: the smallest x must pair with the largest, so no other line can work.",
          },
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 1],
                [-1, 1],
                [1, 0],
                [-1, 0],
              ],
              states: { "0,0": "active", "1,0": "active", "2,0": "active", "3,0": "active" },
              caption: "column 0 holds each x - the extremes are -1 and 1",
            },
            {
              kind: "calc",
              label: "mid = min(x) + max(x)",
              left: "-1",
              op: "+",
              right: "1",
              result: "0",
            },
            { kind: "vars", items: [{ name: "mirror line", value: "x = 0" }] },
          ],
        },
        {
          title: "Point (1, 1): mirror x",
          body:
            "Reflection keeps y, so the partner of `(1, 1)` must be `(mid - 1, 1)`. Compute that x first: `0 - 1 = -1`.\n\nNow we know exactly what to look for: `(-1, 1)`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 1],
                [-1, 1],
                [1, 0],
                [-1, 0],
              ],
              states: { "0,0": "compare", "0,1": "compare" },
              caption: "current point: (1, 1)",
            },
            {
              kind: "calc",
              label: "mirror x = mid - x",
              left: "0",
              op: "−",
              right: "1",
              result: "-1",
            },
            { kind: "vars", items: [{ name: "mirror", value: "(-1, 1)" }] },
          ],
        },
        {
          title: "Scan for (-1, 1) → found",
          body:
            "`[mid - x, y] not in points` compares the mirror against every point, one by one: index 0 is `(1, 1)` - no; index 1 is `(-1, 1)` - **yes**.\n\nSo the condition is false and the loop continues to the next point.",
          pseudoLine: 4,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "The hidden cost",
            text: "Every in-check is a linear scan, so n points cost up to n·n comparisons - that is the O(n²) the next approaches remove.",
          },
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(-1, 1)", "(1, 0)", "(-1, 0)"],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "match", index: 1, tone: "mint" }],
              caption: "scanned index 0, matched index 1",
            },
            {
              kind: "hash",
              label: "mirror check",
              entries: [
                { key: "(1, 1)", value: "needs (-1, 1)", state: "active" },
                { key: "(-1, 1)", value: "present ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Point (1, 0): mirror x",
          body:
            "Next point `(1, 0)`. The x is the same, so `mid - x = 0 - 1 = -1` again - we need `(-1, 0)` this time because y must match too.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 1],
                [-1, 1],
                [1, 0],
                [-1, 0],
              ],
              states: { "2,0": "compare", "2,1": "compare" },
              caption: "current point: (1, 0)",
            },
            {
              kind: "calc",
              label: "mirror x = mid - x",
              left: "0",
              op: "−",
              right: "1",
              result: "-1",
            },
            { kind: "vars", items: [{ name: "mirror", value: "(-1, 0)" }] },
          ],
        },
        {
          title: "(-1, 0) is present as well",
          body:
            "The scan finds `(-1, 0)` at index 3. The two remaining points, `(-1, 1)` and `(-1, 0)`, mirror back onto `(1, 1)` and `(1, 0)` - because `mid - (mid - x) = x`, a partner always points back.\n\nSo checking every point once is enough: each one has its mirror in the list.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(1, 1)", "(-1, 1)", "(1, 0)", "(-1, 0)"],
              states: { 0: "found", 1: "found", 2: "visited", 3: "found" },
              pointers: [{ name: "match", index: 3, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "pairs checked",
              entries: [
                { key: "(1, 1)", value: "↔ (-1, 1)", state: "found" },
                { key: "(1, 0)", value: "↔ (-1, 0)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The loop ends without ever returning `False`, so the set is symmetric about `x = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 1],
                [-1, 1],
                [1, 0],
                [-1, 0],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "found", "3,0": "found" },
              caption: "every x has its mirror",
            },
            { kind: "answer", label: "return", value: "True", sub: "mirror line x = 0" },
          ],
        },
      ],
    },
    {
      id: "sort-rows-two-pointers",
      name: "Sort each row + two pointers",
      tagline: "Reflection never changes y, so check every horizontal row on its own by pairing its ends.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "rows = group x values by y (dedupe points first)",
        "mid = min(all x) + max(all x)",
        "for each row of x values:",
        "    sort the row",
        "    i, j = 0, len(row) - 1",
        "    while i <= j:",
        "        if row[i] + row[j] != mid: return False",
        "        i, j = i + 1, j - 1",
        "return True",
      ],
      code: `def is_reflected(points):
    rows = {}
    for x, y in sorted(set(map(tuple, points))):
        rows.setdefault(y, []).append(x)
    all_x = [x for row in rows.values() for x in row]
    mid = min(all_x) + max(all_x)
    for row in rows.values():
        row.sort()
        i, j = 0, len(row) - 1
        while i <= j:
            if row[i] + row[j] != mid:
                return False
            i, j = i + 1, j - 1
    return True`,
      steps: [
        {
          title: "Bucket x by y",
          body:
            "Reflection never moves a point to another y, so every horizontal row can be checked independently. Duplicate points add nothing - dedupe first - then append each x to its y bucket.\n\nBoth rows here end up as `[-1, 1]`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "rows (y → x values)",
              entries: [
                { key: "y = 0", value: "[-1, 1]" },
                { key: "y = 1", value: "[-1, 1]" },
              ],
            },
            { kind: "vars", items: [{ name: "points", value: "4 unique" }] },
          ],
        },
        {
          title: "mid = -1 + 1 = 0",
          body:
            "Collect every x from every row: `-1, 1, -1, 1`. The extremes are `-1` and `1`, so `mid = 0` - the same forced line as before.\n\nFrom here on, each row must pair its values so that every pair sums to `mid`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "min x", value: "-1" },
                { name: "max x", value: "1" },
                { name: "mid", value: "0", state: "active" },
              ],
            },
            {
              kind: "calc",
              label: "mid = min + max",
              left: "-1",
              op: "+",
              right: "1",
              result: "0",
            },
          ],
        },
        {
          title: "Row y = 0: add the ends",
          body:
            "Sort the row: `[-1, 1]`. Two pointers start at the ends, `i = 0` and `j = 1`. Add exactly those two values: `-1 + 1 = 0`.\n\nThe sum equals `mid`, so this pair is a valid mirror pair.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "row y = 0",
              values: [-1, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "-1 + 1", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "-1",
              op: "+",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "equals mid = 0",
            },
          ],
        },
        {
          title: "Pointers cross: row done",
          body:
            "`i, j = 1, 0` - now `i > j`, so every value of the row has been paired. The while loop exits and the next row starts.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "row y = 0",
              values: [-1, 1],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "j", value: "0" },
                { name: "i > j", value: "row done", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Row y = 1: -1 + 1 = 0 again",
          body:
            "The second row is also `[-1, 1]`, so its ends add to `0 = mid` as well. The pointers cross immediately after, and no row is left.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "row y = 1",
              values: [-1, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "-1 + 1", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "-1",
              op: "+",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "equals mid = 0",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "No row failed the sum test, so the points are symmetric. Sorting every row costs O(n log n) overall - better than the quadratic scan, but the hash approach does it in O(n).",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "rows",
              entries: [
                { key: "y = 0", value: "paired ✓", state: "found" },
                { key: "y = 1", value: "paired ✓", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "hash-set",
      name: "Hash set",
      tagline: "Store every point in a set, then let each point look up its mirror in O(1).",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "seen = set of (x, y)          # duplicates collapse",
        "mid = min(x) + max(x)",
        "for each (x, y) in seen:",
        "    mirror = (mid - x, y)",
        "    if mirror not in seen: return False",
        "return True",
      ],
      code: `def is_reflected(points):
    seen = set(map(tuple, points))
    mid = min(x for x, y in seen) + max(x for x, y in seen)
    for x, y in seen:
        if (mid - x, y) not in seen:
            return False
    return True`,
      steps: [
        {
          title: "Dedupe into a set",
          body:
            "A set of `(x, y)` tuples removes duplicate points and makes membership O(1) on average. Each point is stored once.\n\nThis is the only structure we need - and it is why this version is linear.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(1, 1)", value: "stored" },
                { key: "(-1, 1)", value: "stored" },
                { key: "(1, 0)", value: "stored" },
                { key: "(-1, 0)", value: "stored" },
              ],
            },
          ],
        },
        {
          title: "mid = -1 + 1 = 0",
          body:
            "min and max x are read straight from the set: `-1` and `1`. Compute `mid = 0` before checking anything - every mirror x will be `0 - x`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "min x", value: "-1" },
                { name: "max x", value: "1" },
                { name: "mid", value: "0", state: "active" },
              ],
            },
            {
              kind: "calc",
              label: "mid = min + max",
              left: "-1",
              op: "+",
              right: "1",
              result: "0",
            },
          ],
        },
        {
          title: "Point (1, 1): mirror x = -1",
          body:
            "For `(1, 1)` compute `mid - x = 0 - 1 = -1`, so the required partner is `(-1, 1)`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(1, 1)", value: "current", state: "active" },
                { key: "(-1, 1)", value: "?" },
                { key: "(1, 0)", value: "" },
                { key: "(-1, 0)", value: "" },
              ],
            },
            {
              kind: "calc",
              label: "mirror x = mid - x",
              left: "0",
              op: "−",
              right: "1",
              result: "-1",
            },
            { kind: "vars", items: [{ name: "mirror", value: "(-1, 1)" }] },
          ],
        },
        {
          title: "(-1, 1) is in seen → continue",
          body:
            "One set lookup answers immediately: `(-1, 1)` is present, so the condition is false and the loop continues.\n\nNo scan of the list - that is the whole improvement.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(1, 1)", value: "current", state: "active" },
                { key: "(-1, 1)", value: "present ✓", state: "found" },
                { key: "(1, 0)", value: "" },
                { key: "(-1, 0)", value: "" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup", value: "hit", state: "found" }] },
          ],
        },
        {
          title: "Point (1, 0): mirror x = -1",
          body:
            "Next `(1, 0)`: `0 - 1 = -1`, so we need `(-1, 0)` - y must match, which the tuple takes care of.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(1, 1)", value: "done" },
                { key: "(-1, 1)", value: "done" },
                { key: "(1, 0)", value: "current", state: "active" },
                { key: "(-1, 0)", value: "?" },
              ],
            },
            {
              kind: "calc",
              label: "mirror x = mid - x",
              left: "0",
              op: "−",
              right: "1",
              result: "-1",
            },
            { kind: "vars", items: [{ name: "mirror", value: "(-1, 0)" }] },
          ],
        },
        {
          title: "(-1, 0) found; the rest mirrors back",
          body:
            "`(-1, 0)` is in the set. The last two points `(-1, 1)` and `(-1, 0)` look up `(1, 1)` and `(1, 0)` - and since `mid - (mid - x) = x`, those hits are guaranteed by the ones we already did.\n\nEvery point has a partner; nothing returned False.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(1, 1)", value: "↔ (-1, 1)", state: "found" },
                { key: "(-1, 1)", value: "↔ (1, 1)", state: "found" },
                { key: "(1, 0)", value: "↔ (-1, 0)", state: "found" },
                { key: "(-1, 0)", value: "↔ (1, 0)", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup", value: "hit", state: "found" }] },
          ],
        },
        {
          title: "Return True",
          body:
            "The set is built in O(n) and each point does one O(1) lookup - O(n) time and O(n) space, which is optimal for this problem.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "True", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
