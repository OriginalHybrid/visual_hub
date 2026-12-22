import type { Lesson } from "../../lib/types";

export const diceRollSimulation: Lesson = {
  question: 1223,
  statement:
    "You roll a fair six-sided die `n` times. Face `i` (1-indexed) may not appear more than `rollMax[i-1]` times in a row. Return the number of distinct sequences of `n` rolls, modulo 10⁹ + 7.",
  example: {
    input: "n = 2, rollMax = [1,1,2,2,2,3]",
    output: "34",
    explanation:
      "With two rolls there are 36 ordered pairs; only (1,1) and (2,2) break the limit, because faces 1 and 2 may appear at most once in a row. 36 − 2 = 34.",
  },
  tags: ["Dynamic Programming", "Array"],
  approaches: [
    {
      id: "enumerate",
      name: "Enumerate every sequence",
      tagline: "Generate all 6ⁿ roll sequences and keep the ones whose runs fit the limits.",
      time: "O(6ⁿ · n)",
      space: "O(n)",
      pseudocode: [
        "count = 0",
        "for rolls in all 6ⁿ sequences:",
        "    ok = True",
        "    run = 1",
        "    for i in 1..n-1:",
        "        run = run + 1 if rolls[i] == rolls[i-1] else 1",
        "        if run > rollMax[rolls[i] - 1]: ok = False; break",
        "    if ok: count += 1",
        "return count",
      ],
      code: `from itertools import product
def die_simulator(n, rollMax):
    count = 0
    for rolls in product(range(1, 7), repeat=n):
        ok = True
        run = 1
        for i in range(1, n):
            if rolls[i] == rolls[i - 1]:
                run += 1
            else:
                run = 1
            if run > rollMax[rolls[i] - 1]:
                ok = False
                break
        if ok:
            count += 1
    return count`,
      steps: [
        {
          title: "6ⁿ sequences to test",
          body:
            "For n = 2 there are `6 × 6 = 36` ordered pairs. The brute force simply lists them all and checks each one's runs against `rollMax`.\n\nThis is only a teaching size - n can be 5000, where 6ⁿ is astronomically large.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "n = 2", left: "6", op: "×", right: "6", result: "36" },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Test (1, 1): the run grows",
          body:
            "First sequence: `rolls = (1, 1)`. `run` starts at 1 for the first die. At `i = 1` the dice are equal, so `run = 1 + 1 = 2`.\n\nCompute the run first - the limit check comes next.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "rolls",
              values: [1, 1],
              states: { 0: "active", 1: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "run", value: "2" },
              ],
            },
          ],
        },
        {
          title: "2 > 1 → discard",
          body:
            "Face 1 has `rollMax[0] = 1`. `run = 2 > 1`, so `ok = False` and the pair is thrown away. `count` stays 0.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "rolls",
              values: [1, 1],
              states: { 0: "out", 1: "out" },
            },
            {
              kind: "calc",
              label: "run vs rollMax[0]",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdict: "too-big",
              verdictText: "double 1 is forbidden",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Test (1, 2): faces differ",
          body:
            "Next pair `(1, 2)`: `rolls[1] = 2 != rolls[0] = 1`, so the run resets to 1. `1 > rollMax[1] = 1` is False → valid. `count = 1`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "rolls",
              values: [1, 2],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "calc",
              label: "run vs rollMax[1]",
              left: "1",
              op: ">",
              right: "1",
              result: "False",
              verdict: "match",
              verdictText: "run 1 is always allowed",
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Test (2, 2): also forbidden",
          body:
            "`(2, 2)`: run 2, and `rollMax[1] = 1` → discard. Faces 1 and 2 are the only faces limited to one roll. At this point 7 pairs were seen and 6 were valid.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "rolls",
              values: [2, 2],
              states: { 0: "out", 1: "out" },
            },
            {
              kind: "calc",
              label: "run vs rollMax[1]",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdict: "too-big",
              verdictText: "double 2 is forbidden",
            },
            { kind: "vars", items: [{ name: "count", value: "6" }] },
          ],
        },
        {
          title: "Test (6, 6): allowed",
          body:
            "`(6, 6)`: run 2, but `rollMax[5] = 3`. `2 > 3` is False → valid. This is the last pair, so `count` becomes 34.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "rolls",
              values: [6, 6],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "calc",
              label: "run vs rollMax[5]",
              left: "2",
              op: ">",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "2 ≤ 3 → allowed",
            },
            { kind: "vars", items: [{ name: "count", value: "34" }] },
          ],
        },
        {
          title: "34 valid sequences",
          body:
            "Only two pairs fail: `(1,1)` and `(2,2)`. Every other pair either uses two different faces (run 1) or doubles a face that allows it. `36 − 2 = 34`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "all 36 pairs",
              rows: [
                ["no", "ok", "ok", "ok", "ok", "ok"],
                ["ok", "no", "ok", "ok", "ok", "ok"],
                ["ok", "ok", "ok", "ok", "ok", "ok"],
                ["ok", "ok", "ok", "ok", "ok", "ok"],
                ["ok", "ok", "ok", "ok", "ok", "ok"],
                ["ok", "ok", "ok", "ok", "ok", "ok"],
              ],
              states: { "0,0": "out", "1,1": "out" },
              caption: "row = first roll, column = second roll",
            },
            { kind: "calc", left: "36", op: "−", right: "2", result: "34" },
            { kind: "answer", label: "return", value: "34" },
          ],
        },
      ],
    },
    {
      id: "dp-last-run",
      name: "DP over last face and run",
      tagline: "Count sequences by how they end: which face was last and how long its run is.",
      time: "O(n · 6 · m · 6)",
      space: "O(6 · m)",
      pseudocode: [
        "dp[face][run] = ways to end with `run` copies of `face`",
        "dp[i][1] = 1 for every face",
        "repeat n-1 times:",
        "    new_dp = zeros",
        "    for (i, r) in all states:",
        "        for next face j:",
        "            if j == i and r < rollMax[i]: new_dp[j][r+1] += dp[i][r]",
        "            if j != i: new_dp[j][1] += dp[i][r]",
        "    dp = new_dp",
        "return sum of all dp",
      ],
      code: `def die_simulator(n, rollMax):
    MOD = 10**9 + 7
    dp = [[0] * (rollMax[i] + 1) for i in range(6)]
    for i in range(6):
        dp[i][1] = 1
    for _ in range(n - 1):
        new_dp = [[0] * (rollMax[i] + 1) for i in range(6)]
        for i in range(6):
            for r in range(1, rollMax[i] + 1):
                for j in range(6):
                    if j == i:
                        if r + 1 <= rollMax[j]:
                            new_dp[j][r + 1] = (new_dp[j][r + 1] + dp[i][r]) % MOD
                    else:
                        new_dp[j][1] = (new_dp[j][1] + dp[i][r]) % MOD
        dp = new_dp
    return sum(sum(row) for row in dp) % MOD`,
      steps: [
        {
          title: "Start after one roll",
          body:
            "`dp[face][run]` counts sequences that end with `run` copies of `face`. After one roll every face has exactly one sequence with run 1, so column 1 is all ones.\n\nRows are faces 1-6; columns are run lengths 1-3 (the largest `rollMax`). A dot means that run is impossible for that face.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dp after 1 roll",
              rows: [
                ["1", "·", "·"],
                ["1", "·", "·"],
                ["1", "0", "·"],
                ["1", "0", "·"],
                ["1", "0", "·"],
                ["1", "0", "0"],
              ],
              states: { "0,0": "active", "1,0": "active", "2,0": "active", "3,0": "active", "4,0": "active", "5,0": "active" },
              caption: "row = face 1-6, column = run length 1-3",
            },
            { kind: "vars", items: [{ name: "total", value: "6" }] },
          ],
        },
        {
          title: "Face 1: extend 1 → 2?",
          body:
            "Now add a second roll. From a state `(i, r)` the next die either matches `i` (run grows) or differs (run resets to 1).\n\nTake `(1, 1)`: extending gives run `1 + 1 = 2`, but face 1 allows `rollMax[0] = 1`. `2 > 1` → not allowed, nothing is written.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp after 1 roll",
              rows: [
                ["1", "·", "·"],
                ["1", "·", "·"],
                ["1", "0", "·"],
                ["1", "0", "·"],
                ["1", "0", "·"],
                ["1", "0", "0"],
              ],
              states: { "0,0": "active", "0,1": "out" },
              caption: "reading (face 1, run 1) · extending would need run 2",
            },
            {
              kind: "calc",
              label: "extended run vs limit",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdict: "too-big",
              verdictText: "face 1 cannot repeat",
            },
          ],
        },
        {
          title: "Face 3: extend 1 → 2 is allowed",
          body:
            "`rollMax[2] = 2` for face 3, so `2 > 2` is False: `new_dp[3][2] += 1`. Face 3 may appear twice in a row.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp after 1 roll",
              rows: [
                ["1", "·", "·"],
                ["1", "·", "·"],
                ["1", "0", "·"],
                ["1", "0", "·"],
                ["1", "0", "·"],
                ["1", "0", "0"],
              ],
              states: { "2,0": "active" },
              caption: "reading (face 3, run 1)",
            },
            {
              kind: "calc",
              label: "extended run vs limit",
              left: "2",
              op: ">",
              right: "2",
              result: "False",
              verdict: "match",
              verdictText: "run 2 is allowed",
            },
            { kind: "vars", items: [{ name: "new_dp[3][2]", value: "1" }] },
          ],
        },
        {
          title: "Face 6: extend to run 2",
          body:
            "`rollMax[5] = 3` for face 6: run 2 is fine, so `new_dp[6][2] = 1`. Run 3 is not reachable yet - no sequence of length 2 has three equal rolls.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp after 1 roll",
              rows: [
                ["1", "·", "·"],
                ["1", "·", "·"],
                ["1", "0", "·"],
                ["1", "0", "·"],
                ["1", "0", "·"],
                ["1", "0", "0"],
              ],
              states: { "5,0": "active" },
              caption: "reading (face 6, run 1)",
            },
            {
              kind: "calc",
              label: "extended run vs limit",
              left: "2",
              op: ">",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "2 ≤ 3 → allowed",
            },
            { kind: "vars", items: [{ name: "new_dp[6][2]", value: "1" }] },
          ],
        },
        {
          title: "Changing face: reset to run 1",
          body:
            "For a different face `j != i` the run resets: `new_dp[j][1] += dp[i][1]`. Take `j = 2`: the previous face can be 1, 3, 4, 5 or 6 - five sources, each contributing 1 → `new_dp[2][1] = 5`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "previous faces ≠ 2",
              values: [1, 3, 4, 5, 6],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
              caption: "each contributes dp[i][1] = 1",
            },
            {
              kind: "vars",
              items: [
                { name: "sources", value: "5" },
                { name: "new_dp[2][1]", value: "5" },
              ],
            },
          ],
        },
        {
          title: "The second-roll table",
          body:
            "Every face receives 5 from resets, and faces 3-6 also keep their one extended sequence. Total: `5 + 5 + 6 + 6 + 6 + 6 = 34`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "dp after 2 rolls",
              rows: [
                ["5", "·", "·"],
                ["5", "·", "·"],
                ["5", "1", "·"],
                ["5", "1", "·"],
                ["5", "1", "·"],
                ["5", "1", "0"],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "found", "3,0": "found", "4,0": "found", "5,0": "found", "2,1": "found", "3,1": "found", "4,1": "found", "5,1": "found" },
              caption: "sum of all cells = 34",
            },
            { kind: "answer", label: "return", value: "34", sub: "O(n · 6 · m · 6) time · O(6 · m) space" },
          ],
        },
      ],
    },
    {
      id: "dp-aggregate",
      name: "Aggregate DP with face sums",
      tagline: "Keep a running total per face so a face change is one subtraction instead of a loop over all states.",
      time: "O(n · 6 · m)",
      space: "O(6 · m)",
      pseudocode: [
        "dp[face][run], face_sum[face] = sum of dp[face], total = sum of face_sum",
        "initialize dp[i][1] = 1, face_sum[i] = 1, total = 6",
        "repeat n-1 times:",
        "    for each next face j:",
        "        new_dp[j][1] = total - face_sum[j]   # previous face was not j",
        "        new_dp[j][r+1] = dp[j][r] for r < rollMax[j]",
        "        face_sum[j] = sum(new_dp[j])",
        "        new_total += face_sum[j]",
        "    dp, total = new_dp, new_total",
        "return total",
      ],
      code: `def die_simulator(n, rollMax):
    MOD = 10**9 + 7
    dp = [[0] * (rollMax[i] + 1) for i in range(6)]
    for i in range(6):
        dp[i][1] = 1
    face_sum = [1] * 6
    total = 6
    for _ in range(n - 1):
        new_dp = [[0] * (rollMax[i] + 1) for i in range(6)]
        new_total = 0
        for j in range(6):
            new_dp[j][1] = (total - face_sum[j]) % MOD
            for r in range(1, rollMax[j]):
                new_dp[j][r + 1] = dp[j][r]
            face_sum[j] = sum(new_dp[j]) % MOD
            new_total = (new_total + face_sum[j]) % MOD
        dp, total = new_dp, new_total
    return total`,
      steps: [
        {
          title: "Track the total per face",
          body:
            "The plain DP spends a loop over all states just to reset runs. But `new_dp[j][1]` is simply *every sequence that did not end in j*: `total - face_sum[j]`.\n\nInitialize: after one roll `face_sum = [1, 1, 1, 1, 1, 1]` and `total = 6`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp after 1 roll",
              rows: [
                ["1", "·", "·"],
                ["1", "·", "·"],
                ["1", "0", "·"],
                ["1", "0", "·"],
                ["1", "0", "·"],
                ["1", "0", "0"],
              ],
              caption: "row = face 1-6, column = run length 1-3",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "6" },
                { name: "face_sum", value: "[1, 1, 1, 1, 1, 1]" },
              ],
            },
          ],
        },
        {
          title: "Face 1: 6 − 1 = 5",
          body:
            "For `j = 1`: `new_dp[1][1] = total - face_sum[1] = 6 - 1 = 5`. Those are the sequences whose previous face was 2, 3, 4, 5 or 6.\n\nThe extension loop is empty because face 1 has `rollMax[0] = 1`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "new_dp[1][1]",
              left: "6",
              op: "−",
              right: "1",
              result: "5",
            },
            {
              kind: "matrix",
              label: "new_dp",
              rows: [
                ["5", "·", "·"],
                ["0", "·", "·"],
                ["0", "0", "·"],
                ["0", "0", "·"],
                ["0", "0", "·"],
                ["0", "0", "0"],
              ],
              states: { "0,0": "found" },
            },
            { kind: "vars", items: [{ name: "face_sum[1]", value: "5" }] },
          ],
        },
        {
          title: "Face 3: reset 5, extend 1",
          body:
            "`new_dp[3][1] = 6 − 1 = 5`. Extension: `r = 1 < rollMax[2] = 2` → `new_dp[3][2] = dp[3][1] = 1`.\n\nSo `face_sum[3] = 5 + 1 = 6`.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "new_dp[3][1]",
              left: "6",
              op: "−",
              right: "1",
              result: "5",
            },
            {
              kind: "matrix",
              label: "new_dp",
              rows: [
                ["5", "·", "·"],
                ["5", "·", "·"],
                ["5", "1", "·"],
                ["0", "0", "·"],
                ["0", "0", "·"],
                ["0", "0", "0"],
              ],
              states: { "2,0": "found", "2,1": "found" },
            },
            { kind: "vars", items: [{ name: "face_sum[3]", value: "5 + 1 = 6" }] },
          ],
        },
        {
          title: "Face 6: reset 5, extend 1",
          body:
            "`new_dp[6][1] = 5`. The extension runs for `r = 1` and `r = 2`: `new_dp[6][2] = dp[6][1] = 1`, `new_dp[6][3] = dp[6][2] = 0`.\n\n`face_sum[6] = 5 + 1 + 0 = 6`.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "new_dp",
              rows: [
                ["5", "·", "·"],
                ["5", "·", "·"],
                ["5", "1", "·"],
                ["5", "1", "·"],
                ["5", "1", "·"],
                ["5", "1", "0"],
              ],
              states: { "5,0": "found", "5,1": "found", "5,2": "visited" },
            },
            { kind: "vars", items: [{ name: "face_sum[6]", value: "5 + 1 + 0 = 6" }] },
          ],
        },
        {
          title: "Sum the face totals",
          body:
            "Every `face_sum[j]` is added to `new_total`: `5 + 5 + 6 + 6 + 6 + 6 = 34`. Same answer as the plain DP, but each face costs O(m) instead of O(6 · m).",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "face_sum",
              entries: [
                { key: "1", value: "5", state: "found" },
                { key: "2", value: "5", state: "found" },
                { key: "3", value: "6", state: "found" },
                { key: "4", value: "6", state: "found" },
                { key: "5", value: "6", state: "found" },
                { key: "6", value: "6", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "34" }] },
          ],
        },
        {
          title: "Return total = 34",
          body:
            "After the last roll `total` already holds the sum of every state, so the answer is returned directly - no final scan of the table.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "34", sub: "O(n · 6 · m) time · O(6 · m) space" }],
        },
      ],
    },
  ],
};
