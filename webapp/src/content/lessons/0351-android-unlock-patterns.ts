import type { Lesson } from "../../lib/types";

export const androidUnlockPatterns: Lesson = {
  question: 351,
  statement:
    "Android's 3×3 lock screen has 9 dots. A pattern is a sequence of at least 1 and at most 9 **distinct** dots. Moving from one dot to the next is only allowed if every dot lying exactly on the segment between them has already been used - you may not jump over an unvisited dot. Count the patterns that use between `m` and `n` dots, inclusive.",
  example: {
    input: "m = 1, n = 2",
    output: "65",
    explanation: "9 one-dot patterns, plus 72 ordered pairs − 16 blocked jumps = 56 two-dot patterns.",
  },
  tags: ["Backtracking", "Matrix", "Bitmask"],
  approaches: [
    {
      id: "all-permutations",
      name: "Every permutation, then filter",
      tagline: "Generate all ordered dot sequences of each length and keep only the ones that never jump an unvisited dot.",
      time: "O(9! · 9)  (sum of 9Pk for k = m..n)",
      space: "O(n) recursion-free, plus the sequences themselves",
      pseudocode: [
        "PAIRS = the 8 gapped pairs with their middle dot",
        "def valid(seq):",
        "    for i in range(len(seq) - 1):",
        "        a, b = seq[i], seq[i + 1]",
        "        for (x, y, mid) in PAIRS:",
        "            if {a, b} == {x, y} and mid not in seq[:i + 1]:",
        "                return False",
        "    return True",
        "def number_of_patterns(m, n):",
        "    total = 0",
        "    for length in range(m, n + 1):",
        "        for seq in permutations(1..9, length):",
        "            if valid(seq):",
        "                total += 1",
        "    return total",
      ],
      code: `from itertools import permutations

PAIRS = [(1, 3, 2), (1, 7, 4), (1, 9, 5), (2, 8, 5),
         (3, 7, 5), (3, 9, 6), (4, 6, 5), (7, 9, 8)]

def valid(seq):
    for i in range(len(seq) - 1):
        a, b = seq[i], seq[i + 1]
        for x, y, mid in PAIRS:
            if {a, b} == {x, y} and mid not in seq[:i + 1]:
                return False
    return True

def number_of_patterns(m, n):
    total = 0
    for length in range(m, n + 1):
        for seq in permutations(range(1, 10), length):
            if valid(seq):
                total += 1
    return total`,
      steps: [
        {
          title: "The board and the jump rule",
          body:
            "Label the dots 1-9 row by row. A move is only blocked when it crosses a dot that sits exactly halfway - that happens for whole rows, whole columns and the two long diagonals.\n\n`PAIRS` lists exactly those 8 couples with the dot that must already be used. Everything else (like 1→2 or 1→5) is a direct neighbour move and always allowed.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "keypad",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              caption: "1 2 3 / 4 5 6 / 7 8 9",
            },
            {
              kind: "hash",
              label: "PAIRS (a↔b → dot in between)",
              entries: [
                { key: "1 ↔ 3", value: "needs 2" },
                { key: "1 ↔ 7", value: "needs 4" },
                { key: "1 ↔ 9", value: "needs 5" },
                { key: "2 ↔ 8", value: "needs 5" },
                { key: "3 ↔ 7", value: "needs 5" },
                { key: "3 ↔ 9", value: "needs 6" },
                { key: "4 ↔ 6", value: "needs 5" },
                { key: "7 ↔ 9", value: "needs 8" },
              ],
            },
            { kind: "vars", items: [{ name: "m", value: "1" }, { name: "n", value: "2" }] },
          ],
        },
        {
          title: "length 1: nine trivial patterns",
          body:
            "The outer loop starts with `length = 1`. There are 9 one-dot permutations, and `valid` has no consecutive pair to check - the inner loop runs zero times and returns True.\n\n`total = 9`. (With `m = n = 1` the answer would stop here.)",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "keypad",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
              },
              caption: "every single dot is a valid 1-dot pattern",
            },
            { kind: "vars", items: [{ name: "length", value: "1" }, { name: "total", value: "9", state: "new" }] },
          ],
        },
        {
          title: "seq (1, 2): no dot in between",
          body:
            "`length = 2` now. Take the first permutation, `seq = (1, 2)`. The pair `{1, 2}` is compared with every entry of `PAIRS` - no entry matches, so no middle dot can block it.\n\n`valid` returns True and the sequence is counted: `total = 10`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "keypad",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,1": "compare" },
            },
            {
              kind: "array",
              label: "seq",
              values: [1, 2],
              states: { 0: "visited", 1: "compare" },
            },
            { kind: "vars", items: [{ name: "{1, 2} in PAIRS", value: "no → valid" }] },
          ],
        },
        {
          title: "seq (1, 3): 2 is not visited yet",
          body:
            "Next permutation: `(1, 3)`. Now the pair matches `(1, 3, 2)`, so the middle dot 2 would have to be already used.\n\nCheck what has appeared so far: `seq[:1] = [1]`. The dot 2 is **not** in it, so the guard is true and `valid` returns False. This sequence is not counted.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "keypad",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,2": "compare", "0,1": "out" },
              caption: "1 → 3 would jump over 2",
            },
            {
              kind: "array",
              label: "seq",
              values: [1, 3],
              states: { 0: "visited", 1: "compare" },
              caption: "seq[:1] = [1] - 2 missing",
            },
            { kind: "vars", items: [{ name: "mid", value: "2" }, { name: "2 in [1]", value: "false → reject" }] },
          ],
        },
        {
          title: "seq (1, 9): the diagonal needs 5",
          body:
            "The long diagonal is the same rule: `{1, 9}` matches `(1, 9, 5)`. The prefix is still just `[1]`, and 5 is not there.\n\nRejected. Notice this is exactly the pair a human would also refuse to draw first.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "keypad",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "2,2": "compare", "1,1": "out" },
              caption: "1 → 9 would jump over 5",
            },
            {
              kind: "array",
              label: "seq",
              values: [1, 9],
              states: { 0: "visited", 1: "compare" },
            },
            { kind: "vars", items: [{ name: "mid", value: "5" }, { name: "5 in [1]", value: "false → reject" }] },
          ],
        },
        {
          title: "seq (1, 5): allowed after all",
          body:
            "`(1, 5)` is not in `PAIRS` - the centre is a diagonal neighbour of every corner, with no dot exactly between them.\n\nSo it is accepted even though 5 is \"in the middle of the board\". The rule is about dots **on the segment**, not about the centre in general.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "keypad",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "1,1": "compare" },
            },
            { kind: "vars", items: [{ name: "{1, 5} in PAIRS", value: "no → valid" }] },
          ],
        },
        {
          title: "seq (2, 8): the column needs 5",
          body:
            "From the top edge to the bottom edge, `{2, 8}` matches `(2, 8, 5)`: the move crosses the centre.\n\nPrefix `[2]` does not contain 5, so it is rejected - the same check, just a vertical segment this time.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "keypad",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,1": "visited", "2,1": "compare", "1,1": "out" },
              caption: "2 → 8 would jump over 5",
            },
            { kind: "vars", items: [{ name: "mid", value: "5" }, { name: "5 in [2]", value: "false → reject" }] },
          ],
        },
        {
          title: "Count them all: 9 + 56 = 65",
          body:
            "For `length = 2` there are 9 × 8 = 72 ordered pairs. The 8 gapped pairs are forbidden in both directions - 16 in total - leaving 56.\n\nAdding the 9 singletons gives `9 + 56 = 65`. This works, but it builds 72 sequences just to throw 16 away - the next approach prunes while building instead.",
          pseudoLine: 15,
          codeLine: 20,
          visual: [
            { kind: "calc", label: "length 2", left: "72", op: "−", right: "16", result: "56" },
            { kind: "calc", label: "total", left: "9", op: "+", right: "56", result: "65", verdict: "match", verdictText: "answer" },
            { kind: "answer", label: "return", value: "65", sub: "for m = 1, n = 2" },
          ],
        },
      ],
    },
    {
      id: "backtracking-jump",
      name: "Backtracking with the jump rule",
      tagline: "Grow one pattern dot by dot, refusing a move the moment its middle dot is unvisited.",
      time: "O(9!) worst case, far less with pruning",
      space: "O(9) for used + the recursion depth",
      pseudocode: [
        "build jump: for the 8 gapped pairs, both directions → middle dot",
        "used = all dots free",
        "def dfs(dot, length):",
        "    if length > n: return 0",
        "    total = 1 if length >= m else 0",
        "    used[dot] = True",
        "    for nxt in 1..9:",
        "        if used[nxt]: continue",
        "        mid = jump(dot, nxt)",
        "        if mid exists and used[mid] is False: continue",
        "        total += dfs(nxt, length + 1)",
        "    used[dot] = False",
        "    return total",
        "answer = sum of dfs(start, 1) for start in 1..9",
      ],
      code: `def number_of_patterns(m, n):
    jump = {}
    for a, b, mid in [(1, 3, 2), (1, 7, 4), (1, 9, 5), (2, 8, 5),
                      (3, 7, 5), (3, 9, 6), (4, 6, 5), (7, 9, 8)]:
        jump[a, b] = jump[b, a] = mid
    used = [False] * 10

    def dfs(dot, length):
        if length > n:
            return 0
        total = 1 if length >= m else 0
        used[dot] = True
        for nxt in range(1, 10):
            if used[nxt]:
                continue
            mid = jump.get((dot, nxt))
            if mid and not used[mid]:
                continue
            total += dfs(nxt, length + 1)
        used[dot] = False
        return total

    return sum(dfs(start, 1) for start in range(1, 10))`,
      steps: [
        {
          title: "Build the jump table",
          body:
            "Each gapped pair is stored in **both** directions, so `jump[(1, 3)]` and `jump[(3, 1)]` both say 2. The `used` array has one slot per dot (index 0 is unused padding).\n\nEverything else in the search is just this table plus a boolean array.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "jump (both directions)",
              entries: [
                { key: "1 ↔ 3", value: "2" },
                { key: "1 ↔ 7", value: "4" },
                { key: "1 ↔ 9", value: "5" },
                { key: "2 ↔ 8", value: "5" },
                { key: "3 ↔ 7", value: "5" },
                { key: "3 ↔ 9", value: "6" },
                { key: "4 ↔ 6", value: "5" },
                { key: "7 ↔ 9", value: "8" },
              ],
            },
            { kind: "vars", items: [{ name: "used", value: "9 dots free" }] },
          ],
        },
        {
          title: "dfs(1, 1): count this prefix",
          body:
            "Start from dot 1. `length = 1` is not greater than `n = 2`, so no prune; and since `1 >= m`, the prefix itself is a valid pattern: `total = 1`.\n\nThen 1 is marked used - it will be the \"already visited\" dot for every deeper move.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "dot=1 · length=1 · used={1}", state: "active" }],
            },
            {
              kind: "matrix",
              label: "keypad",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active" },
            },
            { kind: "vars", items: [{ name: "total", value: "1", state: "new" }] },
          ],
        },
        {
          title: "nxt = 2: no jump, descend",
          body:
            "The loop tries `nxt = 2`. Compute the jump first: `jump.get((1, 2))` returns None - no dot lies between 1 and 2 - so the blocking test is false.\n\n2 is free, so the call `dfs(2, 2)` is pushed on top.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "dot=2 · length=2 · used={1,2}", state: "active" },
                { name: "dfs", args: "dot=1 · length=1 · used={1}", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "keypad",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,1": "active" },
            },
            { kind: "vars", items: [{ name: "jump(1, 2)", value: "none" }, { name: "allowed", value: "yes" }] },
          ],
        },
        {
          title: "dfs(2, 2): count it too",
          body:
            "Inside the new frame, `length = 2` is still inside `[1, 2]`, so `total = 1` again. `used[2] = True` and the loop starts from the top.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "dot=2 · length=2 · used={1,2}", state: "active" },
                { name: "dfs", args: "dot=1 · length=1 · used={1}", state: "waiting" },
              ],
            },
            { kind: "matrix", label: "keypad", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "visited", "0,1": "active" } },
            { kind: "vars", items: [{ name: "total", value: "1", state: "new" }] },
          ],
        },
        {
          title: "nxt = 8: middle 5 is unvisited → skip",
          body:
            "Later in that loop `nxt = 8`: compute `jump.get((2, 8)) = 5`, then check `used[5]` - it is still False.\n\nBecause `mid` exists **and** the middle is unvisited, the branch is skipped. No call is made; nothing is undone because nothing was done.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "keypad",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,1": "active", "2,1": "compare", "1,1": "out" },
              caption: "8 would jump over 5",
            },
            {
              kind: "vars",
              items: [
                { name: "jump(2, 8)", value: "5" },
                { name: "used[5]", value: "false" },
                { name: "branch", value: "skipped" },
              ],
            },
          ],
        },
        {
          title: "nxt = 3 is adjacent → dfs(3, 3)",
          body:
            "`3` has no entry with `2`, so this move is allowed and a third frame is pushed: `dfs(3, 3)`.\n\nThe stack now shows the whole path 1 → 2 → 3.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "dot=3 · length=3 · used={1,2,3}", state: "active" },
                { name: "dfs", args: "dot=2 · length=2 · used={1,2}", state: "waiting" },
                { name: "dfs", args: "dot=1 · length=1 · used={1}", state: "waiting" },
              ],
            },
            { kind: "matrix", label: "keypad", rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], states: { "0,0": "visited", "0,1": "visited", "0,2": "active" } },
          ],
        },
        {
          title: "length 3 > n → return 0",
          body:
            "`dfs(3, 3)` immediately hits the prune: `3 > n = 2`, so it returns 0 without marking anything or looping.\n\nThat is the whole point of passing `length` along - the bound is checked in O(1) at entry.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "dot=3 · length=3", state: "active" },
                { name: "dfs", args: "dot=2 · length=2", state: "waiting" },
                { name: "dfs", args: "dot=1 · length=1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "3" },
                { name: "n", value: "2" },
                { name: "3 > 2", value: "true → return 0" },
              ],
            },
          ],
        },
        {
          title: "Unwind: dfs(2, 2) returns 1",
          body:
            "The 0 is added to the parent's total, `used[3]` is reset to False, and `dfs(3, 3)` disappears from the stack.\n\nEvery one of `dfs(2, 2)`'s children dies the same way, so it returns just `1` - the pattern `[2]` itself.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "dot=2 · length=2 → returns 1", state: "returning" },
                { name: "dfs", args: "dot=1 · length=1", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "1 + 0 + 0 + … = 1" }] },
          ],
        },
        {
          title: "dfs(1, 1) = 1 + 5 children = 6",
          body:
            "Back in the first frame: from dot 1 exactly 5 second dots are legal (2, 4, 5, 6, 8), while 3, 7 and 9 were skipped by the jump rule. Each child returns 1.\n\n`total = 1 + 5 = 6` for patterns starting at a corner.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "keypad",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "0,1": "found", "1,0": "found", "1,1": "found", "1,2": "found", "2,1": "found", "0,2": "muted", "2,0": "muted", "2,2": "muted" },
              caption: "from 1: 5 legal neighbours, 3 blocked",
            },
            { kind: "calc", left: "1", op: "+", right: "5", result: "6" },
          ],
        },
        {
          title: "Every start: 4×6 + 4×8 + 9 = 65",
          body:
            "Running the same DFS from each of the 9 starting dots gives: corners 6 each, edges 8 each, centre 9.\n\n`4×6 + 4×8 + 9 = 24 + 32 + 9 = 65`. Notice how the equal counts repeat - the next approach exploits exactly that.",
          pseudoLine: 14,
          codeLine: 23,
          visual: [
            {
              kind: "hash",
              label: "dfs(start, 1)",
              entries: [
                { key: "1, 3, 7, 9", value: "6 each" },
                { key: "2, 4, 6, 8", value: "8 each" },
                { key: "5", value: "9" },
              ],
            },
            { kind: "calc", left: "24", op: "+", right: "32", result: "56" },
            { kind: "calc", left: "56", op: "+", right: "9", result: "65", verdict: "match", verdictText: "answer" },
            { kind: "answer", label: "return", value: "65", sub: "for m = 1, n = 2" },
          ],
        },
      ],
    },
    {
      id: "symmetry",
      name: "Backtracking + symmetry",
      tagline: "A corner behaves like every corner, so run the DFS 3 times instead of 9 and multiply.",
      time: "O(9!) worst case, ~3× fewer roots",
      space: "O(9) + recursion depth",
      pseudocode: [
        "build jump: the 8 gapped pairs, both directions",
        "used = all dots free",
        "def dfs(dot, length):",
        "    if length > n: return 0",
        "    total = 1 if length >= m else 0",
        "    used[dot] = True",
        "    for nxt in 1..9:",
        "        if used[nxt]: continue",
        "        mid = jump(dot, nxt)",
        "        if mid exists and used[mid] is False: continue",
        "        total += dfs(nxt, length + 1)",
        "    used[dot] = False",
        "    return total",
        "answer = 4·dfs(1, 1) + 4·dfs(2, 1) + dfs(5, 1)",
      ],
      code: `def number_of_patterns(m, n):
    jump = {}
    for a, b, mid in [(1, 3, 2), (1, 7, 4), (1, 9, 5), (2, 8, 5),
                      (3, 7, 5), (3, 9, 6), (4, 6, 5), (7, 9, 8)]:
        jump[a, b] = jump[b, a] = mid
    used = [False] * 10

    def dfs(dot, length):
        if length > n:
            return 0
        total = 1 if length >= m else 0
        used[dot] = True
        for nxt in range(1, 10):
            if used[nxt]:
                continue
            mid = jump.get((dot, nxt))
            if mid and not used[mid]:
                continue
            total += dfs(nxt, length + 1)
        used[dot] = False
        return total

    return 4 * dfs(1, 1) + 4 * dfs(2, 1) + dfs(5, 1)`,
      steps: [
        {
          title: "Rotation keeps the jump rule",
          body:
            "Rotate the keypad 90° and 1 → 3 → 9 → 7 → 1, while 2 → 6 → 8 → 4 → 2 and 5 stays put. Every gapped pair rotates into another gapped pair with the rotated middle dot.\n\nSo the search from any corner is isomorphic, and likewise from any edge. Only three genuinely different starting dots exist: a corner, an edge, the centre.",
          pseudoLine: 14,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "keypad",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "active",
                "0,2": "active",
                "2,0": "active",
                "2,2": "active",
                "0,1": "compare",
                "1,0": "compare",
                "1,2": "compare",
                "2,1": "compare",
                "1,1": "found",
              },
              caption: "corners (4) · edges (4) · centre (1)",
            },
            {
              kind: "vars",
              items: [
                { name: "corner", value: "4 dots" },
                { name: "edge", value: "4 dots" },
                { name: "centre", value: "1 dot" },
              ],
            },
          ],
        },
        {
          title: "One corner: dfs(1, 1) = 6",
          body:
            "From a corner 5 second dots are legal and 3 are blocked, and each child contributes 1: `1 + 5 = 6`.\n\nAll four corners give this same 6, so multiply it by 4 instead of re-running the DFS.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "keypad",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active", "0,1": "found", "1,0": "found", "1,1": "found", "1,2": "found", "2,1": "found", "0,2": "muted", "2,0": "muted", "2,2": "muted" },
            },
            { kind: "calc", label: "corner", left: "1", op: "+", right: "5", result: "6" },
          ],
        },
        {
          title: "One edge: dfs(2, 1) = 8",
          body:
            "From an edge only 8 is blocked (it needs 5), so 7 second dots work: `1 + 7 = 8`.\n\nFour edges × 8.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "keypad",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,1": "active", "2,1": "muted", "0,0": "found", "0,2": "found", "1,0": "found", "1,1": "found", "1,2": "found", "2,0": "found", "2,2": "found" },
            },
            { kind: "calc", label: "edge", left: "1", op: "+", right: "7", result: "8" },
          ],
        },
        {
          title: "Centre: dfs(5, 1) = 9",
          body:
            "Nothing is ever between the centre and another dot, so all 8 neighbours are legal: `1 + 8 = 9`.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "keypad",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "1,1": "active", "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "found", "1,2": "found", "2,0": "found", "2,1": "found", "2,2": "found" },
            },
            { kind: "calc", label: "centre", left: "1", op: "+", right: "8", result: "9" },
          ],
        },
        {
          title: "Total: 24 + 32 + 9 = 65",
          body:
            "`4×6 = 24`, `4×8 = 32`, and the centre adds 9. Sum: 65 - the same answer, with 9 DFS runs replaced by 3.\n\nThe idea generalises: whenever states are equivalent under a symmetry of the board, solve one and multiply.",
          pseudoLine: 14,
          codeLine: 23,
          visual: [
            { kind: "calc", left: "24", op: "+", right: "32", result: "56" },
            { kind: "calc", left: "56", op: "+", right: "9", result: "65", verdict: "match", verdictText: "answer" },
            { kind: "answer", label: "return", value: "65", sub: "for m = 1, n = 2 · 3 DFS runs instead of 9" },
          ],
        },
      ],
    },
  ],
};
