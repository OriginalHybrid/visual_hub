import type { Lesson } from "../../lib/types";

export const numberOfDiceRolls: Lesson = {
  question: 1155,
  statement:
    "You have `n` dice, each with `k` faces numbered `1..k`. Return the number of ways the dice can land so the faces add up to `target`, modulo `10⁹ + 7`. Two rolls are different when at least one die shows a different face.",
  example: {
    input: "n = 2, k = 6, target = 7",
    output: "6",
    explanation: "(1,6), (2,5), (3,4), (4,3), (5,2), (6,1) - six ordered pairs.",
  },
  tags: ["Dynamic Programming", "Recursion", "Memoization"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Try every face of the next die and add up the branches that land exactly on the target.",
      time: "O(kⁿ)",
      space: "O(n)",
      pseudocode: [
        "roll(dice, left):",
        "    if dice == 0: return 1 if left == 0 else 0",
        "    ways = 0",
        "    for face in 1 .. k:",
        "        ways += roll(dice - 1, left - face)",
        "    return ways",
        "return roll(n, target)",
      ],
      code: `def num_rolls(n, k, target):
    def roll(dice, left):
        if dice == 0:
            return 1 if left == 0 else 0
        ways = 0
        for face in range(1, k + 1):
            ways += roll(dice - 1, left - face)
        return ways
    return roll(n, target)`,
      steps: [
        {
          title: "Start: roll(2, 7)",
          body:
            "Each die shows a face from 1 to k, so every complete roll is one leaf of a huge tree. `roll(dice, left)` returns how many ways `dice` more dice can add up to `left`.\n\nFirst call: 2 dice must reach 7.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "roll(2, 7)", args: "left = 7", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "k", value: "6" },
                { name: "target", value: "7" },
              ],
            },
          ],
        },
        {
          title: "First die = 1 → need 6 more",
          body:
            "The loop takes `face = 1` first: the first die shows 1, so the remaining die must make `7 - 1 = 6`. That is the call `roll(1, 6)`.\n\nThe parent frame pauses while the child runs.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "7", op: "−", right: "1", result: "6" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "roll(1, 6)", args: "left = 6", state: "active" },
                { name: "roll(2, 7)", args: "face = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: 6 − 6 = 0 → 1",
          body:
            "Inside `roll(1, 6)` the loop tries faces 1..6, calling `roll(0, 6 - face)`. With no dice left the only way to succeed is `left == 0`.\n\nOnly `face = 6` gives `6 - 6 = 0` → returns 1. The other faces leave a positive remainder → 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              left: "6",
              op: "−",
              right: "6",
              result: "0",
              verdict: "match",
              verdictText: "no dice left and nothing left → returns 1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "roll(0, 0)", args: "base case", state: "active" },
                { name: "roll(1, 6)", args: "face = 6", state: "waiting" },
                { name: "roll(2, 7)", args: "face = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "roll(1, 6) returns 1",
          body:
            "Five faces returned 0 and one returned 1, so `ways = 1`: exactly one way for the last die to finish a target of 6.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "branches of roll(1, 6)",
              entries: [
                { key: "face 1..5", value: "0" },
                { key: "face 6", value: "1", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "ways", value: "1" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "roll(1, 6)", args: "returns 1", state: "returning" },
                { name: "roll(2, 7)", args: "face = 1 done", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Every first face contributes one",
          body:
            "Back at the root, `face = 2` calls `roll(1, 5)`, `face = 3` calls `roll(1, 4)` ... each of those also has exactly one winning last face.\n\nSo the six branches add `1 + 1 + 1 + 1 + 1 + 1 = 6` - the six ordered pairs.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "roll(2, 7) branches",
              entries: [
                { key: "roll(1, 6)", value: "1" },
                { key: "roll(1, 5)", value: "1" },
                { key: "roll(1, 4)", value: "1" },
                { key: "roll(1, 3)", value: "1" },
                { key: "roll(1, 2)", value: "1" },
                { key: "roll(1, 1)", value: "1" },
              ],
            },
            { kind: "calc", left: "6 faces", op: "×", right: "1 way each", result: "6" },
          ],
        },
        {
          title: "Return 6 - and count the leaves",
          body:
            "The answer is 6, but the tree enumerated every combination - `kⁿ = 6² = 36` leaves - to find it. With n = 30 dice that is 6³⁰ calls, hopeless.\n\nCaching repeated subproblems fixes exactly that.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "6", op: "^", right: "2", result: "36", verdictText: "combinations explored for n = 2" },
            { kind: "answer", label: "return", value: "6", sub: "the six ordered pairs" },
          ],
        },
      ],
    },
    {
      id: "memo-recursion",
      name: "Recursion + memo",
      tagline: "Same tree, but every (dice, left) state is solved once and remembered.",
      time: "O(n · k · target)",
      space: "O(n · target)",
      pseudocode: [
        "memo = {}",
        "roll(dice, left):",
        "    if (dice, left) in memo: return memo[(dice, left)]",
        "    if dice == 0:",
        "        ways = 1 if left == 0 else 0",
        "    else:",
        "        ways = 0",
        "        for face in 1 .. k:",
        "            ways += roll(dice - 1, left - face)",
        "    memo[(dice, left)] = ways",
        "    return ways",
        "return roll(n, target)",
      ],
      code: `def num_rolls(n, k, target):
    memo = {}
    def roll(dice, left):
        if (dice, left) in memo:
            return memo[(dice, left)]
        if dice == 0:
            ways = 1 if left == 0 else 0
        else:
            ways = 0
            for face in range(1, k + 1):
                ways += roll(dice - 1, left - face)
        memo[(dice, left)] = ways
        return ways
    return roll(n, target)`,
      steps: [
        {
          title: "Check the cache first, store last",
          body:
            "Same recursion, one addition: before computing a state, look it up; after computing, save it. A state is `(dice, left)` - everything the result depends on.\n\n`memo` starts empty.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "memo", entries: [], emptyHint: "empty" },
            { kind: "frames", label: "call stack", frames: [{ name: "roll(2, 7)", args: "left = 7", state: "active" }] },
          ],
        },
        {
          title: "Look up (1, 6) → miss",
          body:
            "The root asks for `roll(1, 6)`. Line 4 checks the dictionary: `(1, 6)` is not there yet, so the call has to be computed - but next time it will be free.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "(1, 6) in memo", op: "=", right: "False", result: "compute" },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no hit for (1, 6)" },
          ],
        },
        {
          title: "Solve it - the results get stored",
          body:
            "The six faces call `roll(0, 5) ... roll(0, 0)`. Each base result is written to `memo` on the way out, and finally `memo[(1, 6)] = 1`.\n\nNothing has been reused yet - the cache is just filling.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "memo after roll(1, 6)",
              entries: [
                { key: "(0, 5)", value: "0" },
                { key: "(0, 4)", value: "0" },
                { key: "(0, 3)", value: "0" },
                { key: "(0, 2)", value: "0" },
                { key: "(0, 1)", value: "0" },
                { key: "(0, 0)", value: "1", state: "found" },
                { key: "(1, 6)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Next branch: memo[(0, 4)] → hit",
          body:
            "`roll(1, 5)` starts and its first face asks for `roll(0, 4)` - already solved a moment ago. Line 4 finds it in `memo` and returns 0 instantly: no new frame, no loop.\n\nFive of its six lookups are hits like this one.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "memo[(0, 4)]", op: "=", right: "0", result: "0", verdictText: "returned without recursing" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 5)", value: "0" },
                { key: "(0, 4)", value: "0", state: "found" },
                { key: "(0, 3)", value: "0" },
                { key: "(0, 2)", value: "0" },
                { key: "(0, 1)", value: "0" },
                { key: "(0, 0)", value: "1" },
                { key: "(1, 6)", value: "1" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "roll(1, 5)", args: "face = 1", state: "active" },
                { name: "roll(2, 7)", args: "face = 2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Each state is solved once → 6",
          body:
            "The final cache holds `(1, 1)..(1, 6)` each equal to 1, `(2, 7) = 6` and the base cases in between. Every `(dice, left)` pair is computed at most once.\n\nAt n = 2 that saves little, but at n = 30 the number of states (31 × 501) is tiny next to 30³⁰ leaves.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "memo (dice ≥ 1)",
              entries: [
                { key: "(1, 6)", value: "1" },
                { key: "(1, 5)", value: "1" },
                { key: "(1, 4)", value: "1" },
                { key: "(1, 3)", value: "1" },
                { key: "(1, 2)", value: "1" },
                { key: "(1, 1)", value: "1" },
                { key: "(2, 7)", value: "6", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "6", sub: "O(n · k · target) time · O(n · target) space" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "DP table",
      tagline: "Fill a table of dice × sums: each cell adds the k cells above-left of it.",
      time: "O(n · k · target)",
      space: "O(n · target)",
      pseudocode: [
        "dp = (n + 1) × (target + 1) table of zeros",
        "dp[0][0] = 1",
        "for dice in 1 .. n:",
        "    for s in 1 .. target:",
        "        for face in 1 .. k:",
        "            if s >= face: dp[dice][s] += dp[dice-1][s-face]",
        "        dp[dice][s] %= MOD",
        "return dp[n][target]",
      ],
      code: `def num_rolls(n, k, target):
    MOD = 10**9 + 7
    dp = [[0] * (target + 1) for _ in range(n + 1)]
    dp[0][0] = 1
    for dice in range(1, n + 1):
        for s in range(1, target + 1):
            for face in range(1, k + 1):
                if s >= face:
                    dp[dice][s] += dp[dice - 1][s - face]
            dp[dice][s] %= MOD
    return dp[n][target]`,
      steps: [
        {
          title: "A table of dice × sums",
          body:
            "`dp[d][s]` = ways for `d` dice to show sum `s`. Rows are dice 0..2, columns sums 0..7. Every cell is computed once from the row above - no call tree at all.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["d \\ s", "0", "1", "2", "3", "4", "5", "6", "7"],
                ["0", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["1", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["2", "·", "·", "·", "·", "·", "·", "·", "·"],
              ],
              caption: "rows = dice used · columns = sum so far",
            },
          ],
        },
        {
          title: "Base: dp[0][0] = 1",
          body:
            "Zero dice can only make sum 0 - the empty roll - and there is exactly one of those. Every other cell of row 0 is 0.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["d \\ s", "0", "1", "2", "3", "4", "5", "6", "7"],
                ["0", "1", "0", "0", "0", "0", "0", "0", "0"],
                ["1", "·", "·", "·", "·", "·", "·", "·", "·"],
                ["2", "·", "·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "1,1": "found" },
              caption: "dp[0][0] = 1 - the empty roll",
            },
          ],
        },
        {
          title: "One die, sum 4: dp[1][4]",
          body:
            "For a cell, add the k cells above-left: `dp[1][4] = dp[0][3] + dp[0][2] + dp[0][1] + dp[0][0]`.\n\nFaces 5 and 6 are skipped - `s >= face` fails because 4 - 5 < 0 and 4 - 6 < 0.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["d \\ s", "0", "1", "2", "3", "4", "5", "6", "7"],
                ["0", "1", "0", "0", "0", "0", "0", "0", "0"],
                ["1", "0", "1", "1", "1", "1", "·", "·", "·"],
                ["2", "·", "·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "2,5": "active", "1,4": "compare", "1,3": "compare", "1,2": "compare", "1,1": "compare" },
              caption: "dp[1][4] just written · the four terms highlighted",
            },
            { kind: "calc", left: "dp[0][3]+dp[0][2]+dp[0][1]+dp[0][0]", op: "=", right: "0+0+0+1", result: "1" },
          ],
        },
        {
          title: "One die, sum 7: nothing to add",
          body:
            "`dp[1][7]` sums `dp[0][6] ... dp[0][1]` - all zero, because the only 1 in row 0 sits at sum 0, which no face reaches from 7.\n\nOne die can never show 7 with six faces, so the cell stays 0.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["d \\ s", "0", "1", "2", "3", "4", "5", "6", "7"],
                ["0", "1", "0", "0", "0", "0", "0", "0", "0"],
                ["1", "0", "1", "1", "1", "1", "1", "1", "0"],
                ["2", "·", "·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "2,8": "active", "1,7": "compare", "1,6": "compare", "1,5": "compare", "1,4": "compare", "1,3": "compare", "1,2": "compare" },
              caption: "the guard s >= face skips every term except a valid one",
            },
            { kind: "calc", left: "dp[0][6]+…+dp[0][1]", op: "=", right: "0+0+0+0+0+0", result: "0" },
          ],
        },
        {
          title: "Row 1 complete",
          body:
            "Every sum 1..6 is reachable in exactly one way with one die; 0 and 7 are not. Row 1 = `[0, 1, 1, 1, 1, 1, 1, 0]` - the pattern the next row will slide over.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["d \\ s", "0", "1", "2", "3", "4", "5", "6", "7"],
                ["0", "1", "0", "0", "0", "0", "0", "0", "0"],
                ["1", "0", "1", "1", "1", "1", "1", "1", "0"],
                ["2", "·", "·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "2,2": "found", "2,3": "found", "2,4": "found", "2,5": "found", "2,6": "found", "2,7": "found" },
              caption: "dice = 1 is done · move to dice = 2",
            },
          ],
        },
        {
          title: "Two dice, sum 6: the window slides",
          body:
            "`dp[2][6]` adds the six cells above-left of it, including the 0 at sum 0: `1+1+1+1+1+0 = 5`.\n\nRows are filled left to right, so every term is already final when it is read.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["d \\ s", "0", "1", "2", "3", "4", "5", "6", "7"],
                ["0", "1", "0", "0", "0", "0", "0", "0", "0"],
                ["1", "0", "1", "1", "1", "1", "1", "1", "0"],
                ["2", "0", "0", "1", "2", "3", "4", "5", "·"],
              ],
              states: { "3,7": "active", "2,6": "compare", "2,5": "compare", "2,4": "compare", "2,3": "compare", "2,2": "compare", "2,1": "compare" },
              caption: "dp[2][6] = 5",
            },
            { kind: "calc", left: "dp[1][5]+…+dp[1][0]", op: "=", right: "1+1+1+1+1+0", result: "5" },
          ],
        },
        {
          title: "Two dice, sum 7 → the answer cell",
          body:
            "`dp[2][7] = dp[1][6] + dp[1][5] + dp[1][4] + dp[1][3] + dp[1][2] + dp[1][1] = 1+1+1+1+1+1 = 6`.\n\nThe six 1s are exactly the six ordered pairs that sum to 7.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["d \\ s", "0", "1", "2", "3", "4", "5", "6", "7"],
                ["0", "1", "0", "0", "0", "0", "0", "0", "0"],
                ["1", "0", "1", "1", "1", "1", "1", "1", "0"],
                ["2", "0", "0", "1", "2", "3", "4", "5", "6"],
              ],
              states: { "3,8": "found", "2,7": "compare", "2,6": "compare", "2,5": "compare", "2,4": "compare", "2,3": "compare", "2,2": "compare" },
              caption: "dp[2][7] = 6",
            },
            {
              kind: "calc",
              left: "dp[1][6]+…+dp[1][1]",
              op: "=",
              right: "1+1+1+1+1+1",
              result: "6",
              verdict: "match",
              verdictText: "dp[2][7] = 6",
            },
          ],
        },
        {
          title: "Return dp[2][7] = 6",
          body:
            "The table is complete and the answer sits in the bottom-right corner. Here 6 is far below `10⁹ + 7`, so the modulo changes nothing - it only matters when counts explode.\n\nKeeping just the previous row (or updating one row right-to-left) drops the space to O(target) - the reference solution does exactly that with two rows.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["d \\ s", "0", "1", "2", "3", "4", "5", "6", "7"],
                ["0", "1", "0", "0", "0", "0", "0", "0", "0"],
                ["1", "0", "1", "1", "1", "1", "1", "1", "0"],
                ["2", "0", "0", "1", "2", "3", "4", "5", "6"],
              ],
              states: { "3,8": "found" },
              caption: "bottom-right cell = the answer",
            },
            { kind: "answer", label: "return", value: "6", sub: "O(n · k · target) time" },
          ],
        },
      ],
    },
  ],
};
