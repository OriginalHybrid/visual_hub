import type { Lesson } from "../../lib/types";

export const minimumNumberOfTapsToOpenToWaterAGarden: Lesson = {
  question: 1326,
  statement:
    "There is a one-dimensional garden on the x-axis from point `0` to point `n`, with `n + 1` taps at points `0, 1, ..., n`. Opening tap `i` waters the interval `[i - ranges[i], i + ranges[i]]`. Return the minimum number of taps needed to water the whole garden `[0, n]`, or `-1` if it cannot be watered.",
  example: {
    input: "n = 7, ranges = [1,2,1,0,2,1,0,1]",
    output: "3",
    explanation: "Taps 1, 4 and 7 water [0,3], [2,6] and [6,7] - together the whole garden [0,7].",
  },
  tags: ["Array", "Dynamic Programming", "Greedy"],
  approaches: [
    {
      id: "brute-subsets",
      name: "Brute force (all subsets)",
      tagline: "Try every set of taps, smallest sets first, until one set waters every point.",
      time: "O(2^n · n)",
      space: "O(n)",
      pseudocode: [
        "for k in 1..n+1:",
        "    for taps in combinations(0..n, k):",
        "        covered = set()",
        "        for t in taps:",
        "            covered |= max(t-r,0)..min(t+r,n)",
        "        if len(covered) == n+1:",
        "            return k",
        "return -1",
      ],
      code: `from itertools import combinations
def min_taps(n, ranges):
    for k in range(1, n + 2):
        for taps in combinations(range(n + 1), k):
            covered = set()
            for t in taps:
                covered.update(range(max(t - ranges[t], 0), min(t + ranges[t], n) + 1))
            if len(covered) == n + 1:
                return k
    return -1`,
      steps: [
        {
          title: "Try every set of taps",
          body:
            "Opening a set of taps waters exactly the union of their intervals, so the most literal solution tries every subset, smallest first, and returns the first size whose union is the whole garden.\n\nWith `n = 7` there are 8 taps - `2^8 = 256` subsets in the worst case.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tap i → interval",
              values: ["[0,1]", "[0,3]", "[1,3]", "[3,3]", "[2,6]", "[4,6]", "[6,6]", "[6,7]"],
              caption: "intervals clipped to the garden [0, 7]",
            },
            { kind: "vars", items: [{ name: "n", value: "7" }, { name: "taps", value: "8" }] },
          ],
        },
        {
          title: "k = 1: tap 1 covers [0,3]",
          body:
            "`covered = {0, 1, 2, 3}` - only 4 points. `len(covered) = 4 != 8`, so this subset fails.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tap i → interval",
              values: ["[0,1]", "[0,3]", "[1,3]", "[3,3]", "[2,6]", "[4,6]", "[6,6]", "[6,7]"],
              states: { 0: "muted", 1: "active", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
            },
            {
              kind: "array",
              label: "covered points",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out", 5: "out", 6: "out", 7: "out" },
              caption: "4 of 8 points watered",
            },
          ],
        },
        {
          title: "k = 1: no tap is wide enough",
          body:
            "Tap 4 is the widest: `[2,6]` - still only 5 of 8 points, and it misses both 0 and 1. Tap 7 only covers `[6,7]`.\n\nEvery single tap fails, so no one-tap answer exists.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tap i → interval",
              values: ["[0,1]", "[0,3]", "[1,3]", "[3,3]", "[2,6]", "[4,6]", "[6,6]", "[6,7]"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active", 5: "muted", 6: "muted", 7: "muted" },
            },
            {
              kind: "array",
              label: "covered points",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "out" },
              caption: "tap 4 waters [2,6]",
            },
          ],
        },
        {
          title: "k = 2: taps {1, 4} cover 7 points",
          body:
            "Tap 1 gives `{0,1,2,3}`; tap 4 adds `{4,5,6}` (2 and 3 are already there). `covered = {0..6}` - 7 points, but point 7 is still dry.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tap i → interval",
              values: ["[0,1]", "[0,3]", "[1,3]", "[3,3]", "[2,6]", "[4,6]", "[6,6]", "[6,7]"],
              states: { 0: "muted", 1: "active", 2: "muted", 3: "muted", 4: "active", 5: "muted", 6: "muted", 7: "muted" },
            },
            {
              kind: "array",
              label: "covered points",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "out" },
              caption: "one point short",
            },
            { kind: "vars", items: [{ name: "len(covered)", value: "7" }, { name: "n + 1", value: "8" }] },
          ],
        },
        {
          title: "k = 2: pairs leave gaps",
          body:
            "`{1, 7}` waters `{0,1,2,3}` and `{6,7}` - a dry gap at 4..5. `{4, 7}` covers `{2..7}` but misses 0..1.\n\nNo pair covers all 8 points.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "covered points by {1, 7}",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out", 5: "out", 6: "found", 7: "found" },
              caption: "gap at points 4..5",
            },
            { kind: "vars", items: [{ name: "k", value: "2" }, { name: "pairs tried", value: "28" }] },
          ],
        },
        {
          title: "k = 3: {1, 4, 7} waters everything",
          body:
            "Tap 7 adds point 7 to the 7 points already covered: `covered = {0..7}` and `len(covered) == 8`.\n\nReturn `k = 3`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tap i → interval",
              values: ["[0,1]", "[0,3]", "[1,3]", "[3,3]", "[2,6]", "[4,6]", "[6,6]", "[6,7]"],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "muted", 4: "found", 5: "muted", 6: "muted", 7: "found" },
            },
            {
              kind: "array",
              label: "covered points",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "taps 1, 4 and 7" },
          ],
        },
      ],
    },
    {
      id: "interval-greedy",
      name: "Interval covering greedy",
      tagline: "Sort by left edge, then always extend the reach with the interval that ends furthest right.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "intervals = sorted (max(i-r,0), min(i+r,n)) for each tap",
        "taps = 0; reach = 0; i = 0",
        "while reach < n:",
        "    best = reach",
        "    while i < len(intervals) and intervals[i].left <= reach:",
        "        best = max(best, intervals[i].right)",
        "        i += 1",
        "    if best == reach: return -1",
        "    reach = best",
        "    taps += 1",
        "return taps",
      ],
      code: `def min_taps(n, ranges):
    intervals = sorted((max(i - r, 0), min(i + r, n)) for i, r in enumerate(ranges))
    taps = reach = i = 0
    while reach < n:
        best = reach
        while i < len(intervals) and intervals[i][0] <= reach:
            best = max(best, intervals[i][1])
            i += 1
        if best == reach:
            return -1
        reach = best
        taps += 1
    return taps`,
      steps: [
        {
          title: "Sort the intervals by left edge",
          body:
            "Greedy interval covering: keep `reach` = the rightmost watered point. Among all intervals starting at or before `reach`, open the one ending furthest right - any valid solution must also cover the next dry point, so taking the longest extension can never hurt.\n\nSorting lets one index `i` sweep the intervals once.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "intervals (sorted)",
              values: ["[0,1]", "[0,3]", "[1,3]", "[2,6]", "[3,3]", "[4,6]", "[6,6]", "[6,7]"],
              indexLabels: [0, 1, 2, 4, 3, 5, 6, 7],
              pointers: [{ name: "i", index: 0 }],
              caption: "small number under each cell = original tap index",
            },
            { kind: "vars", items: [{ name: "reach", value: "0" }, { name: "taps", value: "0" }] },
          ],
        },
        {
          title: "reach = 0: best right end is 3",
          body:
            "`[0,1]` and `[0,3]` both start at 0 <= `reach`. The best right end is 3.\n\n`[1,3]` starts at 1 > 0, so the inner loop stops there.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "intervals (sorted)",
              values: ["[0,1]", "[0,3]", "[1,3]", "[2,6]", "[3,3]", "[4,6]", "[6,6]", "[6,7]"],
              indexLabels: [0, 1, 2, 4, 3, 5, 6, 7],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "best", value: "3" }, { name: "reach", value: "0" }] },
          ],
        },
        {
          title: "Not stuck: reach = 3, taps = 1",
          body:
            "`best = 3` differs from `reach = 0`, so the extension is real: `reach = 3` and one tap is spent.\n\nIf `best` had stayed equal to `reach`, we would return -1 - nothing would touch the next dry point.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "intervals (sorted)",
              values: ["[0,1]", "[0,3]", "[1,3]", "[2,6]", "[3,3]", "[4,6]", "[6,6]", "[6,7]"],
              indexLabels: [0, 1, 2, 4, 3, 5, 6, 7],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "reach", value: "3", state: "new" },
                { name: "taps", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "reach = 3: [2,6] extends to 6",
          body:
            "`[1,3]`, `[2,6]` and `[3,3]` all start at or before 3. `[2,6]` ends at 6 - far better than anything seen so far.\n\n`best = max(3, 3, 6, 3) = 6`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "intervals (sorted)",
              values: ["[0,1]", "[0,3]", "[1,3]", "[2,6]", "[3,3]", "[4,6]", "[6,6]", "[6,7]"],
              indexLabels: [0, 1, 2, 4, 3, 5, 6, 7],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "best", value: "6" }, { name: "reach", value: "3" }] },
          ],
        },
        {
          title: "Commit: reach = 6, taps = 2",
          body:
            "`[1,3]` and `[3,3]` are skipped forever - they cannot extend past 3, while `[2,6]` does better.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "intervals (sorted)",
              values: ["[0,1]", "[0,3]", "[1,3]", "[2,6]", "[3,3]", "[4,6]", "[6,6]", "[6,7]"],
              indexLabels: [0, 1, 2, 4, 3, 5, 6, 7],
              states: { 2: "muted", 3: "found", 4: "muted" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "reach", value: "6", state: "new" },
                { name: "taps", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "reach = 6: three intervals overlap",
          body:
            "`[4,6]`, `[6,6]` and `[6,7]` all start at or before 6. The maximum right end is 7 - the end of the garden.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "intervals (sorted)",
              values: ["[0,1]", "[0,3]", "[1,3]", "[2,6]", "[3,3]", "[4,6]", "[6,6]", "[6,7]"],
              indexLabels: [0, 1, 2, 4, 3, 5, 6, 7],
              states: { 5: "compare", 6: "compare", 7: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "vars", items: [{ name: "best", value: "7" }, { name: "reach", value: "6" }] },
          ],
        },
        {
          title: "reach = 7 = n → return 3",
          body:
            "Commit `reach = 7`, `taps = 3`; then `reach < n` is False and the loop ends.\n\nEach extension was forced - no interval could cover more - so 3 taps is minimal.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "reach", value: "7", state: "found" },
                { name: "taps", value: "3", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "jump-game",
      name: "Jump Game greedy",
      tagline: "Compress the taps into the best jump from each point, then count the layers Jump Game II needs.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "max_range = [0] * (n + 1)",
        "for i, r in enumerate(ranges):",
        "    left, right = max(i-r, 0), min(i+r, n)",
        "    max_range[left] = max(max_range[left], right - left)",
        "jumps = reachable = curr = 0",
        "for i, length in enumerate(max_range):",
        "    if i > reachable: return -1",
        "    if i > curr:",
        "        curr = reachable",
        "        jumps += 1",
        "    reachable = max(reachable, i + length)",
        "return jumps",
      ],
      code: `def min_taps(n, ranges):
    max_range = [0] * (n + 1)
    for i, r in enumerate(ranges):
        left = max(i - r, 0)
        right = min(i + r, n)
        max_range[left] = max(max_range[left], right - left)
    jumps = reachable = curr = 0
    for i, length in enumerate(max_range):
        if i > reachable:
            return -1
        if i > curr:
            curr = reachable
            jumps += 1
        reachable = max(reachable, i + length)
    return jumps`,
      steps: [
        {
          title: "Turn taps into jumps",
          body:
            "A tap starting at `left` can be opened as soon as coverage is at least `left`, and then pushes coverage to `right` - a jump of `right - left` from position `left`.\n\nSo store the best jump at each start point in `max_range`, then solve Jump Game II on it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "max_range",
              values: [0, 0, 0, 0, 0, 0, 0, 0],
              caption: "best jump available from each garden point",
            },
            { kind: "vars", items: [{ name: "n", value: "7" }] },
          ],
        },
        {
          title: "Taps 0 and 1 both start at 0",
          body:
            "Tap 0: `[0,1]` → jump 1. Tap 1: `[0,3]` → jump 3.\n\n`max_range[0] = max(1, 3) = 3`: from point 0, the best tap reaches point 3.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "max_range",
              values: [3, 0, 0, 0, 0, 0, 0, 0],
              states: { 0: "found" },
            },
            { kind: "calc", label: "tap 1: right − left", left: "3", op: "−", right: "0", result: "3" },
          ],
        },
        {
          title: "Tap 2 starts at 1",
          body: "`[1,3]` → `max_range[1] = 3 - 1 = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "max_range",
              values: [3, 2, 0, 0, 0, 0, 0, 0],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "left", index: 1 }],
            },
            { kind: "calc", label: "tap 2: right − left", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Tap 4: jump 4 from 2",
          body:
            "`[2,6]` → `max_range[2] = 4`. Taps 3, 5, 6 and 7 add `[3,3]`, `[4,6]`, `[6,6]`, `[6,7]`, giving `max_range[3] = 0`, `max_range[4] = 2`, `max_range[6] = 1`.\n\nFinal: `max_range = [3, 2, 4, 0, 2, 0, 1, 0]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "max_range",
              values: [3, 2, 4, 0, 2, 0, 1, 0],
              states: { 0: "found", 1: "found", 2: "found", 4: "found", 6: "found" },
              pointers: [{ name: "left", index: 2 }],
              caption: "one entry per garden point 0..7",
            },
          ],
        },
        {
          title: "Jump pass, i = 0: reach 3",
          body:
            "Now it is Jump Game II. `reachable` = the furthest point any scanned jump reaches; `curr` = the end of the layer already paid for.\n\nAt `i = 0`: `reachable = max(0, 0 + 3) = 3`. `i > curr` is False, so no tap is counted yet.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "max_range",
              values: [3, 2, 4, 0, 2, 0, 1, 0],
              states: { 0: "active", 1: "muted", 2: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "jumps", value: "0" },
                { name: "curr", value: "0" },
                { name: "reachable", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: pay the first tap",
          body:
            "`1 > curr = 0`: index 1 lies beyond what 0 taps can cover, so one tap is spent - `curr = reachable = 3`, `jumps = 1`.\n\nThen `reachable = max(3, 1 + 2) = 3`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "max_range",
              values: [3, 2, 4, 0, 2, 0, 1, 0],
              states: { 0: "visited", 1: "active", 3: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "curr", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "jumps", value: "1", state: "new" },
                { name: "curr", value: "3", state: "new" },
                { name: "reachable", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: reach jumps to 6",
          body:
            "`2 > curr = 3` is False - still inside the layer. But `2 + 4 = 6`, so the next layer will end at 6: `reachable = max(3, 6) = 6`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "max_range",
              values: [3, 2, 4, 0, 2, 0, 1, 0],
              states: { 2: "active", 6: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "i + length", left: "2", op: "+", right: "4", result: "6" },
            { kind: "vars", items: [{ name: "reachable", value: "6", state: "new" }] },
          ],
        },
        {
          title: "i = 4: pay the second tap",
          body:
            "At `i = 3` nothing changes (`3 + 0 = 3`). At `i = 4`: `4 > curr = 3` → `curr = 6`, `jumps = 2`. Two taps now water `[0,6]`.\n\n`reachable = max(6, 4 + 2) = 6`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "max_range",
              values: [3, 2, 4, 0, 2, 0, 1, 0],
              states: { 4: "active", 6: "found" },
              pointers: [
                { name: "i", index: 4 },
                { name: "curr", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "jumps", value: "2", state: "new" },
                { name: "curr", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 6: reach the garden end",
          body:
            "Indices 3, 4 and 5 all keep `reachable` at 6. At `i = 6`, `max_range[6] = 1` → `reachable = max(6, 6 + 1) = 7`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "max_range",
              values: [3, 2, 4, 0, 2, 0, 1, 0],
              states: { 6: "active", 7: "found" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", label: "i + length", left: "6", op: "+", right: "1", result: "7" },
            { kind: "vars", items: [{ name: "reachable", value: "7", state: "new" }] },
          ],
        },
        {
          title: "i = 7: third tap, return 3",
          body:
            "`7 > curr = 6` → `curr = 7`, `jumps = 3`. The loop ends and returns 3.\n\nHad some index ever exceeded `reachable`, the garden would be impossible and the function would return -1 - e.g. `n = 3, ranges = [0,0,0,0]`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "vars", items: [{ name: "jumps", value: "3", state: "found" }, { name: "curr", value: "7", state: "found" }] },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
