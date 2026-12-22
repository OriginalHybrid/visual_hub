import type { Lesson } from "../../lib/types";

export const rangeModule: Lesson = {
  question: 715,
  statement:
    "Design a data structure that tracks ranges of numbers on a number line. `addRange(left, right)` marks every point in `[left, right)` as covered, `removeRange(left, right)` unmarks them, and `queryRange(left, right)` returns whether the whole half-open range is covered. Ranges are half-open: `left` is included, `right` is not - and touching or overlapping ranges merge.",
  example: {
    input:
      'ops = ["RangeModule","addRange","removeRange","queryRange","queryRange","queryRange","addRange"], args = [[],[10,20],[14,16],[10,14],[13,15],[16,17],[18,25]]',
    output: "[null,null,null,true,false,true,null]",
    explanation:
      "After addRange(10, 20) and removeRange(14, 16) the covered set is [10, 14) ∪ [16, 20). [13, 15) straddles that hole, so it is not fully covered, while [10, 14) and [16, 17) are. The last addRange(18, 25) merges [16, 20) into [16, 25).",
  },
  tags: ["Design", "Segment Tree", "Ordered Set"],
  approaches: [
    {
      id: "covered-points",
      name: "Covered points set",
      tagline: "The most literal idea: a set holding every covered integer. Add and discard points, query checks them one by one.",
      time: "O(k) per operation · k = right − left",
      space: "O(k) covered points",
      pseudocode: [
        "covered = set()",
        "addRange(l, r):",
        "    for p in l .. r-1: covered.add(p)",
        "removeRange(l, r):",
        "    for p in l .. r-1: covered.discard(p)",
        "queryRange(l, r):",
        "    for p in l .. r-1:",
        "        if p not in covered: return False",
        "    return True",
      ],
      code: `class RangeModule:
    def __init__(self):
        self.covered = set()

    def addRange(self, left, right):
        for p in range(left, right):
            self.covered.add(p)

    def removeRange(self, left, right):
        for p in range(left, right):
            self.covered.discard(p)

    def queryRange(self, left, right):
        for p in range(left, right):
            if p not in self.covered:
                return False
        return True`,
      steps: [
        {
          title: "Half-open means r is excluded",
          body:
            "`[left, right)` contains `left` but not `right`: it is exactly the integers `left .. right-1`. The most literal structure is a Python set holding every covered integer - one entry per point.\n\nThe number line below shows the points 10..24 that our example touches.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "number line 10..24",
              values: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
              caption: "empty set - nothing covered yet",
            },
            {
              kind: "vars",
              items: [
                { name: "rule", value: "[l, r) = l .. r−1" },
                { name: "covered", value: "{}" },
              ],
            },
          ],
        },
        {
          title: "addRange(10, 20): add 10 points",
          body:
            "The loop runs for `p = 10, 11, ... 19` - the upper bound 20 is never added. `20 − 10 = 10` insertions, each one O(1).\n\nEvery cell 10..19 is now lit.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "number line 10..24",
              values: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
              },
            },
            { kind: "calc", label: "points added", left: "20", op: "−", right: "10", result: "10" },
          ],
        },
        {
          title: "removeRange(14, 16): remove 14 and 15",
          body:
            "Exactly the two points 14 and 15 are discarded - `16 − 14 = 2` removals. The hole is visible immediately: 13 is covered, 14 and 15 are not, 16 is covered again.\n\nNothing else changes, because a set has no notion of ranges.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "number line 10..24",
              values: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "compare",
                5: "compare",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
              },
            },
            { kind: "calc", label: "points removed", left: "16", op: "−", right: "14", result: "2" },
          ],
        },
        {
          title: "queryRange(10, 14): every point present",
          body:
            "The query walks 10, 11, 12, 13 - all four are in the set, so the loop finishes and returns `True`.\n\nFour membership tests for a range of length 4.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "number line 10..24",
              values: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "checked", value: "10, 11, 12, 13" },
                { name: "missing", value: "none", state: "found" },
                { name: "result", value: "True" },
              ],
            },
          ],
        },
        {
          title: "queryRange(13, 15): 14 is missing → False",
          body:
            "This time the range is 13..14. Point 13 passes, but the very next lookup finds 14 was removed - `14 in covered` is `False` - so the function returns `False` immediately.\n\nOne missing point is enough to reject the whole query.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "number line 10..24",
              values: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
              states: { 3: "visited", 4: "compare", 5: "compare" },
              window: { from: 3, to: 4 },
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "14" },
                { name: "14 in covered", value: "False", state: "active" },
                { name: "return", value: "False" },
              ],
            },
          ],
        },
        {
          title: "queryRange(16, 17): 16 present → True",
          body:
            "A range of length 1: check 16, it is in the set, return `True`.\n\nThe cost of a query is always proportional to the length of the range - nothing is shared between points.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "number line 10..24",
              values: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
              states: { 6: "found" },
              window: { from: 6, to: 6 },
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "16" },
                { name: "16 in covered", value: "True", state: "found" },
                { name: "return", value: "True" },
              ],
            },
          ],
        },
        {
          title: "addRange(18, 25): 7 more points",
          body:
            "The last call adds 18..24: `25 − 18 = 7` insertions. Notice that 18 and 19 were already present - a set silently ignores duplicates, but the loop still visits them.\n\nThe covered set is now 10..13 and 16..24.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "number line 10..24",
              values: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "out",
                5: "out",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
                11: "found",
                12: "found",
                13: "found",
                14: "found",
              },
            },
            { kind: "calc", label: "points added", left: "25", op: "−", right: "18", result: "7" },
          ],
        },
        {
          title: "Correct - but it scales with the range",
          body:
            "Every operation touches every integer of its range. With coordinates up to 10⁹ a single `addRange(1, 10⁹)` would loop a billion times.\n\nThe next approaches store **ranges** instead of points, so the work depends on how many intervals exist, not on how wide they are.",
          pseudoLine: 9,
          codeLine: 17,
          note: {
            kind: "warn",
            title: "The real constraint",
            text: "LeetCode allows 1 ≤ left < right ≤ 10⁹ with up to 2·10⁴ calls - a per-point set can never pass that.",
          },
          visual: [
            {
              kind: "answer",
              label: "output",
              value: "[null,null,null,true,false,true,null]",
              sub: "correct, but O(right − left) per operation",
            },
          ],
        },
      ],
    },
    {
      id: "sorted-intervals",
      name: "Sorted interval list",
      tagline: "Keep disjoint intervals sorted - merge on add, split on remove, bisect on query.",
      time: "addRange/removeRange O(n) · queryRange O(log n)",
      space: "O(n) intervals",
      pseudocode: [
        "intervals = []                   # sorted, disjoint, half-open",
        "addRange(l, r):",
        "    skip intervals that end before l",
        "    absorb intervals that start at or before r:",
        "        l = min(l, start); r = max(r, end)",
        "    store (l, r), then the untouched rest",
        "removeRange(l, r):",
        "    for each interval [a, b):",
        "        if b <= l or r <= a: keep it unchanged",
        "        else: keep [a, l) and/or [r, b)",
        "queryRange(l, r):",
        "    i = last interval with start <= l",
        "    return i >= 0 and intervals[i].end >= r",
      ],
      code: `import bisect

class RangeModule:
    def __init__(self):
        self.intervals = []                 # sorted, disjoint [l, r)

    def addRange(self, left, right):
        merged, i = [], 0
        while i < len(self.intervals) and self.intervals[i][1] < left:
            merged.append(self.intervals[i])
            i += 1
        while i < len(self.intervals) and self.intervals[i][0] <= right:
            left = min(left, self.intervals[i][0])
            right = max(right, self.intervals[i][1])
            i += 1
        merged.append((left, right))
        self.intervals = merged + self.intervals[i:]

    def removeRange(self, left, right):
        kept = []
        for a, b in self.intervals:
            if b <= left or right <= a:
                kept.append((a, b))
                continue
            if a < left:
                kept.append((a, left))
            if right < b:
                kept.append((right, b))
        self.intervals = kept

    def queryRange(self, left, right):
        i = bisect.bisect_right(self.intervals, (left, float("inf"))) - 1
        return i >= 0 and self.intervals[i][1] >= right`,
      steps: [
        {
          title: "Only disjoint intervals, kept sorted",
          body:
            "Instead of every point, store only maximal covered intervals `[l, r)` - they never overlap and are sorted by start. Four points `{10,11,12,13}` collapse into one interval `[10, 14)`.\n\nThe invariant: no two intervals touch, so between two entries the line is definitely free.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "intervals", value: "[]" },
                { name: "invariant", value: "sorted · disjoint · maximal" },
              ],
            },
          ],
        },
        {
          title: "addRange(10, 20): nothing to merge",
          body:
            "The first loop skips intervals ending before 10 - the list is empty. The second loop absorbs intervals starting at or before 20 - also none. So the new interval is appended as is.\n\nFor a single interval, `merged = []` and `intervals = [] + [(10, 20)]`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[10, 20)"],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "merged", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "removeRange(14, 16): does [10, 20) overlap?",
          body:
            "First compute the two escape conditions for `[a, b) = [10, 20)`:\n\n`b <= left` → `20 <= 14` is **False**, and `right <= a` → `16 <= 10` is **False**. Neither holds, so the interval really overlaps the removed range.",
          pseudoLine: 9,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[10, 20)"],
              states: { 0: "compare" },
              pointers: [{ name: "[a, b)", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "b <= left", value: "20 ≤ 14 → False" },
                { name: "right <= a", value: "16 ≤ 10 → False" },
                { name: "overlaps", value: "True", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Split it: keep the left and right remainders",
          body:
            "Because `a = 10 < left = 14`, the piece `[10, 14)` survives. Because `right = 16 < b = 20`, the piece `[16, 20)` survives too.\n\nThe middle `[14, 16)` is gone - one interval became two, and the list stays sorted and disjoint.",
          pseudoLine: 10,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[10, 14)", "[16, 20)"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "a < left", value: "10 < 14 → keep [10, 14)" },
                { name: "right < b", value: "16 < 20 → keep [16, 20)" },
              ],
            },
          ],
        },
        {
          title: "queryRange(10, 14): bisect for the right interval",
          body:
            "Binary search `(left, ∞)` in the sorted list and step one back: `bisect_right([(10,14),(16,20)], (10,∞)) = 1`, so `i = 0`. That is the last interval starting at or before 10.\n\nOnly this interval can possibly contain the query.",
          pseudoLine: 12,
          codeLine: 32,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[10, 14)", "[16, 20)"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "bisect", value: "1" },
                { name: "i", value: "1 − 1 = 0" },
              ],
            },
          ],
        },
        {
          title: "Check the end: 14 ≥ 14 → True",
          body:
            "The interval starts at 10 ≤ 10, so the only remaining question is whether it reaches `right = 14`: `intervals[0][1] = 14 >= 14` is `True`.\n\nOne binary search plus one comparison - no point-by-point walk.",
          pseudoLine: 13,
          codeLine: 33,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[10, 14)", "[16, 20)"],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "14",
              op: ">=",
              right: "14",
              result: "True",
              verdict: "match",
              verdictText: "queryRange(10, 14) = True",
            },
          ],
        },
        {
          title: "queryRange(13, 15): 14 ≥ 15 → False",
          body:
            "The bisect lands on the same interval `[10, 14)` because it starts at 10 ≤ 13. But the query ends at 15: `14 >= 15` is `False`, so the interval cannot cover it.\n\nThe point 14 itself is exactly where the hole starts - one comparison catches it.",
          pseudoLine: 13,
          codeLine: 33,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[10, 14)", "[16, 20)"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              left: "14",
              op: ">=",
              right: "15",
              result: "False",
              verdict: "too-small",
              verdictText: "the interval ends before 15",
            },
          ],
        },
        {
          title: "queryRange(16, 17): i = 1 → 20 ≥ 17 → True",
          body:
            "Now `bisect_right(..., (16, ∞)) = 2`, so `i = 1` and the candidate is `[16, 20)`. It starts at 16 ≤ 16 and ends at 20: `20 >= 17` is `True`.",
          pseudoLine: 13,
          codeLine: 33,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[10, 14)", "[16, 20)"],
              states: { 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "20",
              op: ">=",
              right: "17",
              result: "True",
              verdict: "match",
              verdictText: "queryRange(16, 17) = True",
            },
          ],
        },
        {
          title: "addRange(18, 25): absorb [16, 20)",
          body:
            "First loop: `[10, 14)` ends at 14 < 18, so it is copied untouched and skipped. `[16, 20)` ends at 20, not before 18 - stop.\n\nSecond loop: `16 <= 25`, so absorb it: `left = min(18, 16) = 16` and `right = max(25, 20) = 25`. Store `(16, 25)` after `[10, 14)`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[10, 14)", "[16, 25)"],
              states: { 0: "muted", 1: "found" },
            },
            { kind: "calc", label: "new left", left: "18", op: "min", right: "16", result: "16" },
            { kind: "calc", label: "new right", left: "25", op: "max", right: "20", result: "25" },
          ],
        },
        {
          title: "Same answers, far less work",
          body:
            "Every operation now walks only the intervals, never the individual points. Queries are a binary search; add and remove rewrite the list in O(n).\n\nWith at most 10⁹ points but only a few thousand intervals, this is already practical. The segment tree removes the remaining O(n) update cost.",
          pseudoLine: 13,
          codeLine: 33,
          note: {
            kind: "tip",
            title: "Why touching intervals merge",
            text: "The condition intervals[i][0] <= right (not <) merges [10, 20) with [20, 25). Adjacent intervals are never left side by side, which keeps the invariant.",
          },
          visual: [
            {
              kind: "answer",
              label: "output",
              value: "[null,null,null,true,false,true,null]",
              sub: "query O(log n) · add/remove O(n)",
            },
          ],
        },
      ],
    },
    {
      id: "lazy-segment-tree",
      name: "Lazy segment tree",
      tagline: "One binary tree over [1, 10⁹]: each node is covered, free, or mixed - an update stops as soon as a node fits.",
      time: "O(log 10⁹) per operation",
      space: "O(operations · log 10⁹) nodes",
      pseudocode: [
        "tree = {}                        # 1 covered, -1 free, 0 mixed",
        "update(node, lo, hi, l, r, cover):",
        "    if [lo, hi] misses [l, r]: return",
        "    if [lo, hi] is inside [l, r]:",
        "        tree[node] = cover; return",
        "    push node's state down to both children",
        "    update the left and right children",
        "    tree[node] = child state if they agree else 0",
        "query(node, lo, hi, l, r):",
        "    if [lo, hi] misses [l, r]: return True",
        "    if node is uniform: return node is covered",
        "    return query(left child) and query(right child)",
        "addRange(l, r): update(root, l, r - 1, 1)",
        "removeRange(l, r): update(root, l, r - 1, -1)",
        "queryRange(l, r): return query(root, l, r - 1)",
      ],
      code: `class RangeModule:
    def __init__(self):
        self.tree = {}                  # 1 covered, -1 free, 0 mixed

    def update(self, node, lo, hi, left, right, cover):
        if right < lo or hi < left:
            return
        if left <= lo and hi <= right:
            self.tree[node] = cover
            return
        mid = (lo + hi) // 2
        if self.tree.get(node):
            self.tree[2 * node] = self.tree[2 * node + 1] = self.tree[node]
            self.tree[node] = 0
        self.update(2 * node, lo, mid, left, right, cover)
        self.update(2 * node + 1, mid + 1, hi, left, right, cover)
        a, b = self.tree.get(2 * node, -1), self.tree.get(2 * node + 1, -1)
        self.tree[node] = a if a == b else 0

    def query(self, node, lo, hi, left, right):
        if right < lo or hi < left:
            return True
        state = self.tree.get(node, -1)
        if state != 0:
            return state == 1
        mid = (lo + hi) // 2
        return self.query(2 * node, lo, mid, left, right) and \\
               self.query(2 * node + 1, mid + 1, hi, left, right)

    def addRange(self, left, right):
        self.update(1, 1, 10 ** 9, left, right - 1, 1)

    def removeRange(self, left, right):
        self.update(1, 1, 10 ** 9, left, right - 1, -1)

    def queryRange(self, left, right):
        return self.query(1, 1, 10 ** 9, left, right - 1)`,
      steps: [
        {
          title: "Three states per node",
          body:
            "A segment tree over the coordinate range splits every node in half. Each node stores `1` if all its points are covered, `-1` if all are free, and `0` if its children disagree. Untouched nodes are implicitly free (`-1`).\n\nUpdates recurse only into nodes that partially overlap the target range - a node fully inside is marked and the recursion stops. That is what keeps each call logarithmic.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "number line 10..24",
              values: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
              caption: "nothing covered - every tree node is free",
            },
            { kind: "hash", label: "tree", entries: [], emptyHint: "tree = {} · all free" },
            {
              kind: "vars",
              items: [
                { name: "universe", value: "[1, 10⁹]" },
                { name: "states", value: "1 / −1 / 0" },
              ],
            },
          ],
        },
        {
          title: "addRange(10, 20): [10, 17] fits → mark and stop",
          body:
            "`update(root, 10..19, cover=1)`. The root is not fully inside, so it splits. In the zoomed tree below, the left child `[10, 17]` lies entirely inside 10..19: mark it `1` and return - none of its descendants are visited.\n\nThe right child only partly overlaps, so it must recurse. The coverage line already shows 10..17 covered.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "number line 10..24",
              values: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
              caption: "left block marked, right block still pending",
            },
            {
              kind: "hash",
              label: "tree · zoomed over 10..24",
              entries: [
                { key: "[10, 24]", value: "partial → split", state: "active" },
                { key: "[10, 17]", value: "inside → 1", state: "found" },
                { key: "[18, 24]", value: "partial → recurse", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Right half: [18, 19] covered, [20, 21] untouched",
          body:
            "`[18, 24]` splits into `[18, 21]` and `[22, 24]`. `[18, 21]` is still partial (19 < 21), so it splits again: `[18, 19]` is inside → `1`, while `[20, 21]` misses the range entirely → return unchanged.\n\nRecomputing upward: `[18, 21]` sees `1` vs free → `0`, `[18, 24]` → `0`, and the root → `0` (covered left, mixed right).",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "number line 10..24",
              values: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
              },
            },
            {
              kind: "hash",
              label: "tree · zoomed over 10..24",
              entries: [
                { key: "[18, 21]", value: "1 vs free → 0", state: "active" },
                { key: "[18, 19]", value: "inside → 1", state: "found" },
                { key: "[20, 21]", value: "miss → free", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "removeRange(14, 16): push down before descending",
          body:
            "`update(root, 14..15, cover=-1)`. The root is mixed, so descend - but `[10, 17]` is marked `1`, a **lazy** node: its children were never told.\n\nBefore recursing, copy `1` into both children and turn the parent into `0`. Without this push-down the children would still look free and the removal would be wrong.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "number line 10..24",
              values: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
              },
            },
            {
              kind: "hash",
              label: "tree · zoomed over 10..24",
              entries: [
                { key: "[10, 17]", value: "was 1 → now 0", state: "active" },
                { key: "[10, 13]", value: "child ← 1", state: "new" },
                { key: "[14, 17]", value: "child ← 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "[14, 15] is inside → mark −1",
          body:
            "`[14, 17]` also carries a lazy `1`, so it pushes down too: `[14, 15]` and `[16, 17]` become `1`. Then `[14, 15]` is fully inside 14..15 → set it to `-1` and stop.\n\n`[16, 17]` does not intersect the removed range, so it keeps its `1`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "number line 10..24",
              values: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "out",
                5: "out",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
              },
              caption: "14 and 15 are free again",
            },
            {
              kind: "hash",
              label: "tree · zoomed over 10..24",
              entries: [
                { key: "[14, 15]", value: "inside → −1", state: "muted" },
                { key: "[16, 17]", value: "miss → stays 1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Rebuild upward: −1 vs 1 → 0",
          body:
            "On the way back from the recursion, each parent compares its children: `[14, 17]` sees `-1` and `1` → `0`; `[10, 17]` sees `1` and `0` → `0`.\n\nA mixed node stores no promise - it just says \"ask my children\".",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "number line 10..24",
              values: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "out",
                5: "out",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
              },
            },
            {
              kind: "hash",
              label: "tree · zoomed over 10..24",
              entries: [
                { key: "[14, 17]", value: "−1 vs 1 → 0", state: "active" },
                { key: "[10, 17]", value: "1 vs 0 → 0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "queryRange(10, 14): all True → True",
          body:
            "`query(root, 10..13)`. A node that misses the query returns `True` (it never breaks the AND), a covered node returns `True` immediately, and only mixed nodes recurse.\n\n`[10, 13]` is covered → `True`; the right half misses → `True`. `True and True` is `True`.",
          pseudoLine: 12,
          codeLine: 27,
          visual: [
            {
              kind: "array",
              label: "number line 10..24",
              values: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "query path",
              entries: [
                { key: "[10, 13]", value: "covered → True", state: "found" },
                { key: "[18, 24]", value: "miss → True", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "queryRange(13, 15): True and False → False",
          body:
            "`query(13..14)`. The left side `[12, 13]` is covered → `True`. The right side reaches `[14, 15]`, which is marked `-1` → `False`.\n\nThe AND is `False`: one free point rejects the range, and Python even short-circuits the rest of the tree.",
          pseudoLine: 12,
          codeLine: 27,
          visual: [
            {
              kind: "array",
              label: "number line 10..24",
              values: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
              states: { 3: "found", 4: "compare" },
              window: { from: 3, to: 4 },
            },
            { kind: "calc", left: "True", op: "and", right: "False", result: "False", verdict: "too-small", verdictText: "14 is not covered" },
          ],
        },
        {
          title: "queryRange(16, 17): [16, 17] is covered → True",
          body:
            "`query(16..16)` reaches `[16, 17]`, which still carries `1` from the first addRange → return `True` without looking deeper.\n\nThis is the payoff of laziness: whole subtrees answer a query in one comparison.",
          pseudoLine: 11,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "number line 10..24",
              values: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
              states: { 6: "found" },
              window: { from: 6, to: 6 },
            },
            {
              kind: "hash",
              label: "query path",
              entries: [{ key: "[16, 17]", value: "covered → True", state: "found" }],
            },
          ],
        },
        {
          title: "addRange(18, 25): the whole right block fits",
          body:
            "`update(root, 18..24, cover=1)`. `[10, 17]` misses → untouched. `[18, 24]` is **entirely inside** → mark `1` and stop, covering 18..24 with a single write.\n\nThe interval list needed a merge scan for this; the tree just recognizes the exact node.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "number line 10..24",
              values: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "out",
                5: "out",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
                11: "found",
                12: "found",
                13: "found",
                14: "found",
              },
            },
            {
              kind: "hash",
              label: "tree · zoomed over 10..24",
              entries: [
                { key: "[18, 24]", value: "inside → 1", state: "found" },
                { key: "[10, 17]", value: "miss → untouched", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Every operation is logarithmic",
          body:
            "Each update touches O(log C) nodes and each query walks O(log C) nodes, with C = 10⁹ → about 30 levels. Compare that with O(n) per update for the interval list.\n\nThe price is memory: only visited nodes are stored, but that is O(operations · log C).",
          pseudoLine: 15,
          codeLine: 37,
          note: {
            kind: "tip",
            title: "Why lazy push-down is safe",
            text: "A node marked 1 means its whole subtree is covered. Children are only needed when a later operation must go deeper - that is exactly when the parent state is copied down first.",
          },
          visual: [
            {
              kind: "answer",
              label: "output",
              value: "[null,null,null,true,false,true,null]",
              sub: "O(log 10⁹) per operation · O(ops · log 10⁹) space",
            },
          ],
        },
      ],
    },
  ],
};
