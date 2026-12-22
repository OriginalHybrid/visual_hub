import type { Lesson } from "../../lib/types";

export const averageHeightOfBuildings: Lesson = {
  question: 2015,
  statement:
    "You want to describe the heights of the buildings on a street with the minimum number of non-overlapping half-closed segments. Given `buildings` where `buildings[i] = [start_i, end_i, height_i]` means a building of `height_i` covers `[start_i, end_i)`, return `street` where `street[j] = [left_j, right_j, average_j]` describes a half-closed segment whose average height is `average_j` (integer division). Merge neighbouring segments with the same average, and skip stretches with no buildings.",
  example: {
    input: "buildings = [[1,4,2],[3,9,4]]",
    output: "[[1,3,2],[3,4,3],[4,9,4]]",
    explanation:
      "From 1 to 3 only the height-2 building stands: 2 / 1 = 2. From 3 to 4 both stand: (2 + 4) / 2 = 3. From 4 to 9 only the height-4 building stands: 4 / 1 = 4.",
  },
  tags: ["Array", "Sorting", "Sweep Line"],
  approaches: [
    {
      id: "scan-every-slice",
      name: "Scan every slice",
      tagline: "Cut the street at every start and end, then measure each slice by checking every building.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "points = sorted unique starts and ends",
        "street = []",
        "for each consecutive pair (a, b) in points:",
        "    total = count = 0",
        "    for [start, end, height] in buildings:",
        "        if start <= a and b <= end:        # covers all of [a, b)",
        "            total += height",
        "            count += 1",
        "    if count == 0: continue               # gap with no buildings",
        "    avg = total // count",
        "    if street touches a with the same avg:",
        "        street[-1][1] = b                # extend it",
        "    else:",
        "        street.append([a, b, avg])",
        "return street",
      ],
      code: `def average_height(buildings):
    points = sorted({p for s, e, _ in buildings for p in (s, e)})
    street = []
    for a, b in zip(points, points[1:]):
        total = count = 0
        for start, end, height in buildings:
            if start <= a and b <= end:
                total += height
                count += 1
        if count == 0:
            continue
        avg = total // count
        if street and street[-1][1] == a and street[-1][2] == avg:
            street[-1][1] = b
        else:
            street.append([a, b, avg])
    return street`,
      steps: [
        {
          title: "Every start and end is a boundary",
          body:
            "Cut the number line at every building start and end: `{1, 3, 4, 9}`. Between two consecutive cuts nothing changes - no building can begin or stop inside a slice - so each slice can be measured once.\n\nWith 2 buildings there are at most 4 cuts, giving 3 slices to examine.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "buildings",
              rows: [
                [1, 4, 2],
                [3, 9, 4],
              ],
              caption: "building 0 = [1, 4, 2] · building 1 = [3, 9, 4]",
            },
            { kind: "array", label: "points", values: [1, 3, 4, 9], caption: "4 boundaries → 3 slices" },
          ],
        },
        {
          title: "Slice [1,3): scan the buildings",
          body:
            "For `[a, b) = [1, 3)` check every building with `start <= a and b <= end`. Building 0: 1 ≤ 1 and 3 ≤ 4 - both true, so it covers the slice. Building 1 starts at 3, which is not ≤ 1, so it is skipped.\n\n`total = 2`, `count = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "buildings",
              rows: [
                [1, 4, 2],
                [3, 9, 4],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
              },
              caption: "row 0 covers [1, 3) · row 1 starts too late",
            },
            {
              kind: "calc",
              label: "building 1 · start ≤ a",
              left: "3",
              op: "≤",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "starts after the slice begins",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "2" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "avg = 2 // 1 = 2 → append",
          body:
            "Integer division: `2 // 1 = 2`. `street` is empty, so there is nothing to merge with - append `[1, 3, 2]`.\n\nThis is the first segment of the street description.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "//",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "the only building is 2 high",
            },
            { kind: "array", label: "street", values: ["[1, 3, 2]"], states: { 0: "found" } },
          ],
        },
        {
          title: "Slice [3,4): both cover",
          body:
            "Next slice `[3, 4)`. Building 0: 1 ≤ 3 and 4 ≤ 4 - still covering. Building 1: 3 ≤ 3 and 4 ≤ 9 - now covering too.\n\nAdd both heights: `2 + 4 = 6`, with `count = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "buildings",
              rows: [
                [1, 4, 2],
                [3, 9, 4],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
              },
              caption: "both buildings span [3, 4)",
            },
            { kind: "calc", label: "total height", left: "2", op: "+", right: "4", result: "6" },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "avg = 6 // 2 = 3 → append",
          body:
            "`6 // 2 = 3`. The previous segment ends at 3 but its average is 2, not 3, so no merge: append `[3, 4, 3]`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "6",
              op: "//",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "6 across 2 buildings",
            },
            {
              kind: "array",
              label: "street",
              values: ["[1, 3, 2]", "[3, 4, 3]"],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "Slice [4,9): only building 1",
          body:
            "For `[4, 9)`, building 0 fails: 1 ≤ 4 is true but 9 ≤ 4 is false - it ended at 4. Building 1 covers the whole slice.\n\n`total = 4`, `count = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "buildings",
              rows: [
                [1, 4, 2],
                [3, 9, 4],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
              },
              caption: "row 0 already ended at 4",
            },
            {
              kind: "calc",
              label: "building 0 · b ≤ end",
              left: "9",
              op: "≤",
              right: "4",
              result: "False",
              verdict: "too-big",
              verdictText: "the building ends before the slice does",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "avg = 4 // 1 = 4 → append",
          body: "`4 // 1 = 4`, so append `[4, 9, 4]`. All three slices are now in `street`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "//",
              right: "1",
              result: "4",
              verdict: "match",
              verdictText: "one building, height 4",
            },
            {
              kind: "array",
              label: "street",
              values: ["[1, 3, 2]", "[3, 4, 3]", "[4, 9, 4]"],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "Merge touching equal averages",
          body:
            "Before appending, the code checks whether the last segment ends exactly at `a` **and** has the same average - if so it just extends it. Here the averages 2, 3, 4 are all different, so nothing merges.\n\nEvery slice was measured once against every building: O(n²) time for n buildings.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "street",
              values: ["[1, 3, 2]", "[3, 4, 3]", "[4, 9, 4]"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,3,2],[3,4,3],[4,9,4]]",
              sub: "3 segments · O(n²) time",
            },
          ],
        },
      ],
    },
    {
      id: "two-delta-maps",
      name: "Two delta maps",
      tagline: "Record what changes at each boundary, then sweep the sorted boundaries once.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "sum_delta = {}; count_delta = {}",
        "for [start, end, height] in buildings:",
        "    sum_delta[start] += height",
        "    sum_delta[end] -= height",
        "    count_delta[start] += 1",
        "    count_delta[end] -= 1",
        "street = []; total = 0; count = 0; last = None",
        "for pos in sorted(sum_delta):",
        "    if count > 0:                       # [last, pos) is covered",
        "        avg = total // count",
        "        if street[-1] ends at last with the same avg: extend it",
        "        else: street.append([last, pos, avg])",
        "    total += sum_delta[pos]",
        "    count += count_delta[pos]",
        "    last = pos",
        "return street",
      ],
      code: `from collections import defaultdict
def average_height(buildings):
    sum_delta, count_delta = defaultdict(int), defaultdict(int)
    for start, end, height in buildings:
        sum_delta[start] += height
        sum_delta[end] -= height
        count_delta[start] += 1
        count_delta[end] -= 1
    street, total, count, last = [], 0, 0, None
    for pos in sorted(sum_delta):
        if count > 0:
            avg = total // count
            if street and street[-1][1] == last and street[-1][2] == avg:
                street[-1][1] = pos
            else:
                street.append([last, pos, avg])
        total += sum_delta[pos]
        count += count_delta[pos]
        last = pos
    return street`,
      steps: [
        {
          title: "Record deltas at every boundary",
          body:
            "Instead of rescanning buildings, note what changes at each point: a start adds `height` and one building; an end removes them. Both maps only store non-zero changes.\n\n`sum_delta`: 1→+2, 3→+4, 4→−2, 9→−4. `count_delta`: 1→+1, 3→+1, 4→−1, 9→−1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "buildings",
              rows: [
                [1, 4, 2],
                [3, 9, 4],
              ],
              caption: "each row contributes one start event and one end event",
            },
            {
              kind: "hash",
              label: "sum_delta",
              entries: [
                { key: "1", value: "+2" },
                { key: "3", value: "+4" },
                { key: "4", value: "−2" },
                { key: "9", value: "−4" },
              ],
            },
            {
              kind: "hash",
              label: "count_delta",
              entries: [
                { key: "1", value: "+1" },
                { key: "3", value: "+1" },
                { key: "4", value: "−1" },
                { key: "9", value: "−1" },
              ],
            },
          ],
        },
        {
          title: "pos = 1: nothing active yet",
          body:
            "The sweep starts at the first key. `count == 0`, so there is no segment to close - the guard skips the average. Then the deltas at 1 are applied: `total = 2`, `count = 1`, `last = 1`.\n\nFrom now on the segment `[last, pos)` is covered.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "2", state: "new" },
                { name: "count", value: "1", state: "new" },
                { name: "last", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "sum_delta",
              entries: [
                { key: "1", value: "+2", state: "active" },
                { key: "3", value: "+4" },
                { key: "4", value: "−2" },
                { key: "9", value: "−4" },
              ],
            },
          ],
        },
        {
          title: "pos = 3: avg = 2 // 1 = 2",
          body:
            "Move to the next key, 3. One building is active over `[1, 3)`, with total height 2, so the average is `2 // 1 = 2`.\n\nCompute it before touching `street`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "2" },
                { name: "count", value: "1" },
                { name: "last", value: "1" },
              ],
            },
            { kind: "calc", left: "2", op: "//", right: "1", result: "2", verdict: "match" },
          ],
        },
        {
          title: "Append [1,3,2], apply +4",
          body:
            "`street` is empty, so append `[1, 3, 2]`. Then the events at 3 take effect: `total = 2 + 4 = 6`, `count = 1 + 1 = 2`, `last = 3`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            { kind: "array", label: "street", values: ["[1, 3, 2]"], states: { 0: "found" } },
            {
              kind: "vars",
              items: [
                { name: "total", value: "6", state: "new" },
                { name: "count", value: "2", state: "new" },
                { name: "last", value: "3" },
              ],
            },
          ],
        },
        {
          title: "pos = 4: avg = 6 // 2 = 3",
          body:
            "Now two buildings cover `[3, 4)`. The average is `6 // 2 = 3`. The last segment ends at 3 but its average is 2, so a merge is impossible.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "6" },
                { name: "count", value: "2" },
                { name: "last", value: "3" },
              ],
            },
            { kind: "calc", left: "6", op: "//", right: "2", result: "3", verdict: "match" },
          ],
        },
        {
          title: "Append [3,4,3], apply −2",
          body:
            "Append `[3, 4, 3]`. At 4 building 0 ends: `total = 6 − 2 = 4`, `count = 2 − 1 = 1`, `last = 4`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "street",
              values: ["[1, 3, 2]", "[3, 4, 3]"],
              states: { 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4", state: "new" },
                { name: "count", value: "1", state: "new" },
                { name: "last", value: "4" },
              ],
            },
          ],
        },
        {
          title: "pos = 9: avg = 4 // 1 = 4",
          body: "One building remains over `[4, 9)` with height 4, so `4 // 1 = 4`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "4" },
                { name: "count", value: "1" },
                { name: "last", value: "4" },
              ],
            },
            { kind: "calc", left: "4", op: "//", right: "1", result: "4", verdict: "match" },
          ],
        },
        {
          title: "Append [4,9,4], sweep ends",
          body:
            "Append the final segment. At 9 the last building ends: `total = 0`, `count = 0`, and there are no more keys - the loop finishes.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "street",
              values: ["[1, 3, 2]", "[3, 4, 3]", "[4, 9, 4]"],
              states: { 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "count", value: "0" },
                { name: "last", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Merge rule + return",
          body:
            "The merge test compares the previous segment's right edge with `last` and its average with the new one - equal neighbours collapse into one. Only boundaries are visited, so the cost is the sort: O(n log n).\n\nReturn the street.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "street",
              values: ["[1, 3, 2]", "[3, 4, 3]", "[4, 9, 4]"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,3,2],[3,4,3],[4,9,4]]",
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "event-sweep",
      name: "Event sweep",
      tagline: "One sorted event list: +height opens a building, −height closes it.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "events = []",
        "for [start, end, height] in buildings:",
        "    events.append((start, +height))",
        "    events.append((end, -height))",
        "events.sort()",
        "street = []; total = 0; count = 0; prev = None",
        "for pos, delta in events:",
        "    if total > 0 and pos > prev:        # [prev, pos) is covered",
        "        avg = total // count",
        "        if street[-1] ends at prev with the same avg: extend it",
        "        else: street.append([prev, pos, avg])",
        "    total += delta",
        "    count += 1 if delta > 0 else -1",
        "    prev = pos",
        "return street",
      ],
      code: `def average_height(buildings):
    events = []
    for start, end, height in buildings:
        events.append((start, height))
        events.append((end, -height))
    events.sort()
    street, total, count, prev = [], 0, 0, None
    for pos, delta in events:
        if total > 0 and pos > prev:
            avg = total // count
            if street and street[-1][1] == prev and street[-1][2] == avg:
                street[-1][1] = pos
            else:
                street.append([prev, pos, avg])
        total += delta
        count += 1 if delta > 0 else -1
        prev = pos
    return street`,
      steps: [
        {
          title: "Two events per building",
          body:
            "Flatten the buildings into events `(position, height delta)`: `[1,4,2]` gives `(1, +2)` and `(4, -2)`; `[3,9,4]` gives `(3, +4)` and `(9, -4)`. Sort them by position.\n\nA positive delta opens a building, a negative one closes it - so `count` can be derived from the sign alone.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "buildings",
              rows: [
                [1, 4, 2],
                [3, 9, 4],
              ],
              caption: "building 0 = [1, 4, 2] · building 1 = [3, 9, 4]",
            },
            {
              kind: "array",
              label: "events",
              values: ["(1, +2)", "(3, +4)", "(4, −2)", "(9, −4)"],
              caption: "sorted by position",
            },
          ],
        },
        {
          title: "First event: nothing to close",
          body:
            "`total == 0` and `prev` is still `None`, so the guard is false and no segment is produced. Apply `(1, +2)`: `total = 2`, `count = 1`, `prev = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "events", values: ["(1, +2)", "(3, +4)", "(4, −2)", "(9, −4)"], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "total", value: "2", state: "new" },
                { name: "count", value: "1", state: "new" },
                { name: "prev", value: "1" },
              ],
            },
          ],
        },
        {
          title: "pos 3: avg = 2 // 1 = 2",
          body: "The next event is at 3. Between `prev = 1` and 3 one building is open with total height 2, so `avg = 2 // 1 = 2`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["(1, +2)", "(3, +4)", "(4, −2)", "(9, −4)"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "2", op: "//", right: "1", result: "2", verdict: "match" },
          ],
        },
        {
          title: "Append [1,3,2], apply +4",
          body:
            "`street` is empty → append `[1, 3, 2]`. Then apply the event: `total = 2 + 4 = 6`, `count = 2`, `prev = 3`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "array", label: "street", values: ["[1, 3, 2]"], states: { 0: "found" } },
            {
              kind: "vars",
              items: [
                { name: "total", value: "6", state: "new" },
                { name: "count", value: "2", state: "new" },
                { name: "prev", value: "3" },
              ],
            },
          ],
        },
        {
          title: "pos 4: avg = 6 // 2 = 3",
          body:
            "Two buildings are open over `[3, 4)`: `avg = 6 // 2 = 3`. The last segment ends at 3 but has average 2, so it cannot be extended.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["(1, +2)", "(3, +4)", "(4, −2)", "(9, −4)"],
              states: { 2: "active" },
            },
            { kind: "calc", left: "6", op: "//", right: "2", result: "3", verdict: "match" },
          ],
        },
        {
          title: "Append [3,4,3], apply −2",
          body: "Append `[3, 4, 3]`, then apply `(4, -2)`: `total = 4`, `count = 1`, `prev = 4`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "street",
              values: ["[1, 3, 2]", "[3, 4, 3]"],
              states: { 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4", state: "new" },
                { name: "count", value: "1", state: "new" },
                { name: "prev", value: "4" },
              ],
            },
          ],
        },
        {
          title: "pos 9: avg = 4 // 1 = 4",
          body: "The last event is at 9: one building is open with height 4 → `4 // 1 = 4`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["(1, +2)", "(3, +4)", "(4, −2)", "(9, −4)"],
              states: { 3: "active" },
            },
            { kind: "calc", left: "4", op: "//", right: "1", result: "4", verdict: "match" },
          ],
        },
        {
          title: "Append [4,9,4], apply −4",
          body:
            "Append the third segment. Applying `(9, -4)` empties the street (`total = 0`, `count = 0`) and the event list is exhausted.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "street",
              values: ["[1, 3, 2]", "[3, 4, 3]", "[4, 9, 4]"],
              states: { 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "count", value: "0" },
                { name: "prev", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Return the street",
          body:
            "One sort of 2n events plus one linear sweep - O(n log n) time, O(n) space. The merge check keeps the output minimal: adjacent spans with the same average collapse into one.\n\nReturn `[[1,3,2],[3,4,3],[4,9,4]]`.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[1,3,2],[3,4,3],[4,9,4]]",
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
