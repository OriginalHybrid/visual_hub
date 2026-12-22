import type { Lesson } from "../../lib/types";

export const beautifulArrangement: Lesson = {
  question: 526,
  statement:
    "Suppose you have `n` integers from `1` to `n`. A permutation `perm` of them is a beautiful arrangement if, for every position `i` (1-indexed), either `perm[i] % i == 0` or `i % perm[i] == 0`. Given `n`, return the number of beautiful arrangements.",
  example: {
    input: "n = 2",
    output: "2",
    explanation: "[1, 2] and [2, 1] both satisfy the divisibility rule at positions 1 and 2.",
  },
  tags: ["Array", "Backtracking", "Bitmask", "Dynamic Programming"],
  approaches: [
    {
      id: "all-permutations",
      name: "All permutations, then check",
      tagline: "Generate every order of 1..n and test the divisibility rule position by position.",
      time: "O(n! · n)",
      space: "O(n)",
      pseudocode: [
        "count = 0",
        "for perm in permutations(1..n):",
        "    ok = True",
        "    for i in 0..n-1:",
        "        pos = i + 1",
        "        if perm[i] % pos != 0 and pos % perm[i] != 0:",
        "            ok = False",
        "            break",
        "    if ok: count += 1",
        "return count",
      ],
      code: `from itertools import permutations
def count_arrangement(n):
    count = 0
    for perm in permutations(range(1, n + 1)):
        ok = True
        for i in range(n):
            pos = i + 1
            if perm[i] % pos != 0 and pos % perm[i] != 0:
                ok = False
                break
        if ok:
            count += 1
    return count`,
      steps: [
        {
          title: "Try all 2! permutations",
          body:
            "The literal definition: enumerate every permutation of `1..n` and test the divisibility rule at every position. For `n = 2` there are only two orders to try: `[1, 2]` and `[2, 1]`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "count", value: "0" },
                { name: "orders", value: "2! = 2" },
              ],
            },
            { kind: "array", label: "numbers to place", values: [1, 2] },
          ],
        },
        {
          title: "perm [1, 2], pos 1: 1 % 1 = 0",
          body:
            "Check position by position. At `i = 0` the position is `pos = 1` and the value is 1. `1 % 1 = 0`, so the first test already passes - the OR short-circuits.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2],
              states: { 0: "active" },
              pointers: [{ name: "pos", index: 0 }],
            },
            {
              kind: "calc",
              label: "value % pos",
              left: "1",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → divisible",
            },
          ],
        },
        {
          title: "perm [1, 2], pos 2: 2 % 2 = 0",
          body:
            "At `i = 1`, `pos = 2` and the value is 2: `2 % 2 = 0` → divisible. Every position passed, so this permutation is beautiful.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "pos", index: 1 }],
            },
            {
              kind: "calc",
              label: "value % pos",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → divisible",
            },
          ],
        },
        {
          title: "Survives → count = 1",
          body: "`ok` is still True after the loop, so `count` becomes 1.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2],
              states: { 0: "found", 1: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "perm [2, 1], pos 1: 2 % 1 = 0",
          body:
            "Second permutation `[2, 1]`. At `pos = 1` every integer is divisible by 1: `2 % 1 = 0` → pass.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [2, 1],
              states: { 0: "active" },
              pointers: [{ name: "pos", index: 0 }],
            },
            {
              kind: "calc",
              label: "value % pos",
              left: "2",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → divisible",
            },
          ],
        },
        {
          title: "perm [2, 1], pos 2: 1 % 2 = 1, but 2 % 1 = 0",
          body:
            "At `pos = 2` with value 1 the first test fails: `1 % 2 = 1 ≠ 0`. But the rule is an OR - also check the other direction: `pos % value = 2 % 1 = 0`. It passes, so the position is fine.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [2, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "pos", index: 1 }],
            },
            {
              kind: "calc",
              label: "value % pos",
              left: "1",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "≠ 0 → try the other direction",
            },
            {
              kind: "calc",
              label: "pos % value",
              left: "2",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "second test passes",
            },
          ],
        },
        {
          title: "count = 2 → return",
          body:
            "Both permutations survive, so the answer is 2. The cost is `n!` permutations times `n` checks - fine for n = 2, hopeless for n = 15.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [2, 1],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n! · n) time" },
          ],
        },
      ],
    },
    {
      id: "backtracking",
      name: "Backtracking + pruning",
      tagline: "Fill positions from n down to 1 and abandon a branch the moment a number fails divisibility.",
      time: "O(n!) worst case",
      space: "O(n)",
      pseudocode: [
        "def dfs(pos, arr):            # arr[0..pos-1] = unused numbers",
        "    if pos == 0: return 1",
        "    count = 0",
        "    for i in range(pos):",
        "        if arr[i] % pos == 0 or pos % arr[i] == 0:",
        "            swap arr[i] with arr[pos-1]",
        "            count += dfs(pos - 1, arr)",
        "            swap back",
        "    return count",
        "return dfs(n, [1..n])",
      ],
      code: `def count_arrangement(n):
    def dfs(pos, arr):
        if pos == 0:
            return 1
        count = 0
        for i in range(pos):
            if arr[i] % pos == 0 or pos % arr[i] == 0:
                arr[i], arr[pos - 1] = arr[pos - 1], arr[i]
                count += dfs(pos - 1, arr)
                arr[i], arr[pos - 1] = arr[pos - 1], arr[i]
        return count
    return dfs(n, list(range(1, n + 1)))`,
      steps: [
        {
          title: "Fill position 2 first, pruning early",
          body:
            "Rather than build a whole permutation and judge it, decide one position at a time and abandon a branch the moment a number cannot sit there. Positions are filled from `n` down to 1; `arr[0..pos-1]` holds the numbers not placed yet.\n\nStart with `dfs(pos = 2, arr = [1, 2])`: who can occupy position 2?",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "pos=2 · arr=[1, 2]", state: "active" }],
            },
            {
              kind: "array",
              label: "arr",
              values: [1, 2],
              indexLabels: ["pos 1", "pos 2"],
              caption: "candidates for the remaining positions",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "1 at position 2: 1 % 2 = 1, but 2 % 1 = 0",
          body:
            "Try `arr[0] = 1` at position 2. Compute both remainders: `1 % 2 = 1` fails, `2 % 1 = 0` passes.\n\nOne pass is enough for the OR, so 1 is allowed at position 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "pos=2 · arr=[1, 2]", state: "active" }],
            },
            {
              kind: "array",
              label: "arr",
              values: [1, 2],
              indexLabels: ["pos 1", "pos 2"],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              label: "value % pos",
              left: "1",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "≠ 0 → not divisible",
            },
            {
              kind: "calc",
              label: "pos % value",
              left: "2",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "divisible → allowed",
            },
          ],
        },
        {
          title: "Swap 1 into the position-2 slot",
          body:
            "The swap exchanges `arr[0]` with `arr[pos-1] = arr[1]`: `arr` becomes `[2, 1]`. Now 1 is committed to position 2 and 2 is the only candidate left for position 1.\n\nRecurse: `dfs(1, [2, 1])`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=1 · arr=[2, 1]", state: "active" },
                { name: "dfs", args: "pos=2 · arr=[1, 2]", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "arr",
              values: [2, 1],
              indexLabels: ["pos 1", "pos 2"],
              states: { 1: "found" },
              caption: "1 is fixed in the position-2 slot",
            },
          ],
        },
        {
          title: "2 at position 1: 2 % 1 = 0",
          body:
            "In the new frame only `arr[0] = 2` is a candidate for position 1. `2 % 1 = 0` → always divisible, so place it.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=1 · arr=[2, 1]", state: "active" },
                { name: "dfs", args: "pos=2 · arr=[1, 2]", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "arr",
              values: [2, 1],
              indexLabels: ["pos 1", "pos 2"],
              states: { 0: "active", 1: "found" },
            },
            {
              kind: "calc",
              label: "value % pos",
              left: "2",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "divisible → place",
            },
          ],
        },
        {
          title: "pos = 0 → a complete arrangement",
          body:
            "After placing 2, the recursion reaches `pos = 0`: nothing left to place, so it returns 1. The parent frame adds that 1 to its count.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=0 · arr=[2, 1]", state: "returning" },
                { name: "dfs", args: "pos=1 · arr=[2, 1]", state: "waiting" },
                { name: "dfs", args: "pos=2 · arr=[1, 2]", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "returned", value: "1" },
                { name: "count (pos 1)", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Backtrack, then try 2 at position 2",
          body:
            "The frame returns, the swap is undone (`arr` is `[1, 2]` again), and the position-2 loop moves to `i = 1`. Candidate `arr[1] = 2`: compute `2 % 2 = 0` → valid.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "pos=2 · arr=[1, 2] · i=1", state: "active" }],
            },
            {
              kind: "array",
              label: "arr",
              values: [1, 2],
              indexLabels: ["pos 1", "pos 2"],
              states: { 0: "muted", 1: "active" },
            },
            {
              kind: "calc",
              label: "value % pos",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "divisible → place",
            },
          ],
        },
        {
          title: "Position 1 gets 1: 1 % 1 = 0 → count = 2",
          body:
            "Swap 2 into the position-2 slot and recurse `dfs(1, [1, 2])`. Candidate 1 at position 1 passes `1 % 1 = 0`, `pos = 0` returns 1, and the top-level count becomes `1 + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "pos=1 · arr=[1, 2]", state: "active" },
                { name: "dfs", args: "pos=2 · arr=[1, 2]", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "arr",
              values: [1, 2],
              indexLabels: ["pos 1", "pos 2"],
              states: { 1: "found" },
            },
            {
              kind: "calc",
              label: "value % pos",
              left: "1",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "divisible → place",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "The search tree is exhausted and both arrangements were counted. Branches that fail divisibility are cut immediately, so far fewer than `n!` nodes are visited - though the worst-case bound is still O(n!).",
          pseudoLine: 10,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "backtracking with divisibility pruning" }],
        },
      ],
    },
    {
      id: "bitmask-dp",
      name: "Bitmask DP",
      tagline: "The set of used numbers is the whole state: dp[mask] counts the ways to fill the first popcount positions.",
      time: "O(2ⁿ · n)",
      space: "O(2ⁿ)",
      pseudocode: [
        "dp = [0] * (1 << n)",
        "dp[0] = 1                        # empty mask: one way",
        "for mask in 0..(1 << n) - 1:",
        "    pos = popcount(mask) + 1      # next position to fill",
        "    if pos > n: continue",
        "    for num in 1..n:",
        "        if num is already in mask: continue",
        "        if num % pos == 0 or pos % num == 0:",
        "            dp[mask | bit(num)] += dp[mask]",
        "return dp[(1 << n) - 1]",
      ],
      code: `def count_arrangement(n):
    dp = [0] * (1 << n)
    dp[0] = 1
    for mask in range(1 << n):
        pos = bin(mask).count("1") + 1
        if pos > n:
            continue
        for num in range(1, n + 1):
            if mask >> (num - 1) & 1:
                continue
            if num % pos == 0 or pos % num == 0:
                dp[mask | 1 << (num - 1)] += dp[mask]
    return dp[(1 << n) - 1]`,
      steps: [
        {
          title: "dp[mask]: the used set is the whole state",
          body:
            "The recursion re-solves identical situations. Notice that the used numbers fully determine the next position: if `mask` contains `k` numbers, they fill positions `1..k`, so the next position is `k + 1`.\n\n`dp[mask]` = number of ways to fill those positions with exactly those numbers. Base case: `dp[0] = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "dp (n = 2)",
              entries: [
                { key: "00", value: "1", state: "new" },
                { key: "01", value: "0" },
                { key: "10", value: "0" },
                { key: "11", value: "0" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "masks", value: "2² = 4" },
              ],
            },
          ],
        },
        {
          title: "mask 00 → pos 1: 1 % 1 = 0",
          body:
            "Process masks in increasing order. `mask = 00` has popcount 0, so position 1 is next. Candidate 1 passes `1 % 1 = 0` → `dp[01] += dp[00] = 1`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "00", value: "1", state: "active" },
                { key: "01", value: "1", state: "new" },
                { key: "10", value: "0" },
                { key: "11", value: "0" },
              ],
            },
            {
              kind: "calc",
              label: "num % pos",
              left: "1",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "divisible → add dp[00]",
            },
          ],
        },
        {
          title: "mask 00 → pos 1: 2 % 1 = 0",
          body:
            "Candidate 2 also passes `2 % 1 = 0`, so `dp[10] += dp[00] = 1`. Position 1 accepts everything - that is why both one-number masks hold 1.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "00", value: "1" },
                { key: "01", value: "1" },
                { key: "10", value: "1", state: "new" },
                { key: "11", value: "0" },
              ],
            },
            {
              kind: "calc",
              label: "num % pos",
              left: "2",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "divisible → add dp[00]",
            },
          ],
        },
        {
          title: "mask 01 → pos 2: 2 % 2 = 0",
          body:
            "`mask = 01` uses only 1, so position 2 is next and 2 is the only candidate: `2 % 2 = 0` → `dp[11] += dp[01] = 1`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "00", value: "1" },
                { key: "01", value: "1", state: "active" },
                { key: "10", value: "1" },
                { key: "11", value: "1", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "num % pos",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "divisible → add dp[01]",
            },
          ],
        },
        {
          title: "mask 10 → pos 2: 1 % 2 = 1, but 2 % 1 = 0",
          body:
            "`mask = 10` uses only 2, so position 2 gets candidate 1. The first test fails (`1 % 2 = 1`), the second passes (`2 % 1 = 0`) → `dp[11] += dp[10]`, so `dp[11]` becomes `1 + 1 = 2`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "00", value: "1" },
                { key: "01", value: "1" },
                { key: "10", value: "1", state: "active" },
                { key: "11", value: "2", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "num % pos",
              left: "1",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "≠ 0 → try the other direction",
            },
            {
              kind: "calc",
              label: "pos % num",
              left: "2",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "divisible → add dp[10]",
            },
          ],
        },
        {
          title: "mask 11: pos 3 > n → skip",
          body:
            "`mask = 11` has two numbers used, so `pos = 3` - there is no position 3 when `n = 2`. The `continue` skips the mask.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "00", value: "1" },
                { key: "01", value: "1" },
                { key: "10", value: "1" },
                { key: "11", value: "2", state: "active" },
              ],
            },
            {
              kind: "calc",
              label: "pos vs n",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdictText: "past the last position → skip",
            },
          ],
        },
        {
          title: "Return dp[11] = 2",
          body:
            "The full mask holds the number of complete arrangements: 2. Every mask is processed once with at most n candidates, so the bound is `O(2ⁿ · n)` - guaranteed, regardless of how the pruning happens to behave.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "dp (final)",
              entries: [
                { key: "00", value: "1" },
                { key: "01", value: "1" },
                { key: "10", value: "1" },
                { key: "11", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(2ⁿ · n) time · O(2ⁿ) space" },
          ],
        },
      ],
    },
  ],
};
