import type { Lesson } from "../../lib/types";

const NUMS = [1, 2, 1, 2, 1, 2, 1];
const PREFIX = [0, 1, 3, 4, 6, 7, 9, 10];

export const splitArrayWithEqualSum: Lesson = {
  question: 548,
  statement:
    "Given an integer array `nums`, return `true` if it can be split into four non-empty subarrays with equal sums by discarding three elements `i < j < k`: the pieces are `nums[0..i-1]`, `nums[i+1..j-1]`, `nums[j+1..k-1]` and `nums[k+1..n-1]`. Otherwise return `false`.",
  example: {
    input: "nums = [1,2,1,2,1,2,1]",
    output: "true",
    explanation:
      "i = 1, j = 3, k = 5 discards the three 2s, leaving the four pieces [1], [1], [1], [1] - all sum to 1.",
  },
  tags: ["Array", "Prefix Sum", "Hash Table"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force with prefix sums",
      tagline: "Try every triple of pivots and compare the four piece sums, each computed in O(1) from a prefix array.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "P = [0] * (n + 1)",
        "for t in range(n):",
        "    P[t + 1] = P[t] + nums[t]",
        "for i in range(1, n - 5):",
        "    for j in range(i + 2, n - 3):",
        "        for k in range(j + 2, n - 1):",
        "            a = P[i]",
        "            b = P[j] - P[i + 1]",
        "            c = P[k] - P[j + 1]",
        "            d = P[n] - P[k + 1]",
        "            if a == b == c == d:",
        "                return True",
        "return False",
      ],
      code: `def split_array(nums):
    n = len(nums)
    P = [0] * (n + 1)
    for t in range(n):
        P[t + 1] = P[t] + nums[t]
    for i in range(1, n - 5):
        for j in range(i + 2, n - 3):
            for k in range(j + 2, n - 1):
                a = P[i]
                b = P[j] - P[i + 1]
                c = P[k] - P[j + 1]
                d = P[n] - P[k + 1]
                if a == b == c == d:
                    return True
    return False`,
      steps: [
        {
          title: "Prefix sums make piece sums instant",
          body:
            "Every piece is a contiguous range, so with `P[t] = nums[0] + ... + nums[t-1]` any range sum is one subtraction: `sum(nums[lo..hi]) = P[hi+1] - P[lo]`.\n\nBuild P once for the example: `P = [0, 1, 3, 4, 6, 7, 9, 10]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
            },
            {
              kind: "array",
              label: "P",
              values: PREFIX,
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              caption: "P[t] = sum of the first t numbers",
              states: { 7: "visited" },
            },
          ],
        },
        {
          title: "i = 1: the first left pivot",
          body:
            "`i` is discarded, so the first piece is `nums[0..i-1]`: it needs at least one element, giving `i ≥ 1`. Room for j, k and a last piece keeps `i ≤ n - 6`.\n\nFor n = 7 that range is just `[1]` - the left pivot is forced.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 1: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "i range", value: "1..1" },
              ],
            },
          ],
        },
        {
          title: "j = 3 and k = 5 fill the gaps",
          body:
            "`j` needs one element after i (`j ≥ i+2`) and room for k (`j ≤ n-4`); `k` needs one after j (`k ≥ j+2`) and one at the end (`k ≤ n-2`).\n\nWith i = 1 every loop collapses to a single value: j = 3, k = 5.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 1: "muted", 3: "muted", 5: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
                { name: "k", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "j range", value: "3..3" },
                { name: "k range", value: "5..5" },
              ],
            },
          ],
        },
        {
          title: "a = P[1] = 1",
          body:
            "First piece `nums[0..0]` = `P[1] - P[0] = 1 - 0 = 1`. Because it starts at index 0, it is simply `P[i] = P[1]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              window: { from: 0, to: 0 },
              states: { 0: "active", 1: "muted" },
            },
            {
              kind: "vars",
              items: [{ name: "a", value: "P[1] = 1", state: "found" }],
            },
          ],
        },
        {
          title: "b = P[3] − P[2] = 4 − 3",
          body:
            "Second piece `nums[2..2]` sits between pivots i and j: `P[j] - P[i+1] = P[3] - P[2]`.\n\nCompute it before comparing anything: `4 - 3 = 1`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              window: { from: 2, to: 2 },
              states: { 1: "muted", 2: "active", 3: "muted" },
            },
            { kind: "calc", label: "b = P[3] − P[2]", left: "4", op: "−", right: "3", result: "1" },
          ],
        },
        {
          title: "c = P[5] − P[4] = 7 − 6",
          body:
            "Third piece `nums[4..4]`: `P[k] - P[j+1] = P[5] - P[4]`.\n\n`7 - 6 = 1`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              window: { from: 4, to: 4 },
              states: { 3: "muted", 4: "active", 5: "muted" },
            },
            { kind: "calc", label: "c = P[5] − P[4]", left: "7", op: "−", right: "6", result: "1" },
          ],
        },
        {
          title: "d = P[7] − P[6] = 10 − 9",
          body:
            "Last piece runs to the end: `P[n] - P[k+1] = P[7] - P[6]`.\n\n`10 - 9 = 1`. All four pieces are now computed.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              window: { from: 6, to: 6 },
              states: { 5: "muted", 6: "active" },
            },
            { kind: "calc", label: "d = P[7] − P[6]", left: "10", op: "−", right: "9", result: "1" },
          ],
        },
        {
          title: "1 == 1 == 1 == 1 → True",
          body:
            "Only now the comparison: all four pieces are 1, so the chained check is true and the function returns `True`.\n\nWith larger arrays this triple loop tries O(n³) pivot combinations - the next approach removes one loop.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "pieces",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
                { key: "d", value: "1", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "a == b == c == d", value: "True", state: "found" }],
            },
            { kind: "answer", label: "return", value: "true", sub: "i=1, j=3, k=5" },
          ],
        },
      ],
    },
    {
      id: "prefix-set",
      name: "Prefix sums + hash set",
      tagline: "Fix the middle pivot; collect every valid left sum once, then test each right split against the set.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "if n < 7: return False",
        "P = [0] * (n + 1)",
        "for t in range(n):",
        "    P[t + 1] = P[t] + nums[t]",
        "for j in range(3, n - 3):",
        "    left = set()",
        "    for i in range(1, j - 1):",
        "        a = P[i]",
        "        b = P[j] - P[i + 1]",
        "        if a == b:",
        "            left.add(a)",
        "    for k in range(j + 2, n - 1):",
        "        c = P[k] - P[j + 1]",
        "        d = P[n] - P[k + 1]",
        "        if c == d and c in left:",
        "            return True",
        "return False",
      ],
      code: `def split_array(nums):
    n = len(nums)
    if n < 7:
        return False
    P = [0] * (n + 1)
    for t in range(n):
        P[t + 1] = P[t] + nums[t]
    for j in range(3, n - 3):
        left = set()
        for i in range(1, j - 1):
            a = P[i]
            b = P[j] - P[i + 1]
            if a == b:
                left.add(a)
        for k in range(j + 2, n - 1):
            c = P[k] - P[j + 1]
            d = P[n] - P[k + 1]
            if c == d and c in left:
                return True
    return False`,
      steps: [
        {
          title: "n = 7 → the guard passes",
          body:
            "Four non-empty pieces plus three discarded pivots need at least `4 + 3 = 7` elements.\n\nCheck: `7 < 7` is `False`, so we do not return early.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              label: "guard",
              left: "7",
              op: "<",
              right: "7",
              result: "False",
              verdictText: "not fewer than 7 → continue",
            },
            { kind: "vars", items: [{ name: "n", value: "7" }] },
          ],
        },
        {
          title: "Prefix sums, same as before",
          body:
            "`P[t]` is the sum of the first t numbers, so every piece sum is a single subtraction.\n\n`P = [0, 1, 3, 4, 6, 7, 9, 10]` for the example.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: NUMS },
            {
              kind: "array",
              label: "P",
              values: PREFIX,
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              caption: "P[t] = sum of the first t numbers",
            },
          ],
        },
        {
          title: "Fix the middle pivot: j = 3",
          body:
            "The trick: for a fixed `j`, the left side only depends on `i` and the right side only depends on `k`. So collect every valid left sum once, then test each k against it.\n\n`j` needs room for i on the left (`j ≥ 3`) and for k on the right (`j ≤ n-4`): `range(3, 4)` = {3}. The set `left` starts empty.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 3: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "j range", value: "3..3" },
                { name: "left", value: "{} empty" },
              ],
            },
          ],
        },
        {
          title: "i = 1: a = P[1] = 1",
          body:
            "First left piece `nums[0..0]`: `a = P[i] = P[1] = 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              window: { from: 0, to: 0 },
              states: { 0: "active", 1: "muted", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "a", value: "1", state: "found" }] },
          ],
        },
        {
          title: "b = P[3] − P[2] = 4 − 3",
          body:
            "Second left piece `nums[2..2]`: `b = P[j] - P[i+1] = P[3] - P[2]`.\n\n`4 - 3 = 1`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              window: { from: 2, to: 2 },
              states: { 1: "muted", 2: "active", 3: "muted" },
            },
            { kind: "calc", label: "b = P[3] − P[2]", left: "4", op: "−", right: "3", result: "1" },
          ],
        },
        {
          title: "Compare first: a == b",
          body:
            "The comparison happens before anything is stored: `a = 1` and `b = 1`, so `1 == 1` is true.\n\nThat means 1 is a sum both left pieces can share - a candidate for the final answer.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "equal → candidate",
            },
          ],
        },
        {
          title: "Remember it: left = {1}",
          body:
            "Store the shared sum in the set. Later, any k whose right pieces also sum to 1 completes the split.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "left",
              entries: [{ key: "1", value: "candidate", state: "new" }],
            },
          ],
        },
        {
          title: "k = 5: c = P[5] − P[4]",
          body:
            "Now the right side, starting from k = 5. `c = P[k] - P[j+1] = P[5] - P[4]`.\n\n`7 - 6 = 1`.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              window: { from: 4, to: 4 },
              states: { 3: "muted", 4: "active", 5: "muted" },
            },
            { kind: "calc", label: "c = P[5] − P[4]", left: "7", op: "−", right: "6", result: "1" },
          ],
        },
        {
          title: "d = P[7] − P[6] = 10 − 9",
          body:
            "Last piece `nums[6..6]`: `d = P[n] - P[k+1] = P[7] - P[6]`.\n\n`10 - 9 = 1`.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              window: { from: 6, to: 6 },
              states: { 5: "muted", 6: "active" },
            },
            { kind: "calc", label: "d = P[7] − P[6]", left: "10", op: "−", right: "9", result: "1" },
          ],
        },
        {
          title: "c == d and 1 in left → True",
          body:
            "Compute, then decide: `c == d` is `1 == 1` → true. Lookup: is 1 in `left`? Yes - it was stored earlier. Both conditions hold, so return `True`.\n\nEach i is visited once per j and each k once per j: O(n²) instead of O(n³).",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "equal → check the set",
            },
            {
              kind: "hash",
              label: "left",
              entries: [{ key: "1", value: "hit", state: "found" }],
            },
            { kind: "answer", label: "return", value: "true", sub: "i=1, j=3, k=5" },
          ],
        },
      ],
    },
  ],
};
