import type { Lesson } from "../../lib/types";

export const findMinFibonacciNumbers: Lesson = {
  question: 1414,
  statement:
    "Given an integer `k`, return the minimum number of Fibonacci numbers whose sum is exactly `k`. The Fibonacci numbers are 1, 1, 2, 3, 5, 8, 13, ... and the same one may be used more than once.",
  example: {
    input: "k = 10",
    output: "2",
    explanation: "10 = 5 + 5 (also 8 + 2). No single Fibonacci number equals 10.",
  },
  tags: ["Math", "Greedy", "Dynamic Programming"],
  approaches: [
    {
      id: "coin-change-dp",
      name: "Coin-change DP",
      tagline: "Treat Fibonacci numbers as coins and compute the fewest coins for every sum up to k.",
      time: "O(k log k)",
      space: "O(k)",
      pseudocode: [
        "fibs, a, b = [1], 1, 2",
        "while b <= k:",
        "    fibs.append(b)",
        "    a, b = b, a + b",
        "dp = [0] + [k + 1] * k",
        "for x in range(1, k + 1):",
        "    for f in fibs:",
        "        if f <= x:",
        "            dp[x] = min(dp[x], dp[x - f] + 1)",
        "return dp[k]",
      ],
      code: `def find_min_fib(k):
    fibs, a, b = [1], 1, 2
    while b <= k:
        fibs.append(b)
        a, b = b, a + b
    dp = [0] + [k + 1] * k
    for x in range(1, k + 1):
        for f in fibs:
            if f <= x:
                dp[x] = min(dp[x], dp[x - f] + 1)
    return dp[k]`,
      steps: [
        {
          title: "Build the Fibonacci coins",
          body:
            "Generate Fibonacci numbers while they are at most `k`: `1, 2, 3, 5, 8`. (The sequence begins 1, 1, 2, ... - the repeated 1 does not matter.)\n\nThese are the only coins that can appear in a sum of 10.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "fibs",
              values: [1, 2, 3, 5, 8],
              caption: "the next one would be 13 > k = 10",
            },
          ],
        },
        {
          title: "dp[x] = fewest coins for x",
          body:
            "`dp[x]` is the minimum number of Fibonacci coins summing to x. `dp[0] = 0`, and every other cell starts at `k + 1 = 11` - a safe stand-in for infinity, since even ten 1s need only 10 coins.\n\nThen the table is filled left to right.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "found" },
              caption: "index = sum, value = coins used",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "10" },
                { name: "infinity", value: "11" },
              ],
            },
          ],
        },
        {
          title: "x = 1: dp[0] + 1 = 1",
          body: "Only coin 1 fits. `dp[1] = min(11, dp[0] + 1) = 1`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "found", 1: "active" },
            },
            { kind: "calc", label: "f = 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "x = 2: coin 2 wins",
          body:
            "Try each coin: `f = 1` gives `dp[1] + 1 = 2`; `f = 2` gives `dp[0] + 1 = 1`.\n\nThe smaller one wins: `dp[2] = 1`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 11, 11, 11, 11, 11, 11, 11, 11, 11],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "found", 1: "visited", 2: "active" },
            },
            { kind: "calc", label: "f = 1", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "calc",
              label: "f = 2",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "smaller → keep 1",
            },
          ],
        },
        {
          title: "x = 3: the exact coin wins",
          body:
            "`f = 1`: `dp[2] + 1 = 2`. `f = 2`: `dp[1] + 1 = 2`. `f = 3`: `dp[0] + 1 = 1`.\n\nCoin 3 pays it in one shot: `dp[3] = 1`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, 11, 11, 11, 11, 11, 11, 11, 11],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "active" },
            },
            { kind: "calc", label: "f = 1", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "calc",
              label: "f = 3",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "smaller → keep 1",
            },
          ],
        },
        {
          title: "x = 4: no exact coin, dp[4] = 2",
          body:
            "`f = 1`: `dp[3] + 1 = 2`; `f = 2`: `dp[2] + 1 = 2`; `f = 3`: `dp[1] + 1 = 2`.\n\nEvery option costs 2, so `dp[4] = 2` - for example 3 + 1.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, 1, 11, 11, 11, 11, 11, 11, 11],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
            },
            { kind: "calc", label: "f = 1..3", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [{ name: "dp[4]", value: "2", state: "new" }],
            },
          ],
        },
        {
          title: "x = 5: coin 5 is Fibonacci",
          body:
            "`f = 5` gives `dp[0] + 1 = 1`, better than `dp[4] + 1 = 3`.\n\n`dp[5] = 1` - the coin itself.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, 1, 2, 11, 11, 11, 11, 11, 11],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "found", 4: "visited", 5: "active" },
            },
            {
              kind: "calc",
              label: "f = 5",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "exact coin",
            },
          ],
        },
        {
          title: "x = 6..9 fill in the same way",
          body:
            "`dp[6] = dp[5] + 1 = 2` (5 + 1), `dp[7] = dp[5] + 1 = 2` (5 + 2), `dp[8] = dp[0] + 1 = 1` (coin 8), `dp[9] = dp[8] + 1 = 2` (8 + 1).\n\nOnly x = 10 is left - it still holds the infinity sentinel.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, 1, 2, 1, 2, 2, 1, 2, 11],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "found", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "muted" },
            },
          ],
        },
        {
          title: "x = 10: dp[10] = 2 → return 2",
          body:
            "`f = 2`: `dp[8] + 1 = 2`; `f = 8`: `dp[2] + 1 = 2`; the smaller coins do no better. So `dp[10] = 2` - for example 8 + 2.\n\nReturn `dp[k] = 2`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, 1, 2, 1, 2, 2, 1, 2, 2],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "found", 10: "found" },
            },
            { kind: "calc", label: "f = 2", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "f = 8", left: "1", op: "+", right: "1", result: "2" },
            { kind: "answer", label: "return", value: "2", sub: "8 + 2 = 10" },
          ],
        },
      ],
    },
    {
      id: "greedy-list",
      name: "Greedy with a list",
      tagline: "Store the Fibonacci numbers up to k, then grab the largest one that fits each time.",
      time: "O(log k)",
      space: "O(log k)",
      pseudocode: [
        "fibs, a, b = [1], 1, 2",
        "while b <= k:",
        "    fibs.append(b)",
        "    a, b = b, a + b",
        "count = 0",
        "for f in reversed(fibs):",
        "    if f <= k:",
        "        k -= f",
        "        count += 1",
        "return count",
      ],
      code: `def find_min_fib(k):
    fibs, a, b = [1], 1, 2
    while b <= k:
        fibs.append(b)
        a, b = b, a + b
    count = 0
    for f in reversed(fibs):
        if f <= k:
            k -= f
            count += 1
    return count`,
      steps: [
        {
          title: "Largest coin first",
          body:
            "Greedy idea: always take the largest Fibonacci coin that still fits. For k = 10 the coins are `1, 2, 3, 5, 8`.\n\nThe scan starts on 8, the largest one.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "fibs",
              values: [1, 2, 3, 5, 8],
              states: { 4: "active" },
              pointers: [{ name: "f", index: 4 }],
            },
          ],
        },
        {
          title: "10 - 8 = 2 → take 8",
          body: "8 fits in 10, so subtract it: `k = 10 - 8 = 2` and `count = 1`.\n\nWe keep scanning downward for the remaining 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "fibs",
              values: [1, 2, 3, 5, 8],
              states: { 4: "found" },
              pointers: [{ name: "f", index: 4 }],
            },
            { kind: "calc", left: "10", op: "-", right: "8", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "5 does not fit in 2",
          body: "`k = 2` is smaller than 5, so nothing is taken and the pointer moves on to 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "fibs",
              values: [1, 2, 3, 5, 8],
              states: { 3: "active", 4: "visited" },
              pointers: [{ name: "f", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "f", value: "5" },
                { name: "k", value: "2" },
                { name: "fits?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "3 does not fit either",
          body: "`3 > 2` - skip again. The pointer moves on to 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "fibs",
              values: [1, 2, 3, 5, 8],
              states: { 2: "active", 3: "visited", 4: "visited" },
              pointers: [{ name: "f", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "f", value: "3" },
                { name: "k", value: "2" },
                { name: "fits?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "2 - 2 = 0 → take 2",
          body: "2 fits exactly: `k = 2 - 2 = 0` and `count = 2`.\n\nOnce k reaches 0 there is nothing left to pay.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "fibs",
              values: [1, 2, 3, 5, 8],
              states: { 1: "found", 2: "visited", 3: "visited", 4: "found" },
              pointers: [{ name: "f", index: 1 }],
            },
            { kind: "calc", left: "2", op: "-", right: "2", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "count", value: "2" },
              ],
            },
          ],
        },
        {
          title: "1 does not fit in 0",
          body: "`1 > 0` - the last coin is skipped too. The list is exhausted.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "fibs",
              values: [1, 2, 3, 5, 8],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
              pointers: [{ name: "f", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "f", value: "1" },
                { name: "k", value: "0" },
                { name: "fits?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "Two coins were taken: `8 + 2 = 10`. Return `count = 2`.\n\nTaking the largest coin is provably safe here: a pair of smaller Fibonacci numbers can always be exchanged for one larger coin without increasing the count.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [{ name: "count", value: "2", state: "found" }],
            },
            { kind: "answer", label: "return", value: "2", sub: "8 + 2 = 10" },
          ],
        },
      ],
    },
    {
      id: "backward-walk",
      name: "Walk the Fibs backwards",
      tagline: "Two consecutive Fibonacci numbers slide down from the top - no list, no table.",
      time: "O(log k)",
      space: "O(1)",
      pseudocode: [
        "result, a, b = 0, 1, 1",
        "while b <= k:",
        "    b, a = a + b, b",
        "while k:",
        "    if a <= k:",
        "        k -= a",
        "        result += 1",
        "    a, b = b - a, a",
        "return result",
      ],
      code: `def find_min_fib(k):
    result, a, b = 0, 1, 1
    while b <= k:
        b, a = a + b, b
    while k:
        if a <= k:
            k -= a
            result += 1
        a, b = b - a, a
    return result`,
      steps: [
        {
          title: "Climb until b passes k",
          body:
            "Keep two consecutive Fibonacci numbers, `a` and `b`. Start at `a = 1, b = 1` and grow with `b, a = a + b, b`.\n\nThe pair runs 1, 2, 3, 5, 8, 13 and stops as soon as `b > k = 10`, leaving `a = 8` and `b = 13`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k", value: "10" },
                { name: "a", value: "8", state: "active" },
                { name: "b", value: "13" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "8 ≤ 10 → take it",
          body: "`a = 8` fits, so `k = 10 - 8 = 2` and `result = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "10", op: "-", right: "8", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2", state: "active" },
                { name: "result", value: "1", state: "new" },
                { name: "a", value: "8" },
                { name: "b", value: "13" },
              ],
            },
          ],
        },
        {
          title: "Slide: (a, b) = (13 - 8, 8)",
          body:
            "The next iteration uses the previous pair: `a, b = b - a, a = 5, 8`.\n\nNow `a = 5` is larger than `k = 2`, so 5 will be skipped.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "13", op: "-", right: "8", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "5", state: "active" },
                { name: "b", value: "8" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Slide again: (8 - 5, 5)",
          body: "5 was too big, so it is skipped and the pair slides on: `a, b = 3, 5`.\n\n3 is still larger than 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "8", op: "-", right: "5", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "3", state: "active" },
                { name: "b", value: "5" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Slide again: (5 - 3, 3)",
          body: "`a, b = 2, 3`. Now `a = 2` is exactly `k` - it fits.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "5", op: "-", right: "3", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "2", state: "active" },
                { name: "b", value: "3" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "2 ≤ 2 → take it, k = 0",
          body:
            "`k = 2 - 2 = 0` and `result = 2`.\n\nThe loop condition is `while k`, so it stops - even though the code still performs one last slide `a, b = 1, 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "2", op: "-", right: "2", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "result", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return result = 2",
          body:
            "`k = 0` ends the loop. Return `result = 2` - the same two coins greedy picked, but with only two integer variables, no list and no table.\n\nThis is the reference solution: O(log k) time and O(1) space.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "2" },
                { name: "result", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(log k) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
