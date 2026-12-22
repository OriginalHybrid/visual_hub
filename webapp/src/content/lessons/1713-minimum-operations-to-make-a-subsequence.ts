import type { Lesson } from "../../lib/types";

export const minimumOperationsToMakeASubsequence: Lesson = {
  question: 1713,
  statement:
    "You are given an array `target` of distinct integers and another integer array `arr` that may contain duplicates. In one operation you may insert any integer at any position of `arr`. Return the minimum number of operations needed to make `target` a subsequence of `arr`.",
  example: {
    input: "target = [5, 1, 3], arr = [9, 4, 2, 3, 4]",
    output: "2",
    explanation: "The longest common subsequence is [3], so 3 - 1 = 2 elements of target must be inserted.",
  },
  tags: ["Array", "Hash Table", "Binary Search", "Dynamic Programming"],
  approaches: [
    {
      id: "lcs-table",
      name: "LCS table",
      tagline: "Keep the longest common subsequence, insert everything else - count it with a DP grid.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "m, n = len(target), len(arr)",
        "dp = (m+1) × (n+1) table of zeros",
        "for i in 1 .. m:",
        "    for j in 1 .. n:",
        "        if target[i-1] == arr[j-1]:",
        "            dp[i][j] = dp[i-1][j-1] + 1",
        "        else:",
        "            dp[i][j] = max(dp[i-1][j], dp[i][j-1])",
        "return m - dp[m][n]",
      ],
      code: `def min_operations(target, arr):
    m, n = len(target), len(arr)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if target[i - 1] == arr[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return m - dp[m][n]`,
      steps: [
        {
          title: "Keep the LCS, insert the rest",
          body:
            "Every element of `target` that already appears in `arr` in order can stay. The largest such set is the longest common subsequence (LCS) of `target` and `arr`.\n\nEverything outside it must be inserted, and insertions never disturb the kept order - so `answer = len(target) - LCS` is exactly the minimum. Here the LCS is `[3]`, so 2 insertions are needed.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [5, 1, 3],
              states: { 0: "out", 1: "out", 2: "found" },
            },
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 3, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "out" },
            },
            { kind: "vars", items: [{ name: "m", value: "3" }, { name: "n", value: "5" }, { name: "LCS", value: "1" }] },
          ],
        },
        {
          title: "A grid of prefix pairs",
          body:
            "`dp[i][j]` = LCS of the first `i` values of `target` and the first `j` of `arr`. Row 0 and column 0 stand for empty prefixes, so they are 0.\n\nWe fill row by row; the bottom-right cell ends up holding the LCS length.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "9", "4", "2", "3", "4"],
                ["∅", "0", "0", "0", "0", "0", "0"],
                ["5", "0", "·", "·", "·", "·", "·"],
                ["1", "0", "·", "·", "·", "·", "·"],
                ["3", "0", "·", "·", "·", "·", "·"],
              ],
              caption: "dp[i][j] = LCS of target[:i] and arr[:j]",
            },
          ],
        },
        {
          title: "Compare 5 with 9",
          body:
            "At `dp[1][1]` the two candidates are `target[0] = 5` and `arr[0] = 9`. They differ, so this cell cannot extend a match - it will copy the better of its top and left neighbours.\n\nCompute the comparison first: `5 == 9` is False.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "9", "4", "2", "3", "4"],
                ["∅", "0", "0", "0", "0", "0", "0"],
                ["5", "0", "?", "·", "·", "·", "·"],
                ["1", "0", "·", "·", "·", "·", "·"],
                ["3", "0", "·", "·", "·", "·", "·"],
              ],
              states: { "2,2": "compare", "1,1": "active", "1,2": "muted", "2,1": "muted" },
              caption: "cell = current · diagonal = dp[0][0] · top and left neighbours",
            },
            { kind: "calc", left: "5", op: "==", right: "9", result: "False" },
          ],
        },
        {
          title: "Row 5: all zeros",
          body:
            "5 never appears in `arr`, so no cell of row 1 matches and every one copies `max(top, left)` - all of those are 0.\n\n`dp[1][j] = 0` for every `j`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "dp[1][1]", left: "0", op: "max", right: "0", result: "0" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "9", "4", "2", "3", "4"],
                ["∅", "0", "0", "0", "0", "0", "0"],
                ["5", "0", "0", "0", "0", "0", "0"],
                ["1", "0", "·", "·", "·", "·", "·"],
                ["3", "0", "·", "·", "·", "·", "·"],
              ],
              states: { "2,2": "found", "2,3": "found", "2,4": "found", "2,5": "found", "2,6": "found" },
              caption: "row 5 filled",
            },
          ],
        },
        {
          title: "Compare 1 with 9",
          body:
            "Row 2 handles `target[1] = 1`. Its first comparison is `1` against `arr[0] = 9` - different again.\n\nIn fact 1 never appears in `arr` either, so this whole row will also copy zeros.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "9", "4", "2", "3", "4"],
                ["∅", "0", "0", "0", "0", "0", "0"],
                ["5", "0", "0", "0", "0", "0", "0"],
                ["1", "0", "?", "·", "·", "·", "·"],
                ["3", "0", "·", "·", "·", "·", "·"],
              ],
              states: { "3,2": "compare", "2,1": "muted", "2,2": "muted", "3,1": "muted" },
            },
            { kind: "calc", left: "1", op: "==", right: "9", result: "False" },
          ],
        },
        {
          title: "Row 1: still all zeros",
          body:
            "Every cell of row 2 is `max(top, left) = 0`. After two rows nothing from `[5, 1]` can be kept.\n\nOnly the last row can produce a match now.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "9", "4", "2", "3", "4"],
                ["∅", "0", "0", "0", "0", "0", "0"],
                ["5", "0", "0", "0", "0", "0", "0"],
                ["1", "0", "0", "0", "0", "0", "0"],
                ["3", "0", "·", "·", "·", "·", "·"],
              ],
              states: { "3,2": "found", "3,3": "found", "3,4": "found", "3,5": "found", "3,6": "found" },
              caption: "row 1 filled",
            },
          ],
        },
        {
          title: "Row 3, first cell: 3 vs 9",
          body:
            "Now `target[2] = 3`. At `j = 1` we compare it with `arr[0] = 9`: not equal, so `dp[3][1] = max(dp[2][1], dp[3][0]) = max(0, 0) = 0`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "==", right: "9", result: "False" },
            { kind: "calc", label: "dp[3][1]", left: "0", op: "max", right: "0", result: "0" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "9", "4", "2", "3", "4"],
                ["∅", "0", "0", "0", "0", "0", "0"],
                ["5", "0", "0", "0", "0", "0", "0"],
                ["1", "0", "0", "0", "0", "0", "0"],
                ["3", "0", "0", "·", "·", "·", "·"],
              ],
              states: { "4,2": "found", "3,2": "muted", "4,1": "muted" },
            },
          ],
        },
        {
          title: "j = 2 and j = 3: no match either",
          body:
            "`3` against `arr[1] = 4`: different, so `max(0, 0) = 0`. Then `3` against `arr[2] = 2`: different, and `max(0, 0) = 0` again.\n\nThree cells of the last row are 0 - the next comparison is the interesting one.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "==", right: "4", result: "False" },
            { kind: "calc", label: "dp[3][2]", left: "0", op: "max", right: "0", result: "0" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "9", "4", "2", "3", "4"],
                ["∅", "0", "0", "0", "0", "0", "0"],
                ["5", "0", "0", "0", "0", "0", "0"],
                ["1", "0", "0", "0", "0", "0", "0"],
                ["3", "0", "0", "0", "0", "·", "·"],
              ],
              states: { "4,2": "found", "4,3": "found", "4,4": "found" },
            },
          ],
        },
        {
          title: "Match at last: 3 == 3",
          body:
            "`arr[3] = 3` equals `target[2] = 3`. A match extends the diagonal: `dp[3][4] = dp[2][3] + 1 = 0 + 1 = 1`.\n\nThis 1 is the LCS of `target` and `arr[:4]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "diagonal plus one" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "9", "4", "2", "3", "4"],
                ["∅", "0", "0", "0", "0", "0", "0"],
                ["5", "0", "0", "0", "0", "0", "0"],
                ["1", "0", "0", "0", "0", "0", "0"],
                ["3", "0", "0", "0", "0", "1", "·"],
              ],
              states: { "4,5": "found", "3,4": "compare" },
              caption: "the match comes from the diagonal dp[2][3]",
            },
          ],
        },
        {
          title: "Last cell: max(0, 1) = 1",
          body:
            "`arr[4] = 4` differs from 3, so the last cell copies the best neighbour: `max(dp[2][5], dp[3][4]) = max(0, 1) = 1`.\n\nThe table is complete and the LCS is 1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "0", op: "max", right: "1", result: "1" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "9", "4", "2", "3", "4"],
                ["∅", "0", "0", "0", "0", "0", "0"],
                ["5", "0", "0", "0", "0", "0", "0"],
                ["1", "0", "0", "0", "0", "0", "0"],
                ["3", "0", "0", "0", "0", "1", "1"],
              ],
              states: { "4,6": "found", "3,6": "muted", "4,5": "muted" },
              caption: "dp[3][5] = 1",
            },
          ],
        },
        {
          title: "Answer: 3 - 1 = 2",
          body:
            "`len(target) - LCS = 3 - 1 = 2`. Insert 5 and 1 - for instance `[5, 1, 9, 4, 2, 3, 4]` - and `[5, 1, 3]` is a subsequence.\n\nThe grid costs O(m · n), far too much when both arrays are long. The next approaches avoid filling it.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [5, 1, 3],
              states: { 0: "out", 1: "out", 2: "found" },
            },
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 3, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "out" },
            },
            { kind: "answer", label: "return", value: "2", sub: "3 - LCS 1 · insert 5 and 1" },
          ],
        },
      ],
    },
    {
      id: "mapped-indices-lis-dp",
      name: "Mapped indices + LIS DP",
      tagline: "Replace each kept value by its target index - keeping order becomes staying increasing.",
      time: "O(m + k²)",
      space: "O(k)",
      pseudocode: [
        "pos = {value: i for i, value in enumerate(target)}",
        "seq = [pos[x] for x in arr if x in pos]",
        "dp = [1] * len(seq)          # dp[k] = longest increasing run ending at k",
        "best = 0",
        "for i in range(len(seq)):",
        "    for j in range(i):",
        "        if seq[j] < seq[i]:",
        "            dp[i] = max(dp[i], dp[j] + 1)",
        "    best = max(best, dp[i])",
        "return len(target) - best",
      ],
      code: `def min_operations(target, arr):
    pos = {value: i for i, value in enumerate(target)}
    seq = [pos[x] for x in arr if x in pos]
    dp = [1] * len(seq)
    best = 0
    for i in range(len(seq)):
        for j in range(i):
            if seq[j] < seq[i]:
                dp[i] = max(dp[i], dp[j] + 1)
        best = max(best, dp[i])
    return len(target) - best`,
      steps: [
        {
          title: "Target order becomes numbers",
          body:
            "A kept subsequence must follow `target`'s order. So give every target value its index: `5 → 0`, `1 → 1`, `3 → 2`.\n\nNow checking order is just checking that a list of numbers is increasing.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [5, 1, 3],
              caption: "each cell's index is the number it maps to",
            },
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "5", value: "0", state: "new" },
                { key: "1", value: "1", state: "new" },
                { key: "3", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "arr[0] = 9: not in target",
          body:
            "Walk `arr` from left to right. 9 is not in `pos`, so it can never be part of a common subsequence - skip it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 3, 4],
              states: { 0: "out" },
              pointers: [{ name: "walk", index: 0 }],
            },
            { kind: "hash", label: "pos", entries: [{ key: "5", value: "0" }, { key: "1", value: "1" }, { key: "3", value: "2" }] },
            { kind: "vars", items: [{ name: "x", value: "9" }, { name: "in pos?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "4 and 2 are skipped too",
          body:
            "Neither 4 nor 2 is a target value, so both are dropped. Nothing has been kept yet and `seq` is still empty.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 3, 4],
              states: { 0: "out", 1: "out", 2: "out" },
              pointers: [{ name: "walk", index: 2 }],
            },
            { kind: "array", label: "seq", values: [], caption: "target positions kept so far" },
          ],
        },
        {
          title: "3 maps to position 2",
          body:
            "`3` is in `pos` at index 2, so append 2 to `seq`. The final 4 is skipped - `seq = [2]`.\n\nReading `seq` in order is the same as reading a subsequence of `target` inside `arr`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 3, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "out" },
              pointers: [{ name: "walk", index: 3 }],
            },
            { kind: "array", label: "seq", values: [2], states: { 0: "found" }, caption: "3 became position 2" },
          ],
        },
        {
          title: "The LIS of seq is the answer's complement",
          body:
            "Any increasing run of `seq` is a subsequence of `target` appearing in `arr`, and vice versa - so the maximum we can keep is the longest increasing subsequence of `seq`.\n\nStart the DP: `dp[k] = 1` (a single element is a run of length 1) and `best = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "seq", values: [2], pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "dp", values: [1], caption: "longest increasing run ending at each index" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 0: no earlier j",
          body:
            "The inner loop runs over `j < i` - for `i = 0` there is nothing to compare with, so `dp[0]` stays 1.\n\nThen `best = max(0, 1) = 1`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "seq", values: [2], pointers: [{ name: "i", index: 0 }] },
            { kind: "calc", label: "best", left: "0", op: "max", right: "1", result: "1" },
          ],
        },
        {
          title: "Answer: 3 - 1 = 2",
          body:
            "The LIS length is 1, so `3 - 1 = 2` insertions are needed.\n\nThe DP is O(k²) for `k` kept values. On LeetCode's second example `seq = [1, 0, 5, 4, 2, 0, 3]` and the LIS is 3 - the next approach finds it faster.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "longest increasing run = 1" },
          ],
        },
      ],
    },
    {
      id: "patience-sorting",
      name: "Patience sorting LIS",
      tagline: "One tails array and a binary search per kept value: the LIS in O(k log k).",
      time: "O(m + k log k)",
      space: "O(k)",
      pseudocode: [
        "pos = {value: i for i, value in enumerate(target)}",
        "tails = []      # tails[k] = smallest tail of an increasing run of length k+1",
        "for x in arr:",
        "    if x not in pos:",
        "        continue",
        "    i = bisect_left(tails, pos[x])",
        "    if i == len(tails):",
        "        tails.append(pos[x])",
        "    else:",
        "        tails[i] = pos[x]",
        "return len(target) - len(tails)",
      ],
      code: `import bisect

def min_operations(target, arr):
    pos = {value: i for i, value in enumerate(target)}
    tails = []
    for x in arr:
        if x not in pos:
            continue
        i = bisect.bisect_left(tails, pos[x])
        if i == len(tails):
            tails.append(pos[x])
        else:
            tails[i] = pos[x]
    return len(target) - len(tails)`,
      steps: [
        {
          title: "Second example, mapped",
          body:
            "The first example keeps only one value, so use LeetCode's second one to watch `tails` work: `target = [6, 4, 8, 1, 3, 2]`, `arr = [4, 7, 6, 2, 3, 8, 6, 1]`, expected output 3.\n\nMap each target value to its index: 6 → 0, 4 → 1, 8 → 2, 1 → 3, 3 → 4, 2 → 5. `tails` starts empty.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "6", value: "0", state: "new" },
                { key: "4", value: "1", state: "new" },
                { key: "8", value: "2", state: "new" },
                { key: "1", value: "3", state: "new" },
                { key: "3", value: "4", state: "new" },
                { key: "2", value: "5", state: "new" },
              ],
            },
            { kind: "array", label: "tails", values: [], caption: "tails[k] = smallest ending value of a run of length k+1" },
          ],
        },
        {
          title: "4 → 1: first tail",
          body:
            "`arr[0] = 4` maps to 1. `bisect_left([], 1) = 0`, which equals `len(tails) = 0`, so append: `tails = [1]`.\n\nThe first increasing run has length 1.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 7, 6, 2, 3, 8, 6, 1],
              states: { 0: "found" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "vars", items: [{ name: "pos[4]", value: "1" }, { name: "bisect_left", value: "0" }, { name: "len(tails)", value: "0" }] },
            { kind: "array", label: "tails", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "7 is skipped",
          body:
            "7 is not in `target`, so it has no mapped position and is skipped by `continue`.\n\n`tails` is untouched.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 7, 6, 2, 3, 8, 6, 1],
              states: { 0: "visited", 1: "out" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "array", label: "tails", values: [1] },
          ],
        },
        {
          title: "6 → 0: replace tails[0]",
          body:
            "`6` maps to 0. `bisect_left([1], 0) = 0` - not the end - so overwrite `tails[0] = 0`.\n\nA run of length 1 ending in 0 is strictly better than one ending in 1: it can be extended by anything larger.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 7, 6, 2, 3, 8, 6, 1],
              states: { 0: "visited", 1: "out", 2: "found" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "vars", items: [{ name: "pos[6]", value: "0" }, { name: "bisect_left", value: "0" }, { name: "len(tails)", value: "1" }] },
            { kind: "array", label: "tails", values: [0], states: { 0: "found" } },
          ],
        },
        {
          title: "2 → 5: append",
          body:
            "`2` maps to 5. `bisect_left([0], 5) = 1 = len(tails)`, so append: `tails = [0, 5]`.\n\nNow a run of length 2 exists - the tails array grew.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 7, 6, 2, 3, 8, 6, 1],
              states: { 0: "visited", 1: "out", 2: "visited", 3: "found" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "vars", items: [{ name: "pos[2]", value: "5" }, { name: "bisect_left", value: "1" }, { name: "len(tails)", value: "1" }] },
            { kind: "array", label: "tails", values: [0, 5], states: { 1: "found" } },
          ],
        },
        {
          title: "3 → 4: replace tails[1]",
          body:
            "`3` maps to 4. `bisect_left([0, 5], 4) = 1`, so `tails[1] = 4`: a length-2 run ending in 4 beats one ending in 5.\n\n`tails = [0, 4]`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 7, 6, 2, 3, 8, 6, 1],
              states: { 0: "visited", 1: "out", 2: "visited", 3: "visited", 4: "found" },
              pointers: [{ name: "x", index: 4 }],
            },
            { kind: "vars", items: [{ name: "pos[3]", value: "4" }, { name: "bisect_left", value: "1" }, { name: "len(tails)", value: "2" }] },
            { kind: "array", label: "tails", values: [0, 4], states: { 1: "found" } },
          ],
        },
        {
          title: "8 → 2: replace tails[1]",
          body:
            "`8` maps to 2. `bisect_left([0, 4], 2) = 1`, so `tails[1] = 2`.\n\n`tails = [0, 2]` - the best length-2 tail got even smaller.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 7, 6, 2, 3, 8, 6, 1],
              states: { 0: "visited", 1: "out", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
              pointers: [{ name: "x", index: 5 }],
            },
            { kind: "vars", items: [{ name: "pos[8]", value: "2" }, { name: "bisect_left", value: "1" }, { name: "len(tails)", value: "2" }] },
            { kind: "array", label: "tails", values: [0, 2], states: { 1: "found" } },
          ],
        },
        {
          title: "6 → 0: replace tails[0]",
          body:
            "`6` maps to 0 again. `bisect_left([0, 2], 0) = 0`, so `tails[0] = 0` - no change in value, but the binary search did the work.\n\nThen the last element is next.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 7, 6, 2, 3, 8, 6, 1],
              states: { 0: "visited", 1: "out", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "found" },
              pointers: [{ name: "x", index: 6 }],
            },
            { kind: "vars", items: [{ name: "pos[6]", value: "0" }, { name: "bisect_left", value: "0" }, { name: "len(tails)", value: "2" }] },
            { kind: "array", label: "tails", values: [0, 2], states: { 0: "found" } },
          ],
        },
        {
          title: "1 → 3: append → [0, 2, 3]",
          body:
            "`1` maps to 3. `bisect_left([0, 2], 3) = 2 = len(tails)`, so append: `tails = [0, 2, 3]`.\n\nThe LIS length is 3. For example the increasing positions `0, 2, 3` are target values `6, 8, 1` - and `6, 8, 1` really appears in `arr` (at indexes 2, 5, 7).",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 7, 6, 2, 3, 8, 6, 1],
              states: { 0: "visited", 1: "out", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "found" },
              pointers: [{ name: "x", index: 7 }],
            },
            { kind: "vars", items: [{ name: "pos[1]", value: "3" }, { name: "bisect_left", value: "2" }, { name: "len(tails)", value: "2" }] },
            { kind: "array", label: "tails", values: [0, 2, 3], states: { 2: "found" } },
          ],
        },
        {
          title: "Answer: 6 - 3 = 3",
          body:
            "`tails[k]` is the smallest possible tail of an increasing run of length `k+1`. A smaller tail is always at least as extendable, and appending happens exactly when a longer run exists - so `len(tails)` is the LIS length.\n\n`len(target) - 3 = 6 - 3 = 3` insertions. Each value costs one binary search: O(k log k).",
          pseudoLine: 11,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "Why the tails array is not the LIS itself",
            text: "Overwriting tails[i] can change values inside an earlier run, so tails may not be a real subsequence - but its length is always exactly the LIS length.",
          },
          visual: [
            { kind: "array", label: "tails", values: [0, 2, 3], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "3", sub: "6 - LIS 3" },
          ],
        },
      ],
    },
  ],
};
