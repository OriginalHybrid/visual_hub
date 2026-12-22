import type { Lesson } from "../../lib/types";

export const findAValueOfAMysteriousFunctionClosestToTarget: Lesson = {
  question: 1521,
  statement:
    "Let `func(arr, l, r)` be the bitwise AND of `arr[l] & arr[l+1] & ... & arr[r]`. Given `arr` and `target`, return the minimum possible value of `|func(arr, l, r) - target|` over all `0 <= l <= r < arr.length`.",
  example: {
    input: "arr = [9, 12, 3, 7, 15], target = 5",
    output: "2",
    explanation:
      "The subarray ANDs include 7 (at [3..3]) and 3 (at [2..2]), so |7 − 5| = |3 − 5| = 2, and no subarray AND is closer to 5.",
  },
  tags: ["Array", "Bit Manipulation"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Fix the left end, extend the right end, and carry the running AND - every subarray in O(n²).",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = infinity",
        "for l from 0 to n-1:",
        "    cur = arr[l]",
        "    for r from l to n-1:",
        "        cur = cur & arr[r]",
        "        best = min(best, |cur - target|)",
        "return best",
      ],
      code: `def closest_to_target(arr, target):
    best = float("inf")
    for l in range(len(arr)):
        cur = arr[l]
        for r in range(l, len(arr)):
            cur &= arr[r]
            best = min(best, abs(cur - target))
    return best`,
      steps: [
        {
          title: "Fix l = 0, carry the AND",
          body:
            "Every subarray is pinned by its left end `l` and right end `r`. For each `l`, keep `cur` = AND of arr[l..r] while `r` walks right - one cheap `&` per step instead of recomputing the whole AND.\n\nStart with `l = 0`, `cur = arr[0] = 9` and `best = ∞`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 12, 3, 7, 15],
              pointers: [{ name: "l", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "9" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "|9 − 5| = 4 → best = 4",
          body:
            "The first subarray is [0..0] with AND 9. Its distance to the target is |9 − 5| = 4, so `best` becomes 4.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 12, 3, 7, 15],
              states: { 0: "active" },
              pointers: [
                { name: "l", index: 0 },
                { name: "r", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "|9 − 5|", left: "9", op: "−", right: "5", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "new" }] },
          ],
        },
        {
          title: "9 & 12 = 8",
          body:
            "Extend to `r = 1`: the AND of [0..1] is `9 & 12`. In binary, 1001 & 1100 keeps only the bits both numbers share: 1000 = 8.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 12, 3, 7, 15],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "r", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "cur & arr[r]", left: "9", op: "&", right: "12", result: "8" },
            {
              kind: "vars",
              label: "in binary",
              items: [
                { name: "9", value: "1001" },
                { name: "12", value: "1100" },
                { name: "AND", value: "1000", state: "found" },
              ],
            },
          ],
        },
        {
          title: "|8 − 5| = 3 → best = 3",
          body:
            "8 is closer to the target than 9 was: |8 − 5| = 3 beats 4, so `best` drops to 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 12, 3, 7, 15],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "r", index: 1 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "|8 − 5|", left: "8", op: "−", right: "5", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "8 & 3 = 0 → no gain",
          body:
            "At `r = 2`: [0..2] AND = `8 & 3` = 0. The distance is |0 − 5| = 5, worse than 3, so `best` stays.\n\nOnce the AND reaches 0 every further extension is still 0 - this `l` is finished.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 12, 3, 7, 15],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "r", index: 2 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "cur & arr[r]", left: "8", op: "&", right: "3", result: "0" },
            { kind: "calc", label: "distance = |0 − 5|", left: "5", op: "−", right: "0", result: "5", verdict: "too-big", verdictText: "5 > best 3" },
          ],
        },
        {
          title: "l = 1: fresh cur = 12",
          body:
            "Move the left end: `cur` resets to `arr[1] = 12`. Walking `r = 1..4` gives 12, 12 & 3 = 0, then 0, 0 - distances 7, 5, 5, 5. None of them beats 3.\n\nEach `l` starts a brand-new chain.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 12, 3, 7, 15],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "l", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "12", state: "new" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "l = 2: 3 is close! best = 2",
          body:
            "`cur = 3` at [2..2]: |3 − 5| = 2 → new best. Extending: 3 & 7 = 3 and 3 & 15 = 3, still distance 2 - nothing better, nothing worse.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 12, 3, 7, 15],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "l", index: 2 }, { name: "r", index: 2, tone: "mint" }],
              window: { from: 2, to: 2 },
            },
            { kind: "calc", label: "|3 − 5|", left: "5", op: "−", right: "3", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "l = 3, 4: nothing closer → 2",
          body:
            "`l = 3`: 7 → |7 − 5| = 2, then 7 & 15 = 7 → 2. `l = 4`: 15 → 10. No subarray AND is closer to 5 than 7 or 3 are.\n\nAll n(n+1)/2 = 15 subarrays were examined with O(1) work each: O(n²) time, O(1) space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 12, 3, 7, 15],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "found", 4: "muted" },
            },
            { kind: "answer", label: "return", value: "2", sub: "|7 − 5| = |3 − 5| = 2" },
          ],
        },
      ],
    },
    {
      id: "and-set-per-index",
      name: "ANDs ending at each index",
      tagline: "For each element keep the distinct ANDs of all subarrays ending there - at most one per bit, so the set stays tiny.",
      time: "O(n · 20)",
      space: "O(20)",
      pseudocode: [
        "best = infinity",
        "cur = {}                  # ANDs of subarrays ending at the previous index",
        "for x in arr:",
        "    cur = {x} ∪ {v & x for v in cur}",
        "    for v in cur:",
        "        best = min(best, |v - target|)",
        "return best",
      ],
      code: `def closest_to_target(arr, target):
    best = float("inf")
    cur = set()
    for x in arr:
        cur = {x} | {v & x for v in cur}
        for v in cur:
            best = min(best, abs(v - target))
    return best`,
      steps: [
        {
          title: "Keep only ANDs ending at i",
          body:
            "Key observation: a subarray ending at the current index either starts here (AND = `x`) or is an old subarray ending one step earlier extended by `x` (AND = `v & x`). So one set per index is enough.\n\nOnly **distinct** values matter, and there are at most ~20 of them - each extension can only clear bits. `cur` starts empty, `best = ∞`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "arr", values: [9, 12, 3, 7, 15] },
            { kind: "hash", label: "cur", entries: [], emptyHint: "no subarrays yet" },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "x = 9: cur = {9}",
          body:
            "First element: the only subarray ending at 0 is [0..0], so `cur = {9}`. The 9 itself is always added, it represents the subarray that starts at the current index.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 12, 3, 7, 15],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "cur", entries: [{ key: "9", value: "1001", state: "new" }] },
          ],
        },
        {
          title: "|9 − 5| = 4 → best = 4",
          body: "Check every value in the set: only 9, distance 4.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "cur", entries: [{ key: "9", value: "1001", state: "active" }] },
            { kind: "calc", label: "|9 − 5|", left: "9", op: "−", right: "5", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "new" }] },
          ],
        },
        {
          title: "x = 12: 9 & 12 = 8",
          body:
            "For every old value `v` compute `v & 12` - only 9 is old, and 9 & 12 = 8. Add 12 itself for the subarray [1..1]: `cur = {12, 8}`.\n\nThe two entries stand for [1..1] and [0..1].",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 12, 3, 7, 15],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "9", op: "&", right: "12", result: "8" },
            {
              kind: "hash",
              label: "cur",
              entries: [
                { key: "12", value: "1100", state: "new" },
                { key: "8", value: "1000", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Distances 7 and 3 → best = 3",
          body:
            "|12 − 5| = 7 and |8 − 5| = 3. The second one wins, `best` drops to 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "cur",
              entries: [
                { key: "12", value: "1100" },
                { key: "8", value: "1000", state: "active" },
              ],
            },
            { kind: "calc", label: "|12 − 5|", left: "12", op: "−", right: "5", result: "7" },
            { kind: "calc", label: "|8 − 5|", left: "8", op: "−", right: "5", result: "3", verdict: "match" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "x = 3: everything collapses to 0",
          body:
            "12 & 3 = 0 and 8 & 3 = 0, plus 3 itself: `cur = {3, 0}`. Two old values merged into one - distinct ANDs can only disappear as the set is transformed, never multiply beyond one per bit.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 12, 3, 7, 15],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "vars",
              label: "old value & 3",
              items: [
                { name: "12 & 3", value: "0" },
                { name: "8 & 3", value: "0" },
              ],
            },
            {
              kind: "hash",
              label: "cur",
              entries: [
                { key: "3", value: "0011", state: "new" },
                { key: "0", value: "0000", state: "new" },
              ],
            },
          ],
        },
        {
          title: "|3 − 5| = 2 → best = 2",
          body:
            "|3 − 5| = 2 (and |0 − 5| = 5). A new best - the answer cannot get better than this for this example.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "cur", entries: [{ key: "3", value: "0011", state: "active" }, { key: "0", value: "0000" }] },
            { kind: "calc", label: "|3 − 5|", left: "5", op: "−", right: "3", result: "2", verdict: "match" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "x = 7: cur = {7, 3, 0}",
          body:
            "3 & 7 = 3, 0 & 7 = 0, plus 7: `cur = {7, 3, 0}`. Distances 2, 2, 5 - `best` stays 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 12, 3, 7, 15],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "hash",
              label: "cur",
              entries: [
                { key: "7", value: "0111", state: "new" },
                { key: "3", value: "0011" },
                { key: "0", value: "0000" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "distances", value: "2, 2, 5" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "x = 15: cur = {15, 7, 3, 0}",
          body:
            "7 & 15 = 7, 3 & 15 = 3, 0 & 15 = 0, plus 15. Distances 10, 2, 2, 5 - still 2.\n\nThe set never grows past one entry per bit: as a subarray grows, each AND can only clear bits, so at most 20 distinct values can end at one index.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 12, 3, 7, 15],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
            },
            {
              kind: "hash",
              label: "cur",
              entries: [
                { key: "15", value: "1111", state: "new" },
                { key: "7", value: "0111" },
                { key: "3", value: "0011" },
                { key: "0", value: "0000" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "Every `l` is covered implicitly: each value in `cur` stands for some subarray [l..i]. Each index does O(1) work per distinct value, so the total is O(n · 20) time and O(20) space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "O(n · 20) time · O(20) space",
            },
          ],
        },
      ],
    },
  ],
};
