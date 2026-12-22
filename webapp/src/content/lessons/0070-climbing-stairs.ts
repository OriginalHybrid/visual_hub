import type { Lesson } from "../../lib/types";

export const climbingStairs: Lesson = {
  question: 70,
  statement:
    "You are climbing a staircase with `n` steps. Each move you climb either 1 or 2 steps. Return the number of distinct ways to reach the top.",
  example: {
    input: "n = 3",
    output: "3",
    explanation: "The three ways are 1+1+1, 1+2 and 2+1.",
  },
  tags: ["Math", "Dynamic Programming", "Memoization"],
  approaches: [
    {
      id: "naive-recursion",
      name: "Naive recursion",
      tagline: "Try both possible last moves and add the results - recomputing the same calls over and over.",
      time: "O(2ⁿ)",
      space: "O(n) call stack",
      pseudocode: [
        "climb(n):",
        "    if n <= 1: return 1",
        "    return climb(n-1) + climb(n-2)",
      ],
      code: `def climb(n):
    if n <= 1:
        return 1
    return climb(n - 1) + climb(n - 2)`,
      steps: [
        {
          title: "climb(5) calls climb(4)",
          body:
            "To land on step 5, the last move was either 1 step or 2 steps: `ways(5) = ways(4) + ways(3)`. The function turns that into two smaller copies of itself.\n\nPython evaluates `climb(n - 1)` first, so climb(4) goes on top of the stack and climb(5) waits for its result.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "notice",
            title: "Why trace n = 5",
            text: "The example n = 3 works the same way - it is just too small to see a repeated call. n = 5 shows the repetition clearly.",
          },
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "climb", args: "n=4", state: "active" },
                { name: "climb", args: "n=5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "climb(4) calls climb(3)",
          body:
            "One level down it happens again: `ways(4) = ways(3) + ways(2)`. Nothing is added yet - each frame is frozen in the middle of its expression, waiting for the call above it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "climb", args: "n=3", state: "active" },
                { name: "climb", args: "n=4", state: "waiting" },
                { name: "climb", args: "n=5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "climb(3) calls climb(2)",
          body:
            "`ways(3) = ways(2) + ways(1)`. The stack is four frames deep and still no arithmetic has happened - recursion only computes at the bottom, when a base case returns.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "climb", args: "n=2", state: "active" },
                { name: "climb", args: "n=3", state: "waiting" },
                { name: "climb", args: "n=4", state: "waiting" },
                { name: "climb", args: "n=5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "climb(2) calls climb(1)",
          body:
            "`climb(1)` finally hits the base case `n <= 1` and returns 1 immediately: with one step left there is exactly one way to finish.\n\nThe returning frame is highlighted - it is about to hand 1 back to climb(2).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "climb", args: "n=1 → return 1", state: "returning" },
                { name: "climb", args: "n=2", state: "waiting" },
                { name: "climb", args: "n=3", state: "waiting" },
                { name: "climb", args: "n=4", state: "waiting" },
                { name: "climb", args: "n=5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "climb(2) = 1 + 1 = 2",
          body:
            "climb(2)'s second operand is climb(0) - another base case, so it also returns 1. Now climb(2) can add: `1 + 1 = 2`.\n\nThis is the first real result: `ways(2) = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "climb", args: "n=2 → returns 2", state: "returning" },
                { name: "climb", args: "n=3", state: "waiting" },
                { name: "climb", args: "n=4", state: "waiting" },
                { name: "climb", args: "n=5", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "climb(3) = 2 + 1 = 3",
          body:
            "climb(3) receives 2 from its left call, then its right call climb(1) is a base case → 1. Add: `2 + 1 = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "climb", args: "n=3 → returns 3", state: "returning" },
                { name: "climb", args: "n=4", state: "waiting" },
                { name: "climb", args: "n=5", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "climb(4) asks climb(2) again",
          body:
            "climb(4) already knows `ways(3) = 3` and now needs `ways(2)` - the exact call that was solved two steps ago.\n\nNothing remembers it: a fresh frame with the same argument starts from scratch.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "The same work, twice",
            text: "Every repeated call redoes its whole subtree. For n = 30 this recursion makes about 2.7 million calls for an answer a loop computes with 29 additions.",
          },
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "climb", args: "n=2 (again!)", state: "active" },
                { name: "climb", args: "n=4", state: "waiting" },
                { name: "climb", args: "n=5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "climb(4) = 3 + 2 = 5",
          body:
            "The duplicate climb(2) grinds out 2 a second time. climb(4) adds its two results: `3 + 2 = 5`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "climb", args: "n=4 → returns 5", state: "returning" },
                { name: "climb", args: "n=5", state: "waiting" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "2", result: "5" },
          ],
        },
        {
          title: "climb(5) asks climb(3) - again",
          body:
            "climb(5) has `ways(4) = 5` and needs `ways(3)` - but climb(3) was already fully solved. This single call will redo the entire subtree below it: climb(2), both base cases, climb(1)...",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "climb", args: "n=3 (again!)", state: "active" },
                { name: "climb", args: "n=5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "climb(5) = 5 + 3 = 8",
          body:
            "The repeated climb(3) returns 3 once more, and the outermost frame finishes: `5 + 3 = 8`.\n\n15 calls for only 6 distinct subproblems (n = 0..5). The calls multiply because the same subtrees are recomputed - memoization fixes exactly this.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "climb", args: "n=5 → returns 8", state: "returning" }],
            },
            {
              kind: "calc",
              left: "5",
              op: "+",
              right: "3",
              result: "8",
              verdict: "match",
              verdictText: "final result",
            },
            { kind: "answer", label: "return", value: "8", sub: "8 ways to climb 5 steps" },
          ],
        },
      ],
    },
    {
      id: "memoization",
      name: "Memoization (top-down DP)",
      tagline: "Same recursion, but every answer is cached the first time - repeated calls become lookups.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "memo = {}",
        "climb(k):",
        "    if k <= 1: return 1",
        "    if k in memo: return memo[k]",
        "    memo[k] = climb(k-1) + climb(k-2)",
        "    return memo[k]",
      ],
      code: `def climb_stairs(n):
    memo = {}
    def climb(k):
        if k <= 1:
            return 1
        if k in memo:
            return memo[k]
        memo[k] = climb(k - 1) + climb(k - 2)
        return memo[k]
    return climb(n)`,
      steps: [
        {
          title: "climb(5): check the cache → miss",
          body:
            "Same recursion plus a dictionary: the first time a value is computed it is stored in `memo`, keyed by `k`.\n\nFor k = 5 the cache is empty, so the check fails and we recurse into climb(4).",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "climb", args: "k=5", state: "active" }],
            },
            {
              kind: "bars",
              label: "memo (k → ways)",
              values: [0, 0, 0, 0, 0, 0],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              caption: "k = 0..5 · nothing cached yet",
            },
          ],
        },
        {
          title: "climb(3): still nothing cached",
          body:
            "climb(4) and climb(3) each check `k in memo` and miss - nothing has returned yet, so nothing has been stored. The stack looks exactly like the naive version so far.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "climb", args: "k=3", state: "active" },
                { name: "climb", args: "k=4", state: "waiting" },
                { name: "climb", args: "k=5", state: "waiting" },
              ],
            },
            {
              kind: "bars",
              label: "memo (k → ways)",
              values: [0, 0, 0, 0, 0, 0],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              caption: "k = 0..5 · still empty",
            },
          ],
        },
        {
          title: "climb(2) = 1 + 1 = 2 → memo[2] = 2",
          body:
            "climb(2) calls climb(1) and climb(0); both are base cases and return 1. Before returning, line 8 stores the answer: `memo[2] = 2`.\n\nThis one entry is what the naive version kept recomputing.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "climb", args: "k=2 → returns 2", state: "returning" },
                { name: "climb", args: "k=3", state: "waiting" },
                { name: "climb", args: "k=4", state: "waiting" },
                { name: "climb", args: "k=5", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "bars",
              label: "memo (k → ways)",
              values: [0, 0, 2, 0, 0, 0],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "muted", 4: "muted", 5: "muted" },
              caption: "memo[2] = 2 · empty bars are not cached",
            },
          ],
        },
        {
          title: "climb(3) = 2 + 1 = 3 → memo[3] = 3",
          body:
            "climb(3) gets 2 from its left call and 1 from its base-case right call, then stores `memo[3] = 3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "climb", args: "k=3 → returns 3", state: "returning" },
                { name: "climb", args: "k=4", state: "waiting" },
                { name: "climb", args: "k=5", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "bars",
              label: "memo (k → ways)",
              values: [0, 0, 2, 3, 0, 0],
              states: { 0: "muted", 1: "muted", 3: "active", 4: "muted", 5: "muted" },
              caption: "memo[2] = 2, memo[3] = 3",
            },
          ],
        },
        {
          title: "climb(2): cache HIT → return 2",
          body:
            "climb(4) now asks for climb(2) - and `2` is already in `memo`. Line 7 returns it immediately: no new frames, no base cases, no work.\n\nThe highlighted bar is the answer being reused.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "climb", args: "k=2 → cached 2", state: "returning" },
                { name: "climb", args: "k=4", state: "waiting" },
                { name: "climb", args: "k=5", state: "waiting" },
              ],
            },
            {
              kind: "bars",
              label: "memo (k → ways)",
              values: [0, 0, 2, 3, 0, 0],
              states: { 0: "muted", 1: "muted", 2: "found", 4: "muted", 5: "muted" },
              caption: "memo[2] hit · reused instead of recomputed",
            },
            { kind: "vars", items: [{ name: "hit", value: "2", state: "found" }] },
          ],
        },
        {
          title: "memo[4] = 3 + 2 = 5",
          body:
            "With both operands known - 3 from climb(3), 2 from the hit - climb(4) stores its result.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "climb", args: "k=4 → returns 5", state: "returning" },
                { name: "climb", args: "k=5", state: "waiting" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "2", result: "5" },
            {
              kind: "bars",
              label: "memo (k → ways)",
              values: [0, 0, 2, 3, 5, 0],
              states: { 0: "muted", 1: "muted", 4: "active", 5: "muted" },
              caption: "memo[4] = 5",
            },
          ],
        },
        {
          title: "climb(3): cache HIT again",
          body:
            "The outermost frame asks for climb(3): another hit, returning 3 without touching the stack below.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "climb", args: "k=3 → cached 3", state: "returning" },
                { name: "climb", args: "k=5", state: "waiting" },
              ],
            },
            {
              kind: "bars",
              label: "memo (k → ways)",
              values: [0, 0, 2, 3, 5, 0],
              states: { 0: "muted", 1: "muted", 3: "found", 5: "muted" },
              caption: "memo[3] hit · no new frames needed",
            },
            { kind: "vars", items: [{ name: "hit", value: "3", state: "found" }] },
          ],
        },
        {
          title: "memo[5] = 5 + 3 = 8",
          body:
            "climb(5) adds `5 + 3` and stores the final entry.\n\nEvery k from 2 to n was computed exactly once: the recursion tree collapsed into a chain of n subproblems.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "climb", args: "k=5 → returns 8", state: "returning" }],
            },
            {
              kind: "calc",
              left: "5",
              op: "+",
              right: "3",
              result: "8",
              verdict: "match",
              verdictText: "final result",
            },
            { kind: "answer", label: "return", value: "8", sub: "O(n) time · O(n) cache" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP (two variables)",
      tagline: "Fill the table from the base cases upward, keeping only the last two entries.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "prev, curr = 1, 1              # ways(0), ways(1)",
        "for i in 2..n:",
        "    prev, curr = curr, prev + curr",
        "return curr",
      ],
      code: `def climb_stairs(n):
    prev, curr = 1, 1
    for i in range(2, n + 1):
        prev, curr = curr, prev + curr
    return curr`,
      steps: [
        {
          title: "Base cases: ways(0) = ways(1) = 1",
          body:
            "Instead of recursing down, build the answers up. `ways(0) = 1` - one way to stand still (the empty climb) - and `ways(1) = 1`.\n\nThe bars are the table we fill; `prev` and `curr` hold only the last two entries, because each new value needs exactly those.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bars",
              label: "ways[step]",
              values: [1, 1],
              states: { 0: "found", 1: "found" },
              caption: "computed so far · ways(i) = ways(i-1) + ways(i-2)",
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "1" },
                { name: "curr", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 1 + 1 = 2",
          body:
            "A step i is reached from i-1 by a 1-step move or from i-2 by a 2-step move, so `ways(i) = ways(i-1) + ways(i-2)`. Compute it first: `1 + 1 = 2`.\n\nThen slide the window: `prev, curr = 1, 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "ways[step]",
              values: [1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "1" },
                { name: "curr", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 1 + 2 = 3",
          body:
            "Now `ways(3) = ways(2) + ways(1)`, which is `prev + curr = 1 + 2 = 3`. Slide again: `prev, curr = 2, 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "ways[step]",
              values: [1, 1, 2, 3],
              states: { 1: "visited", 2: "visited", 3: "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "2" },
                { name: "curr", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 4: 2 + 3 = 5",
          body:
            "`2 + 3 = 5`, then `prev, curr = 3, 5`. Notice that entry 0 is no longer needed - the window keeps moving right.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "ways[step]",
              values: [1, 1, 2, 3, 5],
              states: { 0: "out", 1: "out", 2: "visited", 3: "visited", 4: "active" },
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "3" },
                { name: "curr", value: "5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 5: 3 + 5 = 8",
          body:
            "The last iteration: `3 + 5 = 8`. The loop ends because i has reached n.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "ways[step]",
              values: [1, 1, 2, 3, 5, 8],
              states: { 2: "out", 3: "visited", 4: "visited", 5: "active" },
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "5",
              result: "8",
              verdict: "match",
              verdictText: "loop ends",
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "5" },
                { name: "curr", value: "8", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return curr = 8",
          body:
            "After the loop, `curr` holds `ways(n)`. Every entry was computed once with a single addition - O(n) time - and only two numbers were ever kept - O(1) space.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why O(1) space",
            text: "Each entry depends only on the previous two, so older entries can be forgotten the moment they are used.",
          },
          visual: [
            {
              kind: "bars",
              label: "ways[step]",
              values: [1, 1, 2, 3, 5, 8],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "8", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "matrix-exponentiation",
      name: "Matrix exponentiation",
      tagline: "The recurrence is a matrix shift - raise it to the n-th power by squaring for O(log n).",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "mul(A, B): the 2×2 product",
        "result, base = I, [[1, 1], [1, 0]]",
        "while n > 0:",
        "    if n % 2 == 1: result = mul(result, base)",
        "    base = mul(base, base)",
        "    n //= 2",
        "return result[0][0]",
      ],
      code: `def mul(a, b):
    return [[a[0][0]*b[0][0] + a[0][1]*b[1][0], a[0][0]*b[0][1] + a[0][1]*b[1][1]],
            [a[1][0]*b[0][0] + a[1][1]*b[1][0], a[1][0]*b[0][1] + a[1][1]*b[1][1]]]

def climb_stairs(n):
    result, base = [[1, 0], [0, 1]], [[1, 1], [1, 0]]
    while n > 0:
        if n % 2 == 1:
            result = mul(result, base)
        base = mul(base, base)
        n //= 2
    return result[0][0]`,
      steps: [
        {
          title: "The recurrence as a matrix",
          body:
            "Stack two consecutive answers into a vector: `[ways(k), ways(k-1)]`. One shift gives `[ways(k) + ways(k-1), ways(k)]` = `[ways(k+1), ways(k)]`, and that shift is the matrix `T = [[1, 1], [1, 0]]`.\n\nSo `Tⁿ` has `ways(n)` in its top-left corner, and binary exponentiation computes `Tⁿ` with only O(log n) multiplications.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "T",
              rows: [
                [1, 1],
                [1, 0],
              ],
              caption: "one multiplication shifts the ways vector by one step",
            },
            {
              kind: "matrix",
              label: "result = I",
              rows: [
                [1, 0],
                [0, 1],
              ],
              caption: "the identity - multiplying by it changes nothing",
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "n = 5 is odd → result = I · T = T",
          body:
            "Binary exponentiation peels n apart from the lowest bit: first compute `5 % 2 = 1`. An odd bit means the current `base` belongs in the product, so `result = I · T = T`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "5", op: "%", right: "2", result: "1" },
            {
              kind: "matrix",
              label: "result = I · T",
              rows: [
                [1, 1],
                [1, 0],
              ],
            },
          ],
        },
        {
          title: "Square the base: T²",
          body:
            "`base = T · T = [[2, 1], [1, 1]]`, and `n` halves to 2.\n\nSquaring is what makes this logarithmic: one multiplication doubles the exponent the base represents.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "base = T²",
              rows: [
                [2, 1],
                [1, 1],
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "2" }] },
          ],
        },
        {
          title: "n = 2 even: skip, square to T⁴",
          body:
            "`2 % 2 = 0`, so this bit contributes nothing and `result` stays `T`. The base is squared again: `T² · T² = [[5, 3], [3, 2]]`, and `n` becomes 1.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "2", op: "%", right: "2", result: "0" },
            {
              kind: "matrix",
              label: "base = T⁴",
              rows: [
                [5, 3],
                [3, 2],
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "1" }] },
          ],
        },
        {
          title: "n = 1 is odd → result = T · T⁴ = T⁵",
          body:
            "`1 % 2 = 1`, so multiply once more: `[[1, 1], [1, 0]] · [[5, 3], [3, 2]] = [[8, 5], [5, 3]]`.\n\nThat is `T⁵` - and its top-left corner should be `ways(5)`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "%", right: "2", result: "1" },
            {
              kind: "matrix",
              label: "result = T⁵",
              rows: [
                [8, 5],
                [5, 3],
              ],
            },
          ],
        },
        {
          title: "Return result[0][0] = 8",
          body:
            "`T⁵[0][0] = 8`, which matches the DP answer. Reaching exponent 5 took just four matrix multiplications (I·T, T·T, T²·T², T·T⁴) - the same as the loop's four additions at n = 5, but the matrix count grows like log n while the loop grows like n.\n\nFor huge n this stays cheap while the loop grows linearly.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [
                [8, 5],
                [5, 3],
              ],
              states: { "0,0": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "8",
              sub: "O(log n) multiplications",
            },
          ],
        },
      ],
    },
  ],
};
