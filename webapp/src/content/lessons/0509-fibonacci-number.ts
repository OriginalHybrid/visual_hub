import type { Lesson } from "../../lib/types";

export const fibonacciNumber: Lesson = {
  question: 509,
  statement:
    "The Fibonacci numbers are defined by `F(0) = 0`, `F(1) = 1`, and `F(n) = F(n-1) + F(n-2)` for `n > 1`. Given `n`, return `F(n)`.",
  example: {
    input: "n = 4",
    output: "3",
    explanation: "The sequence is 0, 1, 1, 2, 3 - the value at index 4 is 3.",
  },
  tags: ["Math", "Dynamic Programming", "Recursion", "Memoization"],
  approaches: [
    {
      id: "naive-recursion",
      name: "Naive recursion",
      tagline: "Translate the definition literally - fib(n) calls fib(n-1) and fib(n-2), recomputing shared subtrees.",
      time: "O(2ⁿ)",
      space: "O(n) call stack",
      pseudocode: [
        "fib(n):",
        "    if n <= 1:",
        "        return n",
        "    return fib(n-1) + fib(n-2)",
      ],
      code: `def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)`,
      steps: [
        {
          title: "fib(4) splits into two calls",
          body:
            "`F(4) = F(3) + F(2)`, so `fib(4)` must first call `fib(3)` - Python evaluates the left operand before the right one. Until that call returns, the `fib(4)` frame waits in the middle of its expression.\n\nThe base check `4 <= 1` is false, so line 4 runs and the recursion begins.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "<=",
              right: "1",
              result: "False",
              verdictText: "not a base case → recurse",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "fib", args: "n=3", state: "active" },
                { name: "fib", args: "n=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "fib(3) calls fib(2)",
          body:
            "Same story one level down: `F(3) = F(2) + F(1)`, left call first. Three frames are alive and only the top one is running.\n\nNothing has been added yet - recursion computes only when a base case returns.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "<=",
              right: "1",
              result: "False",
              verdictText: "not a base case → recurse",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "fib", args: "n=2", state: "active" },
                { name: "fib", args: "n=3", state: "waiting" },
                { name: "fib", args: "n=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "fib(2) calls fib(1)",
          body:
            "`F(2) = F(1) + F(0)`. The stack is four frames deep: 1 on top, and below it 2, 3 and 4 each waiting for a result.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "<=",
              right: "1",
              result: "False",
              verdictText: "not a base case → recurse",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "fib", args: "n=1", state: "active" },
                { name: "fib", args: "n=2", state: "waiting" },
                { name: "fib", args: "n=3", state: "waiting" },
                { name: "fib", args: "n=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "fib(1) hits the base case → 1",
          body:
            "`1 <= 1` is true, so `return n` hands back 1 immediately. This is the first real value in the whole recursion.\n\nfib(2) receives it as the left operand of its sum and now asks for fib(0).",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "<=",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "base case → return 1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "fib", args: "n=1 → return 1", state: "returning" },
                { name: "fib", args: "n=2", state: "waiting" },
                { name: "fib", args: "n=3", state: "waiting" },
                { name: "fib", args: "n=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "fib(0) also returns at once → 0",
          body:
            "`0 <= 1` is true as well: fib(0) returns 0 without any further calls.\n\nNow fib(2) finally holds both operands.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "<=",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "base case → return 0",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "fib", args: "n=0 → return 0", state: "returning" },
                { name: "fib", args: "n=2", state: "waiting" },
                { name: "fib", args: "n=3", state: "waiting" },
                { name: "fib", args: "n=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "fib(2) = 1 + 0 = 1",
          body:
            "The waiting frame adds its two results: `fib(1) + fib(0) = 1 + 0 = 1`. It returns 1 to fib(3), one step closer to finishing.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "fib", args: "n=2 → return 1", state: "returning" },
                { name: "fib", args: "n=3", state: "waiting" },
                { name: "fib", args: "n=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "fib(3) = 1 + 1 = 2",
          body:
            "fib(3) already had its left operand 1 from fib(2). Its right call fib(1) is a base case and returns 1 instantly. Add: `1 + 1 = 2`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "fib", args: "n=3 → return 2", state: "returning" },
                { name: "fib", args: "n=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "fib(4) asks fib(2) - again",
          body:
            "fib(4) has its left operand 2 and now needs fib(2) - the exact value that was already computed inside fib(3). Nothing remembers it, so a brand-new frame starts from scratch.",
          pseudoLine: 4,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "The same work, twice",
            text: "Every repeated call redoes its entire subtree. For n = 30 this recursion makes over a million calls for an answer a loop finds with 30 additions.",
          },
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "fib", args: "n=2 (again!)", state: "active" },
                { name: "fib", args: "n=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The repeat fib(2) = 1 + 0 = 1",
          body:
            "The duplicate call grinds through fib(1) and fib(0) again and returns the same 1 a second time.\n\nSame input, same output - all of the work redone.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "fib", args: "n=2 → return 1 (again)", state: "returning" },
                { name: "fib", args: "n=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "fib(4) = 2 + 1 = 3",
          body:
            "Both operands are in: `2 + 1 = 3`. Nine calls were made for only five distinct values (n = 0..4) - memoization is about to remove exactly that waste.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "final result",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "fib", args: "n=4 → return 3", state: "returning" }],
            },
            { kind: "answer", label: "return", value: "3", sub: "9 calls · 5 distinct values" },
          ],
        },
      ],
    },
    {
      id: "memoization",
      name: "Memoization (top-down DP)",
      tagline: "Same recursion, but every answer is cached the first time - repeated calls become dictionary lookups.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "memo = {0: 0, 1: 1}",
        "helper(k):",
        "    if k in memo:",
        "        return memo[k]",
        "    memo[k] = helper(k-1) + helper(k-2)",
        "    return memo[k]",
        "return helper(n)",
      ],
      code: `def fib(n):
    memo = {0: 0, 1: 1}
    def helper(k):
        if k in memo:
            return memo[k]
        memo[k] = helper(k - 1) + helper(k - 2)
        return memo[k]
    return helper(n)`,
      steps: [
        {
          title: "helper(4): 4 is not cached → recurse",
          body:
            "`memo` starts with the two base values. The lookup `4 in memo` misses, so the function computes it the slow way: first `helper(3)`.\n\nThe cache only saves work when a value was computed **before** it is asked for again.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "helper", args: "k=4", state: "active" }],
            },
            {
              kind: "hash",
              label: "memo (k → F(k))",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup 4", value: "miss", state: "muted" }] },
          ],
        },
        {
          title: "helper(3): also a miss",
          body:
            "3 is not in the cache either - nothing has returned yet, so nothing has been stored. The stack looks exactly like the naive version so far.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper", args: "k=3", state: "active" },
                { name: "helper", args: "k=4", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo (k → F(k))",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "helper(2): a miss again",
          body: "One more level: 2 is not cached, so recurse into helper(1).",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper", args: "k=2", state: "active" },
                { name: "helper", args: "k=3", state: "waiting" },
                { name: "helper", args: "k=4", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo (k → F(k))",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "helper(1): cache HIT → 1",
          body:
            "`1 in memo` is true, so `return memo[1]` answers instantly: no base-case check, no children, no new frames.\n\nThe highlighted row is the answer being reused.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper", args: "k=1 → cached 1", state: "returning" },
                { name: "helper", args: "k=2", state: "waiting" },
                { name: "helper", args: "k=3", state: "waiting" },
                { name: "helper", args: "k=4", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo (k → F(k))",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "helper(0): cache HIT → 0",
          body:
            "Same for the right operand: `memo[0] = 0` is returned directly. helper(2) now holds both operands.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper", args: "k=0 → cached 0", state: "returning" },
                { name: "helper", args: "k=2", state: "waiting" },
                { name: "helper", args: "k=3", state: "waiting" },
                { name: "helper", args: "k=4", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo (k → F(k))",
              entries: [
                { key: "0", value: "0", state: "found" },
                { key: "1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "memo[2] = 1 + 0 = 1",
          body:
            "Add the two results and store them **before** returning: `memo[2] = 1`. From now on, every request for F(2) is a single lookup.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper", args: "k=2 → return 1", state: "returning" },
                { name: "helper", args: "k=3", state: "waiting" },
                { name: "helper", args: "k=4", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo (k → F(k))",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "helper(1): HIT again → 1",
          body:
            "helper(3)'s right call is helper(1) - already cached. One dictionary probe instead of a fresh subtree.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper", args: "k=1 → cached 1", state: "returning" },
                { name: "helper", args: "k=3", state: "waiting" },
                { name: "helper", args: "k=4", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo (k → F(k))",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1", state: "found" },
                { key: "2", value: "1" },
              ],
            },
          ],
        },
        {
          title: "memo[3] = 1 + 1 = 2",
          body: "`1 + 1 = 2` is stored as `memo[3]` and returned to helper(4).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper", args: "k=3 → return 2", state: "returning" },
                { name: "helper", args: "k=4", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo (k → F(k))",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "helper(4) asks helper(2): HIT → 1",
          body:
            "This is the call the naive version recomputed: helper(2) is already in the cache, so it returns 1 with zero extra work.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper", args: "k=2 → cached 1", state: "returning" },
                { name: "helper", args: "k=4", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo (k → F(k))",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "1", state: "found" },
                { key: "3", value: "2" },
              ],
            },
          ],
        },
        {
          title: "memo[4] = 2 + 1 = 3",
          body:
            "`2 + 1 = 3` is stored and returned. Each k from 2 to n was computed exactly once - the recursion tree collapsed into a chain.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "final result",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "helper", args: "k=4 → return 3", state: "returning" }],
            },
            {
              kind: "hash",
              label: "memo (k → F(k))",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
                { key: "4", value: "3", state: "new" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) cache" },
          ],
        },
      ],
    },
    {
      id: "iterative-two-vars",
      name: "Iterative (two variables)",
      tagline: "Keep only the last two numbers and slide them forward - no recursion, no table.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "prev, curr = 0, 1",
        "for _ in range(n):",
        "    prev, curr = curr, prev + curr",
        "return prev",
      ],
      code: `def fib(n):
    prev, curr = 0, 1
    for _ in range(n):
        prev, curr = curr, prev + curr
    return prev`,
      steps: [
        {
          title: "Start with F(0) = 0, F(1) = 1",
          body:
            "No recursion needed. Two variables hold the last two Fibonacci numbers, and the loop slides them forward one position per iteration.\n\nAt the start of iteration i, `prev` is F(i-1) and `curr` is F(i).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "F values",
              values: [0, 1, "?", "?", "?"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found", 1: "found" },
              caption: "F(i) = F(i-1) + F(i-2)",
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "0" },
                { name: "curr", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 0 + 1 = 1",
          body:
            "Compute the next number first: `prev + curr = 0 + 1 = 1`. Then the pair shifts - prev becomes the old curr (1) and curr becomes the sum (1).",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "F values",
              values: [0, 1, 1, "?", "?"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "1" },
                { name: "curr", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 1 + 1 = 2",
          body: "`1 + 1 = 2`, then shift: `prev, curr = 1, 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "F values",
              values: [0, 1, 1, 2, "?"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "visited", 2: "visited", 3: "active" },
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
          body: "`1 + 2 = 3`, then shift: `prev, curr = 2, 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "F values",
              values: [0, 1, 1, 2, 3],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "visited", 3: "visited", 4: "active" },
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
          title: "4th iteration: 2 + 3 = 5",
          body:
            "The last iteration computes `2 + 3 = 5`. After the shift prev = 3 = F(4) and curr = 5 = F(5) - the loop always computes one value past the answer, and only `prev` is returned.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "F values",
              values: [0, 1, 1, 2, 3],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 3: "visited", 4: "found" },
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "3", state: "found" },
                { name: "curr", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Return prev = 3",
          body:
            "The loop ran n = 4 times, so prev holds F(4) = 3. One addition per iteration and two variables in total: O(n) time, O(1) space.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "F values",
              values: [0, 1, 1, 2, 3],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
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
        "return result[0][1]",
      ],
      code: `def mul(a, b):
    return [[a[0][0]*b[0][0] + a[0][1]*b[1][0], a[0][0]*b[0][1] + a[0][1]*b[1][1]],
            [a[1][0]*b[0][0] + a[1][1]*b[1][0], a[1][0]*b[0][1] + a[1][1]*b[1][1]]]

def fib(n):
    result, base = [[1, 0], [0, 1]], [[1, 1], [1, 0]]
    while n > 0:
        if n % 2 == 1:
            result = mul(result, base)
        base = mul(base, base)
        n //= 2
    return result[0][1]`,
      steps: [
        {
          title: "The recurrence as a matrix",
          body:
            "Stack the pair `[F(k), F(k-1)]` and multiply by `T = [[1, 1], [1, 0]]`: the result is `[F(k) + F(k-1), F(k)] = [F(k+1), F(k)]` - the same pair, shifted one step.\n\nSo `Tⁿ = [[F(n+1), F(n)], [F(n), F(n-1)]]` and F(n) is the top-right entry. Binary exponentiation computes Tⁿ with O(log n) multiplications.",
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
              caption: "one multiplication shifts the pair by one Fibonacci index",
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
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "One multiplication shifts the pair",
          body:
            "Check it on the smallest step: `[F(1), F(0)] · T = [1, 0] · [[1, 1], [1, 0]] = [1, 1] = [F(2), F(1)]`.\n\nEvery multiplication by T advances the pair by one Fibonacci index.",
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
            },
            {
              kind: "calc",
              left: "[1, 0]",
              op: "·",
              right: "T",
              result: "[1, 1]",
              verdictText: "= [F(2), F(1)]",
            },
          ],
        },
        {
          title: "n = 4 even → skip, base = T²",
          body:
            "Peel n apart from its lowest bit: `4 % 2 = 0`, so this bit contributes nothing and `result` stays I. The base is squared: `T² = [[2, 1], [1, 1]]`, and n halves to 2.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "4", op: "%", right: "2", result: "0", verdictText: "even → skip the product" },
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
          title: "n = 2 even → skip, base = T⁴",
          body:
            "`2 % 2 = 0` again - skip. Square: `T² · T² = [[5, 3], [3, 2]] = T⁴`, and n becomes 1.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "2", op: "%", right: "2", result: "0", verdictText: "even → skip the product" },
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
          title: "n = 1 odd → result = I · T⁴",
          body:
            "`1 % 2 = 1`, so the current base belongs in the product: `result = I · T⁴ = [[5, 3], [3, 2]]`. Then `n //= 2` makes n = 0 and the loop ends.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "%", right: "2", result: "1", verdictText: "odd → multiply" },
            {
              kind: "matrix",
              label: "result = T⁴",
              rows: [
                [5, 3],
                [3, 2],
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Return result[0][1] = 3",
          body:
            "The top-right entry of T⁴ is F(4) = 3. The loop did 2 squarings and 1 product for n = 4 - about 2·log₂(n) multiplications instead of n additions.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "result = T⁴",
              rows: [
                [5, 3],
                [3, 2],
              ],
              states: { "0,1": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(log n) multiplications" },
          ],
        },
      ],
    },
  ],
};
