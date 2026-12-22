import type { Lesson } from "../../lib/types";

export const largestSumOfAverages: Lesson = {
  question: 813,
  statement:
    "You are given an integer array `nums` and an integer `k`. Partition `nums` into at most `k` non-empty adjacent subarrays. The score of a partition is the sum of the averages of its subarrays. Return the largest score you can achieve.",
  example: {
    input: "nums = [9, 1, 2, 3, 9], k = 3",
    output: "20.0",
    explanation: "[9] | [1, 2, 3] | [9] scores 9 + 2 + 9 = 20.0, the best of all partitions.",
  },
  tags: ["Array", "Dynamic Programming", "Prefix Sum"],
  approaches: [
    {
      id: "try-every-cut",
      name: "Try every cut",
      tagline: "Choose where the first group ends, add its average, and recurse on the rest.",
      time: "O(n · C(n−1, k−1))",
      space: "O(n)",
      pseudocode: [
        "def best(i, groups):          # best score for nums[i:]",
        "    if groups == 1:           # nothing left to cut",
        "        return average(nums[i:])",
        "    score = 0",
        "    for end in i .. n - groups:   # first group is nums[i..end]",
        "        piece = average(nums[i..end])",
        "        score = max(score, piece + best(end + 1, groups - 1))",
        "    return score",
        "return best(0, k)",
      ],
      code: `def largest_sum_of_averages(nums, k):
    n = len(nums)
    def best(i, groups):
        if groups == 1:
            return sum(nums[i:]) / (n - i)
        score = 0
        for end in range(i, n - groups + 1):
            piece = sum(nums[i:end + 1]) / (end - i + 1)
            score = max(score, piece + best(end + 1, groups - 1))
        return score
    return best(0, k)`,
      steps: [
        {
          title: "Cut the array, then recurse",
          body:
            "A partition is just a sequence of cut points. Decide where the **first** group ends (`end`), add its average, then ask the same question for the rest with one group fewer.\n\nMore groups never hurt - splitting a group never lowers the sum of averages - so \"at most k\" behaves like exactly k for positive numbers.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [9, 1, 2, 3, 9],
              window: { from: 0, to: 4 },
              states: { 0: "active" },
              caption: "i = 0 · groups = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "groups", value: "3" },
                { name: "k", value: "3" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "best(0, 3)", state: "active" }] },
          ],
        },
        {
          title: "First group [9]: 9 / 1 = 9",
          body:
            "Try `end = 0`: the first group is the single element 9, so its average is `9 / 1 = 9`. The remaining `[1, 2, 3, 9]` must now produce the best 2-group score - that is the recursive call.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [9, 1, 2, 3, 9],
              window: { from: 0, to: 0 },
              states: { 0: "active" },
            },
            { kind: "calc", label: "average of the first group", left: "9", op: "/", right: "1", result: "9" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(1, 2)", state: "active" },
                { name: "best(0, 3)", args: "9 + ?", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside: end = 1 → 1 + 4.67",
          body:
            "`best(1, 2)` starts at index 1. With `end = 1` the first group is `[1]`: average `1 / 1 = 1`. Only one group is left, so `[2, 3, 9]` is forced: `(2 + 3 + 9) / 3 = 14 / 3 ≈ 4.67`.\n\nThis split scores `1 + 4.67 = 5.67`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [9, 1, 2, 3, 9],
              window: { from: 1, to: 4 },
              states: { 1: "active" },
            },
            { kind: "calc", left: "1", op: "/", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "4.67", result: "5.67" },
          ],
        },
        {
          title: "end = 2: 1.5 + 6 = 7.5",
          body:
            "Next try: `[1, 2]` averages `3 / 2 = 1.5`, and `[3, 9]` averages `12 / 2 = 6`. Total `7.5` - bigger than 5.67, so it becomes the best inside this call.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [9, 1, 2, 3, 9],
              window: { from: 1, to: 4 },
              states: { 1: "compare", 2: "active" },
            },
            { kind: "calc", left: "3", op: "/", right: "2", result: "1.5" },
            { kind: "calc", left: "12", op: "/", right: "2", result: "6" },
            {
              kind: "calc",
              left: "1.5",
              op: "+",
              right: "6",
              result: "7.5",
              verdict: "match",
              verdictText: "7.5 > 5.67 → new best",
            },
          ],
        },
        {
          title: "end = 3: 2 + 9 = 11 wins",
          body:
            "Last try inside: `[1, 2, 3]` averages `6 / 3 = 2`, and the final `[9]` is 9. `2 + 9 = 11` beats 7.5, so `best(1, 2)` returns **11**.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [9, 1, 2, 3, 9],
              window: { from: 1, to: 4 },
              states: { 1: "visited", 2: "visited", 3: "visited", 4: "active" },
            },
            { kind: "calc", left: "6", op: "/", right: "3", result: "2" },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "9",
              result: "11",
              verdict: "match",
              verdictText: "best inside best(1, 2)",
            },
            { kind: "vars", items: [{ name: "best(1, 2)", value: "11", state: "found" }] },
          ],
        },
        {
          title: "Back at the top: 9 + 11 = 20",
          body:
            "The recursive call handed back 11, so the first branch of the top-level call scores `9 + 11 = 20`. That is the best so far.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "9",
              op: "+",
              right: "11",
              result: "20",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best so far", value: "20", state: "found" }] },
          ],
        },
        {
          title: "The other cuts are worse",
          body:
            "`end = 1`: `[9, 1]` averages 5 and the rest gives 11.5 → `5 + 11.5 = 16.5`. `end = 2`: `[9, 1, 2]` averages 4 and the rest gives 12 → `4 + 12 = 16`.\n\nEach average and each sub-score is computed first; only then is it compared with 20.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: "+",
              right: "11.5",
              result: "16.5",
              verdict: "too-small",
              verdictText: "16.5 < 20",
            },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "12",
              result: "16",
              verdict: "too-small",
              verdictText: "16 < 20",
            },
            { kind: "vars", items: [{ name: "best", value: "20" }] },
          ],
        },
        {
          title: "Return 20.0",
          body:
            "All first cuts were explored, and each branch explored all of its own cuts - every partition is visited. The largest score is 20.0, from `[9] | [1, 2, 3] | [9]`.\n\nThat is far too many partitions for n = 100. The next approach remembers repeated subproblems.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [9, 1, 2, 3, 9],
              window: { from: 0, to: 4 },
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "[9] | [1, 2, 3] | [9]",
            },
            { kind: "answer", label: "return", value: "20.0", sub: "9 + 2 + 9" },
          ],
        },
      ],
    },
    {
      id: "memoized",
      name: "Memoized recursion",
      tagline: "Same recursion, but every (start, groups) answer is cached after its first solve.",
      time: "O(k · n²)",
      space: "O(k · n)",
      pseudocode: [
        "prefix = running sums of nums",
        "memo = {}                    # (i, groups) -> best score",
        "def best(i, groups):",
        "    if (i, groups) in memo: return memo[(i, groups)]",
        "    if groups == 1: result = average(nums[i:])",
        "    else:",
        "        result = 0",
        "        for end in i .. n - groups:",
        "            result = max(result, average(i..end) + best(end + 1, groups - 1))",
        "    memo[(i, groups)] = result",
        "    return result",
        "return best(0, k)",
      ],
      code: `def largest_sum_of_averages(nums, k):
    n = len(nums)
    prefix = [0] * (n + 1)
    for i, x in enumerate(nums):
        prefix[i + 1] = prefix[i] + x
    memo = {}
    def best(i, groups):
        if (i, groups) in memo:
            return memo[(i, groups)]
        if groups == 1:
            result = (prefix[n] - prefix[i]) / (n - i)
        else:
            result = 0
            for end in range(i, n - groups + 1):
                piece = (prefix[end + 1] - prefix[i]) / (end - i + 1)
                result = max(result, piece + best(end + 1, groups - 1))
        memo[(i, groups)] = result
        return result
    return best(0, k)`,
      steps: [
        {
          title: "Prefix sums: averages in O(1)",
          body:
            "The same recursion, but with memory. First make averages cheap: `prefix[t]` is the sum of the first t numbers, so `average(i..end) = (prefix[end + 1] − prefix[i]) / (end − i + 1)`.\n\nBuild it left to right: 9, 9+1=10, 10+2=12, 12+3=15, 15+9=24.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "prefix", values: [0, 9, 10, 12, 15, 24], states: { 5: "active" } },
            { kind: "calc", left: "15", op: "+", right: "9", result: "24" },
            { kind: "vars", items: [{ name: "memo", value: "empty", state: "muted" }] },
          ],
        },
        {
          title: "best(0, 3): end = 0 → 9",
          body:
            "`memo` is empty, so nothing can be reused yet. `end = 0`: the first group averages `(9 − 0) / 1 = 9`, then we recurse on `best(1, 2)`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 9, 10, 12, 15, 24],
              states: { 0: "active", 1: "compare" },
            },
            { kind: "calc", left: "(9 − 0)", op: "/", right: "1", result: "9" },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no entries yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(1, 2)", state: "active" },
                { name: "best(0, 3)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "best(1, 2): end = 3 → 2 + 9 = 11",
          body:
            "Inside, the best `end` is 3: `[1, 2, 3]` averages `(15 − 9) / 3 = 2`, and the last group `[9]` is `(24 − 15) / 1 = 9`. The candidate is `2 + 9 = 11`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 9, 10, 12, 15, 24],
              states: { 1: "compare", 4: "compare", 5: "active" },
            },
            { kind: "calc", left: "(15 − 9)", op: "/", right: "3", result: "2" },
            { kind: "calc", left: "2", op: "+", right: "9", result: "11", verdict: "match", verdictText: "best inside best(1, 2)" },
          ],
        },
        {
          title: "Store best(1, 2) = 11",
          body:
            "Before returning, the pair `(1, 2)` is written into the memo with value 11. Any later call with the same arguments reads it instead of redoing the loop.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "(1, 2)", value: "11.0", state: "new" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(1, 2)", args: "returns 11", state: "returning" },
                { name: "best(0, 3)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Top level: 9 + 11 = 20",
          body:
            "The cached 11 comes back instantly. `9 + 11 = 20`, so the top-level best is 20 so far.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "9", op: "+", right: "11", result: "20", verdict: "match", verdictText: "best so far" },
            { kind: "vars", items: [{ name: "best(0, 3)", value: "20 so far", state: "active" }] },
          ],
        },
        {
          title: "best(2, 2): 2.5 + 9 = 11.5, 9 from memo",
          body:
            "Second first cut: `(10 − 0) / 2 = 5` for `[9, 1]`. Inside `best(2, 2)`, `[2, 3]` averages 2.5 and `best(4, 1)` is requested again - but `(4, 1)` was already solved inside `best(1, 2)`, so the memo returns 9 without recomputing.\n\nCandidate: `5 + 11.5 = 16.5`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "(10 − 0)", op: "/", right: "2", result: "5" },
            { kind: "calc", left: "2.5", op: "+", right: "9", result: "11.5" },
            {
              kind: "calc",
              left: "5",
              op: "+",
              right: "11.5",
              result: "16.5",
              verdict: "too-small",
              verdictText: "16.5 < 20",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 2)", value: "11.0" },
                { key: "(4, 1)", value: "9.0", state: "found" },
                { key: "(2, 2)", value: "11.5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "end = 2: 4 + 12 = 16",
          body:
            "Third first cut: `(12 − 0) / 3 = 4`, and `best(3, 2)` gives `3 + 9 = 12`. Candidate 16 - still below 20.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "(12 − 0)", op: "/", right: "3", result: "4" },
            { kind: "calc", left: "3", op: "+", right: "9", result: "12" },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "12",
              result: "16",
              verdict: "too-small",
              verdictText: "16 < 20",
            },
          ],
        },
        {
          title: "Return 20.0",
          body:
            "`max(20, 16.5, 16) = 20`. Without the memo the same states were re-solved along every path; with it, each of the O(k · n) states is solved once with O(n) work - O(k · n²) total. The answer is 20.0.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "(4, 1)", value: "9.0" },
                { key: "(3, 1)", value: "6.0" },
                { key: "(2, 1)", value: "4.67" },
                { key: "(2, 2)", value: "11.5" },
                { key: "(3, 2)", value: "12.0" },
                { key: "(1, 2)", value: "11.0", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "20.0", sub: "memoized · O(k · n²)" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-rolling",
      name: "Bottom-up DP (two rows)",
      tagline: "Fill answers by prefix length, keeping only the previous group-count row.",
      time: "O(k · n²)",
      space: "O(n)",
      pseudocode: [
        "prefix = running sums of nums",
        "prev = row of zeros              # answers for groups - 1",
        "for groups in 1 .. k:",
        "    cur = new row                 # answers for groups",
        "    for i in groups-1 .. n-1:",
        "        if groups == 1: cur[i] = prefix[i+1] / (i+1)",
        "        else:",
        "            for j in groups-2 .. i-1:      # last group is nums[j+1..i]",
        "                avg = (prefix[i+1] - prefix[j+1]) / (i - j)",
        "                cur[i] = max(cur[i], prev[j] + avg)",
        "    prev = cur",
        "return prev[n-1]",
      ],
      code: `def largest_sum_of_averages(nums, k):
    n = len(nums)
    prefix = [0] * (n + 1)
    for i, x in enumerate(nums):
        prefix[i + 1] = prefix[i] + x
    prev = [0.0] * n
    for groups in range(1, k + 1):
        cur = [0.0] * n
        for i in range(groups - 1, n):
            if groups == 1:
                cur[i] = prefix[i + 1] / (i + 1)
            else:
                for j in range(groups - 2, i):
                    avg = (prefix[i + 1] - prefix[j + 1]) / (i - j)
                    cur[i] = max(cur[i], prev[j] + avg)
        prev = cur
    return prev[n - 1]`,
      steps: [
        {
          title: "Only two rows are needed",
          body:
            "Turn the recursion around: fill answers from the shortest prefix upward. `prev[i]` is the best score for `nums[0..i]` with `groups − 1` groups; `cur[i]` is the same with `groups` groups.\n\nThe last group is `nums[j+1..i]`, and its average only needs `prev[j]` - so one row back is enough. No k × n table.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp rows",
              rows: [
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
              ],
              caption: "top row = prev, bottom row = cur · columns = i",
            },
            { kind: "vars", items: [{ name: "groups", value: "1" }] },
          ],
        },
        {
          title: "groups = 1: prefix averages",
          body:
            "With one group the whole prefix is the only group: `cur[i] = prefix[i+1] / (i+1)`. For i = 0: `9 / 1 = 9`; for i = 4: `24 / 5 = 4.8`.\n\nThe row is [9, 5, 4, 3.75, 4.8], then `prev = cur`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp rows",
              rows: [
                ["9", "5", "4", "3.75", "4.8"],
                ["·", "·", "·", "·", "·"],
              ],
              states: { "0,0": "found", "0,4": "found" },
              caption: "row for groups = 1 is complete",
            },
            { kind: "calc", left: "24", op: "/", right: "5", result: "4.8" },
          ],
        },
        {
          title: "groups = 2, i = 1: 9 + 1 = 10",
          body:
            "The last group ends at i = 1. Only `j = 0` fits: `prev[0] + (prefix[2] − prefix[1]) / 1 = 9 + 1 = 10`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dp rows",
              rows: [
                ["9", "5", "4", "3.75", "4.8"],
                ["·", "10", "·", "·", "·"],
              ],
              states: { "0,0": "compare", "1,1": "found" },
            },
            { kind: "calc", left: "(10 − 9)", op: "/", right: "1", result: "1" },
            { kind: "calc", left: "9", op: "+", right: "1", result: "10" },
          ],
        },
        {
          title: "groups = 2, i = 2: 10.5 beats 7",
          body:
            "Two cuts to try. `j = 0`: `9 + (12 − 9) / 2 = 9 + 1.5 = 10.5`. `j = 1`: `5 + (12 − 10) / 1 = 5 + 2 = 7`.\n\nCompute both, then keep the max: 10.5.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "9", op: "+", right: "1.5", result: "10.5" },
            { kind: "calc", left: "5", op: "+", right: "2", result: "7", verdict: "too-small", verdictText: "7 < 10.5" },
            {
              kind: "matrix",
              label: "dp rows",
              rows: [
                ["9", "5", "4", "3.75", "4.8"],
                ["·", "10", "10.5", "·", "·"],
              ],
              states: { "1,2": "found" },
            },
          ],
        },
        {
          title: "groups = 2, i = 3: 9 + 2 = 11",
          body:
            "`j = 0` gives `9 + (15 − 9) / 3 = 9 + 2 = 11`; `j = 1` gives `5 + 2.5 = 7.5`; `j = 2` gives `4 + 3 = 7`. The best is 11.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "9", op: "+", right: "2", result: "11", verdict: "match", verdictText: "best for i = 3" },
            { kind: "calc", left: "5", op: "+", right: "2.5", result: "7.5", verdict: "too-small", verdictText: "7.5 < 11" },
            {
              kind: "matrix",
              label: "dp rows",
              rows: [
                ["9", "5", "4", "3.75", "4.8"],
                ["·", "10", "10.5", "11", "·"],
              ],
              states: { "1,3": "found" },
            },
          ],
        },
        {
          title: "groups = 2, i = 4: best 12.75",
          body:
            "Last cell of the row: `j = 1` → `5 + 14/3 ≈ 9.67`; `j = 2` → `4 + 6 = 10`; `j = 3` → `3.75 + 9 = 12.75`.\n\nRow 2 is [·, 10, 10.5, 11, 12.75] and `prev = cur`.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "6", result: "10" },
            { kind: "calc", left: "3.75", op: "+", right: "9", result: "12.75", verdict: "match", verdictText: "best for i = 4" },
            {
              kind: "matrix",
              label: "dp rows",
              rows: [
                ["9", "5", "4", "3.75", "4.8"],
                ["·", "10", "10.5", "11", "12.75"],
              ],
              states: { "1,4": "found" },
              caption: "prev = cur · now solve groups = 3",
            },
          ],
        },
        {
          title: "groups = 3, i = 2 and i = 3",
          body:
            "The loop starts at i = groups − 1 = 2: `prev[1] + 2 / 1 = 10 + 2 = 12`.\n\nThen i = 3: `j = 1` → `10 + 2.5 = 12.5`; `j = 2` → `10.5 + 3 = 13.5`, the max.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "10", op: "+", right: "2", result: "12" },
            { kind: "calc", left: "10.5", op: "+", right: "3", result: "13.5", verdict: "match", verdictText: "13.5 > 12.5" },
            {
              kind: "matrix",
              label: "dp rows",
              rows: [
                ["·", "10", "10.5", "11", "12.75"],
                ["·", "·", "12", "13.5", "·"],
              ],
              states: { "1,3": "found" },
              caption: "top row = prev (groups = 2), bottom = cur (groups = 3)",
            },
          ],
        },
        {
          title: "groups = 3, i = 4: 11 + 9 = 20",
          body:
            "The final cell: `j = 1` → `10 + 4.67 = 14.67`; `j = 2` → `10.5 + 6 = 16.5`; `j = 3` → `11 + 9 = 20`. The maximum is 20.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "10.5", op: "+", right: "6", result: "16.5" },
            { kind: "calc", left: "11", op: "+", right: "9", result: "20", verdict: "match", verdictText: "20 > 16.5" },
            {
              kind: "matrix",
              label: "dp rows",
              rows: [
                ["·", "10", "10.5", "11", "12.75"],
                ["·", "·", "12", "13.5", "20"],
              ],
              states: { "1,4": "found" },
            },
          ],
        },
        {
          title: "Return 20.0",
          body:
            "After the loop `prev` is the row for `groups = k`, so the answer for the whole array is `prev[n − 1] = 20.0`.\n\nEach of the k · n cells scans O(n) cuts: O(k · n²) time with only O(n) space.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: "20.0", sub: "O(k · n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
