import type { Lesson } from "../../lib/types";

export const longestContinuousIncreasingSubsequence: Lesson = {
  question: 674,
  statement:
    "Given an unsorted array of integers `nums`, return the length of the longest continuous increasing subsequence - a contiguous subarray where every element is strictly greater than the one before it.",
  example: {
    input: "nums = [1,3,5,4,7]",
    output: "3",
    explanation: "[1,3,5] is the longest continuous increasing run; [4,7] is increasing too but shorter.",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "every-start",
      name: "Extend from every start",
      tagline: "For each index, walk right while the next value is bigger. Keep the longest walk.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in range(n):",
        "    j = i",
        "    while j+1 < n and nums[j] < nums[j+1]:",
        "        j += 1",
        "    best = max(best, j - i + 1)",
        "return best",
      ],
      code: `def find_length_of_lcis(nums):
    best = 0
    for i in range(len(nums)):
        j = i
        while j + 1 < len(nums) and nums[j] < nums[j + 1]:
            j += 1
        best = max(best, j - i + 1)
    return best`,
      steps: [
        {
          title: "i = 0, j = 0: is 1 < 3?",
          body:
            "A continuous run starting at `i` can only grow while the **next** value is bigger. Start with `j = i`, so the run is just [1] for now.\n\nCompute the guard `nums[0] < nums[1]`: `1 < 3` is True, so the run may extend.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "1", op: "<", right: "3", result: "True", verdict: "match", verdictText: "extend the run" },
          ],
        },
        {
          title: "j = 1: is 3 < 5?",
          body:
            "`j` moved to 1. Compare the next pair: `3 < 5` is True, so the run keeps growing - [1, 3, 5].",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "3", op: "<", right: "5", result: "True", verdict: "match", verdictText: "extend again" },
          ],
        },
        {
          title: "j = 2: 5 < 4 fails → stop, length 3",
          body:
            "Now `5 < 4` is False - the run breaks. The while loop stops, and the run from 0 has length `j - i + 1 = 2 - 0 + 1 = 3`.\n\n`best = max(0, 3) = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "5", op: "<", right: "4", result: "False", verdict: "too-big", verdictText: "5 is not smaller than 4" },
            {
              kind: "vars",
              items: [
                { name: "j - i + 1", value: "3" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1: run 3, 5 → length 2",
          body:
            "Start again at `i = 1`: `3 < 5` is True (j → 2), then `5 < 4` is False → stop. Length `2 - 1 + 1 = 2`.\n\n`max(3, 2)` keeps `best = 3`. The same happens at `i = 2`, where the very first comparison `5 < 4` fails and the length is 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 0: "out", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "3", op: "<", right: "5", result: "True", verdictText: "j → 2" },
            { kind: "calc", left: "5", op: "<", right: "4", result: "False", verdict: "too-big", verdictText: "stop here" },
            {
              kind: "vars",
              items: [
                { name: "j - i + 1", value: "2" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 4 < 7 → length 2",
          body:
            "At `i = 3`: `4 < 7` is True, so `j` becomes 4. Then `j + 1 = 5` is out of range, so the loop ends anyway.\n\nLength `4 - 3 + 1 = 2`, still below 3. `i = 4` alone gives length 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "visited", 4: "compare" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", left: "4", op: "<", right: "7", result: "True", verdict: "match", verdictText: "j → 4, then out of range" },
            {
              kind: "vars",
              items: [
                { name: "j - i + 1", value: "2" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "Every start was tried and the best run was [1, 3, 5], length 3.\n\nThe cost: each start can rescan almost the whole array - on an already increasing array that is ~n²/2 comparisons.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "dp-ending-here",
      name: "DP ending at i",
      tagline: "dp[i] = how long the increasing run ending at i is - one array, one rule.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dp = [1] * n; best = 1",
        "for i in range(1, n):",
        "    if nums[i-1] < nums[i]:",
        "        dp[i] = dp[i-1] + 1",
        "    best = max(best, dp[i])",
        "return best",
      ],
      code: `def find_length_of_lcis(nums):
    if not nums:
        return 0
    dp = [1] * len(nums)
    best = 1
    for i in range(1, len(nums)):
        if nums[i - 1] < nums[i]:
            dp[i] = dp[i - 1] + 1
        best = max(best, dp[i])
    return best`,
      steps: [
        {
          title: "dp[i] = run length ending at i",
          body:
            "Instead of rescanning from every start, store the answer for each end: `dp[i]` is the length of the increasing run that ends exactly at `nums[i]`.\n\nA single element is a run of length 1, so `dp` starts as all ones and `best = 1`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5, 4, 7] },
            { kind: "array", label: "dp", values: [1, 1, 1, 1, 1], caption: "dp[i] = increasing run ending at i" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "i = 1: 1 < 3 → dp[1] = 2",
          body:
            "Compare the neighbors: `nums[0] < nums[1]` → `1 < 3` is True. The run ending at 0 can be extended by 3.\n\n`dp[1] = dp[0] + 1 = 1 + 1 = 2`, and `best = max(1, 2) = 2`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: "<", right: "3", result: "True", verdict: "match" },
            { kind: "calc", label: "dp[1]", left: "1", op: "+", right: "1", result: "2" },
            { kind: "array", label: "dp", values: [1, 2, 1, 1, 1], states: { 1: "found" } },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 2: 3 < 5 → dp[2] = 3",
          body:
            "`3 < 5` is True, so the run keeps going: `dp[2] = dp[1] + 1 = 2 + 1 = 3`. `best` becomes 3.\n\nNotice how the previous run length is reused - no rescanning.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "3", op: "<", right: "5", result: "True", verdict: "match" },
            { kind: "calc", label: "dp[2]", left: "2", op: "+", right: "1", result: "3" },
            { kind: "array", label: "dp", values: [1, 2, 3, 1, 1], states: { 2: "found" } },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 3: 5 < 4 is False → dp[3] = 1",
          body:
            "Here the comparison fails: `5 < 4` is False. The run ending at 3 cannot use anything before it, so `dp[3]` stays 1 - a fresh run.\n\n`best = max(3, 1)` stays 3.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 2: "compare", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "5", op: "<", right: "4", result: "False", verdict: "too-big", verdictText: "run restarts" },
            { kind: "array", label: "dp", values: [1, 2, 3, 1, 1], states: { 3: "active" } },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "i = 4: 4 < 7 → dp[4] = 2",
          body:
            "`4 < 7` is True, and the run ending at 3 has length 1, so `dp[4] = dp[3] + 1 = 1 + 1 = 2`.\n\n`best = max(3, 2)` stays 3 - this run is shorter.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 3: "compare", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "4", op: "<", right: "7", result: "True", verdict: "match" },
            { kind: "calc", label: "dp[4]", left: "1", op: "+", right: "1", result: "2" },
            { kind: "array", label: "dp", values: [1, 2, 3, 1, 2], states: { 4: "found" } },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "One pass over the array, reusing the previous answer at each index: `max(dp) = 3`.\n\nO(n) time, but the whole `dp` array is kept - the next approach needs just two numbers.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "dp", values: [1, 2, 3, 1, 2], states: { 2: "found" } },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "run-counter",
      name: "Run counter",
      tagline: "One pass, two numbers: the current run and the best run ever seen.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best, run = 0, 0",
        "for i in range(n):",
        "    if i == 0 or nums[i-1] < nums[i]:",
        "        run += 1",
        "        best = max(best, run)",
        "    else:",
        "        run = 1",
        "return best",
      ],
      code: `def find_length_of_lcis(nums):
    best, run = 0, 0
    for i in range(len(nums)):
        if i == 0 or nums[i - 1] < nums[i]:
            run += 1
            best = max(best, run)
        else:
            run = 1
    return best`,
      steps: [
        {
          title: "Two counters: run and best",
          body:
            "`run` is the length of the increasing stretch we are inside right now; `best` is the maximum it ever reached.\n\nBoth start at 0 - nothing seen yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5, 4, 7] },
            {
              kind: "vars",
              items: [
                { name: "run", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: no predecessor → run = 1",
          body:
            "The first element always starts a run: `i == 0` is True, and the `or` short-circuits - there is no `nums[-1]` to compare with.\n\n`run = 1`, `best = max(0, 1) = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5, 4, 7], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "calc", left: "i", op: "==", right: "0", result: "True", verdict: "match", verdictText: "first element" },
            {
              kind: "vars",
              items: [
                { name: "run", value: "1", state: "new" },
                { name: "best", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1, 2: run grows to 3",
          body:
            "`1 < 3` then `3 < 5` - both True, so the run keeps counting: 1 → 2 → 3. `best` follows it to 3.\n\nThis is the peak: [1, 3, 5].",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "3", op: "<", right: "5", result: "True", verdict: "match" },
            {
              kind: "vars",
              items: [
                { name: "run", value: "3", state: "found" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 5 < 4 is False → run = 1",
          body:
            "The comparison `5 < 4` is False, so the `else` branch resets the counter: `run = 1` (the element 4 starts a fresh run).\n\n`best` is untouched at 3 - the old record still stands.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 2: "compare", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "5", op: "<", right: "4", result: "False", verdict: "too-big", verdictText: "break → reset" },
            {
              kind: "vars",
              items: [
                { name: "run", value: "1", state: "active" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 4: 4 < 7 → run = 2, best stays 3",
          body:
            "`4 < 7` is True → `run = 2`, and `max(3, 2)` keeps `best = 3`.\n\nThe array is finished; no run beat the first one.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", left: "4", op: "<", right: "7", result: "True", verdict: "match" },
            {
              kind: "vars",
              items: [
                { name: "run", value: "2", state: "new" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "Each element is compared once with its predecessor - O(n) time - and only `run` and `best` are stored, O(1) space.\n\nThis is exactly the reference solution's single-pass counter.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
