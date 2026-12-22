import type { Lesson } from "../../lib/types";

export const numberOfEquivalentDominoPairs: Lesson = {
  question: 1128,
  statement:
    "You are given a list of dominoes, where `dominoes[i] = [a, b]`. Two dominoes are equivalent when one can be rotated to look like the other - `[a, b]` matches `[c, d]` if `a == c and b == d`, or if `a == d and b == c`. Return the number of pairs `(i, j)` with `i < j` where the two dominoes are equivalent.",
  example: {
    input: "dominoes = [[1,2],[2,1],[3,4],[5,6]]",
    output: "1",
    explanation: "[1,2] and [2,1] are the same domino rotated, so they form the only equivalent pair.",
  },
  tags: ["Array", "Hash Table", "Counting"],
  approaches: [
    {
      id: "check-every-pair",
      name: "Check every pair",
      tagline: "Compare each domino with every later one, testing both possible orientations.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "pairs = 0",
        "for i from 0 to n-1:",
        "    for j from i+1 to n-1:",
        "        a, b = dominoes[i];  c, d = dominoes[j]",
        "        if (a==c and b==d) or (a==d and b==c):",
        "            pairs += 1",
        "return pairs",
      ],
      code: `def num_equiv_domino_pairs(dominoes):
    pairs = 0
    for i in range(len(dominoes)):
        a, b = dominoes[i]
        for j in range(i + 1, len(dominoes)):
            c, d = dominoes[j]
            if (a == c and b == d) or (a == d and b == c):
                pairs += 1
    return pairs`,
      steps: [
        {
          title: "Six pairs to check",
          body:
            "There are `n = 4` dominoes and a pair needs two different dominoes `i < j`, so there are `4 · 3 / 2 = 6` unordered pairs.\n\nKeep a running counter `pairs` and compare them all, starting with dominoes 0 and 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dominoes",
              values: ["1|2", "2|1", "3|4", "5|6"],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              caption: "each cell shows a|b",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "pairs", value: "0" },
                { name: "pairs to check", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Compare [1,2] with [2,1]",
          body:
            "Read the four numbers: `a = 1`, `b = 2`, `c = 2`, `d = 1`. A pair matches if `a == c and b == d`, or if `a == d and b == c`.\n\nEvaluate each equality first: `a == c` is `1 == 2` - no. `a == d` is `1 == 1` - yes. `b == c` is `2 == 2` - yes.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "numbers read as a b / c d",
              rows: [
                [1, 2],
                [2, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "compare", "1,1": "compare" },
              caption: "row 0 = a, b · row 1 = c, d",
            },
            {
              kind: "vars",
              items: [
                { name: "a == c", value: "1 == 2 → no" },
                { name: "a == d", value: "1 == 1 → yes" },
                { name: "b == c", value: "2 == 2 → yes" },
              ],
            },
          ],
        },
        {
          title: "Both equalities hold → pairs = 1",
          body:
            "The second clause is true, so this is one equivalent pair. Increment the counter: `pairs = 0 + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "pairs",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "[1,2] is [2,1] rotated",
            },
            { kind: "vars", items: [{ name: "pairs", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Pairs (0,2) and (0,3): no match",
          body:
            "Stay on `i = 0` and move `j`. Against `[3,4]`: `a = 1` equals neither `3` nor `4`, so neither clause can hold. Against `[5,6]`: `1` equals neither `5` nor `6`.\n\nQuick-reject rule: if `a` matches neither `c` nor `d`, the pair is impossible without even looking at `b`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dominoes",
              values: ["1|2", "2|1", "3|4", "5|6"],
              states: { 0: "active", 2: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "[1,2] vs [3,4]", value: "1 ≠ 3 and 1 ≠ 4 → no" },
                { name: "[1,2] vs [5,6]", value: "1 ≠ 5 and 1 ≠ 6 → no" },
              ],
            },
          ],
        },
        {
          title: "The last three pairs also fail",
          body:
            "`i = 1`: `[2,1]` vs `[3,4]` - `2` matches neither 3 nor 4. `[2,1]` vs `[5,6]` - same story. `i = 2`: `[3,4]` vs `[5,6]` - `3` matches neither 5 nor 6.\n\nAll six pairs are exhausted and only the first one was equivalent.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "remaining pairs",
              entries: [
                { key: "(1,2)", value: "no shared value", state: "muted" },
                { key: "(1,3)", value: "no shared value", state: "muted" },
                { key: "(2,3)", value: "no shared value", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return pairs = 1",
          body: "The counter never changed again, so the answer is 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dominoes",
              values: ["1|2", "2|1", "3|4", "5|6"],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
            },
            { kind: "answer", label: "return", value: "1", sub: "one equivalent pair" },
          ],
        },
      ],
    },
    {
      id: "normalize-and-count",
      name: "Normalize + count",
      tagline: "Sort each domino's two numbers into a canonical key, count the keys, then turn each count into pairs.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "counts = {}",
        "for a, b in dominoes:",
        "    key = (min(a, b), max(a, b))",
        "    counts[key] = counts.get(key, 0) + 1",
        "pairs = 0",
        "for v in counts.values():",
        "    pairs += v * (v - 1) // 2",
        "return pairs",
      ],
      code: `def num_equiv_domino_pairs(dominoes):
    counts = {}
    for a, b in dominoes:
        key = (min(a, b), max(a, b))
        counts[key] = counts.get(key, 0) + 1
    pairs = 0
    for v in counts.values():
        pairs += v * (v - 1) // 2
    return pairs`,
      steps: [
        {
          title: "Normalize: smaller number first",
          body:
            "A domino is unordered, so give each one a canonical key: `key = (min(a, b), max(a, b))`. Then `[1,2]` and `[2,1]` produce the same key `(1, 2)`.\n\nFor `[2,1]`: `min(2,1) = 1` and `max(2,1) = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "1" },
                { name: "min(a,b)", value: "1" },
                { name: "max(a,b)", value: "2" },
                { name: "key", value: "(1, 2)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Insert [1,2]: counts[(1,2)] = 1",
          body:
            "Walk the list and increment `counts[key]`. The first domino gives key `(1,2)` and the map is still empty, so `counts.get((1,2), 0)` is 0: `counts[(1,2)] = 0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "counts[(1,2)]", left: "0", op: "+", right: "1", result: "1" },
            { kind: "hash", label: "counts", entries: [{ key: "(1,2)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "[2,1] hits the same key",
          body:
            "The second domino normalizes to `(1,2)` too, so the lookup returns 1: `counts[(1,2)] = 1 + 1 = 2`. The dominoes `[3,4]` and `[5,6]` create new keys with count 1.\n\nEach key now counts how many dominoes are equal to it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "counts[(1,2)]", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "(1,2)", value: "2", state: "found" },
                { key: "(3,4)", value: "1" },
                { key: "(5,6)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "v copies hide v·(v−1)/2 pairs",
          body:
            "If a key appeared `v` times, all those dominoes are equivalent to each other. Each of the `v` dominoes pairs with `v − 1` others, and every pair is counted twice, so there are `v · (v − 1) / 2` pairs.\n\nFor `v = 2`: `2 · 1 / 2 = 1`. For `v = 1`: `1 · 0 / 2 = 0`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "v = 2", left: "2 × (2 − 1)", op: "÷", right: "2", result: "1" },
            { kind: "calc", label: "v = 1", left: "1 × (1 − 1)", op: "÷", right: "2", result: "0" },
          ],
        },
        {
          title: "Sum the contributions: 1 + 0 + 0",
          body:
            "`(1,2)` contributes 1, `(3,4)` contributes 0 and `(5,6)` contributes 0. Add them up.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "(1,2)", value: "1", state: "found" },
                { name: "(3,4)", value: "0" },
                { name: "(5,6)", value: "0" },
                { name: "pairs", value: "1 + 0 + 0 = 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return pairs = 1",
          body: "The total is 1 - the same pair the brute force found, but without comparing dominoes to each other.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "one-pass-running-count",
      name: "One pass with running count",
      tagline: "When a domino arrives, every earlier equal domino is a new pair - add the count before incrementing it.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "seen = {}",
        "pairs = 0",
        "for a, b in dominoes:",
        "    key = (min(a, b), max(a, b))",
        "    pairs += seen.get(key, 0)",
        "    seen[key] = seen.get(key, 0) + 1",
        "return pairs",
      ],
      code: `def num_equiv_domino_pairs(dominoes):
    seen = {}
    pairs = 0
    for a, b in dominoes:
        key = (min(a, b), max(a, b))
        pairs += seen.get(key, 0)
        seen[key] = seen.get(key, 0) + 1
    return pairs`,
      steps: [
        {
          title: "[1,2]: key (1,2), seen is empty",
          body:
            "One pass instead of two: when a domino arrives, every earlier domino with the same key forms a pair with it. So look up the key first.\n\nThe key sorts the two numbers: `min(1,2) = 1`, `max(1,2) = 2` → `(1,2)`. The lookup in the empty map returns 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dominoes",
              values: ["1|2", "2|1", "3|4", "5|6"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "empty → lookup returns 0" },
            { kind: "vars", items: [{ name: "key", value: "(1, 2)", state: "active" }] },
          ],
        },
        {
          title: "Add 0 pairs, then remember the key",
          body:
            "`pairs += 0`, so `pairs = 0 + 0 = 0`. Then store the key with count 1: `seen[(1,2)] = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "pairs", left: "0", op: "+", right: "0", result: "0" },
            { kind: "hash", label: "seen", entries: [{ key: "(1,2)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "[2,1]: same key → lookup finds 1",
          body:
            "`min(2,1) = 1`, `max(2,1) = 2` - the same key `(1,2)`. This time the lookup is a hit: `seen.get((1,2), 0) = 1`.\n\nThat 1 is exactly one earlier equivalent domino, so it means one new pair.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dominoes",
              values: ["1|2", "2|1", "3|4", "5|6"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "same key", tone: "amber" }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "(1,2)", value: "1", state: "found" }] },
          ],
        },
        {
          title: "pairs = 0 + 1 = 1, seen becomes 2",
          body:
            "Add the hit: `pairs = 0 + 1 = 1`. Then increment the count so later dominoes see two earlier copies: `seen[(1,2)] = 1 + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "pairs", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "one new pair" },
            { kind: "hash", label: "seen", entries: [{ key: "(1,2)", value: "2", state: "new" }] },
            { kind: "vars", items: [{ name: "pairs", value: "1", state: "found" }] },
          ],
        },
        {
          title: "[3,4]: new key, no pairs",
          body:
            "`key = (3,4)` and the lookup returns 0. `pairs = 1 + 0 = 1` stays the same, and `seen[(3,4)]` becomes 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dominoes",
              values: ["1|2", "2|1", "3|4", "5|6"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "pairs", left: "1", op: "+", right: "0", result: "1" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(1,2)", value: "2" },
                { key: "(3,4)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "[5,6]: new key again",
          body:
            "`key = (5,6)`, lookup 0. `pairs = 1 + 0 = 1` and `seen[(5,6)] = 1`. One pass over all four dominoes is done.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dominoes",
              values: ["1|2", "2|1", "3|4", "5|6"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "pairs", left: "1", op: "+", right: "0", result: "1" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(1,2)", value: "2" },
                { key: "(3,4)", value: "1" },
                { key: "(5,6)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return pairs = 1",
          body:
            "Every pair was counted exactly when its second domino arrived - no final formula needed. The answer is 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};
