import type { Lesson } from "../../lib/types";

export const countSpecialQuadruplets: Lesson = {
  question: 1995,
  statement:
    "Given a 0-indexed integer array `nums`, return the number of quadruplets `(a, b, c, d)` such that `a < b < c < d` and `nums[a] + nums[b] + nums[c] == nums[d]`.",
  example: {
    input: "nums = [1, 2, 3, 6]",
    output: "1",
    explanation: "The only quadruplet is (0, 1, 2, 3): 1 + 2 + 3 = 6 = nums[3].",
  },
  tags: ["Array", "Enumeration"],
  approaches: [
    {
      id: "four-loops",
      name: "Four nested loops",
      tagline: "Try every a < b < c < d and count the sums that hit nums[d].",
      time: "O(n⁴)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for a in range(n):",
        "    for b in range(a + 1, n):",
        "        for c in range(b + 1, n):",
        "            for d in range(c + 1, n):",
        "                if nums[a] + nums[b] + nums[c] == nums[d]:",
        "                    count += 1",
        "return count",
      ],
      code: `def count_quadruplets(nums):
    n = len(nums)
    count = 0
    for a in range(n):
        for b in range(a + 1, n):
            for c in range(b + 1, n):
                for d in range(c + 1, n):
                    total = nums[a] + nums[b] + nums[c]
                    if total == nums[d]:
                        count += 1
    return count`,
      steps: [
        {
          title: "Four loops, four indexes",
          body:
            "A quadruplet needs four **different** indexes in increasing order, so the simplest plan is one loop per index: `a`, then `b` after it, then `c`, then `d`.\n\nFor `nums = [1, 2, 3, 6]` there are exactly four elements, so only one index quadruplet exists: `(0, 1, 2, 3)`. Longer arrays would simply produce more combinations - the loops handle them all.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 0: "active" },
              pointers: [{ name: "a", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "b starts after a",
          body:
            "`a` is pinned at 0, so `b` may only be 1, 2 or 3 - the range `a + 1 ... n - 1` enforces `b > a`. The first value is `b = 1`.\n\nOrder matters: `(0, 1)` and `(1, 0)` use the same values, but only the increasing index order counts as a quadruplet.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1 },
              ],
            },
          ],
        },
        {
          title: "c starts after b",
          body:
            "Same rule again: `c` runs from `b + 1 = 2` upward. With `a = 0, b = 1` the only possible `c` is 2, holding the value 3.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1 },
                { name: "c", index: 2 },
              ],
            },
          ],
        },
        {
          title: "d closes the quadruplet",
          body:
            "`d` runs from `c + 1 = 3` to the end, so it is the last element, value 6. The four highlighted cells `1, 2, 3, 6` are now the one and only candidate.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 0: "active", 1: "active", 2: "active", 3: "compare" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1 },
                { name: "c", index: 2 },
                { name: "d", index: 3 },
              ],
            },
          ],
        },
        {
          title: "Add the first three: 1 + 2 + 3",
          body:
            "Only `nums[a]`, `nums[b]` and `nums[c]` are added - `nums[d]` is the value we hope to equal.\n\nCompute it in two additions: `1 + 2 = 3`, then `3 + 3 = 6`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "active" },
            },
            { kind: "calc", label: "first pair", left: "1", op: "+", right: "2", result: "3" },
            { kind: "calc", label: "total", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "Compare 6 with nums[3] = 6",
          body:
            "The sum is 6 and `nums[d] = nums[3] = 6`. They are equal, so this quadruplet satisfies the condition.\n\nIf they differed, nothing would happen and the `d` loop would simply move on to the next index.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 0: "active", 1: "active", 2: "active", 3: "compare" },
            },
            {
              kind: "calc",
              label: "total == nums[d]",
              left: "6",
              op: "==",
              right: "6",
              result: "True",
              verdict: "match",
              verdictText: "sum equals nums[3]",
            },
          ],
        },
        {
          title: "count += 1",
          body:
            "A match increments `count`. Then the innermost loop keeps scanning for more `d` values, and when a loop runs out the one above it advances.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "All loops exhausted → return 1",
          body:
            "The remaining loop values cannot form another quadruplet - there is no `d` after `c = 3` - so the search ends. `count = 1` is returned.\n\nOn a longer array this same machine would test every `a < b < c < d` combination: up to O(n⁴) checks.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "one quadruplet: (0, 1, 2, 3)" }],
        },
      ],
    },
    {
      id: "three-loops-lookup",
      name: "Three loops + d-count map",
      tagline: "Fix c, keep a tally of d-values on its right, and count matching triples with one lookup.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "count = 0",
        "seen_d = {nums[n-1]: 1}",
        "for c from n-2 down to 2:",
        "    for b from 1 to c-1:",
        "        for a from 0 to b-1:",
        "            total = nums[a] + nums[b] + nums[c]",
        "            if total in seen_d:",
        "                count += seen_d[total]",
        "    seen_d[nums[c]] += 1",
        "return count",
      ],
      code: `def count_quadruplets(nums):
    n = len(nums)
    count = 0
    seen_d = {nums[-1]: 1}
    for c in range(n - 2, 1, -1):
        for b in range(1, c):
            for a in range(b):
                total = nums[a] + nums[b] + nums[c]
                if total in seen_d:
                    count += seen_d[total]
        seen_d[nums[c]] = seen_d.get(nums[c], 0) + 1
    return count`,
      steps: [
        {
          title: "Keep a tally of values on the right",
          body:
            "Flip the brute force around: instead of testing every `d`, keep `seen_d` - a dictionary of the values available to the right of `c`, with how many times each appears.\n\nInitially `c = n - 2 = 2`, the only `d` to its right is index 3, so `seen_d = {6: 1}`. `count` starts at 0.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 2: "active", 3: "muted" },
              pointers: [{ name: "c", index: 2 }],
            },
            { kind: "hash", label: "seen_d", entries: [{ key: "6", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "c = 2 · the last middle index",
          body:
            "The loop walks `c` from `n - 2` down to 2. At `c = 2` the triple `(a, b, c)` can only use indexes 0 and 1 to its left, and `d` must be 3.\n\nWhy start at `n - 2`? `c` needs a `b` before it and a `d` after it.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "muted" },
              pointers: [{ name: "c", index: 2 }],
            },
            { kind: "hash", label: "seen_d", entries: [{ key: "6", value: "1" }] },
          ],
        },
        {
          title: "b = 1",
          body: "`b` scans `1 ... c-1`, so today `b = 1`, holding the value 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 1: "active", 2: "active" },
              pointers: [
                { name: "b", index: 1 },
                { name: "c", index: 2 },
              ],
            },
          ],
        },
        {
          title: "a = 0",
          body:
            "`a` scans `0 ... b-1`: just index 0. The triple is now `nums[0], nums[1], nums[2] = 1, 2, 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1 },
                { name: "c", index: 2 },
              ],
            },
          ],
        },
        {
          title: "Sum the triple: 1 + 2 + 3",
          body:
            "Compute `total` exactly as the code does, left to right: `1 + 2 = 3`, then `3 + 3 = 6`.\n\nNow the question becomes: is 6 available as some `d` on the right?",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "active" },
            },
            { kind: "calc", label: "first pair", left: "1", op: "+", right: "2", result: "3" },
            { kind: "calc", label: "total", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "Is 6 in seen_d?",
          body:
            "`seen_d` holds the values of every `d` to the right of `c` - here one entry, `6 → 1`. Look up the total: it is there, so index 3 can close the quadruplet.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 0: "active", 1: "active", 2: "active", 3: "found" },
            },
            { kind: "hash", label: "seen_d", entries: [{ key: "6", value: "1", state: "found" }] },
            { kind: "calc", label: "lookup", left: "6", op: "in", right: "seen_d", result: "True" },
          ],
        },
        {
          title: "Add the number of matching d's",
          body:
            "`count += seen_d[6]`, i.e. `count += 1`. If two different indexes on the right held the value 6, both quadruplets would be counted at once - that is the power of the tally.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "seen_d", entries: [{ key: "6", value: "1", state: "found" }] },
            { kind: "calc", label: "count", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Register nums[c] as a future d",
          body:
            "After the inner loops finish, `nums[c] = 3` joins `seen_d` so it can serve as a `d` for smaller `c`. Here `c` has already reached 2, so the outer loop ends - but the update still runs: `seen_d` becomes `{6: 1, 3: 1}`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "seen_d",
              entries: [
                { key: "6", value: "1" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Return count = 1",
          body:
            "The c-loop is exhausted, so return `count = 1`.\n\nInstead of checking every `d` for every triple, each triple costs one dictionary lookup: O(n³) time and O(n) extra space.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n³) time · O(n) space" }],
        },
      ],
    },
    {
      id: "pair-sums",
      name: "Pair sums (meet in the middle)",
      tagline: "Store every nums[a] + nums[b] once, then each d needs one lookup of nums[d] - nums[c].",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "count = 0",
        "pair_sums = {}",
        "for c from 2 to n-2:",
        "    for a from 0 to c-2:",
        "        pair_sums[nums[a] + nums[c-1]] += 1",
        "    for d from c+1 to n-1:",
        "        count += pair_sums[nums[d] - nums[c]]",
        "return count",
      ],
      code: `def count_quadruplets(nums):
    n = len(nums)
    count = 0
    pair_sums = {}
    for c in range(2, n - 1):
        for a in range(c - 1):
            s = nums[a] + nums[c - 1]
            pair_sums[s] = pair_sums.get(s, 0) + 1
        for d in range(c + 1, n):
            count += pair_sums.get(nums[d] - nums[c], 0)
    return count`,
      steps: [
        {
          title: "Store pair sums, match differences",
          body:
            "Rewrite the condition as `nums[a] + nums[b] = nums[d] - nums[c]`. A quadruplet is then a **pair sum** from the left matched with a **difference** from the right.\n\nAs `c` slides right, `pair_sums` accumulates every `nums[a] + nums[b]` with `b < c`, and each `d` only needs one lookup. `count` starts at 0.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 2: "active" },
              pointers: [{ name: "c", index: 2 }],
            },
            { kind: "hash", label: "pair_sums", entries: [], emptyHint: "no pairs registered yet" },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "c = 2 · split the array",
          body:
            "`c` is the third index, so it runs `2 ... n-2`. Everything before it can supply `a` and `b`; everything after it can supply `d`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "muted" },
              pointers: [{ name: "c", index: 2 }],
            },
          ],
        },
        {
          title: "Register the pair ending at c-1 = 1",
          body:
            "The new pair to record is `(a, c-1)` for every `a < c-1` - here just `(0, 1)`. Pair sums are keyed by value, and duplicates are counted, not overwritten.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "a", index: 0 },
                { name: "c-1", index: 1 },
                { name: "c", index: 2 },
              ],
            },
          ],
        },
        {
          title: "1 + 2 = 3",
          body: "Compute the pair sum before touching the dictionary: `nums[0] + nums[1] = 1 + 2 = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 0: "compare", 1: "compare", 2: "active" },
            },
            { kind: "calc", label: "pair sum", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "Store 3 in pair_sums",
          body: "`pair_sums[3] = 1`. If another pair also summed to 3, the tally would become 2 instead.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [{ kind: "hash", label: "pair_sums", entries: [{ key: "3", value: "1", state: "new" }] }],
        },
        {
          title: "Now scan d to the right",
          body: "With the left side registered, `d` walks `c + 1 ... n - 1`: today just index 3, value 6.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 2: "active", 3: "active" },
              pointers: [
                { name: "c", index: 2 },
                { name: "d", index: 3 },
              ],
            },
            { kind: "hash", label: "pair_sums", entries: [{ key: "3", value: "1" }] },
          ],
        },
        {
          title: "Need nums[d] − nums[c] = 6 − 3 = 3",
          body:
            "A valid quadruplet needs a stored pair sum equal to `nums[d] - nums[c]`. Compute that difference first: `6 - 3 = 3`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 2: "compare", 3: "compare" },
            },
            { kind: "calc", label: "needed sum", left: "6", op: "−", right: "3", result: "3" },
          ],
        },
        {
          title: "3 is in pair_sums → count += 1",
          body:
            "The lookup `pair_sums.get(3, 0)` returns 1, so `count` becomes 1. The four cells form one valid quadruplet: `(0, 1, 2, 3)`.\n\nPairs are added exactly once as `c` grows, so no quadruplet is double-counted.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "hash", label: "pair_sums", entries: [{ key: "3", value: "1", state: "found" }] },
            { kind: "calc", label: "count", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Return count = 1",
          body:
            "The loops finish and `count = 1` is returned.\n\nEach pair is stored once and each `(c, d)` pair triggers one lookup: O(n²) time, at the price of O(n²) space for the sums.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n²) time · O(n²) space" }],
        },
      ],
    },
  ],
};
