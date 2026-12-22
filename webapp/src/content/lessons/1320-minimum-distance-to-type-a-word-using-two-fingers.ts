import type { Lesson } from "../../lib/types";

const KEYBOARD = [
  ["A", "B", "C", "D", "E", "F"],
  ["G", "H", "I", "J", "K", "L"],
  ["M", "N", "O", "P", "Q", "R"],
  ["S", "T", "U", "V", "W", "X"],
  ["Y", "Z", "·", "·", "·", "·"],
];

const WORD = ["C", "A", "K", "E"];

export const minDistanceTwoFingers: Lesson = {
  question: 1320,
  statement:
    "A keyboard is laid out in five rows: `ABCDEF`, `GHIJKL`, `MNOPQR`, `STUVWX`, `YZ`. You type `word` with two fingers that start off the keyboard, moving one finger per letter; a move costs the Manhattan distance between keys, and the first press is free. Return the minimum total distance needed to type the whole word.",
  example: {
    input: 'word = "CAKE"',
    output: "3",
    explanation:
      "Type C and A with one finger (0 + 2), then K with the other finger while it is still free (0), then E from K (1). Total 3.",
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute-force recursion",
      tagline: "Try both fingers for every letter and keep the cheapest complete assignment.",
      time: "O(2^n)",
      space: "O(n)",
      pseudocode: [
        "def cost(a, b):",
        "    if a or b is free: return 0",
        "    return |row(a)-row(b)| + |col(a)-col(b)|",
        "def go(i, f1, f2):",
        "    if i == len(word): return 0",
        "    c = word[i]",
        "    take_f1 = cost(f1, c) + go(i+1, c, f2)",
        "    take_f2 = cost(f2, c) + go(i+1, f1, c)",
        "    return min(take_f1, take_f2)",
        "return go(0, free, free)",
      ],
      code: `def minimum_distance(word):
    def cost(a, b):
        if a is None or b is None:
            return 0
        pa, pb = ord(a) - 65, ord(b) - 65
        return abs(pa // 6 - pb // 6) + abs(pa % 6 - pb % 6)

    def go(i, f1, f2):
        if i == len(word):
            return 0
        c = word[i]
        return min(cost(f1, c) + go(i + 1, c, f2),
                   cost(f2, c) + go(i + 1, f1, c))

    return go(0, None, None)`,
      steps: [
        {
          title: "A keyboard is a grid",
          body:
            "Every key has a coordinate: `A` is `(0, 0)`, `B` is `(0, 1)`, ... and `Z` is `(4, 1)`. Moving a finger from key `a` to key `b` costs `|row(a) - row(b)| + |col(a) - col(b)|`.\n\nWe must type `CAKE`, and both fingers start **free** - not on any key.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "keyboard",
              rows: KEYBOARD,
              states: { "0,0": "active", "0,2": "active", "0,4": "active", "1,4": "active" },
              caption: "row, column = coordinates · C A K E highlighted",
            },
            {
              kind: "array",
              label: "word",
              values: WORD,
              chars: true,
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Press C - the first press is free",
          body:
            "A free finger is not anywhere yet, so `cost(free, C) = 0`. Both fingers are free, so the first letter costs nothing and one finger lands on C.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "cost(free, C)", value: "0", state: "found" },
                { name: "finger 1", value: "C" },
                { name: "finger 2", value: "free" },
              ],
            },
          ],
        },
        {
          title: "Press A: two options",
          body:
            "The fingers hold C and free, and the next key is A. Moving the C finger costs `|0 - 0| + |2 - 0| = 2`; moving the free finger costs 0.\n\nThe recursion does not pick yet - it evaluates both.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "C → A",
              left: "|0 − 0|",
              op: "+",
              right: "|2 − 0|",
              result: "2",
            },
            { kind: "vars", items: [{ name: "free → A", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Explore: A with the free finger",
          body:
            "Follow the 0-cost choice first: fingers are C and A. Pressing K costs `|0 - 1| + |2 - 4| = 3` from C, or `|0 - 1| + |0 - 4| = 5` from A.\n\nThis branch takes K with the C finger (3).",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "C → K",
              left: "|0 − 1|",
              op: "+",
              right: "|2 − 4|",
              result: "3",
            },
            { kind: "vars", items: [{ name: "A → K", value: "5" }] },
          ],
        },
        {
          title: "Finish the branch: E",
          body:
            "Fingers are K and A. E costs `|1 - 0| + |4 - 4| = 1` from K and 4 from A, so the branch pays 1 more.\n\nBranch total: `0 + 3 + 1 = 4`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "this branch",
              left: "0 + 3",
              op: "+",
              right: "1",
              result: "4",
            },
            {
              kind: "vars",
              items: [
                { name: "K → E", value: "1" },
                { name: "A → E", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Backtrack: A with the C finger",
          body:
            "Now the other choice at A: it costs 2, but it leaves a finger free for K (`0`), and E is then typed from K (`1`). Total: `2 + 0 + 1 = 3`.\n\nChoosing the locally cheaper 0 would have been worse - that is exactly why every branch is explored.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "other branch",
              left: "2 + 0",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "better than 4",
            },
          ],
        },
        {
          title: "Keep the smallest branch",
          body:
            "`min(take_f1, take_f2)` at every level returns 3 for `CAKE`, and the top-level call hands it back.\n\nTwo choices per letter means about `2^n` leaves - fine for 4 letters, hopeless for the 300 allowed.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "word",
              values: WORD,
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "C, then A with the same finger; K and E with the other",
            },
          ],
        },
      ],
    },
    {
      id: "memoized",
      name: "Recursion + memo",
      tagline: "The same search, but each (index, finger, finger) state is solved once and cached.",
      time: "O(n · 26²)",
      space: "O(n · 26²)",
      pseudocode: [
        "def cost(a, b):",
        "    if a or b is free: return 0",
        "    return |a//6 - b//6| + |a%6 - b%6|",
        "def pair(x, y): return (min(x, y), max(x, y))",
        "@lru_cache",
        "def go(i, f1, f2):",
        "    if i == len(word): return 0",
        "    c = word[i]",
        "    use_f1 = cost(f1, c) + go(i+1, pair(c, f2))",
        "    use_f2 = cost(f2, c) + go(i+1, pair(f1, c))",
        "    return min(use_f1, use_f2)",
        "return go(0, free, free)",
      ],
      code: `from functools import lru_cache

def minimum_distance(word):
    def cost(a, b):
        if a == -1 or b == -1:
            return 0
        return abs(a // 6 - b // 6) + abs(a % 6 - b % 6)

    def pair(x, y):
        return (min(x, y), max(x, y))

    @lru_cache(None)
    def go(i, f1, f2):
        if i == len(word):
            return 0
        c = ord(word[i]) - 65
        return min(cost(f1, c) + go(i + 1, *pair(c, f2)),
                   cost(f2, c) + go(i + 1, *pair(f1, c)))

    return go(0, -1, -1)`,
      steps: [
        {
          title: "Cache every subproblem",
          body:
            "`go(i, f1, f2)` is the cheapest cost to type `word[i:]` with the fingers on `f1` and `f2` (`-1` = free). `@lru_cache` stores each result the first time it is computed.\n\n`pair` sorts the fingers, so `(A, K)` and `(K, A)` count as the same physical state.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "word",
              values: WORD,
              chars: true,
              states: { 0: "active" },
            },
            { kind: "hash", label: "cache", entries: [], emptyHint: "(i, finger, finger) → cost" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "go", args: "i=0 · f1=free · f2=free", state: "active" }],
            },
          ],
        },
        {
          title: "Press C: one shared state",
          body:
            "For the first press both branches ask the same question: `pair(C, free)` and `pair(free, C)` are both `(free, C)`, and `cost(free, C) = 0`. One cache entry `(1, free, C) = 0` serves both.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              label: "same state?",
              left: "pair(C, free)",
              op: "=",
              right: "pair(free, C)",
              result: "(free, C)",
            },
            { kind: "hash", label: "cache", entries: [{ key: "(1, free, C)", value: "0", state: "new" }] },
          ],
        },
        {
          title: "Press A from (free, C)",
          body:
            "Now `c = A`. Moving the finger on C costs 2 and leads to `(2, A, C)`; moving the free finger costs 0 and leads to `(2, free, A)`. Both states are new, so both are computed.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "hash", label: "cache", entries: [{ key: "(1, free, C)", value: "0" }] },
            {
              kind: "vars",
              items: [
                { name: "via C", value: "(2, A, C) + 2" },
                { name: "via free", value: "(2, free, A) + 0" },
              ],
            },
          ],
        },
        {
          title: "From (A, C): press K",
          body:
            "Fingers A and C, key K: via A costs `|0 - 1| + |0 - 4| = 5` and leads to `(3, C, K)`; via C costs `|0 - 1| + |2 - 4| = 3` and leads to `(3, A, K)`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              label: "C → K",
              left: "|0 − 1|",
              op: "+",
              right: "|2 − 4|",
              result: "3",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "go", args: "i=2 · f1=A · f2=C", state: "active" }],
            },
            { kind: "vars", items: [{ name: "A → K", value: "5" }] },
          ],
        },
        {
          title: "(3, C, K): press E",
          body:
            "From C and K, E costs 2 via C and 1 via K, so `(3, C, K) = 1`. The entry is cached.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              label: "(3, C, K) at E",
              left: "2",
              op: "min",
              right: "1",
              result: "1",
            },
            { kind: "hash", label: "cache", entries: [{ key: "(3, C, K)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "(3, A, K): press E",
          body:
            "Same for `(A, K)`: E costs 4 via A and 1 via K → 1, cached. Then `(2, A, C) = min(5 + 1, 3 + 1) = 4`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              label: "(2, A, C)",
              left: "3 + 1",
              op: "min",
              right: "5 + 1",
              result: "4",
            },
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "(3, C, K)", value: "1" },
                { key: "(3, A, K)", value: "1", state: "new" },
                { key: "(2, A, C)", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Reuse: (A, K) is cached",
          body:
            "Back at `(2, free, A)`: K with the free finger costs 0 and asks for `(3, A, K)` - already computed as 1, so the lookup returns instantly.\n\nThe other branch, K via A, costs 5 and creates `(3, free, K)`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "(3, A, K)", value: "1", state: "found" },
                { key: "(3, C, K)", value: "1" },
                { key: "(2, A, C)", value: "4" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "cache hit", value: "(3, A, K) = 1", state: "found" },
                { name: "cost", value: "0 + 1 = 1" },
              ],
            },
          ],
        },
        {
          title: "Unwind to the answer",
          body:
            "`(3, free, K)` at E: the free finger types E for 0, so it returns 0. Unwinding: `(2, free, A) = min(0 + 1, 5 + 0) = 1`, `(1, free, C) = min(0 + 4, 2 + 1) = 3`, and the top call also returns 3.\n\nThe cache holds at most `n · 27 · 27` states - but only the *other* finger really varies. The next approach keeps just that.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              label: "(2, free, A)",
              left: "0 + 1",
              op: "min",
              right: "5 + 0",
              result: "1",
            },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "go(0, free, free)",
            },
          ],
        },
      ],
    },
    {
      id: "rolling-dp",
      name: "DP over (char, finger)",
      tagline: "One finger just typed the last key; the table only needs the other finger's position.",
      time: "O(26 · n)",
      space: "O(26)",
      pseudocode: [
        "dp = {free: 0}                  # other finger → min cost",
        "prev = word[0]",
        "for c in word[1:]:",
        "    new_dp = {}",
        "    for p, base in dp.items():",
        "        move_prev = base + cost(prev, c)",
        "        new_dp[p] = min(new_dp[p], move_prev)",
        "        move_other = base + cost(p, c)",
        "        new_dp[prev] = min(new_dp[prev], move_other)",
        "    dp = new_dp",
        "    prev = c",
        "return min(dp.values())",
      ],
      code: `def minimum_distance(word):
    def cost(a, b):
        if a == -1 or b == -1:
            return 0
        return abs(a // 6 - b // 6) + abs(a % 6 - b % 6)

    dp = {-1: 0}
    prev = ord(word[0]) - 65
    for ch in word[1:]:
        c = ord(ch) - 65
        new_dp = {}
        for p, base in dp.items():
            move_prev = base + cost(prev, c)
            new_dp[p] = min(new_dp.get(p, float("inf")), move_prev)
            move_other = base + cost(p, c)
            new_dp[prev] = min(new_dp.get(prev, float("inf")), move_other)
        dp = new_dp
        prev = c
    return min(dp.values())`,
      steps: [
        {
          title: "dp keeps the idle finger",
          body:
            "After typing a prefix, the finger that typed the last key is the active one - only the **other** finger's position matters. `dp[p]` is the cheapest total cost with the idle finger on `p` (`-1` = free).\n\nBefore any key: `dp = {-1: 0}`, and `prev` is the first letter, C.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word",
              values: WORD,
              chars: true,
              states: { 0: "active" },
            },
            { kind: "hash", label: "dp", entries: [{ key: "free", value: "0", state: "new" }] },
            { kind: "vars", items: [{ name: "prev", value: "C" }] },
          ],
        },
        {
          title: "Press A: expand p = free",
          body:
            "Each state offers two moves. Move the active finger C→A: `|0 - 0| + |2 - 0| = 2` → `new_dp[free] = 2`. Move the idle finger free→A: 0 → `new_dp[C] = 0`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "C → A",
              left: "|0 − 0|",
              op: "+",
              right: "|2 − 0|",
              result: "2",
            },
            {
              kind: "calc",
              label: "free → A",
              left: "free",
              op: "→",
              right: "A",
              result: "0",
            },
          ],
        },
        {
          title: "dp after A",
          body:
            "The only old state was `free`, so the table becomes `{-1: 2, C: 0}`. The active finger is on A now: `prev = A`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "free", value: "2" },
                { key: "C", value: "0", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "prev", value: "A" }] },
          ],
        },
        {
          title: "Press K: expand p = free (base 2)",
          body:
            "From `dp[free] = 2`: active A→K costs 5 → `new_dp[free] = 2 + 5 = 7`; idle free→K costs 0 → `new_dp[A] = 2 + 0 = 2`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "A → K",
              left: "|0 − 1|",
              op: "+",
              right: "|0 − 4|",
              result: "5",
            },
            {
              kind: "vars",
              items: [
                { name: "new_dp[free]", value: "2 + 5 = 7" },
                { name: "new_dp[A]", value: "2 + 0 = 2" },
              ],
            },
          ],
        },
        {
          title: "Press K: expand p = C (base 0)",
          body:
            "From `dp[C] = 0`: active A→K costs 5 → candidate `new_dp[C] = 5`; idle C→K costs 3 → candidate `new_dp[A] = 3`. But A already holds 2, and `min` keeps 2.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "C → K",
              left: "|0 − 1|",
              op: "+",
              right: "|2 − 4|",
              result: "3",
            },
            {
              kind: "vars",
              items: [
                { name: "new_dp[C]", value: "5" },
                { name: "new_dp[A]", value: "min(2, 3) = 2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "dp after K",
          body:
            "`{-1: 7, A: 2, C: 5}` with `prev = K`. Each entry is one possible place for the idle finger.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "free", value: "7" },
                { key: "A", value: "2", state: "new" },
                { key: "C", value: "5", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "prev", value: "K" }] },
          ],
        },
        {
          title: "Press E: expand p = free (base 7)",
          body:
            "Active K→E costs 1 → `new_dp[free] = 8`; idle free→E costs 0 → `new_dp[K] = 7`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "K → E",
              left: "|1 − 0|",
              op: "+",
              right: "|4 − 4|",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "new_dp[free]", value: "7 + 1 = 8" },
                { name: "new_dp[K]", value: "7 + 0 = 7" },
              ],
            },
          ],
        },
        {
          title: "Press E: expand p = A (base 2)",
          body:
            "Active K→E: 1 → `new_dp[A] = 3`. Idle A→E costs 4 → candidate for K is `2 + 4 = 6`, smaller than 7 → `new_dp[K] = 6`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "A → E",
              left: "|0 − 0|",
              op: "+",
              right: "|0 − 4|",
              result: "4",
            },
            {
              kind: "vars",
              items: [
                { name: "new_dp[A]", value: "2 + 1 = 3" },
                { name: "new_dp[K]", value: "min(7, 6) = 6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Press E: expand p = C (base 5)",
          body:
            "Active K→E: 1 → `new_dp[C] = 6`. Idle C→E costs 2 → candidate `5 + 2 = 7` for K, but 6 is smaller, so K stays 6.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "C → E",
              left: "|0 − 0|",
              op: "+",
              right: "|2 − 4|",
              result: "2",
            },
            {
              kind: "vars",
              items: [
                { name: "new_dp[C]", value: "5 + 1 = 6" },
                { name: "new_dp[K]", value: "min(6, 7) = 6" },
              ],
            },
          ],
        },
        {
          title: "Return the smallest entry",
          body:
            "Final table `{free: 8, A: 3, K: 6, C: 6}`: the cheapest way to have typed all of `CAKE` is 3.\n\nThe table has at most 27 entries and each letter scans them once: O(26 · n) time, O(26) space.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "free", value: "8" },
                { key: "A", value: "3", state: "found" },
                { key: "K", value: "6" },
                { key: "C", value: "6" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "min over the idle finger's position",
            },
          ],
        },
      ],
    },
  ],
};
