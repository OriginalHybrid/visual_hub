import type { Lesson } from "../../lib/types";

export const numberOfPairsOfInterchangeableRectangles: Lesson = {
  question: 2001,
  statement:
    "You are given `n` rectangles, where `rectangles[i] = [width_i, height_i]`. Two rectangles `i` and `j` (`i < j`) are interchangeable when they have the same width-to-height ratio. Return the number of pairs of interchangeable rectangles.",
  example: {
    input: "rectangles = [[4,8],[3,6],[10,20],[15,30]]",
    output: "6",
    explanation: "Every rectangle has ratio 1:2, so all 4·3/2 = 6 pairs are interchangeable.",
  },
  tags: ["Array", "Hash Table", "Math", "Counting"],
  approaches: [
    {
      id: "check-every-pair",
      name: "Check every pair",
      tagline: "Compare each pair by cross-multiplying: w1·h2 == w2·h1 needs no division.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "pairs = 0",
        "for i from 0 to n-1:",
        "    for j from i+1 to n-1:",
        "        if w[i] * h[j] == w[j] * h[i]:",
        "            pairs += 1",
        "return pairs",
      ],
      code: `def interchangeable_rectangles(rectangles):
    pairs = 0
    for i in range(len(rectangles)):
        for j in range(i + 1, len(rectangles)):
            w1, h1 = rectangles[i]
            w2, h2 = rectangles[j]
            if w1 * h2 == w2 * h1:
                pairs += 1
    return pairs`,
      steps: [
        {
          title: "Four rectangles, six pairs",
          body:
            "Each row is `[width, height]`. Two rectangles match when their ratios are equal, and with 4 rectangles there are 4·3/2 = 6 pairs to try.\n\nThe brute-force plan: check every pair and count the matches.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              caption: "row = [width, height]",
            },
            {
              kind: "vars",
              items: [
                { name: "pairs", value: "0" },
                { name: "pairs to check", value: "6" },
              ],
            },
          ],
        },
        {
          title: "i = 0: compare with j = 1, 2, 3",
          body:
            "Cross-multiplying avoids division: `w1·h2 == w2·h1` is true exactly when w1/h1 = w2/h2.\n\nRow 0 is 4:8. Against 3:6: 4·6 = 24 and 3·8 = 24. Against 10:20: 4·20 = 80 and 10·8 = 80. Against 15:30: 4·30 = 120 and 15·8 = 120.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "1,0": "compare",
                "1,1": "compare",
                "2,0": "compare",
                "2,1": "compare",
                "3,0": "compare",
                "3,1": "compare",
              },
              caption: "row 0 against every later row",
            },
            { kind: "calc", left: "4 × 6", op: "=", right: "3 × 8", result: "24", verdict: "match", verdictText: "(0,1) equal" },
            { kind: "calc", left: "4 × 20", op: "=", right: "10 × 8", result: "80", verdict: "match", verdictText: "(0,2) equal" },
            { kind: "calc", left: "4 × 30", op: "=", right: "15 × 8", result: "120", verdict: "match", verdictText: "(0,3) equal" },
          ],
        },
        {
          title: "i = 0: three matches → pairs = 3",
          body:
            "All three pairs with row 0 matched, so the counter grows by 3: `0 + 3 = 3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
                "2,1": "found",
                "3,0": "found",
                "3,1": "found",
              },
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "pairs", value: "3" }] },
          ],
        },
        {
          title: "i = 1: compare with j = 2, 3",
          body:
            "Row 1 is 3:6. Against 10:20: 3·20 = 60 and 10·6 = 60. Against 15:30: 3·30 = 90 and 15·6 = 90.\n\nBoth cross products agree again.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "1,0": "active",
                "1,1": "active",
                "2,0": "compare",
                "2,1": "compare",
                "3,0": "compare",
                "3,1": "compare",
              },
            },
            { kind: "calc", left: "3 × 20", op: "=", right: "10 × 6", result: "60", verdict: "match", verdictText: "(1,2) equal" },
            { kind: "calc", left: "3 × 30", op: "=", right: "15 × 6", result: "90", verdict: "match", verdictText: "(1,3) equal" },
          ],
        },
        {
          title: "i = 1: two matches → pairs = 5",
          body:
            "Add the two new matches to the running total: `3 + 2 = 5`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
                "2,1": "found",
                "3,0": "found",
                "3,1": "found",
              },
            },
            { kind: "calc", left: "3", op: "+", right: "2", result: "5" },
            { kind: "vars", items: [{ name: "pairs", value: "5" }] },
          ],
        },
        {
          title: "i = 2: compare with j = 3",
          body:
            "The last pair: row 2 is 10:20 and row 3 is 15:30. `10·30 = 300` and `15·20 = 300`, so they match too.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "2,0": "active",
                "2,1": "active",
                "3,0": "compare",
                "3,1": "compare",
              },
            },
            { kind: "calc", left: "10 × 30", op: "=", right: "15 × 20", result: "300", verdict: "match", verdictText: "(2,3) equal" },
          ],
        },
        {
          title: "i = 2: one match → pairs = 6",
          body:
            "`5 + 1 = 6`. Every pair has now been checked.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
                "2,1": "found",
                "3,0": "found",
                "3,1": "found",
              },
            },
            { kind: "calc", left: "5", op: "+", right: "1", result: "6" },
            { kind: "vars", items: [{ name: "pairs", value: "6" }] },
          ],
        },
        {
          title: "Return the count",
          body:
            "All 6 pairs matched, so the answer is 6.\n\nWith n rectangles this checks n·(n-1)/2 pairs - fine for small inputs, slow for large ones.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
                "2,1": "found",
                "3,0": "found",
                "3,1": "found",
              },
            },
            { kind: "answer", label: "return", value: "6", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "normalize-sort",
      name: "Normalize, sort, count runs",
      tagline: "Reduce every ratio with gcd, sort the keys, and add c·(c−1)/2 for each run of c equal ratios.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "ratios = []",
        "for w, h in rectangles:",
        "    g = gcd(w, h)",
        "    ratios.append((w // g, h // g))",
        "sort ratios",
        "pairs, run = 0, 1",
        "for k from 1 to len(ratios)-1:",
        "    if ratios[k] == ratios[k-1]:",
        "        run += 1",
        "    else:",
        "        pairs += run * (run - 1) // 2",
        "        run = 1",
        "return pairs + run * (run - 1) // 2",
      ],
      code: `from math import gcd

def interchangeable_rectangles(rectangles):
    ratios = []
    for w, h in rectangles:
        g = gcd(w, h)
        ratios.append((w // g, h // g))
    ratios.sort()
    pairs, run = 0, 1
    for k in range(1, len(ratios)):
        if ratios[k] == ratios[k - 1]:
            run += 1
        else:
            pairs += run * (run - 1) // 2
            run = 1
    return pairs + run * (run - 1) // 2`,
      steps: [
        {
          title: "Start an empty ratio list",
          body:
            "Each rectangle will be reduced to a canonical ratio, so 4:8 and 10:20 both become 1:2.\n\nThe list starts empty and will collect one key per rectangle.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              caption: "row = [width, height]",
            },
            { kind: "vars", items: [{ name: "ratios", value: "[]" }] },
          ],
        },
        {
          title: "Row 0: gcd(4, 8) = 4 → 1:2",
          body:
            "The greatest common divisor is the largest number that divides both sides. Divide width and height by it: `4 ÷ 4 = 1` and `8 ÷ 4 = 2`.\n\nAppend the reduced key `(1, 2)`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "array",
              label: "ratios",
              values: ["1:2"],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "g", value: "4" },
                { name: "w // g", value: "1" },
                { name: "h // g", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Row 1: gcd(3, 6) = 3 → 1:2",
          body:
            "`3 ÷ 3 = 1` and `6 ÷ 3 = 2`, so 3:6 reduces to the same key `(1, 2)`.\n\nEqual shapes now share an identical entry.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "active", "1,1": "active" },
            },
            {
              kind: "array",
              label: "ratios",
              values: ["1:2", "1:2"],
              states: { 0: "found", 1: "active" },
            },
            { kind: "vars", items: [{ name: "g", value: "3" }] },
          ],
        },
        {
          title: "Rows 2 and 3: gcd 10 and 15 → 1:2",
          body:
            "`gcd(10, 20) = 10` gives 1:2, and `gcd(15, 30) = 15` gives 1:2 as well.\n\nAll four rectangles are now described by the same normalized key.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "2,0": "active",
                "2,1": "active",
                "3,0": "active",
                "3,1": "active",
              },
            },
            {
              kind: "array",
              label: "ratios",
              values: ["1:2", "1:2", "1:2", "1:2"],
              states: { 0: "found", 1: "found", 2: "active", 3: "active" },
            },
          ],
        },
        {
          title: "Sort: equal keys sit together",
          body:
            "Sorting groups identical ratios into one contiguous run, even if the rectangles arrived shuffled.\n\nHere every key is already 1:2, so the order happens to look unchanged.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted ratios",
              values: ["1:2", "1:2", "1:2", "1:2"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "one run of 4",
            },
          ],
        },
        {
          title: "Initialize the counters",
          body:
            "`pairs` accumulates finished runs, and `run` measures the current one. The first element already starts a run, so `run = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "pairs", value: "0" },
                { name: "run", value: "1" },
              ],
            },
          ],
        },
        {
          title: "k = 1: equal → run = 2",
          body:
            "`ratios[1] == ratios[0]`, so the run grows: `1 + 1 = 2`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "sorted ratios",
              values: ["1:2", "1:2", "1:2", "1:2"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "k = 2: equal → run = 3",
          body:
            "The next key matches too: `2 + 1 = 3`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "sorted ratios",
              values: ["1:2", "1:2", "1:2", "1:2"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "k = 3: equal → run = 4",
          body:
            "The last key matches as well: `3 + 1 = 4`.\n\nThe loop then ends, and the final run still has to be flushed.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "sorted ratios",
              values: ["1:2", "1:2", "1:2", "1:2"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Flush the last run → 6 pairs",
          body:
            "A run of `c` equal ratios contributes `c·(c−1)/2` pairs - every unordered choice of two rectangles. Here `4·3/2 = 6`.\n\nRuns that ended inside the loop were added the same way.",
          pseudoLine: 13,
          codeLine: 16,
          note: {
            kind: "tip",
            title: "Why c·(c−1)/2",
            text: "Each of the c rectangles pairs with c−1 others, but each pair is counted twice, so divide by 2.",
          },
          visual: [
            {
              kind: "array",
              label: "sorted ratios",
              values: ["1:2", "1:2", "1:2", "1:2"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "calc", left: "4 × 3", op: "÷", right: "2", result: "6", verdict: "match", verdictText: "one run of 4 → 6 pairs" },
            { kind: "answer", label: "return", value: "6", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "ratio-counter",
      name: "Ratio counter",
      tagline: "Reduce each ratio with gcd and keep a count; a new rectangle pairs with everyone already counted - the reference solution.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "count = {}",
        "pairs = 0",
        "for w, h in rectangles:",
        "    g = gcd(w, h)",
        "    key = (w // g, h // g)",
        "    pairs += count.get(key, 0)",
        "    count[key] = count.get(key, 0) + 1",
        "return pairs",
      ],
      code: `from math import gcd

def interchangeable_rectangles(rectangles):
    count = {}
    pairs = 0
    for w, h in rectangles:
        g = gcd(w, h)
        key = (w // g, h // g)
        pairs += count.get(key, 0)
        count[key] = count.get(key, 0) + 1
    return pairs`,
      steps: [
        {
          title: "Empty counter, zero pairs",
          body:
            "`count` maps each reduced ratio to how many rectangles had it so far, and `pairs` is the answer being built.\n\nBoth start empty / zero.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              caption: "row = [width, height]",
            },
            { kind: "hash", label: "count", entries: [], emptyHint: "no ratios yet" },
            { kind: "vars", items: [{ name: "pairs", value: "0" }] },
          ],
        },
        {
          title: "Row 0: key (1,2), lookup → 0",
          body:
            "`gcd(4, 8) = 4`, so the key is `(4÷4, 8÷4) = (1, 2)`.\n\n`count.get(key, 0)` finds nothing yet and falls back to 0.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "hash", label: "count", entries: [], emptyHint: "count.get((1, 2), 0) = 0" },
            {
              kind: "vars",
              items: [
                { name: "g", value: "4" },
                { name: "key", value: "(1, 2)" },
                { name: "lookup", value: "0" },
              ],
            },
          ],
        },
        {
          title: "No partners → pairs = 0, count = 1",
          body:
            "`pairs += 0` leaves the total unchanged. Then store the rectangle: `count[(1,2)] = 0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              states: { "0,0": "found", "0,1": "found" },
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0" },
            { kind: "hash", label: "count", entries: [{ key: "(1, 2)", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "pairs", value: "0" }] },
          ],
        },
        {
          title: "Row 1: key (1,2), lookup → 1",
          body:
            "`gcd(3, 6) = 3` → key `(1, 2)` again. This time the map already holds one rectangle with that ratio, so the lookup returns 1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "active", "1,1": "active" },
            },
            { kind: "hash", label: "count", entries: [{ key: "(1, 2)", value: "1", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "g", value: "3" },
                { name: "key", value: "(1, 2)" },
                { name: "lookup", value: "1" },
              ],
            },
          ],
        },
        {
          title: "One partner → pairs = 1, count = 2",
          body:
            "`pairs = 0 + 1 = 1`: the new rectangle forms one pair with the earlier one. Then `count[(1,2)] = 1 + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "hash", label: "count", entries: [{ key: "(1, 2)", value: "2", state: "active" }] },
            { kind: "vars", items: [{ name: "pairs", value: "1" }] },
          ],
        },
        {
          title: "Row 2: key (1,2), lookup → 2",
          body:
            "`gcd(10, 20) = 10` → key `(1, 2)`. Two rectangles with this ratio are already stored.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "2,0": "active",
                "2,1": "active",
              },
            },
            { kind: "hash", label: "count", entries: [{ key: "(1, 2)", value: "2", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "g", value: "10" },
                { name: "key", value: "(1, 2)" },
                { name: "lookup", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Two partners → pairs = 3, count = 3",
          body:
            "`pairs = 1 + 2 = 3`. The new rectangle pairs with both earlier ones, and no pair is counted twice because earlier rectangles never see it again.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
                "2,1": "found",
              },
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "hash", label: "count", entries: [{ key: "(1, 2)", value: "3", state: "active" }] },
            { kind: "vars", items: [{ name: "pairs", value: "3" }] },
          ],
        },
        {
          title: "Row 3: key (1,2), lookup → 3",
          body:
            "`gcd(15, 30) = 15` → key `(1, 2)`. Three rectangles already share this ratio.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "3,0": "active",
                "3,1": "active",
              },
            },
            { kind: "hash", label: "count", entries: [{ key: "(1, 2)", value: "3", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "g", value: "15" },
                { name: "key", value: "(1, 2)" },
                { name: "lookup", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Three partners → pairs = 6, count = 4",
          body:
            "`pairs = 3 + 3 = 6`, and the count becomes 4.\n\nThat matches the pair formula for four equal ratios: 4·3/2 = 6.",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Each pair counted exactly once",
            text: "When the k-th rectangle of a ratio arrives, it pairs with the k−1 earlier ones. Summing those increments counts every unordered pair once.",
          },
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [4, 8],
                [3, 6],
                [10, 20],
                [15, 30],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
                "2,1": "found",
                "3,0": "found",
                "3,1": "found",
              },
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
            { kind: "hash", label: "count", entries: [{ key: "(1, 2)", value: "4", state: "found" }] },
            { kind: "vars", items: [{ name: "pairs", value: "6" }] },
          ],
        },
        {
          title: "Return pairs",
          body:
            "One pass, one dictionary lookup per rectangle: the answer is 6.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [{ key: "(1, 2)", value: "4", state: "found" }],
            },
            { kind: "answer", label: "return", value: "6", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
