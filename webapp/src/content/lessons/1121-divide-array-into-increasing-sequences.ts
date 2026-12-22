import type { Lesson } from "../../lib/types";

export const divideArrayIntoIncreasingSequences: Lesson = {
  question: 1121,
  statement:
    "Given a non-decreasing array of positive integers `nums` and an integer `K`, return `true` if `nums` can be divided into one or more disjoint increasing subsequences, each of length at least `K`.",
  example: {
    input: "nums = [1, 2, 2, 3, 3, 4, 4], K = 3",
    output: "true",
    explanation:
      "The array can be divided into [1, 2, 3, 4] and [2, 3, 4] - two increasing subsequences, both at least 3 elements long.",
  },
  tags: ["Array", "Math"],
  approaches: [
    {
      id: "frequency-counter",
      name: "Frequency count",
      tagline:
        "The most repeated value forces that many subsequences - make sure the array has K elements for each of them.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "counts = Counter(nums)",
        "m = max(counts.values())        # copies of the most repeated value",
        "needed = K * m",
        "return needed <= len(nums)",
      ],
      code: `from collections import Counter
def can_divide(nums, K):
    counts = Counter(nums)
    m = max(counts.values())
    needed = K * m
    return needed <= len(nums)`,
      steps: [
        {
          title: "Count every value",
          body:
            "`Counter` tallies how many times each value appears: 1 once, and 2, 3 and 4 twice each.\n\nThis is the raw material - the next step picks the largest tally.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2, 3, 3, 4, 4] },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
              ],
            },
          ],
        },
        {
          title: "The busiest value: m = 2",
          body:
            "The largest count is 2, shared by 2, 3 and 4. Call it `m`.\n\nWhy `m` is the magic number: a subsequence is **strictly increasing**, so it can hold each value at most once. The two copies of 2 must land in two different subsequences - any valid division needs at least `m = 2` of them.",
          pseudoLine: 2,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Pigeonhole in one line",
            text: "m copies of one value need m distinct subsequences, so m is also the smallest number of subsequences we can ever use.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 3, 4, 4],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1", state: "muted" },
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "2", state: "found" },
                { key: "4", value: "2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "m", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Each subsequence needs K = 3 elements",
          body:
            "With at least `m = 2` subsequences and at least `K = 3` elements in each, the array must supply at least `K * m` elements.\n\nCompute it: 3 × 2 = 6.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "needed = K * m",
              left: "3",
              op: "×",
              right: "2",
              result: "6",
            },
            {
              kind: "vars",
              items: [
                { name: "needed", value: "6", state: "new" },
                { name: "len(nums)", value: "7" },
              ],
            },
          ],
        },
        {
          title: "6 ≤ 7 → the elements fit",
          body:
            "Compare the requirement with the supply: 6 ≤ 7 → true.\n\nWhy this is enough: deal the sorted array round-robin into `m` sequences (element `i` into sequence `i % m`). Equal values are at most `m` apart, so no sequence ever receives two equal values - each is increasing - and the lengths differ by at most one, so each has at least `7 // 2 = 3 = K` elements.",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "The other example",
            text: "nums = [5, 6, 6, 7, 8], K = 3: m = 2, so needed = 6 > 5 → false. No division can exist.",
          },
          visual: [
            { kind: "calc", left: "6", op: "≤", right: "7", result: "true", verdict: "match", verdictText: "enough elements for 2 subsequences of 3" },
          ],
        },
        {
          title: "A valid division exists",
          body:
            "Round-robin dealing gives exactly the official split: [1, 2, 3, 4] and [2, 3, 4] (labels A and B show which sequence each element joins).\n\nBoth are strictly increasing and both hold at least 3 elements - the condition was not only necessary, it was sufficient.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (dealt round-robin)",
              values: [1, 2, 2, 3, 3, 4, 4],
              indexLabels: ["A", "B", "A", "B", "A", "B", "A"],
              caption: "A = sequence 0 · B = sequence 1",
            },
            {
              kind: "hash",
              label: "the two subsequences",
              entries: [
                { key: "A", value: "[1, 2, 3, 4]", state: "found" },
                { key: "B", value: "[2, 3, 4]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return true",
          body:
            "`needed <= len(nums)` holds, so the array can be divided as required.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "7 elements ≥ K · m = 6" }],
        },
      ],
    },
    {
      id: "round-robin-build",
      name: "Build the split",
      tagline:
        "Deal the sorted array into m groups round-robin - equal values always land in different groups.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "m = max(Counter(nums).values())",
        "groups = [[] for _ in range(m)]",
        "for i, x in enumerate(nums):",
        "    groups[i % m].append(x)",
        "return all(len(g) >= K for g in groups)",
      ],
      code: `from collections import Counter
def can_divide(nums, K):
    m = max(Counter(nums).values())
    groups = [[] for _ in range(m)]
    for i, x in enumerate(nums):
        groups[i % m].append(x)
    return all(len(g) >= K for g in groups)`,
      steps: [
        {
          title: "The most repeated value is 2",
          body:
            "2, 3 and 4 each appear twice, so any division needs `m = 2` subsequences.\n\nBut this time we do not just test a formula - we actually build the subsequences.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 3, 4, 4],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "m", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Two empty groups",
          body:
            "Create one empty list per subsequence: `groups = [[], []]`.\n\nFrom here on, element `i` always goes into group `i % 2`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "group 0", value: "[]" },
                { key: "group 1", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · deal 1 into group 0",
          body:
            "`i % m = 0 % 2 = 0`, so the first element starts group 0.\n\nGroups stay increasing because later elements are never smaller.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 3, 4, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "group 0", value: "[1]", state: "new" },
                { key: "group 1", value: "[]" },
              ],
            },
            { kind: "vars", items: [{ name: "i % m", value: "0" }] },
          ],
        },
        {
          title: "i = 1 · deal 2 into group 1",
          body:
            "`1 % 2 = 1` → the next element opens group 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 3, 4, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "group 0", value: "[1]" },
                { key: "group 1", value: "[2]", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "i % m", value: "1" }] },
          ],
        },
        {
          title: "i = 2 · the other 2 goes to group 0",
          body:
            "`2 % 2 = 0`. This is the key moment: the duplicate 2 cannot join group 1 (which already has a 2) - round-robin sends it to group 0, whose last value is 1 < 2, so group 0 stays increasing.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 3, 4, 4],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "group 0", value: "[1, 2]", state: "new" },
                { key: "group 1", value: "[2]" },
              ],
            },
            { kind: "vars", items: [{ name: "i % m", value: "0" }] },
          ],
        },
        {
          title: "i = 3 · deal 3 into group 1",
          body:
            "`3 % 2 = 1` → group 1 becomes [2, 3]. Its last value was 2 < 3, so it is still increasing.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 3, 4, 4],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "group 0", value: "[1, 2]" },
                { key: "group 1", value: "[2, 3]", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "i % m", value: "1" }] },
          ],
        },
        {
          title: "i = 4 · second 3 goes to group 0",
          body:
            "`4 % 2 = 0` → group 0 becomes [1, 2, 3]. Again the duplicate skipped group 1 and landed where the last value is smaller.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 3, 4, 4],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "group 0", value: "[1, 2, 3]", state: "new" },
                { key: "group 1", value: "[2, 3]" },
              ],
            },
            { kind: "vars", items: [{ name: "i % m", value: "0" }] },
          ],
        },
        {
          title: "i = 5 · deal 4 into group 1",
          body:
            "`5 % 2 = 1` → group 1 becomes [2, 3, 4].",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 3, 4, 4],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "group 0", value: "[1, 2, 3]" },
                { key: "group 1", value: "[2, 3, 4]", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "i % m", value: "1" }] },
          ],
        },
        {
          title: "i = 6 · last 4 completes group 0",
          body:
            "`6 % 2 = 0` → group 0 becomes [1, 2, 3, 4]. The dealing is done.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 3, 4, 4],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "group 0", value: "[1, 2, 3, 4]", state: "new" },
                { key: "group 1", value: "[2, 3, 4]" },
              ],
            },
            { kind: "vars", items: [{ name: "i % m", value: "0" }] },
          ],
        },
        {
          title: "All groups have at least K elements",
          body:
            "Check every group: length 4 ≥ 3 and length 3 ≥ 3 → true.\n\nThat is why the formula works: with `n` elements split as evenly as possible into `m` groups, the smallest group has `n // m` elements - which is at least `K` exactly when `n >= K * m`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "group 0 · len 4", value: "4 ≥ 3", state: "found" },
                { key: "group 1 · len 3", value: "3 ≥ 3", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "every group has length ≥ K = 3" },
          ],
        },
      ],
    },
    {
      id: "longest-run",
      name: "Longest equal run",
      tagline:
        "The array is already sorted, so the most repeated value is just the longest run of equal neighbours - one scan, O(1) space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "curr, best = 1, 1",
        "for i in range(1, len(nums)):",
        "    if nums[i-1] < nums[i]:   # new value",
        "        curr = 1",
        "    else:                    # equal value",
        "        curr += 1",
        "    best = max(best, curr)",
        "return K * best <= len(nums)",
      ],
      code: `def can_divide(nums, K):
    curr = best = 1
    for i in range(1, len(nums)):
        if nums[i - 1] < nums[i]:
            curr = 1
        else:
            curr += 1
        best = max(best, curr)
    return K * best <= len(nums)`,
      steps: [
        {
          title: "Start: curr = best = 1",
          body:
            "Because `nums` is non-decreasing, equal values form contiguous runs - so the max frequency is simply the longest run of equal neighbours.\n\n`curr` tracks the run we are inside, `best` the longest run seen. Both start at 1, and `i` starts at index 1.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 3, 4, 4],
              pointers: [
                { name: "i-1", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "1" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1 · 1 < 2 → curr = 1",
          body:
            "Compare the neighbours: 1 < 2 → true, a new value starts.\n\nReset the run to `curr = 1` and keep `best = max(1, 1) = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 3, 4, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i-1", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "true", verdictText: "strictly increasing → new run" },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "1" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 2 · 2 = 2 → curr = 2",
          body:
            "Now the neighbours are equal: 2 = 2. The run grows: `curr = 1 + 1 = 2`.\n\n`best = max(1, 2) = 2` - we have found a value that appears twice.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 3, 4, 4],
              states: { 0: "muted", 1: "active", 2: "compare" },
              pointers: [
                { name: "i-1", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "=", right: "2", result: "true", verdictText: "equal → run grows" },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "2", state: "new" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3 · 2 < 3 → curr = 1",
          body:
            "2 < 3 → a new value starts, so the run resets to 1. `best` stays 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 3, 4, 4],
              states: { 1: "muted", 2: "muted", 3: "compare" },
              pointers: [
                { name: "i-1", index: 2 },
                { name: "i", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "<", right: "3", result: "true", verdictText: "strictly increasing → new run" },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "1" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 4 · 3 = 3 → curr = 2",
          body:
            "Equal again: the run of 3s reaches `curr = 2`. `best = max(2, 2) = 2` - a tie, not a new record.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 3, 4, 4],
              states: { 2: "muted", 3: "active", 4: "compare" },
              pointers: [
                { name: "i-1", index: 3 },
                { name: "i", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "=", right: "3", result: "true", verdictText: "equal → run grows" },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "2", state: "new" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 5 · 3 < 4 → curr = 1",
          body:
            "3 < 4 → reset. The 3s are done and never beat the record.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 3, 4, 4],
              states: { 3: "muted", 4: "muted", 5: "compare" },
              pointers: [
                { name: "i-1", index: 4 },
                { name: "i", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "<", right: "4", result: "true", verdictText: "strictly increasing → new run" },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "1" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 6 · 4 = 4 → curr = 2",
          body:
            "The last pair is equal: `curr = 2`, and `best` stays 2.\n\nThe scan is over - the longest run is 2, matching the max frequency from the Counter.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 3, 4, 4],
              states: { 4: "muted", 5: "active", 6: "compare" },
              pointers: [
                { name: "i-1", index: 5 },
                { name: "i", index: 6, tone: "mint" },
              ],
            },
            { kind: "calc", left: "4", op: "=", right: "4", result: "true", verdictText: "equal → run grows" },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "2", state: "new" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "K · best = 6 ≤ 7 → true",
          body:
            "Multiply and compare: 3 × 2 = 6, and 6 ≤ 7 → return true.\n\nOne pass, two integers of state - this is the reference solution and it uses O(1) extra space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums · longest run highlighted",
              values: [1, 2, 2, 3, 3, 4, 4],
              states: { 1: "found", 2: "found" },
            },
            { kind: "calc", label: "K * best", left: "3", op: "×", right: "2", result: "6" },
            { kind: "calc", label: "check", left: "6", op: "≤", right: "7", result: "true", verdict: "match", verdictText: "return true" },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
