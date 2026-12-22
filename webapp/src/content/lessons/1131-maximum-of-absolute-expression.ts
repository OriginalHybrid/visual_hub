import type { Lesson } from "../../lib/types";

export const maximumOfAbsoluteExpression: Lesson = {
  question: 1131,
  statement:
    "Given two integer arrays `arr1` and `arr2` of the same length `n`, return the maximum value of `|arr1[i] - arr1[j]| + |arr2[i] - arr2[j]| + |i - j|` over every pair of indices `i` and `j`.",
  example: {
    input: "arr1 = [1,2,3,4], arr2 = [-1,4,5,6]",
    output: "13",
    explanation: "With i = 0 and j = 3: |1 - 4| + |-1 - 6| + |0 - 3| = 3 + 7 + 3 = 13.",
  },
  tags: ["Array", "Math"],
  approaches: [
    {
      id: "all-pairs",
      name: "Brute force",
      tagline: "Try every pair of indices and keep the largest expression value.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        value = abs(arr1[i]-arr1[j]) + abs(arr2[i]-arr2[j]) + (j - i)",
        "        best = max(best, value)",
        "return best",
      ],
      code: `def max_abs_expr(arr1, arr2):
    best = 0
    n = len(arr1)
    for i in range(n):
        for j in range(i + 1, n):
            value = abs(arr1[i] - arr1[j]) + abs(arr2[i] - arr2[j]) + (j - i)
            best = max(best, value)
    return best`,
      steps: [
        {
          title: "Check every pair (i, j)",
          body:
            "Both arrays share their indices, so a pair is just two positions `i < j`. With `n = 4` there are 4·3/2 = **6 pairs**, and `best` starts at 0.\n\nWe trace the three pairs that start at `i = 0`, then confirm the rest cannot beat the winner.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "arr2",
              values: [-1, 4, 5, 6],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "pairs", value: "6" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pair (0, 1): add the three gaps",
          body:
            "`|1 - 2| = 1`, `|-1 - 4| = 5`, `|0 - 1| = 1`. Add the three gaps: **1 + 5 + 1 = 7**.\n\nThis is only this pair's value - nothing is compared yet.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "arr2",
              values: [-1, 4, 5, 6],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "|Δarr1| + |Δarr2| + |Δi|",
              left: "1 + 5",
              op: "+",
              right: "1",
              result: "7",
            },
          ],
        },
        {
          title: "7 > 0 → best = 7",
          body:
            "Compare the value with the stored best: `7 > 0`, so `best = max(0, 7) = 7`.\n\nThe first pair already sets the bar; every later pair must beat 7.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "arr2",
              values: [-1, 4, 5, 6],
              states: { 0: "visited", 1: "visited" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "7",
              op: ">",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "7 beats the current best",
            },
            {
              kind: "vars",
              items: [
                { name: "value", value: "7" },
                { name: "best", value: "7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pair (0, 2): the gaps grow",
          body:
            "`|1 - 3| = 2`, `|-1 - 5| = 6`, `|0 - 2| = 2`. Add them: **2 + 6 + 2 = 10**.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "arr2",
              values: [-1, 4, 5, 6],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "|Δarr1| + |Δarr2| + |Δi|", left: "2 + 6", op: "+", right: "2", result: "10" },
          ],
        },
        {
          title: "10 > 7 → best = 10",
          body:
            "`10` beats the stored `7`, so `best = max(7, 10) = 10`.\n\nOnly the largest value matters - the previous best is discarded.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 2: "visited" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "arr2",
              values: [-1, 4, 5, 6],
              states: { 0: "visited", 2: "visited" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "10",
              op: ">",
              right: "7",
              result: "True",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Pair (0, 3): the widest pair",
          body:
            "`|1 - 4| = 3`, `|-1 - 6| = 7`, `|0 - 3| = 3`. Add them: **3 + 7 + 3 = 13**.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "arr2",
              values: [-1, 4, 5, 6],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "|Δarr1| + |Δarr2| + |Δi|", left: "3 + 7", op: "+", right: "3", result: "13" },
          ],
        },
        {
          title: "13 > 10 → best = 13",
          body:
            "New maximum: `best = max(10, 13) = 13`. The pair stretches both value gaps and the index gap, so it is hard to beat.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 3: "visited" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "arr2",
              values: [-1, 4, 5, 6],
              states: { 0: "visited", 3: "visited" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "13",
              op: ">",
              right: "10",
              result: "True",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "13", state: "found" }] },
          ],
        },
        {
          title: "The other pairs are smaller",
          body:
            "`i = 1`: pair (1, 2) gives `1 + 1 + 1 = 3`, pair (1, 3) gives `2 + 2 + 2 = 6`. `i = 2`: pair (2, 3) gives `1 + 1 + 1 = 3`.\n\nNone of them beats 13, so `best` stays.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "value of each pair",
              values: [7, 10, 13, 3, 6, 3],
              indexLabels: ["(0,1)", "(0,2)", "(0,3)", "(1,2)", "(1,3)", "(2,3)"],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "muted", 4: "muted", 5: "muted" },
              caption: "13 is still the largest",
            },
            { kind: "vars", items: [{ name: "best", value: "13", state: "found" }] },
          ],
        },
        {
          title: "Return 13",
          body:
            "`best` is the largest value over all six pairs, so we return it.\n\nChecking every pair is correct but costs O(n²) work - the next approaches replace the pair loop with a linear scan.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "arr2",
              values: [-1, 4, 5, 6],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "answer", label: "return", value: "13", sub: "pair i = 0, j = 3" },
          ],
        },
      ],
    },
    {
      id: "four-combos",
      name: "Four sign combinations",
      tagline: "Absolute values are maxima of signed sums - try all four sign patterns and keep the best spread.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for c1 in (1, -1):",
        "    for c2 in (1, -1):",
        "        values = [c1*arr1[i] + c2*arr2[i] + i for i in range(n)]",
        "        best = max(best, max(values) - min(values))",
        "return best",
      ],
      code: `def max_abs_expr(arr1, arr2):
    best = 0
    for c1 in (1, -1):
        for c2 in (1, -1):
            values = [c1*arr1[i] + c2*arr2[i] + i for i in range(len(arr1))]
            best = max(best, max(values) - min(values))
    return best`,
      steps: [
        {
          title: "Replace |x| with the best sign",
          body:
            "`|x| = max(x, -x)`, so for the right signs `c1` and `c2`, `|Δarr1| + |Δarr2| = c1·Δarr1 + c2·Δarr2`. When `i > j`, `|i - j| = i - j` folds into the same form: `c1·arr1[i] + c2·arr2[i] + i` minus the same expression at `j`.\n\nSo for each of the four sign patterns, the best value it can produce is `max(values) - min(values)`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "sign patterns",
              entries: [
                { key: "(1, 1)", value: "arr1 + arr2 + i" },
                { key: "(1, -1)", value: "arr1 − arr2 + i" },
                { key: "(-1, 1)", value: "−arr1 + arr2 + i" },
                { key: "(-1, -1)", value: "−arr1 − arr2 + i" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Signs (1, 1): build the values",
          body:
            "`values[i] = arr1[i] + arr2[i] + i`:\n\n`1 - 1 + 0 = 0`, `2 + 4 + 1 = 7`, `3 + 5 + 2 = 10`, `4 + 6 + 3 = 13`.\n\nSmallest is 0 at index 0, largest is 13 at index 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "values (c1 = 1, c2 = 1)",
              values: [0, 7, 10, 13],
              states: { 0: "active", 3: "found" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "vars",
              items: [
                { name: "c1", value: "1" },
                { name: "c2", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Spread 13 - 0 = 13 → best = 13",
          body:
            "For this combo the best pair is the largest value minus the smallest: `13 - 0 = 13`, from indices 0 and 3.\n\nUpdate `best = max(0, 13) = 13`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "values (c1 = 1, c2 = 1)",
              values: [0, 7, 10, 13],
              states: { 0: "active", 3: "found" },
              connectors: [{ from: 0, to: 3, label: "13 − 0", tone: "amber" }],
            },
            { kind: "calc", left: "13", op: "−", right: "0", result: "13", verdict: "match", verdictText: "best spread so far" },
            { kind: "vars", items: [{ name: "best", value: "13", state: "found" }] },
          ],
        },
        {
          title: "Signs (1, -1): spread 3",
          body:
            "`values[i] = arr1[i] - arr2[i] + i` gives `2, -1, 0, 1`. Largest 2 (index 0), smallest -1 (index 1): `2 - (-1) = 3`.\n\n`3 < 13`, so `best` stays 13.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "values (c1 = 1, c2 = -1)",
              values: [2, -1, 0, 1],
              states: { 0: "found", 1: "active" },
            },
            { kind: "calc", left: "2", op: "−", right: "−1", result: "3", verdict: "too-small", verdictText: "3 < best 13" },
            { kind: "vars", items: [{ name: "best", value: "13", state: "found" }] },
          ],
        },
        {
          title: "Signs (-1, 1): spread 7",
          body:
            "`values[i] = -arr1[i] + arr2[i] + i` gives `-2, 3, 4, 5`. Largest 5 (index 3), smallest -2 (index 0): `5 - (-2) = 7` - still below 13.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "values (c1 = -1, c2 = 1)",
              values: [-2, 3, 4, 5],
              states: { 0: "active", 3: "found" },
            },
            { kind: "calc", left: "5", op: "−", right: "−2", result: "7", verdict: "too-small", verdictText: "7 < best 13" },
            { kind: "vars", items: [{ name: "best", value: "13", state: "found" }] },
          ],
        },
        {
          title: "Signs (-1, -1): spread 7",
          body:
            "`values[i] = -arr1[i] - arr2[i] + i` gives `0, -5, -6, -7`. Largest 0 (index 0), smallest -7 (index 3): `0 - (-7) = 7`.\n\nNo combo beats 13.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "values (c1 = -1, c2 = -1)",
              values: [0, -5, -6, -7],
              states: { 0: "found", 3: "active" },
            },
            { kind: "calc", left: "0", op: "−", right: "−7", result: "7", verdict: "too-small", verdictText: "7 < best 13" },
            { kind: "vars", items: [{ name: "best", value: "13", state: "found" }] },
          ],
        },
        {
          title: "Every combo checked",
          body:
            "The four spreads are 13, 3, 7 and 7 - the maximum is 13, produced by signs (1, 1) at pair (0, 3). This matches the brute-force winner, now in O(n) per combo.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "combo spreads",
              entries: [
                { key: "(1, 1)", value: "13", state: "found" },
                { key: "(1, -1)", value: "3", state: "muted" },
                { key: "(-1, 1)", value: "7", state: "muted" },
                { key: "(-1, -1)", value: "7", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "13", state: "found" }] },
          ],
        },
        {
          title: "Return 13",
          body: "Four linear scans replace the quadratic pair loop. The answer is `best = 13`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "13", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "running-min",
      name: "Four combos, running minimum",
      tagline: "Same four sign patterns, but keep only the smallest value so far - one pass and no list.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for c1 in (1, -1):",
        "    for c2 in (1, -1):",
        "        min_prev = c1*arr1[0] + c2*arr2[0]",
        "        for i in range(1, n):",
        "            curr = c1*arr1[i] + c2*arr2[i] + i",
        "            best = max(best, curr - min_prev)",
        "            min_prev = min(min_prev, curr)",
        "return best",
      ],
      code: `def max_abs_expr(arr1, arr2):
    best = 0
    for c1 in (1, -1):
        for c2 in (1, -1):
            min_prev = c1*arr1[0] + c2*arr2[0]
            for i in range(1, len(arr1)):
                curr = c1*arr1[i] + c2*arr2[i] + i
                best = max(best, curr - min_prev)
                min_prev = min(min_prev, curr)
    return best`,
      steps: [
        {
          title: "Keep only the smallest value so far",
          body:
            "`max(values) - min(values)` needs only the two extremes, so scan once and remember `min_prev`, the smallest value **before** the current index. Then `curr - min_prev` is the best pair ending at `i`.\n\nFor signs (1, 1): `min_prev = arr1[0] + arr2[0] = 1 + (-1) = 0`, and `best = 0`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [-1, 4, 5, 6],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "min_prev at index 0", left: "1", op: "+", right: "−1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "c1", value: "1" },
                { name: "c2", value: "1" },
                { name: "min_prev", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: curr = 2 + 4 + 1 = 7",
          body:
            "Compute the transformed value at index 1: `curr = arr1[1] + arr2[1] + 1 = 7`.\n\nThat 7 is about to be compared with the smallest value to its left, `min_prev = 0`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [-1, 4, 5, 6],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "curr = arr1[i] + arr2[i] + i", left: "2 + 4", op: "+", right: "1", result: "7" },
          ],
        },
        {
          title: "7 - 0 = 7 → best = 7",
          body:
            "`curr - min_prev = 7 - 0 = 7`, and `7 > best = 0`, so `best = 7`.\n\n`min_prev` stays 0: the smallest value seen so far is still at index 0.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [-1, 4, 5, 6],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "curr − min_prev",
              left: "7",
              op: "−",
              right: "0",
              result: "7",
              verdict: "match",
              verdictText: "7 > best 0 → update",
            },
            {
              kind: "vars",
              items: [
                { name: "min_prev", value: "0" },
                { name: "best", value: "7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: curr = 3 + 5 + 2 = 10",
          body:
            "`curr = arr1[2] + arr2[2] + 2 = 3 + 5 + 2 = 10`.\n\n`min_prev` is still 0, so the candidate is `10 - 0 = 10`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [-1, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "curr = arr1[i] + arr2[i] + i", left: "3 + 5", op: "+", right: "2", result: "10" },
          ],
        },
        {
          title: "10 - 0 = 10 → best = 10",
          body:
            "`10 > 7`, so `best` improves to 10. `min_prev` remains 0 because 10 is larger than 0.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [-1, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "curr − min_prev",
              left: "10",
              op: "−",
              right: "0",
              result: "10",
              verdict: "match",
              verdictText: "10 > best 7 → update",
            },
            {
              kind: "vars",
              items: [
                { name: "min_prev", value: "0" },
                { name: "best", value: "10", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: curr = 4 + 6 + 3 = 13",
          body: "`curr = arr1[3] + arr2[3] + 3 = 4 + 6 + 3 = 13`. The candidate is `13 - 0 = 13`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [-1, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "curr = arr1[i] + arr2[i] + i", left: "4 + 6", op: "+", right: "3", result: "13" },
          ],
        },
        {
          title: "13 - 0 = 13 → best = 13",
          body:
            "`13 > 10`, so `best` becomes 13. This is the pair of indices 0 and 3 - the same winner the brute force found.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [-1, 4, 5, 6],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              label: "curr − min_prev",
              left: "13",
              op: "−",
              right: "0",
              result: "13",
              verdict: "match",
              verdictText: "13 > best 10 → update",
            },
            {
              kind: "vars",
              items: [
                { name: "min_prev", value: "0" },
                { name: "best", value: "13", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The other three combos",
          body:
            "Each combo restarts `min_prev` at its own index-0 value. The other three running bests are 2, 7 and 0 - none beats 13.\n\nBecause `min_prev` only contains earlier indices, every candidate pair really has `i > j`, so `|i - j| = i - j` is exact.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "running best per combo",
              entries: [
                { key: "(1, 1)", value: "13", state: "found" },
                { key: "(1, -1)", value: "2", state: "muted" },
                { key: "(-1, 1)", value: "7", state: "muted" },
                { key: "(-1, -1)", value: "0", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "13", state: "found" }] },
          ],
        },
        {
          title: "Return 13",
          body: "One pass per sign pattern, constant extra memory. The answer is `best = 13`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "13", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
