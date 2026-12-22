import type { Lesson } from "../../lib/types";

/** Knight jumps from each key of a phone keypad. */
const moves: number[][] = [
  [4, 6],
  [6, 8],
  [7, 9],
  [4, 8],
  [3, 9, 0],
  [],
  [1, 7, 0],
  [2, 6],
  [1, 3],
  [2, 4],
];

/** T[i][j] = 1 when a knight can jump from key i to key j. */
const transition: number[][] = moves.map((targets) => moves.map((_, to) => (targets.includes(to) ? 1 : 0)));

/** 10 × 10 identity matrix. */
const identity: number[][] = Array.from({ length: 10 }, (_, i) => Array.from({ length: 10 }, (_, j) => (i === j ? 1 : 0)));

const dpOne: number[] = Array.from({ length: 10 }, () => 1);

export const knightDialer: Lesson = {
  question: 935,
  statement:
    "The knight stands on a phone keypad (keys 0-9) and dials a number by making `n - 1` knight jumps. Return how many distinct phone numbers of length `n` it can dial, modulo `10⁹ + 7`.",
  example: {
    input: "n = 1",
    output: "10",
    explanation: "No jumps are made, so every key is its own 1-digit number - ten numbers in total, including 0.",
  },
  tags: ["Dynamic Programming", "Math", "Matrix Exponentiation"],
  approaches: [
    {
      id: "dfs-enumerate",
      name: "Recursive enumeration",
      tagline: "Stand on each key and try every knight jump, one digit at a time.",
      time: "O(3ⁿ)",
      space: "O(n)",
      pseudocode: [
        "moves = knight jumps for each key",
        "count(key, left):",
        "    if left == 1:",
        "        return 1",
        "    return sum(count(nxt, left - 1) for nxt in moves[key])",
        "return sum(count(key, n) for key in 0..9)",
      ],
      code: `def knight_dialer(n):
    moves = [[4, 6], [6, 8], [7, 9], [4, 8], [3, 9, 0], [],
             [1, 7, 0], [2, 6], [1, 3], [2, 4]]

    def count(key, left):
        if left == 1:
            return 1
        return sum(count(nxt, left - 1) for nxt in moves[key])

    return sum(count(key, n) for key in range(10))`,
      steps: [
        {
          title: "The keypad and its jumps",
          body:
            "A knight on a phone keypad has at most three moves: from 0 it reaches 4 and 6, from 5 it reaches nothing at all.\n\nThe jump table below is the whole graph the recursion will walk.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "moves",
              entries: [
                { key: "0", value: "4, 6" },
                { key: "1", value: "6, 8" },
                { key: "2", value: "7, 9" },
                { key: "3", value: "4, 8" },
                { key: "4", value: "3, 9, 0" },
                { key: "5", value: "none", state: "muted" },
                { key: "6", value: "1, 7, 0" },
                { key: "7", value: "2, 6" },
                { key: "8", value: "1, 3" },
                { key: "9", value: "2, 4" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "1" }] },
          ],
        },
        {
          title: "Top level: count(0, 1)",
          body:
            "The outer sum starts with `key = 0` and `left = n = 1` - one digit still to place.\n\nThis call is pushed on the call stack; whatever it returns will be added to the total.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count(0, left=1)", args: "n = 1", state: "active" }],
            },
            { kind: "hash", label: "moves[0]", entries: [{ key: "jumps", value: "4, 6" }] },
          ],
        },
        {
          title: "Check left == 1 first",
          body:
            "`left` is the number of digits still missing. With `left = 1` the very first check `left == 1` is true.\n\nOnly after this check may the function decide which branch to take.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "left == 1", value: "true", state: "found" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "count(0, left=1)", args: "checking base case", state: "active" }] },
          ],
        },
        {
          title: "Base case → return 1",
          body:
            "One digit still to place means every key is already a valid last digit: the call returns 1 without ever looking at the jump table.\n\nThis is why n = 1 counts exactly one number per key.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "count(0, left=1)", args: "returns 1", state: "returning" }] },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Every key returns 1",
          body:
            "The outer sum calls `count(key, 1)` for all ten keys, and each hits the base case immediately.\n\nThe bars show each key's contribution - all equal to 1, even key 5 which has no moves.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "bars",
              label: "count(key, 1)",
              values: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
              caption: "key 0 … key 9",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "count(key, left=1)", args: "× 10 calls", state: "done" }] },
          ],
        },
        {
          title: "Preview: count(0, 2)",
          body:
            "With `left = 2` the base case is skipped and the recursive line runs: from key 0 the knight may land on 4 or 6, so `count(0, 2) = count(4, 1) + count(6, 1)`.\n\nBoth children return 1: `1 + 1 = 2`. Our example is n = 1 - this preview just shows what a deeper n would do.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(0, left=2)", args: "summing children", state: "active" },
                { name: "count(4, left=1)", args: "returns 1", state: "returning" },
                { name: "count(6, left=1)", args: "returns 1", state: "returning" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Total for n = 1",
          body:
            "Ten keys, one number each: `1 + 1 + … + 1 = 10`.\n\nFor n = 1 every key counts as its own 1-digit number, including 0.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "10", sub: "ten 1-digit numbers" }],
        },
      ],
    },
    {
      id: "dp-keys",
      name: "DP over the 10 keys",
      tagline: "Track how many numbers end on each key, and push those counts along the knight jumps.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dp = [1] * 10           # one 1-digit number per key",
        "repeat n - 1 times:",
        "    nxt = [0] * 10",
        "    for each key:",
        "        for to in moves[key]:",
        "            nxt[to] += dp[key]",
        "    dp = nxt",
        "return sum(dp) % MOD",
      ],
      code: `def knight_dialer(n):
    MOD = 10**9 + 7
    moves = [[4, 6], [6, 8], [7, 9], [4, 8], [3, 9, 0], [],
             [1, 7, 0], [2, 6], [1, 3], [2, 4]]
    dp = [1] * 10
    for _ in range(n - 1):
        nxt = [0] * 10
        for key in range(10):
            for to in moves[key]:
                nxt[to] = (nxt[to] + dp[key]) % MOD
        dp = nxt
    return sum(dp) % MOD`,
      steps: [
        {
          title: "dp = one way per key",
          body:
            "`dp[key]` counts the numbers of the current length that end on that key. For length 1 every key has exactly one number: itself.\n\nRead the array as: index = last key, value = ways to end there.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: dpOne,
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              caption: "length 1: one number per key",
            },
            { kind: "vars", items: [{ name: "MOD", value: "10⁹ + 7" }] },
          ],
        },
        {
          title: "Rounds needed: n − 1 = 0",
          body:
            "Each round appends one more digit, so a number of length n needs `n − 1` rounds. With n = 1 that is `1 − 1 = 0`.\n\n`range(0)` is empty: the loop body never runs and `dp` stays as it is.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "rounds = n − 1", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "rounds", value: "0" },
                { name: "dp", value: "unchanged" },
              ],
            },
          ],
        },
        {
          title: "Preview: key 0 pushes to 4 and 6",
          body:
            "To see what a round would do, imagine n = 2. From key 0 the knight jumps to 4 and 6, so each of those keys gains `dp[0] = 1` way.\n\nThe arrows leave key 0 and point at the two keys that receive.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: dpOne,
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "active", 4: "compare", 6: "compare" },
              connectors: [
                { from: 0, to: 4, label: "+1", tone: "amber" },
                { from: 0, to: 6, label: "+1", tone: "amber" },
              ],
            },
          ],
        },
        {
          title: "Key 4 collects three sources",
          body:
            "Who can land on 4? Keys 0, 3 and 9. So one round later `nxt[4] = dp[0] + dp[3] + dp[9] = 1 + 1 + 1`.\n\nAdd them in order: `1 + 1 = 2`, then `2 + 1 = 3`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: dpOne,
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 4: "active", 0: "compare", 3: "compare", 9: "compare" },
              connectors: [
                { from: 0, to: 4, tone: "amber" },
                { from: 3, to: 4, tone: "amber" },
                { from: 9, to: 4, tone: "amber" },
              ],
            },
            { kind: "calc", label: "nxt[4]", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "nxt[4]", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "One round later (n = 2)",
          body:
            "Doing this for every key gives `nxt = [2, 2, 2, 2, 3, 0, 3, 2, 2, 2]` - key 5 receives nothing because no knight ever lands on 5.\n\nThe total would be 20. But our n is 1: no round runs, so dp is still all 1s.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "bars", label: "nxt (if n = 2)", values: [2, 2, 2, 2, 3, 0, 3, 2, 2, 2], caption: "sum = 20" },
            {
              kind: "array",
              label: "dp (actual, n = 1)",
              values: dpOne,
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
            },
          ],
        },
        {
          title: "Sum the dp values",
          body:
            "`sum(dp) = 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 = 10`, and 10 is far below MOD, so `10 % (10⁹ + 7) = 10`.\n\nThat is the answer for n = 1.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "10", sub: "sum of ten 1s, mod 10⁹ + 7" }],
        },
      ],
    },
    {
      id: "matrix-exponentiation",
      name: "Matrix exponentiation",
      tagline: "The jump table is a matrix; n − 1 jumps is a matrix power, computed in log n multiplies.",
      time: "O(10³ · log n)",
      space: "O(10²)",
      pseudocode: [
        "T = 10 × 10 matrix of zeros",
        "for each key i, each jump j: T[i][j] = 1",
        "result = identity matrix",
        "power = n - 1",
        "while power > 0:",
        "    if power is odd: result = result × T",
        "    T = T × T",
        "    power //= 2",
        "return sum of all entries of result",
      ],
      code: `def knight_dialer(n):
    MOD = 10**9 + 7
    moves = [[4, 6], [6, 8], [7, 9], [4, 8], [3, 9, 0], [],
             [1, 7, 0], [2, 6], [1, 3], [2, 4]]
    T = [[0] * 10 for _ in range(10)]
    for i in range(10):
        for j in moves[i]:
            T[i][j] = 1

    def multiply(A, B):
        return [[sum(A[i][k] * B[k][j] for k in range(10)) % MOD
                 for j in range(10)] for i in range(10)]

    result = [[int(i == j) for j in range(10)] for i in range(10)]
    power = n - 1
    while power:
        if power % 2:
            result = multiply(result, T)
        T = multiply(T, T)
        power //= 2
    return sum(map(sum, result)) % MOD`,
      steps: [
        {
          title: "Build T from the jump table",
          body:
            "Start from a 10 × 10 block of zeros - one row per key, one column per landing key. The loop over the jump table will turn the reachable pairs into ones.\n\nWhen it finishes the matrix holds 20 ones in total, one per directed knight move.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "T (start)", rows: transition.map((row) => row.map(() => 0)), caption: "10 × 10, all zeros" },
            { kind: "vars", items: [{ name: "rows", value: "10" }, { name: "cols", value: "10" }] },
          ],
        },
        {
          title: "Row 0 jumps to 4 and 6",
          body:
            "For `i = 0`, the loop sets `T[0][4]` and `T[0][6]` because `moves[0] = [4, 6]`. Row 5 stays all zeros - a knight standing on 5 is stuck.\n\nEvery later multiply only shuffles these same ones around.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "T",
              rows: transition,
              states: {
                "0,4": "active",
                "0,6": "active",
                "5,0": "muted",
                "5,1": "muted",
                "5,2": "muted",
                "5,3": "muted",
                "5,4": "muted",
                "5,5": "muted",
                "5,6": "muted",
                "5,7": "muted",
                "5,8": "muted",
                "5,9": "muted",
              },
              caption: "row 0 active · row 5 stuck",
            },
          ],
        },
        {
          title: "result = identity",
          body:
            "`result` starts as the identity matrix - the “multiply by nothing” matrix. Its ones sit on the diagonal, meaning every key maps to itself.\n\nAfter `n − 1` multiplies it will hold the number of walks between every pair of keys.",
          pseudoLine: 3,
          codeLine: 14,
          visual: [{ kind: "matrix", label: "result", rows: identity, caption: "ones only on the diagonal" }],
        },
        {
          title: "power = 1 − 1 = 0",
          body:
            "Exponentiation by squaring needs `power = n − 1` as its exponent. For n = 1: `1 − 1 = 0`.\n\nNo multiply and no squaring can happen with an exponent of zero.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "power", value: "0" },
                { name: "result", value: "identity" },
              ],
            },
          ],
        },
        {
          title: "Loop check: power > 0?",
          body:
            "The `while` condition is tested before any work: `0 > 0` is false, so the loop is skipped entirely.\n\nThe identity result survives untouched.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "power", value: "0" },
                { name: "power > 0", value: "false", state: "muted" },
                { name: "multiplies", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Preview n = 2: result = T",
          body:
            "If n were 2 then `power = 1`: odd, so `result = I × T = T`, T is squared and power becomes 0.\n\nSumming T counts its 20 ones - the 20 two-digit numbers.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "result (if n = 2)", rows: transition, caption: "20 ones in total" },
            { kind: "vars", items: [{ name: "sum(T)", value: "20" }] },
          ],
        },
        {
          title: "Sum the identity: 10",
          body:
            "Summing all entries of a 10×10 identity matrix counts 10 ones - one walk of length 0 from each key to itself.\n\nThat is exactly the n = 1 answer: ten 1-digit numbers.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [{ kind: "answer", label: "return", value: "10", sub: "sum of identity = 10 ones" }],
        },
      ],
    },
  ],
};
