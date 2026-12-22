import type { Lesson } from "../../lib/types";

export const maximumLengthOfRepeatedSubarray: Lesson = {
  question: 718,
  statement:
    "Given two integer arrays `nums1` and `nums2`, return the maximum length of a subarray that appears in both arrays. A subarray is a contiguous slice - the elements must appear in the same order and without gaps.",
  example: {
    input: "nums1 = [1,2,3,2,1], nums2 = [3,2,1,4,7]",
    output: "3",
    explanation: "The longest shared subarray is [3, 2, 1]: nums1[2..4] and nums2[0..2].",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Start at every pair of indices and extend while the values agree.",
      time: "O(m · n · min(m, n))",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for every start i in nums1:",
        "    for every start j in nums2:",
        "        k = 0",
        "        while nums1[i+k] == nums2[j+k] (both in range):",
        "            k += 1",
        "        best = max(best, k)",
        "return best",
      ],
      code: `def find_length(nums1, nums2):
    best = 0
    for i in range(len(nums1)):
        for j in range(len(nums2)):
            k = 0
            while i + k < len(nums1) and j + k < len(nums2) and nums1[i + k] == nums2[j + k]:
                k += 1
            best = max(best, k)
    return best`,
      steps: [
        {
          title: "Extend from every start pair",
          body:
            "A shared subarray is a run that starts at some index `i` in `nums1` and `j` in `nums2`, and continues while the values agree. Try every start pair and keep the longest run.\n\nWith 5 values each there are `5 × 5 = 25` start pairs - cheap to enumerate, expensive to extend.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 2, 1],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [3, 2, 1, 4, 7],
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "start pairs", value: "25" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 0: 1 vs 3",
          body:
            "Compare the values under the pointers: `1` and `3`. They differ, so no run starts here - `k` stays 0 and `best` stays 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 2, 1],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [3, 2, 1, 4, 7],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "1", op: "==", right: "3", result: "False" },
          ],
        },
        {
          title: "i = 2, j = 0: 3 vs 3",
          body:
            "Skip ahead to the interesting pair. `nums1[2] = 3` and `nums2[0] = 3` are equal, so a run can start here.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 2, 1],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [3, 2, 1, 4, 7],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "run can start",
            },
          ],
        },
        {
          title: "k = 1: the run is alive",
          body: "A match extends the run: `k = 0 + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 2, 1],
              states: { 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [3, 2, 1, 4, 7],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "Next: 2 vs 2",
          body:
            "The while condition compares the next cells: `nums1[i+k] = nums1[3] = 2` and `nums2[j+k] = nums2[1] = 2`. Equal again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 2, 1],
              states: { 2: "found", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "i+k", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "nums2",
              values: [3, 2, 1, 4, 7],
              states: { 0: "found", 1: "compare" },
              pointers: [
                { name: "j", index: 0 },
                { name: "j+k", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match" },
          ],
        },
        {
          title: "k = 2: still matching",
          body: "Extend once more: `k = 1 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 2, 1],
              states: { 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [3, 2, 1, 4, 7],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "k", value: "2" }] },
          ],
        },
        {
          title: "Next: 1 vs 1",
          body: "`nums1[4] = 1` and `nums2[2] = 1` - equal again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 2, 1],
              states: { 2: "found", 3: "found", 4: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "i+k", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "nums2",
              values: [3, 2, 1, 4, 7],
              states: { 0: "found", 1: "found", 2: "compare" },
              pointers: [
                { name: "j", index: 0 },
                { name: "j+k", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match" },
          ],
        },
        {
          title: "k = 3: longest run so far",
          body: "`k = 2 + 1 = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 2, 1],
              states: { 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [3, 2, 1, 4, 7],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "k", value: "3" }] },
          ],
        },
        {
          title: "i + k = 5 → out of range",
          body:
            "The next comparison would need `nums1[5]`, which does not exist: `i + k = 2 + 3 = 5 = len(nums1)`. The while condition fails and the run ends at length 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 2, 1],
              states: { 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i + k", value: "5" },
                { name: "len(nums1)", value: "5" },
              ],
            },
            { kind: "calc", left: "5", op: "<", right: "5", result: "False" },
          ],
        },
        {
          title: "best = max(0, 3) = 3",
          body:
            "Record the run. Every other start pair re-scans overlap that we already matched - the worst case is `m · n · min(m, n)` comparisons.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 2, 1],
              states: { 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "array",
              label: "nums2",
              values: [3, 2, 1, 4, 7],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body: "The longest shared run is `[3, 2, 1]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "[3, 2, 1] appears in both arrays" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "DP table",
      tagline: "dp[i+1][j+1] = length of the run ending at both indices: extend the diagonal on a match, reset on a mismatch.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "dp = (m+1) x (n+1) table of zeros   # dp[i+1][j+1] ends at nums1[i], nums2[j]",
        "best = 0",
        "for each i, j:",
        "    if nums1[i] == nums2[j]:",
        "        dp[i+1][j+1] = dp[i][j] + 1  # extend the diagonal",
        "        best = max(best, dp[i+1][j+1])",
        "return best",
      ],
      code: `def find_length(nums1, nums2):
    m, n = len(nums1), len(nums2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    best = 0
    for i in range(m):
        for j in range(n):
            if nums1[i] == nums2[j]:
                dp[i + 1][j + 1] = dp[i][j] + 1
                best = max(best, dp[i + 1][j + 1])
    return best`,
      steps: [
        {
          title: "A table of run endings",
          body:
            "`dp[i+1][j+1]` = length of the longest common subarray **ending exactly at** `nums1[i]` and `nums2[j]`.\n\nIf the two values match, the run extends the diagonal: `dp[i+1][j+1] = dp[i][j] + 1`. If not, the cell stays 0. Row `i+1` corresponds to `nums1[i]`, column `j+1` to `nums2[j]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
              ],
              caption: "row i+1 ↔ nums1[i] · column j+1 ↔ nums2[j]",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "table", value: "6 × 6" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 0: 1 vs 3 → 0",
          body:
            "The first pair differs, so no common subarray ends here: `dp[1][1]` keeps its initial 0.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
              ],
              states: { "1,1": "compare" },
            },
            { kind: "calc", left: "1", op: "==", right: "3", result: "False" },
          ],
        },
        {
          title: "i = 0, j = 2: 1 == 1 → extend",
          body:
            "Now the values match. The run ending here is the run ending at the diagonal cell `dp[0][2]` plus one: `dp[0][2] = 0`, so `dp[1][3] = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 1, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
              ],
              states: { "0,2": "compare", "1,3": "found" },
              caption: "the diagonal dp[0][2] feeds dp[1][3]",
            },
            {
              kind: "calc",
              label: "dp[1][3] = dp[0][2] + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "i = 1, j = 1: 2 == 2 → extend",
          body: "`dp[1][1] = 0`, so `dp[2][2] = 0 + 1 = 1`. A fresh run of length 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 1, 0, 0],
                [0, 0, 1, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
              ],
              states: { "1,1": "compare", "2,2": "found" },
            },
            {
              kind: "calc",
              label: "dp[2][2] = dp[1][1] + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "i = 2, j = 0: 3 == 3 → extend",
          body: "`dp[2][0] = 0`, so `dp[3][1] = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 1, 0, 0],
                [0, 0, 1, 0, 0, 0],
                [0, 1, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
              ],
              states: { "2,0": "compare", "3,1": "found" },
            },
            {
              kind: "calc",
              label: "dp[3][1] = dp[2][0] + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "i = 3, j = 1: 2 == 2 → extend",
          body:
            "This cell sits on the diagonal below `dp[3][1] = 1`: `dp[4][2] = 1 + 1 = 2`. The chain is growing.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 1, 0, 0],
                [0, 0, 1, 0, 0, 0],
                [0, 1, 0, 0, 0, 0],
                [0, 0, 2, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
              ],
              states: { "3,1": "compare", "4,2": "found" },
            },
            {
              kind: "calc",
              label: "dp[4][2] = dp[3][1] + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
          ],
        },
        {
          title: "i = 4, j = 2: 1 == 1 → 3",
          body:
            "One more step down the same diagonal: `dp[5][3] = dp[4][2] + 1 = 2 + 1 = 3`. Then `best = max(0, 3) = 3`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 1, 0, 0],
                [0, 0, 1, 0, 0, 0],
                [0, 1, 0, 0, 0, 0],
                [0, 0, 2, 0, 0, 0],
                [0, 0, 0, 3, 0, 0],
              ],
              states: { "4,2": "compare", "5,3": "found" },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "best = 3",
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "Every cell is filled once, and the maximum is 3 - the subarray `[3, 2, 1]` = `nums1[2..4]` = `nums2[0..2]`.\n\nThe table does one comparison per cell (`5 × 5 = 25`) instead of re-extending every start pair.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 1, 0, 0],
                [0, 0, 1, 0, 0, 0],
                [0, 1, 0, 0, 0, 0],
                [0, 0, 2, 0, 0, 0],
                [0, 0, 0, 3, 0, 0],
              ],
              states: { "5,3": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
    {
      id: "dp-rolling-rows",
      name: "DP with two rows",
      tagline: "The same recurrence only reads the row above, so keep two rows instead of the whole table.",
      time: "O(m · n)",
      space: "O(min(m, n))",
      pseudocode: [
        "if nums1 is shorter: swap so nums2 is the short one",
        "prev = zeros(n + 1)               # dp row i",
        "for i in each index of nums1:",
        "    curr = zeros(n + 1)           # dp row i+1",
        "    for j in each index of nums2:",
        "        if nums1[i] == nums2[j]:",
        "            curr[j+1] = prev[j] + 1",
        "            best = max(best, curr[j+1])",
        "    prev = curr                   # row i+1 becomes the next row i",
        "return best",
      ],
      code: `def find_length(nums1, nums2):
    if len(nums1) < len(nums2):
        nums1, nums2 = nums2, nums1
    best = 0
    prev = [0] * (len(nums2) + 1)
    for i in range(len(nums1)):
        curr = [0] * (len(nums2) + 1)
        for j in range(len(nums2)):
            if nums1[i] == nums2[j]:
                curr[j + 1] = prev[j] + 1
                best = max(best, curr[j + 1])
        prev = curr
    return best`,
      steps: [
        {
          title: "Keep only the previous row",
          body:
            "`dp[i+1][j+1]` reads only `dp[i][j]` - the row above, one column left. Older rows are never read again, so two rows are enough: `prev` (row `i`) and `curr` (row `i+1`).\n\nSwap the arrays first so the inner loop runs over the shorter one - that is where the space saving comes from.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "two rows",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
              ],
              caption: "row 0 = prev (dp row i) · row 1 = curr (dp row i+1)",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "row length", value: "n + 1 = 6" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 0: 1 vs 3 → 0",
          body: "Mismatch: `curr[1]` stays 0, exactly like the full table's `dp[1][1]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "two rows",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
              ],
              states: { "1,1": "compare" },
            },
            { kind: "calc", left: "1", op: "==", right: "3", result: "False" },
          ],
        },
        {
          title: "i = 0, j = 2: 1 == 1 → curr[3] = 1",
          body:
            "`curr[3] = prev[2] + 1 = 0 + 1 = 1`. `prev` is still the all-zero row, so the run starts fresh.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "two rows",
              rows: [
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 1, 0, 0],
              ],
              states: { "0,2": "compare", "1,3": "found" },
            },
            {
              kind: "calc",
              label: "curr[3] = prev[2] + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "Row 0 done → prev = curr",
          body:
            "The finished row becomes the new `prev`, and `curr` will be reset to zeros for row 1. From here on `prev[j]` is the diagonal value the next row needs.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "two rows",
              rows: [
                [0, 0, 0, 1, 0, 0],
                [0, 0, 0, 0, 0, 0],
              ],
              states: { "0,3": "found" },
              caption: "prev ← the row we just finished",
            },
          ],
        },
        {
          title: "i = 1, j = 1: 2 == 2 → curr[2] = 1",
          body:
            "`curr[2] = prev[1] + 1 = 0 + 1 = 1` - the same cell the full table computed as `dp[2][2]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "two rows",
              rows: [
                [0, 0, 0, 1, 0, 0],
                [0, 0, 1, 0, 0, 0],
              ],
              states: { "0,1": "compare", "1,2": "found" },
            },
            {
              kind: "calc",
              label: "curr[2] = prev[1] + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "i = 2, j = 0: 3 == 3 → curr[1] = 1",
          body: "After the handoff `prev` is row 2, so `curr[1] = prev[0] + 1 = 0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "two rows",
              rows: [
                [0, 0, 1, 0, 0, 0],
                [0, 1, 0, 0, 0, 0],
              ],
              states: { "0,0": "compare", "1,1": "found" },
            },
            {
              kind: "calc",
              label: "curr[1] = prev[0] + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "i = 3, j = 1: 2 == 2 → curr[2] = 2",
          body:
            "`prev` is row 3: `curr[2] = prev[1] + 1 = 1 + 1 = 2`. The chain that started at row 3 is now visible in a single row.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "two rows",
              rows: [
                [0, 1, 0, 0, 0, 0],
                [0, 0, 2, 0, 0, 0],
              ],
              states: { "0,1": "compare", "1,2": "found" },
            },
            {
              kind: "calc",
              label: "curr[2] = prev[1] + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
          ],
        },
        {
          title: "i = 4, j = 2: 1 == 1 → curr[3] = 3",
          body:
            "`curr[3] = prev[2] + 1 = 2 + 1 = 3`, and `best = 3`. The whole answer fits in two rows of 6 numbers.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "two rows",
              rows: [
                [0, 0, 2, 0, 0, 0],
                [0, 0, 0, 3, 0, 0],
              ],
              states: { "0,2": "compare", "1,3": "found" },
            },
            {
              kind: "calc",
              label: "curr[3] = prev[2] + 1",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "best = 3",
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "Time is still `O(m · n)` - one comparison per cell - but space drops from `O(m · n)` to `O(min(m, n))`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(m · n) time · O(min(m, n)) space" },
          ],
        },
      ],
    },
  ],
};
