import type { Lesson } from "../../lib/types";

export const wordSquares: Lesson = {
  question: 425,
  statement:
    "Given an array of unique strings `words` that all have the same length k, return every word square you can build. A word square is a k × k grid where the i-th row and the i-th column are the same string - every row is a word and every column spells that same word. A word may be reused.",
  example: {
    input: 'words = ["area","lead","wall","lady","ball"]',
    output: '[["wall","area","lead","lady"],["ball","area","lead","lady"]]',
    explanation:
      'In the first square row 2 is "wall" and column 2 is w-a-l-l too: every row equals the matching column.',
  },
  tags: ["Array", "String", "Backtracking", "Trie"],
  approaches: [
    {
      id: "all-tuples",
      name: "Every tuple",
      tagline: "Enumerate all k-word tuples and keep the ones whose rows match their columns.",
      time: "O(nᵏ · k²)",
      space: "O(k) extra (output excluded)",
      pseudocode: [
        "k = len(words[0])",
        "for combo in product(words, repeat=k):",
        "    if all(combo[r][c] == combo[c][r] for r, c in pairs):",
        "        result.append(list(combo))",
        "return result",
      ],
      code: `from itertools import product

def word_squares(words):
    k = len(words[0])
    result = []
    for combo in product(words, repeat=k):
        if all(combo[r][c] == combo[c][r] for r in range(k) for c in range(k)):
            result.append(list(combo))
    return result`,
      steps: [
        {
          title: "625 candidate tuples",
          body:
            "A square has `k = 4` rows and each row can be any of the 5 words, so `product(words, repeat=4)` enumerates 5⁴ = **625 tuples**, repetition allowed.\n\nMost are nonsense, but brute force checks every single one. Start with the first: `(area, area, area, area)`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "first tuple",
              rows: [
                ["a", "r", "e", "a"],
                ["a", "r", "e", "a"],
                ["a", "r", "e", "a"],
                ["a", "r", "e", "a"],
              ],
              caption: "combo = (area, area, area, area)",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "4" },
                { name: "n", value: "5" },
                { name: "tuples", value: "5⁴ = 625" },
              ],
            },
          ],
        },
        {
          title: "Compare row 0 with column 0",
          body:
            "The check is pairwise: `combo[r][c]` must equal `combo[c][r]`. Row 0 is `area`; column 0 reads down all four rows and is `a-a-a-a`.\n\nFirst disagreement: `combo[0][1] = 'r'` but `combo[1][0] = 'a'`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "row 0 vs column 0",
              rows: [
                ["a", "r", "e", "a"],
                ["a", "r", "e", "a"],
                ["a", "r", "e", "a"],
                ["a", "r", "e", "a"],
              ],
              states: { "0,0": "compare", "0,1": "active", "1,0": "active" },
              caption: "compare combo[0][1] with combo[1][0]",
            },
            { kind: "calc", left: "'r'", op: "≠", right: "'a'", result: "True", verdictText: "the pair (0,1) disagrees" },
          ],
        },
        {
          title: "One False rejects the tuple",
          body:
            "`all(...)` short-circuits on the first mismatch: this tuple is thrown away and the odometer advances. 624 tuples remain - correct, but blind.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "rejected tuple",
              rows: [
                ["a", "r", "e", "a"],
                ["a", "r", "e", "a"],
                ["a", "r", "e", "a"],
                ["a", "r", "e", "a"],
              ],
              caption: "discarded, no square appended",
            },
            {
              kind: "vars",
              items: [
                { name: "checked", value: "1 / 625" },
                { name: "kept", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Eventually: wall, area, lead, lady",
          body:
            "After many rejections the tuple `(wall, area, lead, lady)` arrives. Compare row 0 with column 0: column 0 reads `w-a-l-l` - exactly `wall`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "row 0 vs column 0",
              rows: [
                ["w", "a", "l", "l"],
                ["a", "r", "e", "a"],
                ["l", "e", "a", "d"],
                ["l", "a", "d", "y"],
              ],
              states: {
                "0,0": "compare",
                "0,1": "compare",
                "0,2": "compare",
                "0,3": "compare",
                "1,0": "active",
                "2,0": "active",
                "3,0": "active",
              },
            },
            {
              kind: "calc",
              left: "wall",
              op: "=",
              right: "wall",
              result: "True",
              verdict: "match",
              verdictText: "row 0 equals column 0",
            },
          ],
        },
        {
          title: "Row 1 vs column 1",
          body:
            "Column 1 reads down the rows: a, r, e, a → `area`. Row 1 is `area` as well, so this pair agrees too.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "row 1 vs column 1",
              rows: [
                ["w", "a", "l", "l"],
                ["a", "r", "e", "a"],
                ["l", "e", "a", "d"],
                ["l", "a", "d", "y"],
              ],
              states: {
                "1,0": "compare",
                "1,1": "compare",
                "1,2": "compare",
                "1,3": "compare",
                "0,1": "active",
                "2,1": "active",
                "3,1": "active",
              },
            },
            {
              kind: "calc",
              left: "area",
              op: "=",
              right: "area",
              result: "True",
              verdict: "match",
              verdictText: "row 1 equals column 1",
            },
          ],
        },
        {
          title: "Rows 2 and 3 also match",
          body:
            "Column 2 reads l, e, a, d → `lead`; column 3 reads l, a, d, y → `lady`. Every pair agrees, so `result.append(list(combo))` stores the square.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "all four pairs checked",
              rows: [
                ["w", "a", "l", "l"],
                ["a", "r", "e", "a"],
                ["l", "e", "a", "d"],
                ["l", "a", "d", "y"],
              ],
              states: {
                "2,2": "compare",
                "3,2": "active",
                "3,3": "compare",
                "0,2": "active",
                "1,2": "active",
                "0,3": "active",
                "1,3": "active",
                "2,3": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "column 2", value: "lead ✓", state: "found" },
                { name: "column 3", value: "lady ✓", state: "found" },
                { name: "result", value: "1 square", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Second square: ball",
          body:
            "The tuple `(ball, area, lead, lady)` passes the same checks - column 0 is `b-a-l-l` - and no other tuple does. The scan is over.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "second surviving tuple",
              rows: [
                ["b", "a", "l", "l"],
                ["a", "r", "e", "a"],
                ["l", "e", "a", "d"],
                ["l", "a", "d", "y"],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found", "3,3": "found" },
              caption: "diagonal cells match by definition - the check is really about the off-diagonal pairs",
            },
            {
              kind: "answer",
              label: "return",
              value: '[["wall","area","lead","lady"],["ball","area","lead","lady"]]',
              sub: "625 tuples checked",
            },
          ],
        },
      ],
    },
    {
      id: "backtrack-prefix-scan",
      name: "Backtracking + prefix scan",
      tagline: "Build row by row. Row r only has to start with column r of the rows already placed.",
      time: "O(n · k) per node",
      space: "O(k) recursion depth",
      pseudocode: [
        "def backtrack(r):",
        "    if r == k: result.append(list(square)); return",
        "    prefix = column r of square",
        "    for word in words:",
        "        if word.startswith(prefix):",
        "            square.append(word); backtrack(r + 1); square.pop()",
        "backtrack(0)",
        "return result",
      ],
      code: `def word_squares(words):
    k = len(words[0])
    result, square = [], []

    def backtrack(r):
        if r == k:
            result.append(list(square))
            return
        prefix = "".join(square[i][r] for i in range(r))
        for word in words:
            if word.startswith(prefix):
                square.append(word)
                backtrack(r + 1)
                square.pop()

    backtrack(0)
    return result`,
      steps: [
        {
          title: "Call backtrack(0)",
          body:
            "Backtracking fills the square row by row: `backtrack(r)` chooses row r, trusting that rows 0..r-1 are already fixed.\n\nThe only state is the growing `square`.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "backtrack(0)", args: "r = 0 · square = []", state: "active" }],
            },
            { kind: "vars", items: [{ name: "r", value: "0" }, { name: "result", value: "0 squares" }] },
          ],
        },
        {
          title: "r = 0 → prefix is empty",
          body:
            "`prefix` is column r of the rows so far: `\"\".join(square[i][r] for i in range(r))`. With no rows the join is empty, and every word starts with the empty string - all 5 are candidates.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["area", "lead", "wall", "lady", "ball"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
              caption: "all 5 match the empty prefix",
            },
            { kind: "vars", items: [{ name: "prefix", value: '""' }] },
          ],
        },
        {
          title: "Push 'area' as row 0",
          body:
            "The first candidate is `area`. Append it - `square = ['area']` - and recurse to decide row 1.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "square",
              rows: [["a", "r", "e", "a"]],
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "0,3": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(1)", args: "square = ['area']", state: "active" },
                { name: "backtrack(0)", args: "r = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "r = 1 → prefix = 'r'",
          body:
            "Row 1 must start with the letters of column 1 already fixed. The only fixed row is 0, and `square[0][1] = 'r'`, so the required prefix is the single character `r`.\n\nCompute it first - the scan comes next.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "square",
              rows: [["a", "r", "e", "a"]],
              states: { "0,1": "compare" },
              caption: "column 1 of the placed rows",
            },
            { kind: "vars", items: [{ name: "r", value: "1" }, { name: "prefix", value: "r" }] },
          ],
        },
        {
          title: "No word starts with 'r'",
          body:
            "Scanning all 5 words for `startswith('r')` finds nothing - the loop body never runs. `backtrack(1)` returns and the caller pops `area`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["area", "lead", "wall", "lady", "ball"],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out" },
              caption: "0 words match 'r'",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(1)", args: "no candidate → return", state: "returning" },
                { name: "backtrack(0)", args: "square = [] after pop", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Push 'wall'",
          body:
            "Back in `backtrack(0)`: `lead` was tried next, but its column letter `e` matched no word either, so it was popped at once. Now `wall` is pushed.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "square",
              rows: [["w", "a", "l", "l"]],
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "0,3": "active" },
            },
            {
              kind: "array",
              label: "words",
              values: ["area", "lead", "wall", "lady", "ball"],
              states: { 0: "active", 1: "muted", 2: "found", 3: "muted", 4: "muted" },
              caption: "'lead' died at prefix 'e' · 'wall' is now row 0",
            },
          ],
        },
        {
          title: "r = 1 → prefix = 'a'",
          body:
            "Column 1 of `wall` is `a`. Scanning the words, only `area` starts with `a` - it is highlighted, ready to be pushed.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "square",
              rows: [["w", "a", "l", "l"]],
              states: { "0,1": "compare" },
            },
            {
              kind: "array",
              label: "words",
              values: ["area", "lead", "wall", "lady", "ball"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "vars", items: [{ name: "prefix", value: "a" }, { name: "matches", value: "area" }] },
          ],
        },
        {
          title: "Push 'area' → r = 2",
          body:
            "`area` starts with `a`, so it becomes row 1. The stack is now three frames deep.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "square",
              rows: [
                ["w", "a", "l", "l"],
                ["a", "r", "e", "a"],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active", "1,3": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(2)", args: "square = [wall, area]", state: "active" },
                { name: "backtrack(1)", args: "r = 1", state: "waiting" },
                { name: "backtrack(0)", args: "r = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Row 2 needs 'le' → push 'lead'",
          body:
            "Column 2 reads `square[0][2] = 'l'` and `square[1][2] = 'e'`, so the prefix is `le`.\n\nOnly `lead` starts with `le`, so it is pushed as row 2.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "square",
              rows: [
                ["w", "a", "l", "l"],
                ["a", "r", "e", "a"],
                ["l", "e", "a", "d"],
              ],
              states: { "0,2": "compare", "1,2": "compare", "2,0": "active", "2,1": "active", "2,2": "active", "2,3": "active" },
              caption: "column 2 = 'l' + 'e' = 'le'",
            },
            {
              kind: "array",
              label: "words",
              values: ["area", "lead", "wall", "lady", "ball"],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "vars", items: [{ name: "prefix", value: "le" }] },
          ],
        },
        {
          title: "Row 3 needs 'lad' → push 'lady'",
          body:
            "Column 3 reads l, a, d - the third row is `lead`, so `square[2][3] = 'd'`. Only `lady` starts with `lad`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "square",
              rows: [
                ["w", "a", "l", "l"],
                ["a", "r", "e", "a"],
                ["l", "e", "a", "d"],
                ["l", "a", "d", "y"],
              ],
              states: { "0,3": "compare", "1,3": "compare", "2,3": "compare", "3,0": "active", "3,1": "active", "3,2": "active", "3,3": "active" },
              caption: "column 3 = 'l' + 'a' + 'd' = 'lad'",
            },
            { kind: "vars", items: [{ name: "prefix", value: "lad" }, { name: "matches", value: "lady" }] },
          ],
        },
        {
          title: "r = 4 = k → save the square",
          body:
            "All four rows are placed. `r == k` hits the base case: a copy of `square` goes into `result`, and the frame returns so the last row can be popped.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "saved square",
              rows: [
                ["w", "a", "l", "l"],
                ["a", "r", "e", "a"],
                ["l", "e", "a", "d"],
                ["l", "a", "d", "y"],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "0,3": "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(4)", args: "r == k → append", state: "returning" },
                { name: "backtrack(3)", args: "r = 3", state: "waiting" },
                { name: "backtrack(2)", args: "r = 2", state: "waiting" },
                { name: "backtrack(1)", args: "r = 1", state: "waiting" },
                { name: "backtrack(0)", args: "r = 0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "1 square", state: "found" }] },
          ],
        },
        {
          title: "Ball branch repeats → return both",
          body:
            "After popping back to row 0, `lady` fails at prefix `de` and `ball` succeeds: prefix `a` → `area`, `le` → `lead`, `lad` → `lady`. Two squares in total.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "second saved square",
              rows: [
                ["b", "a", "l", "l"],
                ["a", "r", "e", "a"],
                ["l", "e", "a", "d"],
                ["l", "a", "d", "y"],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "found", "3,0": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '[["wall","area","lead","lady"],["ball","area","lead","lady"]]',
              sub: "one row per recursive level · O(k) depth",
            },
          ],
        },
      ],
    },
    {
      id: "prefix-trie",
      name: "Prefix trie",
      tagline: "Store word indices in a trie so the column prefix is followed character by character - candidates come for free.",
      time: "O(n · k) build · O(k) per node",
      space: "O(n · k) for the trie",
      pseudocode: [
        "trie = {root: idx = all word indices}",
        "for i, word in enumerate(words):",
        "    node = trie",
        "    for ch in word:",
        "        node = node.child(ch)",
        "        node.idx.append(i)",
        "def backtrack(r):",
        "    if r == k: result.append(list(square)); return",
        "    node = trie",
        "    for i in range(r): node = node.child(square[i][r])",
        "    for i in node.idx:",
        "        square.append(words[i])",
        "        backtrack(r + 1)",
        "        square.pop()",
        "backtrack(0)",
        "return result",
      ],
      code: `def word_squares(words):
    k, trie = len(words[0]), {"idx": range(len(words))}
    for i, word in enumerate(words):
        node = trie
        for ch in word:
            node = node.setdefault(ch, {})
            node.setdefault("idx", []).append(i)
    result, square = [], []

    def backtrack(r):
        if r == k:
            result.append(list(square))
            return
        node = trie
        for i in range(r):
            node = node.get(square[i][r], {})
        for i in node.get("idx", []):
            square.append(words[i])
            backtrack(r + 1)
            square.pop()

    backtrack(0)
    return result`,
      steps: [
        {
          title: "Insert every word",
          body:
            "Each trie node stores the indices of the words that pass through it. Walking `wall` touches the nodes w → wa → wal → wall, and each one gets index 2 appended.\n\nAt the root, one step of a character leads to a whole group of words.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["area", "lead", "wall", "lady", "ball"],
              indexLabels: [0, 1, 2, 3, 4],
            },
            {
              kind: "hash",
              label: "root's children (prefix → words below)",
              entries: [
                { key: "a", value: "area" },
                { key: "b", value: "ball" },
                { key: "l", value: "lead, lady" },
                { key: "w", value: "wall" },
              ],
            },
          ],
        },
        {
          title: "r = 0: root.idx has all 5",
          body:
            "`backtrack(0)` does not walk any characters (`range(0)` is empty), so `node` is the root and its index list is `[0, 1, 2, 3, 4]`.\n\nThe first candidate is `area`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "backtrack(0)", args: "square = []", state: "active" }],
            },
            { kind: "hash", label: "root.idx", entries: [{ key: "idx", value: "[0, 1, 2, 3, 4] → all words" }] },
            { kind: "vars", items: [{ name: "next", value: "area (index 0)", state: "active" }] },
          ],
        },
        {
          title: "r = 1: walk 'r' → missing",
          body:
            "Row 1 needs column 1 of `area`, which is `r`. The root has children a, b, l, w - but no `r`.\n\n`node` becomes an empty child, so `node.idx` is empty. Contrast this with the previous approach, which had to scan all 5 words to learn the same thing.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "root's children",
              entries: [
                { key: "a", value: "area", state: "muted" },
                { key: "b", value: "ball", state: "muted" },
                { key: "l", value: "lead, lady", state: "muted" },
                { key: "w", value: "wall", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "prefix", value: "r" }, { name: "node", value: "∅" }, { name: "candidates", value: "none" }] },
          ],
        },
        {
          title: "Pop 'area' - 'lead' dies too",
          body:
            "No indices to loop over, so `backtrack(1)` returns and `area` is popped. `lead` is next, but its column letter `e` is also missing from the root's children, so it is popped immediately as well.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["area", "lead", "wall", "lady", "ball"],
              states: { 0: "out", 1: "out", 2: "active", 3: "muted", 4: "muted" },
              caption: "prefix 'r' → 0 hits · prefix 'e' → 0 hits · next is 'wall'",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(1)", args: "nothing to try → return", state: "returning" },
                { name: "backtrack(0)", args: "square = [] after pop", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Push 'wall'",
          body:
            "`wall` becomes row 0. Its trie path w → wa → wal → wall is where the index 2 lives, but for row 1 we only need column 1, the letter `a`.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "square",
              rows: [["w", "a", "l", "l"]],
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "0,3": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(1)", args: "square = [wall]", state: "active" },
                { name: "backtrack(0)", args: "r = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "r = 1: walk 'a' → idx [0]",
          body:
            "Column 1 of `wall` is `a`. Follow the child `a` from the root: that node holds index 0, the only word beginning with `a` - `area`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "square",
              rows: [["w", "a", "l", "l"]],
              states: { "0,1": "compare" },
            },
            {
              kind: "hash",
              label: "node 'a'",
              entries: [{ key: "idx", value: "[0] → area", state: "active" }],
            },
            { kind: "vars", items: [{ name: "prefix", value: "a" }] },
          ],
        },
        {
          title: "Push 'area' → walk 'le' → lead",
          body:
            "`area` is pushed as row 1. For row 2 the prefix is column 2: `l` then `e`. Walk l → e from the root: the node holds index 3, `lead`.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "square",
              rows: [
                ["w", "a", "l", "l"],
                ["a", "r", "e", "a"],
              ],
              states: { "0,2": "compare", "1,2": "compare", "1,0": "active", "1,1": "active", "1,3": "active" },
              caption: "column 2 = 'l', 'e' → walk l → e",
            },
            { kind: "hash", label: "node 'le'", entries: [{ key: "idx", value: "[3] → lead", state: "active" }] },
          ],
        },
        {
          title: "Push 'lead' → walk 'lad' → lady",
          body:
            "`lead` becomes row 2. For row 3 the prefix is column 3: l, a, d. The trie walk reaches a node whose index list is `[4]` - `lady`.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "square",
              rows: [
                ["w", "a", "l", "l"],
                ["a", "r", "e", "a"],
                ["l", "e", "a", "d"],
              ],
              states: { "0,3": "compare", "1,3": "compare", "2,3": "compare", "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            { kind: "hash", label: "node 'lad'", entries: [{ key: "idx", value: "[4] → lady", state: "active" }] },
          ],
        },
        {
          title: "Push 'lady' → save the square",
          body:
            "`lady` is pushed, `r` becomes 4 = k, and the square is appended to `result`. The trie never tried a word that could not fit.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "saved square",
              rows: [
                ["w", "a", "l", "l"],
                ["a", "r", "e", "a"],
                ["l", "e", "a", "d"],
                ["l", "a", "d", "y"],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found", "3,3": "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "1 square", state: "found" }] },
          ],
        },
        {
          title: "Ball branch saves too → return both",
          body:
            "Backtracking continues: the `ball` branch walks b → a → l → l for its columns and reaches the same `area`, `lead`, `lady`. The index lists made every step a pointer hop.",
          pseudoLine: 16,
          codeLine: 23,
          visual: [
            {
              kind: "hash",
              label: "every node is a prefix → indices",
              entries: [
                { key: "wa", value: "[2] wall", state: "muted" },
                { key: "le", value: "[3] lead", state: "muted" },
                { key: "lad", value: "[4] lady", state: "muted" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '[["wall","area","lead","lady"],["ball","area","lead","lady"]]',
              sub: "O(n · k) trie build · prefix lookup O(k)",
            },
          ],
        },
      ],
    },
  ],
};
