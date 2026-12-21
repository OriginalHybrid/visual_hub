import type { Lesson } from "../../lib/types";

export const findTheCelebrity: Lesson = {
  question: 277,
  statement:
    "At a party of `n` people labeled `0` to `n-1`, a celebrity is known by everyone else but knows nobody else. You are given `knows(a, b)` - 1 if `a` knows `b`, with `knows(a, a) = 1` - and must return the celebrity's label, or `-1` if there is none.",
  example: {
    input: "n = 3, graph = [[1,1,0],[0,1,0],[1,1,1]]",
    output: "1",
    explanation:
      "Person 1 knows nobody else, while both 0 and 2 know 1. Here graph[a][b] is knows(a, b).",
  },
  tags: ["Graph", "Two Pointers", "Greedy"],
  approaches: [
    {
      id: "check-everyone",
      name: "Check every person",
      tagline: "For each candidate, test all n people: nobody may be unknown to them, and the candidate may know nobody.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for c in 0..n-1:",
        "    ok = True",
        "    for i in 0..n-1:",
        "        if i != c and (knows(c, i) or not knows(i, c)):",
        "            ok = False",
        "            break",
        "    if ok: return c",
        "return -1",
      ],
      code: `def find_celebrity(n):
    for c in range(n):
        ok = True
        for i in range(n):
            if i != c and (knows(c, i) or not knows(i, c)):
                ok = False
                break
        if ok:
            return c
    return -1`,
      steps: [
        {
          title: "Try c = 0",
          body:
            "The literal solution: for each person `c`, check every `i` - does `c` know `i`, and does `i` know `c`? Start with `c = 0` and `ok = True`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "graph · graph[a][b] = knows(a, b)",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "0" },
                { name: "ok", value: "True" },
              ],
            },
          ],
        },
        {
          title: "i = 0 is c itself → skip",
          body:
            "`knows(0, 0) = 1` always - everyone knows themself - so the self-comparison is guarded by `i != c`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "graph · graph[a][b] = knows(a, b)",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "0,0": "muted" },
              caption: "the diagonal is always 1 and is ignored",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "i == c", value: "skip" },
              ],
            },
          ],
        },
        {
          title: "i = 1: knows(0, 1) = 1",
          body:
            "Read cell `(0, 1)` of the graph: person 0 knows person 1. That already makes the first half of the `or` true.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "graph · graph[a][b] = knows(a, b)",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "knows(c, i) = knows(0, 1)", value: "1" },
                { name: "i", value: "1" },
              ],
            },
          ],
        },
        {
          title: "0 knows 1 → c = 0 fails",
          body:
            "A celebrity must know nobody, but 0 knows 1. So `ok = False` and the inner loop breaks - i = 2 is never checked.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "graph · graph[a][b] = knows(a, b)",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "0,0": "out", "0,1": "found", "0,2": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "0" },
                { name: "ok", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "c = 1, i = 0: knows(1, 0) = 0, knows(0, 1) = 1",
          body:
            "Next candidate, and the check starts from i = 0 again. `knows(1, 0) = 0` - 1 does not know 0 - so the first half is False. `not knows(0, 1) = not 1 = False` - the second half is False too.\n\nCondition False → i = 0 passes.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "graph · graph[a][b] = knows(a, b)",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "1,0": "active", "0,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "knows(1, 0)", value: "0" },
                { name: "knows(0, 1)", value: "1" },
                { name: "i = 0", value: "passes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "c = 1, i = 2: knows(1, 2) = 0, knows(2, 1) = 1",
          body:
            "One more witness: `knows(1, 2) = 0` (1 doesn't know 2) and `knows(2, 1) = 1` (2 knows 1). Again neither half fails - i = 2 passes.\n\nThe loop ends with `ok` still True.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "graph · graph[a][b] = knows(a, b)",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "1,2": "active", "2,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "knows(1, 2)", value: "0" },
                { name: "knows(2, 1)", value: "1" },
                { name: "i = 2", value: "passes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "`ok` survived every i, so person 1 is the celebrity - everyone knows 1 and 1 knows nobody else. Person 2 is never examined as a candidate because 1 already succeeded.\n\nCorrect, but each candidate costs n queries: O(n²) in the worst case (for example when nobody is a celebrity).",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "graph · graph[a][b] = knows(a, b)",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: {
                "1,1": "muted",
                "1,0": "found",
                "0,1": "found",
                "1,2": "found",
                "2,1": "found",
              },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n²) queries · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "degree-counting",
      name: "In/out degree counting",
      tagline: "Count how many people each person knows and is known by; the celebrity is the one with in = n−1 and out = 0.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "in_deg = [0]*n",
        "out_deg = [0]*n",
        "for i in 0..n-1:",
        "    for j in 0..n-1, j != i:",
        "        if knows(i, j):",
        "            out_deg[i] += 1",
        "            in_deg[j] += 1",
        "for c in 0..n-1:",
        "    if in_deg[c] == n-1 and out_deg[c] == 0:",
        "        return c",
        "return -1",
      ],
      code: `def find_celebrity(n):
    in_deg = [0] * n
    out_deg = [0] * n
    for i in range(n):
        for j in range(n):
            if i != j and knows(i, j):
                out_deg[i] += 1
                in_deg[j] += 1
    for c in range(n):
        if in_deg[c] == n - 1 and out_deg[c] == 0:
            return c
    return -1`,
      steps: [
        {
          title: "Count in- and out-edges",
          body:
            "Instead of testing candidates, collect the whole graph first: `out[i]` = how many people `i` knows, `in[j]` = how many people know `j`. A celebrity is exactly the person with `in = n - 1` and `out = 0`.\n\nThe diagonal is skipped: `knows(i, i) = 1` would give everyone an extra point in both counters.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "0,0": "muted", "1,1": "muted", "2,2": "muted" },
              caption: "i != j: the diagonal is ignored",
            },
            {
              kind: "array",
              label: "in_deg",
              values: ["0", "0", "0"],
              indexLabels: [0, 1, 2],
            },
            {
              kind: "array",
              label: "out_deg",
              values: ["0", "0", "0"],
              indexLabels: [0, 1, 2],
            },
          ],
        },
        {
          title: "(0, 1): knows = 1 → two counters grow",
          body:
            "Scan the ordered pairs in row-major order. `knows(0, 1) = 1`: person 0 knows person 1, so `out[0]` becomes 1 and `in[1]` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "0,1": "active" },
            },
            {
              kind: "array",
              label: "in_deg",
              values: ["0", "1", "0"],
              indexLabels: [0, 1, 2],
              states: { 1: "active" },
            },
            {
              kind: "array",
              label: "out_deg",
              values: ["1", "0", "0"],
              indexLabels: [0, 1, 2],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "(0, 2): knows = 0 → nothing changes",
          body: "Person 0 does not know person 2, so neither counter moves.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "0,2": "active" },
            },
            {
              kind: "array",
              label: "in_deg",
              values: ["0", "1", "0"],
              indexLabels: [0, 1, 2],
            },
            {
              kind: "array",
              label: "out_deg",
              values: ["1", "0", "0"],
              indexLabels: [0, 1, 2],
            },
          ],
        },
        {
          title: "Row 1: (1, 0) and (1, 2) are both 0",
          body:
            "Person 1 knows nobody else - both cells of row 1 (off the diagonal) are 0. The counters stay as they are.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "1,0": "active", "1,2": "active" },
            },
            {
              kind: "array",
              label: "in_deg",
              values: ["0", "1", "0"],
              indexLabels: [0, 1, 2],
            },
            {
              kind: "array",
              label: "out_deg",
              values: ["1", "0", "0"],
              indexLabels: [0, 1, 2],
            },
          ],
        },
        {
          title: "(2, 0): knows = 1 → out[2] += 1, in[0] += 1",
          body: "Person 2 knows person 0. The 1 in the matrix is turned into an outgoing point for 2 and an incoming point for 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "2,0": "active" },
            },
            {
              kind: "array",
              label: "in_deg",
              values: ["1", "1", "0"],
              indexLabels: [0, 1, 2],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "out_deg",
              values: ["1", "0", "1"],
              indexLabels: [0, 1, 2],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "(2, 1): knows = 1 → out[2] += 1, in[1] += 1",
          body: "Person 2 also knows person 1 - the last off-diagonal 1 in the graph.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "2,1": "active" },
            },
            {
              kind: "array",
              label: "in_deg",
              values: ["1", "2", "0"],
              indexLabels: [0, 1, 2],
              states: { 1: "active" },
            },
            {
              kind: "array",
              label: "out_deg",
              values: ["1", "0", "2"],
              indexLabels: [0, 1, 2],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "All edges counted",
          body:
            "The final counters are `in = [1, 2, 0]` and `out = [1, 0, 2]`. Person 1 has both incoming edges and none outgoing - so far the only suspect.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "degrees",
              entries: [
                { key: "0", value: "in 1 · out 1" },
                { key: "1", value: "in 2 · out 0", state: "found" },
                { key: "2", value: "in 0 · out 2" },
              ],
            },
          ],
        },
        {
          title: "Check c = 0: in = 1",
          body:
            "Scan the people in order. For person 0, `in[0] = 1` but a celebrity needs `n - 1 = 2` - someone at the party doesn't know 0 - so 0 is rejected.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "in_deg",
              values: ["1", "2", "0"],
              indexLabels: [0, 1, 2],
              states: { 0: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "in[0]", value: "1" },
                { name: "n − 1", value: "2" },
                { name: "out[0]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Check c = 1: in = 2 and out = 0",
          body:
            "Person 1: `in[1] = 2 = n - 1` (everyone knows them) and `out[1] = 0` (they know nobody). Both conditions hold at once.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "in_deg",
              values: ["1", "2", "0"],
              indexLabels: [0, 1, 2],
              states: { 1: "found" },
            },
            {
              kind: "array",
              label: "out_deg",
              values: ["1", "0", "2"],
              indexLabels: [0, 1, 2],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "The condition matched, so return `c = 1`. Every query was made exactly once - but all n² of them were made, even though the answer was already visible much earlier.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n²) time · O(n) space" }],
        },
      ],
    },
    {
      id: "candidate-elimination",
      name: "Candidate elimination + verify",
      tagline: "One query between two people always rules one of them out - keep the survivor, then verify them in a second pass.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "candidate = 0",
        "for i in 1..n-1:",
        "    if knows(candidate, i):",
        "        candidate = i",
        "for i in 0..n-1:",
        "    if i != candidate and (knows(candidate, i) or not knows(i, candidate)):",
        "        return -1",
        "return candidate",
      ],
      code: `def find_celebrity(n):
    candidate = 0
    for i in range(1, n):
        if knows(candidate, i):
            candidate = i
    for i in range(n):
        if i != candidate:
            if knows(candidate, i) or not knows(i, candidate):
                return -1
    return candidate`,
      steps: [
        {
          title: "candidate = 0",
          body:
            "The key fact: for any two people a and b, ask `knows(a, b)`.\n\n- If a knows b, then a is not a celebrity (they know someone) - b survives.\n- If a does not know b, then b is not a celebrity (someone doesn't know them) - a survives.\n\nSo a single query always eliminates exactly one person. Start with `candidate = 0` and compare it against everyone else.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "0,0": "muted", "1,1": "muted", "2,2": "muted" },
              caption: "only off-diagonal cells are ever queried",
            },
            { kind: "vars", items: [{ name: "candidate", value: "0" }] },
          ],
        },
        {
          title: "i = 1: knows(0, 1) = 1",
          body:
            "Ask whether the candidate knows the next person. Cell `(0, 1)` is 1 - person 0 knows person 1.\n\nJust read the value first; the elimination is the next step.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "0" },
                { name: "i", value: "1" },
                { name: "knows(0, 1)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "0 knows 1 → drop 0",
          body:
            "Since 0 knows 1, person 0 can never be the celebrity. The whole row 0 is out, and the survivor becomes the new candidate: `candidate = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "0,0": "out", "0,1": "found", "0,2": "out" },
            },
            { kind: "vars", items: [{ name: "candidate", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 2: knows(1, 2) = 0",
          body: "Next comparison: does candidate 1 know person 2? Cell `(1, 2)` is 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "1,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "1" },
                { name: "i", value: "2" },
                { name: "knows(1, 2)", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "1 doesn't know 2 → drop 2",
          body:
            "The answer is 0, so the else-branch of the fact applies: person 2 is not known by person 1, so 2 can't be a celebrity. The candidate stays 1 and line 5 is skipped.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "1,2": "compare", "2,0": "out", "2,1": "out", "2,2": "out" },
            },
            { kind: "vars", items: [{ name: "candidate", value: "1" }] },
          ],
        },
        {
          title: "Verify i = 0: knows(1, 0) = 0, knows(0, 1) = 1",
          body:
            "Elimination leaves at most one possible celebrity - but it only guarantees the *others* are impossible, so the survivor must still be verified against everyone.\n\nFor i = 0: the candidate must not know 0 (`knows(1, 0) = 0`) and 0 must know the candidate (`knows(0, 1) = 1`). Both hold → continue. Note person 0 was already eliminated as a candidate, but their vote still counts.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "1,0": "active", "0,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "knows(1, 0)", value: "0" },
                { name: "knows(0, 1)", value: "1" },
                { name: "i = 0", value: "passes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Verify i = 2: knows(1, 2) = 0, knows(2, 1) = 1",
          body:
            "For i = 2: `knows(1, 2) = 0` and `knows(2, 1) = 1` - again neither half of the failure condition is true. (i = 1 is the candidate itself and is skipped by `i != candidate`.)",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "1,2": "active", "2,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "knows(1, 2)", value: "0" },
                { name: "knows(2, 1)", value: "1" },
                { name: "i = 2", value: "passes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "The verification never returned -1, so `candidate = 1` is the celebrity. The first loop made `n - 1 = 2` queries and the second at most `2n = 6`: O(n) total, with only one integer stored.",
          pseudoLine: 8,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why O(n), not O(n²)",
            text: "Each knows query in the first loop permanently removes one person from the candidate race, so there are exactly n-1 of them. The second loop is a constant 2 checks per person - linear overall.",
          },
          visual: [
            {
              kind: "matrix",
              label: "graph",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: {
                "1,1": "muted",
                "1,0": "found",
                "0,1": "found",
                "1,2": "found",
                "2,1": "found",
              },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
