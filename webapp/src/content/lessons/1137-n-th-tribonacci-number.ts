import type { Lesson } from "../../lib/types";

export const nThTribonacciNumber: Lesson = {
  question: 1137,
  statement:
    "The Tribonacci sequence is defined by `T0 = 0`, `T1 = 1`, `T2 = 1`, and `Tn+3 = Tn + Tn+1 + Tn+2` for `n >= 0`. Given `n`, return `Tn`.",
  example: {
    input: "n = 4",
    output: "4",
    explanation: "The sequence is 0, 1, 1, 2, 4 - the value at index 4 is 4.",
  },
  tags: ["Math", "Dynamic Programming", "Memoization", "Recursion"],
  approaches: [
    {
      id: "naive-recursion",
      name: "Naive recursion",
      tagline: "Translate the definition literally: every call asks for the previous three, recomputing shared subtrees.",
      time: "exponential (~1.84ⁿ)",
      space: "O(n) call stack",
      pseudocode: [
        "def tribonacci(n):",
        "    if n < 2: return n",
        "    if n == 2: return 1",
        "    return tribonacci(n-1) + tribonacci(n-2) + tribonacci(n-3)",
      ],
      code: `def tribonacci(n):
    if n < 2:
        return n
    if n == 2:
        return 1
    return tribonacci(n - 1) + tribonacci(n - 2) + tribonacci(n - 3)`,
      steps: [
        {
          title: "trib(4) needs the previous three",
          body:
            "The definition splits `T(n)` into `T(n-1) + T(n-2) + T(n-3)`. `4` fails both base checks (`4 < 2` and `4 == 2` are false), so line 6 runs.\n\nPython evaluates the sum left to right: `trib(3)` is called first, and the `trib(4)` frame waits in the middle of its expression.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "2",
              result: "False",
              verdictText: "not a base case → recurse",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "trib", args: "n=4", state: "active" }],
            },
          ],
        },
        {
          title: "trib(3) calls trib(2)",
          body:
            "`3` is not a base case either, so it first asks for `trib(2)`. Three frames are alive and only the top one runs - nothing has been added yet.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "2",
              result: "False",
              verdictText: "not a base case → recurse",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trib", args: "n=2", state: "active" },
                { name: "trib", args: "n=3", state: "waiting" },
                { name: "trib", args: "n=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "trib(2) hits a base case → 1",
          body:
            "`2 == 2` is true, so `return 1` answers immediately. This is the first real value in the whole recursion.\n\n`trib(3)` receives it as its first operand and moves on to `trib(1)`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "base case → return 1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trib", args: "n=2 → return 1", state: "returning" },
                { name: "trib", args: "n=3", state: "waiting" },
                { name: "trib", args: "n=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "trib(1) → 1, trib(0) → 0",
          body:
            "`trib(3)` evaluates its next two operands. `trib(1)`: `1 < 2` → return 1. `trib(0)`: `0 < 2` → return 0.\n\nAll three operands are known now - but these values live only inside this one frame. Nothing was remembered anywhere.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "returned so far (call order)",
              entries: [
                { key: "trib(2)", value: "1" },
                { key: "trib(1)", value: "1" },
                { key: "trib(0)", value: "0" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trib", args: "n=3 (adding)", state: "active" },
                { name: "trib", args: "n=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "trib(3) = 1 + 1 + 0 = 2",
          body:
            "The waiting frame adds its three results: `1 + 1 + 0 = 2`. It returns 2 to `trib(4)`, one step closer to finishing.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "trib(3) = trib(2) + trib(1) + trib(0)",
              left: "1 + 1",
              op: "+",
              right: "0",
              result: "2",
              verdict: "match",
              verdictText: "trib(3) returns 2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trib", args: "n=3 → return 2", state: "returning" },
                { name: "trib", args: "n=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "trib(4) asks trib(2) - again",
          body:
            "`trib(4)` has its first operand, 2, and now needs `trib(2)` and `trib(1)` - the exact values already computed inside `trib(3)`. Nothing remembers them, so brand-new frames start from scratch.",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "The same work, twice",
            text: "Every repeated call redoes its entire subtree. For n = 30 this recursion makes tens of millions of calls for an answer a loop finds with 30 additions.",
          },
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trib", args: "n=2 (again!)", state: "active" },
                { name: "trib", args: "n=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "trib(4) = 2 + 1 + 1 = 4",
          body:
            "The repeated calls grind out the same answers once more: `trib(2) = 1`, `trib(1) = 1`. Both operands are in, so `2 + 1 + 1 = 4`.\n\nSame input, same output - all of the work redone. Memoization is about to remove exactly that waste.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "2 + 1",
              op: "+",
              right: "1",
              result: "4",
              verdict: "match",
              verdictText: "final answer",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "trib", args: "n=4 → return 4", state: "returning" }],
            },
            { kind: "answer", label: "return", value: "4", sub: "exponential calls · O(n) stack" },
          ],
        },
      ],
    },
    {
      id: "memoization",
      name: "Memoization",
      tagline: "Same recursion, but every answer is cached the first time - repeated calls become dictionary lookups.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "def tribonacci(n):",
        "    memo = {0: 0, 1: 1, 2: 1}",
        "    def trib(k):",
        "        if k in memo:",
        "            return memo[k]",
        "        memo[k] = trib(k-1) + trib(k-2) + trib(k-3)",
        "        return memo[k]",
        "    return trib(n)",
      ],
      code: `def tribonacci(n):
    memo = {0: 0, 1: 1, 2: 1}
    def trib(k):
        if k in memo:
            return memo[k]
        memo[k] = trib(k - 1) + trib(k - 2) + trib(k - 3)
        return memo[k]
    return trib(n)`,
      steps: [
        {
          title: "trib(4): 4 not in memo → recurse",
          body:
            "`memo` starts with the three base values. The lookup `4 in memo` misses, so the slow path begins with `trib(3)`.\n\nA lookup is one dictionary probe - that is the entire savings mechanism.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "memo (k → T(k))",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "trib", args: "k=4", state: "active" }],
            },
            { kind: "vars", items: [{ name: "lookup 4", value: "miss", state: "muted" }] },
          ],
        },
        {
          title: "trib(3): also a miss",
          body:
            "3 is not cached yet either - nothing has returned so far, so nothing could be stored. The stack still looks exactly like the naive version.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trib", args: "k=3", state: "active" },
                { name: "trib", args: "k=4", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo (k → T(k))",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
              ],
            },
          ],
        },
        {
          title: "trib(2) is cached → 1",
          body:
            "The first operand of `trib(3)` is `trib(2)` - and 2 is already in the memo. It returns 1 without opening a new computation frame.\n\nThe matching row is highlighted.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "memo (k → T(k))",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "1", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trib", args: "k=2 → cached 1", state: "returning" },
                { name: "trib", args: "k=3", state: "waiting" },
                { name: "trib", args: "k=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "trib(1) and trib(0) are cached too",
          body:
            "1 and 0 return from the memo the same way. `trib(3)` now holds all three operands: 1, 1 and 0.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "memo (k → T(k))",
              entries: [
                { key: "0", value: "0", state: "found" },
                { key: "1", value: "1", state: "found" },
                { key: "2", value: "1" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trib", args: "k=3 (adding)", state: "active" },
                { name: "trib", args: "k=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "memo[3] = 1 + 1 + 0 = 2",
          body:
            "Add the three cached values and store the result **before** returning: `memo[3] = 2`. Any later request for T3 is now a single lookup.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1 + 1", op: "+", right: "0", result: "2" },
            {
              kind: "hash",
              label: "memo (k → T(k))",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "2", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trib", args: "k=3 → return 2", state: "returning" },
                { name: "trib", args: "k=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "trib(4) asks trib(2): HIT → 1",
          body:
            "This is the call the naive version recomputed. 2 is in the memo, so it answers instantly - no base-case walk, no children, no new frame.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "memo (k → T(k))",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "1", state: "found" },
                { key: "3", value: "2" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trib", args: "k=2 → cached 1", state: "returning" },
                { name: "trib", args: "k=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "trib(1): HIT → 1",
          body:
            "Same for the last operand: `memo[1] = 1` is returned directly. Every value from 0 to n is computed at most once.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "memo (k → T(k))",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1", state: "found" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trib", args: "k=1 → cached 1", state: "returning" },
                { name: "trib", args: "k=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "memo[4] = 2 + 1 + 1 = 4 → return",
          body:
            "The last sum is stored as well: `memo[4] = 4`, then returned. Each k from 3 to n was computed exactly once - the recursion tree collapsed into a chain.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "2 + 1",
              op: "+",
              right: "1",
              result: "4",
              verdict: "match",
              verdictText: "final answer",
            },
            {
              kind: "hash",
              label: "memo (k → T(k))",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
                { key: "4", value: "4", state: "new" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(n) cache" },
          ],
        },
      ],
    },
    {
      id: "rolling-three",
      name: "Rolling three variables",
      tagline: "Keep only the last three numbers and shift them forward - no recursion, no table.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "def tribonacci(n):",
        "    a, b, c = 0, 1, 1      # T0, T1, T2",
        "    for _ in range(n):",
        "        a, b, c = b, c, a + b + c",
        "    return a",
      ],
      code: `def tribonacci(n):
    a, b, c = 0, 1, 1          # T0, T1, T2
    for _ in range(n):
        a, b, c = b, c, a + b + c
    return a`,
      steps: [
        {
          title: "Seed with T0, T1, T2",
          body:
            "No recursion needed. Three variables hold the last three Tribonacci numbers: `a = T0 = 0`, `b = T1 = 1`, `c = T2 = 1`.\n\nThe loop runs exactly `n` times, and `a` is read at the end - so after n shifts it must hold `Tn`.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "T values",
              values: [0, 1, 1, "?", "?"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "T(i) = T(i-1) + T(i-2) + T(i-3)",
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "0 (T0)" },
                { name: "b", value: "1 (T1)" },
                { name: "c", value: "1 (T2)" },
              ],
            },
          ],
        },
        {
          title: "Iteration 1: 0 + 1 + 1 = 2",
          body:
            "Compute the next value first: `a + b + c = 0 + 1 + 1 = 2`. Only then the triple shifts: `a, b, c = b, c, 2` → `1, 1, 2` = T1, T2, T3.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "T values",
              values: [0, 1, 1, 2, "?"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
            { kind: "calc", left: "0 + 1", op: "+", right: "1", result: "2", verdictText: "T3" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1 (T1)" },
                { name: "b", value: "1 (T2)" },
                { name: "c", value: "2 (T3)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Iteration 2: 1 + 1 + 2 = 4",
          body:
            "`1 + 1 + 2 = 4`, then shift: `a, b, c = 1, 2, 4` = T2, T3, T4. The window of three numbers slid one position right.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "T values",
              values: [0, 1, 1, 2, 4],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
            },
            { kind: "calc", left: "1 + 1", op: "+", right: "2", result: "4", verdictText: "T4" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1 (T2)" },
                { name: "b", value: "2 (T3)" },
                { name: "c", value: "4 (T4)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Iteration 3: 1 + 2 + 4 = 7",
          body:
            "`1 + 2 + 4 = 7` → `a, b, c = 2, 4, 7` = T3, T4, T5. Two more shifts and the answer is in `a`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "T values",
              values: [0, 1, 1, 2, 4, 7, "?"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
            },
            { kind: "calc", left: "1 + 2", op: "+", right: "4", result: "7", verdictText: "T5" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "2 (T3)" },
                { name: "b", value: "4 (T4)" },
                { name: "c", value: "7 (T5)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Iteration 4: 2 + 4 + 7 = 13",
          body:
            "The last iteration: `2 + 4 + 7 = 13` → `a, b, c = 4, 7, 13`. `a` is now T4 - the value we want. The extra numbers 7 and 13 are simply thrown away.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "T values",
              values: [0, 1, 1, 2, 4, 7, 13],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found", 5: "visited", 6: "visited" },
            },
            { kind: "calc", left: "2 + 4", op: "+", right: "7", result: "13", verdictText: "T6" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "4 (T4)", state: "found" },
                { name: "b", value: "7 (T5)" },
                { name: "c", value: "13 (T6)" },
              ],
            },
          ],
        },
        {
          title: "Return a = 4",
          body:
            "The loop ran n = 4 times, so `a` holds T4 = 4. Only three numbers are ever stored - O(n) time, O(1) space.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "T values",
              values: [0, 1, 1, 2, 4, 7, 13],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 4: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
