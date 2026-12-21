import type { Lesson } from "../../lib/types";

export const fourSumII: Lesson = {
  question: 454,
  statement:
    "Given four integer arrays `nums1`, `nums2`, `nums3` and `nums4`, all of length n, count the tuples `(i, j, k, l)` such that `nums1[i] + nums2[j] + nums3[k] + nums4[l] == 0`.",
  example: {
    input: "nums1 = [1,2], nums2 = [-2,-1], nums3 = [-1,2], nums4 = [0,2]",
    output: "2",
    explanation: "The tuples (0, 0, 0, 1) and (1, 1, 0, 0) both sum to 0.",
  },
  tags: ["Array", "Hash Table"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Four nested loops: try every tuple once and count the ones that sum to zero.",
      time: "O(n⁴)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in range(n):",
        "    for j in range(n):",
        "        for k in range(n):",
        "            for l in range(n):",
        "                total = nums1[i] + nums2[j] + nums3[k] + nums4[l]",
        "                if total == 0:",
        "                    count += 1",
        "return count",
      ],
      code: `def four_sum_count(nums1, nums2, nums3, nums4):
    count = 0
    n = len(nums1)
    for i in range(n):
        for j in range(n):
            for k in range(n):
                for l in range(n):
                    total = nums1[i] + nums2[j] + nums3[k] + nums4[l]
                    if total == 0:
                        count += 1
    return count`,
      steps: [
        {
          title: "Four loops · 2⁴ = 16 tuples",
          body:
            "Every index runs over the whole array, independently: `2 · 2 · 2 · 2 = 16` combinations for n = 2.\n\nEach tuple is built as `(i, j, k, l)` - start with all four at index 0 and `count = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [-2, -1],
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "array",
              label: "nums3",
              values: [-1, 2],
              pointers: [{ name: "k", index: 0 }],
            },
            {
              kind: "array",
              label: "nums4",
              values: [0, 2],
              pointers: [{ name: "l", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "tuples", value: "16" },
              ],
            },
          ],
        },
        {
          title: "Tuple 1: 1 + (−2) + (−1) + 0",
          body:
            "Always add first, decide after. The four selected cells are `nums1[0]`, `nums2[0]`, `nums3[0]`, `nums4[0]`: `1 + (-2) + (-1) + 0 = -2`.\n\nThe two pair sums are added left to right: `-1` from the first two, `-1` from the last two.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums1", values: [1, 2], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "nums2", values: [-2, -1], states: { 0: "active" }, pointers: [{ name: "j", index: 0 }] },
            { kind: "array", label: "nums3", values: [-1, 2], states: { 0: "active" }, pointers: [{ name: "k", index: 0 }] },
            { kind: "array", label: "nums4", values: [0, 2], states: { 0: "active" }, pointers: [{ name: "l", index: 0 }] },
            { kind: "calc", left: "1 + -2", op: "+", right: "-1 + 0", result: "-2" },
          ],
        },
        {
          title: "−2 ≠ 0 → l advances",
          body:
            "The `if` fails, so `count` is not touched and the innermost loop moves on: `l` becomes 1.\n\nNothing was stored - the next tuple is tried.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums1", values: [1, 2], pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "nums2", values: [-2, -1], pointers: [{ name: "j", index: 0 }] },
            { kind: "array", label: "nums3", values: [-1, 2], pointers: [{ name: "k", index: 0 }] },
            { kind: "array", label: "nums4", values: [0, 2], states: { 0: "compare" }, pointers: [{ name: "l", index: 1 }] },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Tuple 2: 1 + (−2) + (−1) + 2",
          body:
            "Only `l` changed: `1 + (-2) + (-1) + 2 = 0`.\n\nThis time the sum hits the target exactly.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums1", values: [1, 2], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "nums2", values: [-2, -1], states: { 0: "active" }, pointers: [{ name: "j", index: 0 }] },
            { kind: "array", label: "nums3", values: [-1, 2], states: { 0: "active" }, pointers: [{ name: "k", index: 0 }] },
            { kind: "array", label: "nums4", values: [0, 2], states: { 1: "active" }, pointers: [{ name: "l", index: 1 }] },
            { kind: "calc", left: "1 + -2", op: "+", right: "-1 + 2", result: "0", verdict: "match", verdictText: "equals 0" },
          ],
        },
        {
          title: "0 → count = 1",
          body:
            "The condition holds, so `count` grows by one. The four contributing cells turn green.\n\nThen the loops keep marching through the remaining tuples.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums1", values: [1, 2], states: { 0: "found" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "nums2", values: [-2, -1], states: { 0: "found" }, pointers: [{ name: "j", index: 0 }] },
            { kind: "array", label: "nums3", values: [-1, 2], states: { 0: "found" }, pointers: [{ name: "k", index: 0 }] },
            { kind: "array", label: "nums4", values: [0, 2], states: { 1: "found" }, pointers: [{ name: "l", index: 1 }] },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Later tuple: 2 + (−1) + (−1) + 0",
          body:
            "Many tuples later the indices are `(1, 1, 0, 0)`: `2 + (-1) + (-1) + 0 = 0`.\n\nAgain compute the sum before deciding anything.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums1", values: [1, 2], states: { 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "nums2", values: [-2, -1], states: { 1: "active" }, pointers: [{ name: "j", index: 1 }] },
            { kind: "array", label: "nums3", values: [-1, 2], states: { 0: "active" }, pointers: [{ name: "k", index: 0 }] },
            { kind: "array", label: "nums4", values: [0, 2], states: { 0: "active" }, pointers: [{ name: "l", index: 0 }] },
            { kind: "calc", left: "2 + -1", op: "+", right: "-1 + 0", result: "0", verdict: "match", verdictText: "equals 0" },
          ],
        },
        {
          title: "Second hit → count = 2",
          body:
            "This tuple also sums to zero, so `count` becomes 2. No other tuple hits zero, so after all 16 are checked the counter stops at 2.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums1", values: [1, 2], states: { 1: "found" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "nums2", values: [-2, -1], states: { 1: "found" }, pointers: [{ name: "j", index: 1 }] },
            { kind: "array", label: "nums3", values: [-1, 2], states: { 0: "found" }, pointers: [{ name: "k", index: 0 }] },
            { kind: "array", label: "nums4", values: [0, 2], states: { 0: "found" }, pointers: [{ name: "l", index: 0 }] },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "All 16 tuples were examined and exactly two summed to zero.\n\nThe four loops multiply out to n⁴ tuples - for n = 200 that is already 1.6 billion additions.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "2 tuples out of 16" }],
        },
      ],
    },
    {
      id: "pair-sums-bisect",
      name: "Pair sums + binary search",
      tagline: "Split the four arrays into two halves, sort one half's sums and search the other's.",
      time: "O(n² log n)",
      space: "O(n²)",
      pseudocode: [
        "ab = [a + b for a in nums1 for b in nums2]",
        "cd = sorted(c + d for c in nums3 for d in nums4)",
        "count = 0",
        "for x in ab:",
        "    need = -x",
        "    count += occurrences of need in cd    # bisect both bounds",
        "return count",
      ],
      code: `from bisect import bisect_left, bisect_right

def four_sum_count(nums1, nums2, nums3, nums4):
    ab = [a + b for a in nums1 for b in nums2]
    cd = sorted(c + d for c in nums3 for d in nums4)
    count = 0
    for x in ab:
        need = -x
        lo = bisect_left(cd, need)
        hi = bisect_right(cd, need)
        count += hi - lo
    return count`,
      steps: [
        {
          title: "All a + b sums: 1 + (−2) = −1",
          body:
            "Instead of four loops, build the two halves: every `a + b` and every `c + d`. Each half has only n² = 4 values.\n\nThe first pair sum is `1 + (-2) = -1`, and the list collects all of them.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "ab",
              values: [-1, 0, 0, 1],
              states: { 0: "active" },
              caption: "from a in [1,2], b in [-2,-1]",
            },
            { kind: "calc", left: "1", op: "+", right: "-2", result: "-1" },
          ],
        },
        {
          title: "All c + d sums, sorted: [−1, 1, 2, 4]",
          body:
            "The second half: `(-1) + 0 = -1`, then `1`, `2`, `4`. Sorting makes it searchable.\n\nNow the question becomes: for each `x` in `ab`, how many values in `cd` equal `-x`?",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "cd (sorted)", values: [-1, 1, 2, 4], caption: "from c in [-1,2], d in [0,2]" },
            { kind: "calc", left: "-1", op: "+", right: "0", result: "-1" },
          ],
        },
        {
          title: "x = −1 → need = 1",
          body:
            "Take the first `x = -1` from `ab`. Its partner must be `need = -x = 1`.\n\nNow binary search `cd = [-1, 1, 2, 4]` for the value 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "ab",
              values: [-1, 0, 0, 1],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "array",
              label: "cd (sorted)",
              values: [-1, 1, 2, 4],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "need", value: "1" }] },
          ],
        },
        {
          title: "Found 1 at index 1 → count = 1",
          body:
            "`cd[1] = 1`, so both bisects land around index 1: `lo = 1`, `hi = 2`. The number of occurrences is `hi - lo = 1`.\n\nAdd it to `count`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "cd (sorted)",
              values: [-1, 1, 2, 4],
              states: { 1: "found" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "hi − lo", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "x = 0 (twice) → need = 0 → no match",
          body:
            "`ab` contains 0 twice, so this iteration happens twice. The value 0 is absent from `cd`: both bisects return index 1, giving `1 - 1 = 0`.\n\n`count` stays 1.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "cd (sorted)",
              values: [-1, 1, 2, 4],
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "hi − lo", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "x = 1 → need = −1 → count = 2",
          body:
            "The last `x` is 1, so the partner is `-1`, which sits at index 0. `lo = 0`, `hi = 1`, occurrences `1 - 0 = 1`.\n\nFinal `count`: `1 + 0 + 0 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "cd (sorted)",
              values: [-1, 1, 2, 4],
              states: { 0: "found" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "hi − lo", left: "1", op: "−", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "Each `x` costs one binary search of O(log n²), over n² values - O(n² log n) total. Better than n⁴, but the sorting and searching can still be avoided.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n² log n) time · O(n²) space" }],
        },
      ],
    },
    {
      id: "pair-sum-hash",
      name: "Pair-sum hash",
      tagline: "Count every a + b once, then each c + d is a single lookup of its opposite.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "ab_count = Counter(a + b for a in nums1 for b in nums2)",
        "count = 0",
        "for c in nums3:",
        "    for d in nums4:",
        "        pair = c + d",
        "        count += ab_count[-pair]",
        "return count",
      ],
      code: `from collections import Counter

def four_sum_count(nums1, nums2, nums3, nums4):
    ab_count = Counter(a + b for a in nums1 for b in nums2)
    count = 0
    for c in nums3:
        for d in nums4:
            pair = c + d
            count += ab_count[-pair]
    return count`,
      steps: [
        {
          title: "Count pair sums: 1 + (−2) = −1",
          body:
            "The key rearrangement: `a + b + c + d = 0` means `a + b = -(c + d)`. So count how often every `a + b` occurs, then look up the opposite of each `c + d`.\n\nFirst pair: `1 + (-2) = -1`, stored with count 1.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "ab", values: [-1, 0, 0, 1], states: { 0: "active" } },
            { kind: "calc", left: "1", op: "+", right: "-2", result: "-1" },
            { kind: "hash", label: "ab_count", entries: [{ key: "-1", value: "1", state: "new" }] },
          ],
        },
        {
          title: "ab_count = {−1: 1, 0: 2, 1: 1}",
          body:
            "After all four pairs: `-1` once, `0` twice (from `1 + (-1)` and `2 + (-2)`), `1` once. A Counter stores multiplicities, which is exactly what we need for counting tuples.\n\nThis is the entire O(n²) preparation.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "ab", values: [-1, 0, 0, 1], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" } },
            {
              kind: "hash",
              label: "ab_count",
              entries: [
                { key: "-1", value: "1" },
                { key: "0", value: "2" },
                { key: "1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "c = −1, d = 0 → pair = −1",
          body:
            "Now walk `nums3 × nums4`. First pair: `c + d = (-1) + 0 = -1`.\n\nCompute the pair sum before touching the hash.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums3", values: [-1, 2], pointers: [{ name: "c", index: 0 }] },
            { kind: "array", label: "nums4", values: [0, 2], pointers: [{ name: "d", index: 0 }] },
            { kind: "calc", left: "-1", op: "+", right: "0", result: "-1" },
          ],
        },
        {
          title: "Look up −pair = 1 → count = 1",
          body:
            "We need `a + b = -(-1) = 1`. The hash says `ab_count[1] = 1`, so exactly one tuple ends with this pair.\n\n`count` becomes 1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "ab_count",
              entries: [
                { key: "-1", value: "1" },
                { key: "0", value: "2" },
                { key: "1", value: "1", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "-1" },
                { name: "need", value: "1" },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "c = −1, d = 2 → pair = 1",
          body:
            "Next pair: `(-1) + 2 = 1`. Its opposite is `-1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums3", values: [-1, 2], pointers: [{ name: "c", index: 0 }] },
            { kind: "array", label: "nums4", values: [0, 2], pointers: [{ name: "d", index: 1 }] },
            { kind: "calc", left: "-1", op: "+", right: "2", result: "1" },
          ],
        },
        {
          title: "Look up −pair = −1 → count = 2",
          body:
            "`ab_count[-1] = 1`, so one more tuple is counted: `count = 1 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "ab_count",
              entries: [
                { key: "-1", value: "1", state: "found" },
                { key: "0", value: "2" },
                { key: "1", value: "1", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "1" },
                { name: "need", value: "-1" },
                { name: "count", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The last two pairs miss",
          body:
            "`c = 2, d = 0` gives `2 + 0 = 2`, needing `-2`; `c = 2, d = 2` gives `2 + 2 = 4`, needing `-4`. Neither key exists, so both add 0.\n\n`count` stays 2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "0", result: "2" },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
            {
              kind: "hash",
              label: "ab_count",
              entries: [
                { key: "-1", value: "1", state: "muted" },
                { key: "0", value: "2", state: "muted" },
                { key: "1", value: "1", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "need", value: "-2, then -4" },
                { name: "count", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "n² pair sums counted once, then n² lookups - O(n²) time. The hash trades space for speed: O(n²) entries in the worst case.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(n²) space" }],
        },
      ],
    },
  ],
};
