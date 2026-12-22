import type { Lesson } from "../../lib/types";

export const maximumDistanceInArrays: Lesson = {
  question: 624,
  statement:
    "You are given `m` arrays, each sorted in ascending order. Pick one integer from one array and one integer from a **different** array - at most one number per array - and return the maximum distance `|a - b|` between them.",
  example: {
    input: "arrays = [[1,2,3],[4,5],[1,2,3]]",
    output: "4",
    explanation: "Pick 1 from the first array and 5 from the second: |1 - 5| = 4.",
  },
  tags: ["Array", "Greedy"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Take every pair of arrays and compare every element with every element. Complete, and complete overkill.",
      time: "O(m² · k²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..m-1:",
        "    for j in i+1..m-1:",
        "        for a in arrays[i]:",
        "            for b in arrays[j]:",
        "                best = max(best, abs(a - b))",
        "return best",
      ],
      code: `def max_distance(arrays):
    best = 0
    for i in range(len(arrays)):
        for j in range(i + 1, len(arrays)):
            for a in arrays[i]:
                for b in arrays[j]:
                    best = max(best, abs(a - b))
    return best`,
      steps: [
        {
          title: "Pick two different arrays",
          body:
            "The two outer loops choose a pair of arrays `i < j`. A number must come from a different array, so `j` always starts at `i + 1`.\n\nWith `m = 3` there are three pairs - (0,1), (0,2), (1,2). For each pair the inner loops compare **every element** of one array with every element of the other.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "arrays[0]", values: [1, 2, 3], states: { 0: "active", 1: "active", 2: "active" } },
            { kind: "array", label: "arrays[1]", values: [4, 5], states: { 0: "compare", 1: "compare" } },
            { kind: "array", label: "arrays[2]", values: [1, 2, 3], states: { 0: "muted", 1: "muted", 2: "muted" } },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "1" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compare 1 and 4: |1 − 4| = 3",
          body:
            "`a = arrays[0][0] = 1` and `b = arrays[1][0] = 4`. Compute the distance first: `|1 - 4| = 3`.\n\nThen compare it with the best so far: `max(0, 3) = 3`, so `best` becomes 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arrays[0]",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "a", index: 0 }],
            },
            {
              kind: "array",
              label: "arrays[1]",
              values: [4, 5],
              states: { 0: "compare" },
              pointers: [{ name: "b", index: 0, tone: "mint" }],
            },
            { kind: "array", label: "arrays[2]", values: [1, 2, 3], states: { 0: "muted", 1: "muted", 2: "muted" } },
            { kind: "calc", label: "|a − b|", left: "4", op: "−", right: "1", result: "3", verdictText: "3 > 0 → best = 3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Compare 1 and 5: |1 − 5| = 4",
          body:
            "`b` moves to the next element of arrays[1]. Compute `|1 - 5| = 4`.\n\n`4 > 3`, so `best` grows to 4.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arrays[0]",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "a", index: 0 }],
            },
            {
              kind: "array",
              label: "arrays[1]",
              values: [4, 5],
              states: { 1: "compare" },
              pointers: [{ name: "b", index: 1, tone: "mint" }],
            },
            { kind: "array", label: "arrays[2]", values: [1, 2, 3], states: { 0: "muted", 1: "muted", 2: "muted" } },
            { kind: "calc", label: "|a − b|", left: "5", op: "−", right: "1", result: "4", verdictText: "4 > 3 → best = 4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Compare 3 and 5: |3 − 5| = 2",
          body:
            "`a` advances to 3 while `b` stays on 5: `|3 - 5| = 2`.\n\nThe remaining combinations of this pair - (2,4), (2,5), (3,4) - are all smaller, so pair (0,1) can offer at most 4.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arrays[0]",
              values: [1, 2, 3],
              states: { 2: "active" },
              pointers: [{ name: "a", index: 2 }],
            },
            {
              kind: "array",
              label: "arrays[1]",
              values: [4, 5],
              states: { 1: "compare" },
              pointers: [{ name: "b", index: 1, tone: "mint" }],
            },
            { kind: "array", label: "arrays[2]", values: [1, 2, 3], states: { 0: "muted", 1: "muted", 2: "muted" } },
            { kind: "calc", label: "|a − b|", left: "5", op: "−", right: "3", result: "2", verdictText: "2 ≤ 4 → best stays 4" },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Next pair: arrays[0] vs arrays[2]",
          body:
            "Pair (0,1) is exhausted, so `j` advances from 1 to 2. The next pair is arrays[0] against arrays[2].\n\n`best` stays 4 while we switch - nothing new has been computed yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "arrays[0]", values: [1, 2, 3], states: { 0: "active", 1: "active", 2: "active" } },
            { kind: "array", label: "arrays[1]", values: [4, 5], states: { 0: "muted", 1: "muted" } },
            { kind: "array", label: "arrays[2]", values: [1, 2, 3], states: { 0: "compare", 1: "compare", 2: "compare" } },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "2" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Compare 3 and 1: |3 − 1| = 2",
          body:
            "The widest elements of this pair are 3 (end of arrays[0]) and 1 (start of arrays[2]): `|3 - 1| = 2`.\n\n`2 ≤ 4`, so `best` is unchanged.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arrays[0]",
              values: [1, 2, 3],
              states: { 2: "active" },
              pointers: [{ name: "a", index: 2 }],
            },
            { kind: "array", label: "arrays[1]", values: [4, 5], states: { 0: "muted", 1: "muted" } },
            {
              kind: "array",
              label: "arrays[2]",
              values: [1, 2, 3],
              states: { 0: "compare" },
              pointers: [{ name: "b", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "|a − b|", left: "3", op: "−", right: "1", result: "2", verdictText: "2 ≤ 4 → best stays 4" },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Last pair: arrays[1] vs arrays[2]",
          body:
            "`i` moves to 1 and `j` becomes 2 - the final pair. The first two arrays are now both on the sidelines.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "arrays[0]", values: [1, 2, 3], states: { 0: "muted", 1: "muted", 2: "muted" } },
            { kind: "array", label: "arrays[1]", values: [4, 5], states: { 0: "active", 1: "active" } },
            { kind: "array", label: "arrays[2]", values: [1, 2, 3], states: { 0: "compare", 1: "compare", 2: "compare" } },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "j", value: "2" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Compare 5 and 1: |5 − 1| = 4",
          body:
            "`a = arrays[1][1] = 5` and `b = arrays[2][0] = 1`: `|5 - 1| = 4`.\n\nThat ties the record - `max(4, 4) = 4` - so the answer does not change.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "arrays[0]", values: [1, 2, 3], states: { 0: "muted", 1: "muted", 2: "muted" } },
            {
              kind: "array",
              label: "arrays[1]",
              values: [4, 5],
              states: { 1: "active" },
              pointers: [{ name: "a", index: 1 }],
            },
            {
              kind: "array",
              label: "arrays[2]",
              values: [1, 2, 3],
              states: { 0: "compare" },
              pointers: [{ name: "b", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "|a − b|", left: "5", op: "−", right: "1", result: "4", verdictText: "4 = best → no change" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "Every pair and every element combination was checked. The largest distance found is 4: 1 from arrays[0] and 5 from arrays[1].\n\nThat is about `m² · k²` comparisons - for 100 arrays of 100 elements, 100 million. The next approach throws almost all of them away.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Most of this work is provably useless",
            text: "Every array is sorted, so inside one array only the first and last elements can ever be the farthest from another array. The next approach exploits exactly that.",
          },
          visual: [
            { kind: "array", label: "arrays[0]", values: [1, 2, 3], states: { 0: "found", 1: "muted", 2: "muted" } },
            { kind: "array", label: "arrays[1]", values: [4, 5], states: { 0: "muted", 1: "found" } },
            { kind: "array", label: "arrays[2]", values: [1, 2, 3], states: { 0: "muted", 1: "muted", 2: "muted" } },
            { kind: "answer", label: "return", value: "4", sub: "|1 − 5| · one number from each of two arrays" },
          ],
        },
      ],
    },
    {
      id: "pairwise-ends",
      name: "Compare only the ends",
      tagline: "Each array is sorted, so for any pair of arrays only their smallest and largest values can be the farthest apart.",
      time: "O(m²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..m-1:",
        "    for j in i+1..m-1:",
        "        d1 = arrays[j][-1] - arrays[i][0]",
        "        d2 = arrays[i][-1] - arrays[j][0]",
        "        best = max(best, d1, d2)",
        "return best",
      ],
      code: `def max_distance(arrays):
    best = 0
    for i in range(len(arrays)):
        for j in range(i + 1, len(arrays)):
            d1 = arrays[j][-1] - arrays[i][0]
            d2 = arrays[i][-1] - arrays[j][0]
            best = max(best, d1, d2)
    return best`,
      steps: [
        {
          title: "Only the ends can be farthest",
          body:
            "For two sorted arrays, the farthest pair must use an **end** of each: either the largest of one minus the smallest of the other (`d1`), or the other way around (`d2`). Any interior value sits between the ends, so it can never be farther.\n\nThat turns `k²` comparisons per array pair into two subtractions.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arrays[0]",
              values: [1, 2, 3],
              pointers: [{ name: "min", index: 0 }, { name: "max", index: 2, tone: "mint" }],
            },
            {
              kind: "array",
              label: "arrays[1]",
              values: [4, 5],
              pointers: [{ name: "min", index: 0 }, { name: "max", index: 1, tone: "mint" }],
            },
            {
              kind: "array",
              label: "arrays[2]",
              values: [1, 2, 3],
              pointers: [{ name: "min", index: 0 }, { name: "max", index: 2, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "d1", value: "arrays[j][-1] − arrays[i][0]" },
                { name: "d2", value: "arrays[i][-1] − arrays[j][0]" },
              ],
            },
          ],
        },
        {
          title: "Pair (0,1): d1 = 5 − 1 = 4",
          body:
            "For `i = 0`, `j = 1`: the largest of arrays[1] is 5 and the smallest of arrays[0] is 1.\n\nCompute `d1 = 5 - 1 = 4` and hold it - `best` is updated after `d2` is known too.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arrays[0]",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i min", index: 0 }],
            },
            {
              kind: "array",
              label: "arrays[1]",
              values: [4, 5],
              states: { 1: "compare" },
              pointers: [{ name: "j max", index: 1, tone: "mint" }],
            },
            { kind: "array", label: "arrays[2]", values: [1, 2, 3], states: { 0: "muted", 1: "muted", 2: "muted" } },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4", verdictText: "d1 = 4, hold it" },
            { kind: "vars", items: [{ name: "d1", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Pair (0,1): d2 = 3 − 4 = −1",
          body:
            "Now the other direction: largest of arrays[0] minus smallest of arrays[1], `3 - 4 = -1`.\n\nA negative distance cannot beat 0, so `best = max(0, 4, -1) = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arrays[0]",
              values: [1, 2, 3],
              states: { 2: "active" },
              pointers: [{ name: "i max", index: 2 }],
            },
            {
              kind: "array",
              label: "arrays[1]",
              values: [4, 5],
              states: { 0: "compare" },
              pointers: [{ name: "j min", index: 0, tone: "mint" }],
            },
            { kind: "array", label: "arrays[2]", values: [1, 2, 3], states: { 0: "muted", 1: "muted", 2: "muted" } },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "4",
              result: "−1",
              verdict: "too-small",
              verdictText: "negative → cannot beat 0",
            },
            {
              kind: "vars",
              items: [
                { name: "d2", value: "−1" },
                { name: "best", value: "max(0, 4, −1) = 4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pair (0,2): d1 = 3 − 1 = 2",
          body:
            "Next pair: arrays[0] and arrays[2]. Compute `d1 = arrays[2][-1] - arrays[0][0] = 3 - 1 = 2`.\n\nIt is a candidate, but 2 is far below 4 - keep it for the `max` after `d2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arrays[0]",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i min", index: 0 }],
            },
            { kind: "array", label: "arrays[1]", values: [4, 5], states: { 0: "muted", 1: "muted" } },
            {
              kind: "array",
              label: "arrays[2]",
              values: [1, 2, 3],
              states: { 2: "compare" },
              pointers: [{ name: "j max", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdictText: "d1 = 2, hold it" },
            { kind: "vars", items: [{ name: "d1", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Pair (0,2): d2 = 3 − 1 = 2",
          body:
            "Other direction: `d2 = arrays[0][-1] - arrays[2][0] = 3 - 1 = 2`.\n\n`best = max(4, 2, 2) = 4` - this pair cannot beat the first one.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arrays[0]",
              values: [1, 2, 3],
              states: { 2: "active" },
              pointers: [{ name: "i max", index: 2 }],
            },
            { kind: "array", label: "arrays[1]", values: [4, 5], states: { 0: "muted", 1: "muted" } },
            {
              kind: "array",
              label: "arrays[2]",
              values: [1, 2, 3],
              states: { 0: "compare" },
              pointers: [{ name: "j min", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "d2", value: "2" },
                { name: "best", value: "max(4, 2, 2) = 4" },
              ],
            },
          ],
        },
        {
          title: "Pair (1,2): d1 = 3 − 4 = −1",
          body:
            "Last pair: arrays[1] and arrays[2]. `d1 = arrays[2][-1] - arrays[1][0] = 3 - 4 = -1`.\n\nNegative again - only `d2` can still matter.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "arrays[0]", values: [1, 2, 3], states: { 0: "muted", 1: "muted", 2: "muted" } },
            {
              kind: "array",
              label: "arrays[1]",
              values: [4, 5],
              states: { 0: "active" },
              pointers: [{ name: "i min", index: 0 }],
            },
            {
              kind: "array",
              label: "arrays[2]",
              values: [1, 2, 3],
              states: { 2: "compare" },
              pointers: [{ name: "j max", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "−", right: "4", result: "−1", verdict: "too-small", verdictText: "negative" },
            { kind: "vars", items: [{ name: "d1", value: "−1" }] },
          ],
        },
        {
          title: "Pair (1,2): d2 = 5 − 1 = 4",
          body:
            "`d2 = arrays[1][-1] - arrays[2][0] = 5 - 1 = 4`.\n\nThat ties the record: `best = max(4, -1, 4) = 4`. The same 4 could be produced by two different pairs.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "arrays[0]", values: [1, 2, 3], states: { 0: "muted", 1: "muted", 2: "muted" } },
            {
              kind: "array",
              label: "arrays[1]",
              values: [4, 5],
              states: { 1: "active" },
              pointers: [{ name: "i max", index: 1 }],
            },
            {
              kind: "array",
              label: "arrays[2]",
              values: [1, 2, 3],
              states: { 0: "compare" },
              pointers: [{ name: "j min", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4", verdictText: "4 = best → tie" },
            { kind: "vars", items: [{ name: "best", value: "max(4, −1, 4) = 4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "Every pair of arrays was reduced to two subtractions, and the winner is still 4.\n\nSorting saved the inner loop: O(m²) instead of O(m² · k²). The next approach removes the pairs entirely.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "arrays[0]", values: [1, 2, 3], states: { 0: "found", 1: "muted", 2: "muted" } },
            { kind: "array", label: "arrays[1]", values: [4, 5], states: { 0: "muted", 1: "found" } },
            { kind: "array", label: "arrays[2]", values: [1, 2, 3], states: { 0: "muted", 1: "muted", 2: "muted" } },
            { kind: "answer", label: "return", value: "4", sub: "O(m²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "running-min-max",
      name: "Running min and max",
      tagline: "Keep the smallest and largest value seen in earlier arrays; each new array needs only those two comparisons.",
      time: "O(m)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "min_val, max_val = arrays[0][0], arrays[0][-1]",
        "for i in 1..m-1:",
        "    d1 = max_val - arrays[i][0]",
        "    d2 = arrays[i][-1] - min_val",
        "    best = max(best, d1, d2)",
        "    min_val = min(min_val, arrays[i][0])",
        "    max_val = max(max_val, arrays[i][-1])",
        "return best",
      ],
      code: `def max_distance(arrays):
    best = 0
    min_val, max_val = arrays[0][0], arrays[0][-1]
    for i in range(1, len(arrays)):
        d1 = max_val - arrays[i][0]
        d2 = arrays[i][-1] - min_val
        best = max(best, d1, d2)
        min_val = min(min_val, arrays[i][0])
        max_val = max(max_val, arrays[i][-1])
    return best`,
      steps: [
        {
          title: "Seed with arrays[0]",
          body:
            "Instead of comparing each array with all previous ones, keep only the **smallest** and **largest** value seen so far. A new array has exactly two ways to beat the record: its smallest against the old largest (`d1`), or its largest against the old smallest (`d2`).\n\nSeed from arrays[0] = [1, 2, 3]: `min_val = 1`, `max_val = 3`, `best = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arrays[0]",
              values: [1, 2, 3],
              states: { 0: "active", 2: "active" },
              pointers: [{ name: "min", index: 0 }, { name: "max", index: 2, tone: "mint" }],
            },
            { kind: "array", label: "arrays[1]", values: [4, 5], states: { 0: "muted", 1: "muted" } },
            { kind: "array", label: "arrays[2]", values: [1, 2, 3], states: { 0: "muted", 1: "muted", 2: "muted" } },
            {
              kind: "vars",
              items: [
                { name: "min_val", value: "1" },
                { name: "max_val", value: "3" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: d1 = 3 − 4 = −1",
          body:
            "Compare the new array's smallest, 4, with the largest value stored so far, 3: `d1 = max_val - arrays[1][0] = 3 - 4 = -1`.\n\nJust compute it - `best` is only updated once both directions are known.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arrays[0]",
              values: [1, 2, 3],
              states: { 2: "visited" },
              pointers: [{ name: "max", index: 2, tone: "mint" }],
            },
            {
              kind: "array",
              label: "arrays[1]",
              values: [4, 5],
              states: { 0: "compare" },
              pointers: [{ name: "first", index: 0 }],
            },
            { kind: "array", label: "arrays[2]", values: [1, 2, 3], states: { 0: "muted", 1: "muted", 2: "muted" } },
            { kind: "calc", label: "d1 = max_val − arrays[i][0]", left: "3", op: "−", right: "4", result: "−1" },
            { kind: "vars", items: [{ name: "d1", value: "−1", state: "active" }] },
          ],
        },
        {
          title: "i = 1: d2 = 5 − 1 = 4 → best = 4",
          body:
            "Other direction: `d2 = arrays[1][-1] - min_val = 5 - 1 = 4`.\n\nNow `best = max(0, -1, 4) = 4`. One array did in two subtractions what the previous approach did in a pair loop.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arrays[0]",
              values: [1, 2, 3],
              states: { 0: "visited" },
              pointers: [{ name: "min", index: 0 }],
            },
            {
              kind: "array",
              label: "arrays[1]",
              values: [4, 5],
              states: { 1: "compare" },
              pointers: [{ name: "last", index: 1 }],
            },
            { kind: "array", label: "arrays[2]", values: [1, 2, 3], states: { 0: "muted", 1: "muted", 2: "muted" } },
            { kind: "calc", label: "d2 = arrays[i][-1] − min_val", left: "5", op: "−", right: "1", result: "4", verdictText: "4 > 0 → best = 4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Absorb min: min(1, 4) = 1",
          body:
            "Now arrays[1] joins the \"seen\" set: `min_val = min(1, 4) = 1`. It was already the smallest, so nothing changes.\n\nWhy update only now? If we absorbed the array first, `d1` could pair the array with itself - and the two picks must come from **different** arrays.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Order matters",
            text: "Compute d1 and d2 against the old extremes, then widen the extremes. Otherwise an array could be both picks.",
          },
          visual: [
            { kind: "array", label: "arrays[0]", values: [1, 2, 3], states: { 0: "active" } },
            { kind: "array", label: "arrays[1]", values: [4, 5], states: { 0: "visited" } },
            { kind: "array", label: "arrays[2]", values: [1, 2, 3], states: { 0: "muted", 1: "muted", 2: "muted" } },
            { kind: "calc", label: "min_val = min(min_val, arrays[i][0])", left: "1", op: "min", right: "4", result: "1" },
            { kind: "vars", items: [{ name: "min_val", value: "1" }] },
          ],
        },
        {
          title: "Absorb max: max(3, 5) = 5",
          body:
            "`max_val = max(3, 5) = 5`. The window of \"seen\" values now spans [1, 5], and every later array is compared against that whole span in two subtractions.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "arrays[0]", values: [1, 2, 3], states: { 2: "visited" } },
            { kind: "array", label: "arrays[1]", values: [4, 5], states: { 1: "active" } },
            { kind: "array", label: "arrays[2]", values: [1, 2, 3], states: { 0: "muted", 1: "muted", 2: "muted" } },
            { kind: "calc", label: "max_val = max(max_val, arrays[i][-1])", left: "3", op: "max", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "max_val", value: "5", state: "found" }] },
          ],
        },
        {
          title: "i = 2: d1 = 5 − 1 = 4",
          body:
            "Last array: `d1 = max_val - arrays[2][0] = 5 - 1 = 4`.\n\nEqual to the record - so even if `d2` is small, the answer stays 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "arrays[0]", values: [1, 2, 3], states: { 2: "visited" } },
            { kind: "array", label: "arrays[1]", values: [4, 5], states: { 1: "visited" } },
            {
              kind: "array",
              label: "arrays[2]",
              values: [1, 2, 3],
              states: { 0: "compare" },
              pointers: [{ name: "first", index: 0 }],
            },
            { kind: "calc", label: "d1 = max_val − arrays[i][0]", left: "5", op: "−", right: "1", result: "4", verdictText: "d1 = 4 - ties best" },
            { kind: "vars", items: [{ name: "d1", value: "4" }] },
          ],
        },
        {
          title: "i = 2: d2 = 3 − 1 = 2 → best stays 4",
          body:
            "`d2 = arrays[2][-1] - min_val = 3 - 1 = 2`.\n\n`best = max(4, 4, 2) = 4`. The extremes are unchanged by this array, so the loop can end.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "arrays[0]", values: [1, 2, 3], states: { 0: "visited" } },
            { kind: "array", label: "arrays[1]", values: [4, 5], states: { 1: "visited" } },
            {
              kind: "array",
              label: "arrays[2]",
              values: [1, 2, 3],
              states: { 2: "compare" },
              pointers: [{ name: "last", index: 2 }],
            },
            { kind: "calc", label: "d2 = arrays[i][-1] − min_val", left: "3", op: "−", right: "1", result: "2", verdictText: "2 ≤ 4 → best stays 4" },
            { kind: "vars", items: [{ name: "best", value: "max(4, 4, 2) = 4" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "One pass over the arrays, always comparing a new array with the extremes of the previous ones - O(m) time, O(1) space.\n\nThe two picks that achieve it: 1 from arrays[0] and 5 from arrays[1].",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "arrays[0]", values: [1, 2, 3], states: { 0: "found", 1: "muted", 2: "muted" } },
            { kind: "array", label: "arrays[1]", values: [4, 5], states: { 0: "muted", 1: "found" } },
            { kind: "array", label: "arrays[2]", values: [1, 2, 3], states: { 0: "muted", 1: "muted", 2: "muted" } },
            { kind: "answer", label: "return", value: "4", sub: "O(m) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
