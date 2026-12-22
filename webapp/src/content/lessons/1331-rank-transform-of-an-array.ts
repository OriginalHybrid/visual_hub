import type { Lesson } from "../../lib/types";

export const rankTransformOfAnArray: Lesson = {
  question: 1331,
  statement:
    "Given an integer array `arr`, replace every element with its rank. The rank of a value is its position (starting at 1) among the array's distinct values in ascending order, so equal elements share the same rank.",
  example: {
    input: "arr = [40, 10, 20, 30]",
    output: "[4, 1, 2, 3]",
    explanation:
      "The distinct values sorted are [10, 20, 30, 40], so 10 → 1, 20 → 2, 30 → 3 and 40 → 4. Mapping each original element gives [4, 1, 2, 3].",
  },
  tags: ["Array", "Sorting", "Hash Table"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every element, collect the distinct values smaller than it - the rank is that count + 1.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "result = []",
        "for x in arr:",
        "    smaller = {y for y in arr if y < x}",
        "    rank = 1 + len(smaller)",
        "    result.append(rank)",
        "return result",
      ],
      code: `def array_rank_transform(arr):
    result = []
    for x in arr:
        smaller = {y for y in arr if y < x}
        rank = 1 + len(smaller)
        result.append(rank)
    return result`,
      steps: [
        {
          title: "Rank = 1 + smaller values",
          body:
            "A value's rank is simply **how many distinct values are smaller**, plus one. So the most literal solution rescans the array for every element.\n\nThe result starts empty and grows one rank at a time.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [40, 10, 20, 30] },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "x = 40: collect smaller values",
          body:
            "Scan the whole array and keep only values `< 40`: `{10, 20, 30}`. It is a set, so duplicates would collapse automatically.\n\nNothing is assigned yet - first we see what is smaller.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [40, 10, 20, 30],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "hash",
              label: "smaller",
              entries: [
                { key: "10", value: "yes", state: "new" },
                { key: "20", value: "yes", state: "new" },
                { key: "30", value: "yes", state: "new" },
              ],
            },
          ],
        },
        {
          title: "40 → rank 4",
          body:
            "Three distinct values are smaller, so `rank = 1 + 3 = 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "rank", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "rank", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Append 4",
          body:
            "The rank is pushed onto the result: `[4]`. The first element is done, and the loop moves to the next one.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "result", values: [4], states: { 0: "found" } },
          ],
        },
        {
          title: "x = 10 → rank 1",
          body:
            "Nothing in the array is smaller than 10, so `smaller` is empty: `rank = 1 + 0 = 1`. Append it - `result = [4, 1]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [40, 10, 20, 30],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "hash", label: "smaller", entries: [], emptyHint: "nothing is smaller than 10" },
            { kind: "calc", label: "rank", left: "1", op: "+", right: "0", result: "1" },
            { kind: "array", label: "result", values: [4, 1] },
          ],
        },
        {
          title: "x = 20 → rank 2",
          body:
            "Only 10 is smaller: `rank = 1 + 1 = 2`. Append it - `result = [4, 1, 2]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [40, 10, 20, 30],
              states: { 0: "out", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "hash", label: "smaller", entries: [{ key: "10", value: "yes", state: "new" }] },
            { kind: "calc", label: "rank", left: "1", op: "+", right: "1", result: "2" },
            { kind: "array", label: "result", values: [4, 1, 2] },
          ],
        },
        {
          title: "x = 30 → rank 3",
          body:
            "Both 10 and 20 are smaller: `rank = 1 + 2 = 3`. Append it - `result = [4, 1, 2, 3]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [40, 10, 20, 30],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "hash",
              label: "smaller",
              entries: [
                { key: "10", value: "yes", state: "new" },
                { key: "20", value: "yes", state: "new" },
              ],
            },
            { kind: "calc", label: "rank", left: "1", op: "+", right: "2", result: "3" },
            { kind: "array", label: "result", values: [4, 1, 2, 3] },
          ],
        },
        {
          title: "Return [4, 1, 2, 3]",
          body:
            "The loop is finished and every element has a rank. Correct - but every element rescanned the whole array, which is quadratic.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "The repeated work",
            text: "For each of the n elements we look at all n elements again. Most of those comparisons repeat what the previous element already learned.",
          },
          visual: [
            { kind: "array", label: "result", values: [4, 1, 2, 3], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "[4, 1, 2, 3]" },
          ],
        },
      ],
    },
    {
      id: "sort-pairs",
      name: "Sort pairs",
      tagline: "Sort (value, index) pairs, bump the rank only when the value changes, and write each rank back to its original index.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "pairs = sorted((v, i) for i, v in enumerate(arr))",
        "result = [0] * len(arr)",
        "rank = 1",
        "for k, (v, i) in enumerate(pairs):",
        "    if k > 0 and v != pairs[k - 1][0]:",
        "        rank += 1",
        "    result[i] = rank",
        "return result",
      ],
      code: `def array_rank_transform(arr):
    pairs = sorted((v, i) for i, v in enumerate(arr))
    result = [0] * len(arr)
    rank = 1
    for k, (v, i) in enumerate(pairs):
        if k > 0 and v != pairs[k - 1][0]:
            rank += 1
        result[i] = rank
    return result`,
      steps: [
        {
          title: "Sort by value, keep the index",
          body:
            "Pair each value with the index it came from, then sort by value. Walking this list in order is walking the values from smallest to largest.\n\nThe index is kept so the final rank can be written back to the right slot.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [40, 10, 20, 30] },
            {
              kind: "array",
              label: "pairs (value, index)",
              values: ["(10, 1)", "(20, 2)", "(30, 3)", "(40, 0)"],
              caption: "sorted by value",
            },
          ],
        },
        {
          title: "result = zeros, rank = 1",
          body:
            "The result starts as four zeros - one slot per original index - and the running rank starts at 1, the rank of the smallest value.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "result", values: [0, 0, 0, 0] },
            { kind: "vars", items: [{ name: "rank", value: "1" }] },
          ],
        },
        {
          title: "k = 0: (10, 1) → rank 1",
          body:
            "The first pair has no predecessor, so the `if` is false and the rank stays 1. Write it to the original index 1: `result[1] = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "pairs",
              values: ["(10, 1)", "(20, 2)", "(30, 3)", "(40, 0)"],
              states: { 0: "active" },
              pointers: [{ name: "k", index: 0 }],
            },
            { kind: "vars", items: [{ name: "rank", value: "1" }] },
            { kind: "array", label: "result", values: [0, 1, 0, 0], states: { 1: "found" } },
          ],
        },
        {
          title: "k = 1: 20 ≠ 10 → rank 2",
          body:
            "Compare with the previous value: `20 ≠ 10`, so a new distinct value begins and `rank` becomes 2. Write it back: `result[2] = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pairs",
              values: ["(10, 1)", "(20, 2)", "(30, 3)", "(40, 0)"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "k", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "20 ≠ 10", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "rank", value: "2", state: "found" }] },
            { kind: "array", label: "result", values: [0, 1, 2, 0], states: { 2: "found" } },
          ],
        },
        {
          title: "k = 2: 30 ≠ 20 → rank 3",
          body:
            "Again a different value, so the rank grows to 3 and is stored at index 3: `result[3] = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pairs",
              values: ["(10, 1)", "(20, 2)", "(30, 3)", "(40, 0)"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "k", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "30 ≠ 20", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "rank", value: "3", state: "found" }] },
            { kind: "array", label: "result", values: [0, 1, 2, 3], states: { 3: "found" } },
          ],
        },
        {
          title: "k = 3: 40 ≠ 30 → rank 4",
          body:
            "The last pair is the largest value, so the rank reaches 4 and lands at its original index 0: `result[0] = 4`.\n\nIf two values were equal the `≠` test would fail and both would keep the same rank - duplicates are handled for free.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pairs",
              values: ["(10, 1)", "(20, 2)", "(30, 3)", "(40, 0)"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "k", index: 3 }],
              connectors: [{ from: 2, to: 3, label: "40 ≠ 30", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "rank", value: "4", state: "found" }] },
            { kind: "array", label: "result", values: [4, 1, 2, 3], states: { 0: "found" } },
          ],
        },
        {
          title: "Return [4, 1, 2, 3]",
          body:
            "One sort plus one linear pass - `O(n log n)` instead of `O(n²)`. The result is already in the original element order because every rank was written back by index.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "result", values: [4, 1, 2, 3], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "[4, 1, 2, 3]" },
          ],
        },
      ],
    },
    {
      id: "sorted-unique-map",
      name: "Sorted unique + rank map",
      tagline: "The distinct sorted values are exactly the ranks 1..k - build a value → rank dictionary once, then translate every element.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "unique = sorted(set(arr))",
        "rank = {}",
        "for r, v in enumerate(unique, start=1):",
        "    rank[v] = r",
        "return [rank[v] for v in arr]",
      ],
      code: `def array_rank_transform(arr):
    unique = sorted(set(arr))
    rank = {}
    for r, v in enumerate(unique, 1):
        rank[v] = r
    return [rank[v] for v in arr]`,
      steps: [
        {
          title: "Deduplicate with set(arr)",
          body:
            "`set(arr)` keeps each value once: `{10, 20, 30, 40}`. Duplicates would collapse here, which is exactly what ranks need - equal values must share a rank.\n\nThe order of a set is not meaningful yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [40, 10, 20, 30] },
            {
              kind: "hash",
              label: "set(arr)",
              entries: [
                { key: "10", value: "once" },
                { key: "20", value: "once" },
                { key: "30", value: "once" },
                { key: "40", value: "once" },
              ],
            },
          ],
        },
        {
          title: "Sort → [10, 20, 30, 40]",
          body:
            "Sorting the distinct values puts them in rank order: the smallest gets rank 1, the next rank 2, and so on.\n\nSo `unique[0]` is rank 1 and `unique[k]` is rank `k + 1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "unique",
              values: [10, 20, 30, 40],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              indexLabels: [1, 2, 3, 4],
              caption: "position = rank",
            },
          ],
        },
        {
          title: "rank[10] = 1",
          body:
            "`enumerate(unique, 1)` hands out `(rank, value)` pairs starting at 1. Store the first one in the dictionary: `rank[10] = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "unique",
              values: [10, 20, 30, 40],
              states: { 0: "active" },
              pointers: [{ name: "v", index: 0 }],
            },
            { kind: "hash", label: "rank", entries: [{ key: "10", value: "1", state: "new" }] },
          ],
        },
        {
          title: "The loop finishes the map",
          body:
            "Three more iterations give `rank[20] = 2`, `rank[30] = 3`, `rank[40] = 4`.\n\nNow a rank lookup is one dictionary probe, no matter how big the array is.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "rank",
              entries: [
                { key: "10", value: "1" },
                { key: "20", value: "2" },
                { key: "30", value: "3" },
                { key: "40", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Translate 40 → 4",
          body:
            "Now map the original array element by element. `40` looks up to 4, so the first result slot is 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [40, 10, 20, 30],
              states: { 0: "active" },
              pointers: [{ name: "v", index: 0 }],
            },
            { kind: "hash", label: "rank", entries: [{ key: "40", value: "4", state: "found" }] },
            { kind: "array", label: "result", values: [4] },
          ],
        },
        {
          title: "Translate 10 → 1",
          body: "`10` is the smallest value, so it maps to rank 1: `result = [4, 1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [40, 10, 20, 30],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "v", index: 1 }],
            },
            { kind: "hash", label: "rank", entries: [{ key: "10", value: "1", state: "found" }] },
            { kind: "array", label: "result", values: [4, 1] },
          ],
        },
        {
          title: "Translate 20 → 2",
          body: "`20` is the second distinct value: rank 2. `result = [4, 1, 2]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [40, 10, 20, 30],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "v", index: 2 }],
            },
            { kind: "hash", label: "rank", entries: [{ key: "20", value: "2", state: "found" }] },
            { kind: "array", label: "result", values: [4, 1, 2] },
          ],
        },
        {
          title: "Translate 30 → 3",
          body: "The last element `30` maps to rank 3, completing `[4, 1, 2, 3]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [40, 10, 20, 30],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "v", index: 3 }],
            },
            { kind: "hash", label: "rank", entries: [{ key: "30", value: "3", state: "found" }] },
            { kind: "array", label: "result", values: [4, 1, 2, 3] },
          ],
        },
        {
          title: "Return [4, 1, 2, 3]",
          body:
            "One sort of the distinct values plus two linear passes. This is the reference solution - compact, and just as fast as sorting pairs.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "result", values: [4, 1, 2, 3], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "[4, 1, 2, 3]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
