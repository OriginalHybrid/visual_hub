import type { Lesson } from "../../lib/types";

export const maximumAlternatingSubsequenceSum: Lesson = {
  question: 1911,
  statement:
    "The alternating sum of an array is the sum of its elements at even indices minus the sum at odd indices. Given `nums`, return the maximum alternating sum over all subsequences of `nums`.",
  example: {
    input: "nums = [4,2,5,3]",
    output: "7",
    explanation: "The subsequence [4,2,5] scores 4 - 2 + 5 = 7, which is the maximum.",
  },
  tags: ["Array", "Dynamic Programming", "Greedy"],
  approaches: [
    {
      id: "all-subsequences",
      name: "All subsequences",
      tagline: "Generate every subsequence, score it, keep the best.",
      time: "O(2ⁿ · n)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for r from 1 to n:",
        "    for sub in combinations(nums, r):",
        "        total = sum of +v / -v by position in sub",
        "        best = max(best, total)",
        "return best",
      ],
      code: `from itertools import combinations

def max_alternating_sum(nums):
    best = 0
    for r in range(1, len(nums) + 1):
        for sub in combinations(nums, r):
            total = sum(v if i % 2 == 0 else -v
                        for i, v in enumerate(sub))
            best = max(best, total)
    return best`,
      steps: [
        {
          title: "Every subsequence is fair game",
          body:
            "A subsequence keeps the original order but may drop elements. With 4 numbers there are `2^4 - 1 = 15` non-empty subsequences - small enough to list them all.\n\nEach one is scored `+v, -v, +v, ...` by its own position, and we keep the best score.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [4, 2, 5, 3] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "subsequences", value: "15" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Length 1: best is 5",
          body:
            "Four singletons, each scored by itself: `[4] → 4`, `[2] → 2`, `[5] → 5`, `[3] → 3`.\n\nBest so far: 5.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "subsequence → alternating sum",
              entries: [
                { key: "[4]", value: "4" },
                { key: "[2]", value: "2" },
                { key: "[5]", value: "5", state: "found" },
                { key: "[3]", value: "3" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Length 2: a minus, best 2",
          body:
            "Pairs score `first - second`: `[4,2] → 2`, `[4,5] → -1`, `[4,3] → 1`, `[2,5] → -3`, `[2,3] → -1`, `[5,3] → 2`.\n\nNothing beats 5 - the second element is always subtracted at this length.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "subsequence → alternating sum",
              entries: [
                { key: "[4,2]", value: "2" },
                { key: "[4,5]", value: "-1" },
                { key: "[4,3]", value: "1" },
                { key: "[2,5]", value: "-3" },
                { key: "[2,3]", value: "-1" },
                { key: "[5,3]", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "5" }] },
          ],
        },
        {
          title: "Length 3: [4,2,5] scores 7",
          body:
            "Triples score `+ - +`: `[4,2,5] → 7`, `[4,2,3] → 5`, `[4,5,3] → 2`, `[2,5,3] → 0`.\n\nThe first one is the new best.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "subsequence → alternating sum",
              entries: [
                { key: "[4,2,5]", value: "7", state: "found" },
                { key: "[4,2,3]", value: "5" },
                { key: "[4,5,3]", value: "2" },
                { key: "[2,5,3]", value: "0" },
              ],
            },
            { kind: "calc", left: "4 − 2", op: "+", right: "5", result: "7", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "best", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Length 4: the whole array scores 4",
          body:
            "`[4,2,5,3]` scores `4 - 2 + 5 - 3 = 4` - it just extends the 7 by subtracting 3.\n\nBest stays 7.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "subsequence → alternating sum",
              entries: [{ key: "[4,2,5,3]", value: "4" }],
            },
            { kind: "calc", left: "7", op: "−", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Return the best: 7",
          body:
            "All 15 subsequences are scored; the maximum is 7, from `[4,2,5]`.\n\nThe cost is the story: 2ⁿ subsequences × O(n) scoring - hopeless for n = 10⁵.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 5, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
              caption: "winning subsequence: indices 0, 1, 2",
            },
            { kind: "answer", label: "return", value: "7", sub: "[4,2,5] = 4 − 2 + 5" },
          ],
        },
      ],
    },
    {
      id: "even-odd-dp",
      name: "Even/odd DP",
      tagline: "Track two bests: one for a subsequence whose next pick is added, one for subtracted.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "even = odd = 0      # best sum if the next pick is + / −",
        "for x in nums:",
        "    even, odd = max(even, odd - x), max(odd, even + x)",
        "return max(even, odd)",
      ],
      code: `def max_alternating_sum(nums):
    even = odd = 0
    for x in nums:
        even, odd = max(even, odd - x), max(odd, even + x)
    return max(even, odd)`,
      steps: [
        {
          title: "Two bests, one per next sign",
          body:
            "Sweep left to right keeping two numbers:\n\n- `even` - best alternating sum of a subsequence whose next element would be **added** (even length).\n- `odd` - best sum whose next element would be **subtracted** (odd length).\n\nBoth start at 0: the empty subsequence is even, and the 0 in `odd` just lets the first element be added - \"subtract first\" can never beat doing nothing.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [4, 2, 5, 3] },
            {
              kind: "vars",
              items: [
                { name: "even", value: "0" },
                { name: "odd", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 4: even 0, odd 4",
          body:
            "`even = max(0, 0 - 4) = 0` - starting a minus is worse than staying empty.\n\n`odd = max(0, 0 + 4) = 4` - take 4 as the first (positive) element.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [4, 2, 5, 3], states: { 0: "active" } },
            { kind: "calc", label: "even", left: "0", op: "−", right: "4", result: "−4", verdict: "too-small", verdictText: "keep 0" },
            { kind: "calc", label: "odd", left: "0", op: "+", right: "4", result: "4" },
            { kind: "vars", items: [{ name: "even", value: "0" }, { name: "odd", value: "4", state: "found" }] },
          ],
        },
        {
          title: "x = 2: even 2, odd 4",
          body:
            "`even = max(0, 4 - 2) = 2` - extend `[4]` with a negative 2 → `[4,2]`.\n\n`odd = max(4, 0 + 2) = 4` - 4 alone still beats 2 alone.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [4, 2, 5, 3], states: { 0: "visited", 1: "active" } },
            { kind: "calc", label: "even", left: "4", op: "−", right: "2", result: "2" },
            { kind: "calc", label: "odd", left: "0", op: "+", right: "2", result: "2", verdict: "too-small", verdictText: "keep 4" },
            { kind: "vars", items: [{ name: "even", value: "2", state: "found" }, { name: "odd", value: "4" }] },
          ],
        },
        {
          title: "x = 5: odd jumps to 7",
          body:
            "`even = max(2, 4 - 5) = 2`.\n\n`odd = max(4, 2 + 5) = 7` - extend `[4,2]` with 5 → `[4,2,5] = 7`, the best subsequence.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [4, 2, 5, 3], states: { 1: "visited", 2: "active" } },
            { kind: "calc", label: "even", left: "4", op: "−", right: "5", result: "−1", verdict: "too-small", verdictText: "keep 2" },
            { kind: "calc", label: "odd", left: "2", op: "+", right: "5", result: "7", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "even", value: "2" }, { name: "odd", value: "7", state: "found" }] },
          ],
        },
        {
          title: "x = 3: even 4, odd 7",
          body:
            "`even = max(2, 7 - 3) = 4` - extend the best with a negative 3 → `[4,2,5,3] = 4`.\n\n`odd = max(7, 2 + 3) = 7` - the record survives.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "The right side runs first",
            text: "In `even, odd = ..., ...` Python evaluates both right-hand sides before assigning, so the odd update uses the OLD even (2), not the new one (4).",
          },
          visual: [
            { kind: "array", label: "nums", values: [4, 2, 5, 3], states: { 2: "visited", 3: "active" } },
            { kind: "calc", label: "even", left: "7", op: "−", right: "3", result: "4" },
            { kind: "calc", label: "odd", left: "2", op: "+", right: "3", result: "5", verdict: "too-small", verdictText: "keep 7" },
            { kind: "vars", items: [{ name: "even", value: "4", state: "found" }, { name: "odd", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Return max(4, 7) = 7",
          body:
            "The answer can end on a positive pick of either parity, so take the larger state: 7.\n\nOne pass, two integers - O(n) time, O(1) space.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 5, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
            },
            { kind: "answer", label: "return", value: "7", sub: "[4,2,5] = 4 − 2 + 5" },
          ],
        },
      ],
    },
    {
      id: "sum-the-rises",
      name: "Sum the rises",
      tagline: "Start from nums[0] and add only the positive climbs between neighbours.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = nums[0]",
        "for i from 1 to n-1:",
        "    rise = nums[i] - nums[i-1]",
        "    best += max(rise, 0)",
        "return best",
      ],
      code: `def max_alternating_sum(nums):
    best = nums[0]
    for i in range(1, len(nums)):
        best += max(nums[i] - nums[i - 1], 0)
    return best`,
      steps: [
        {
          title: "Start on the first element",
          body:
            "Claim: the best alternating sum equals `nums[0] + Σ max(0, nums[i] - nums[i-1])`.\n\nRead it as keeping a running peak: when the next value is higher, swap the peak for it and bank the difference; when it is lower, ignore it - the lower value can only become the valley of the next rise.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [4, 2, 5, 3], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "best", value: "4" },
                { name: "i", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 4 → 2 is a drop",
          body:
            "`2 - 4 = -2`, and `max(-2, 0) = 0` - there is no rise, so nothing is added. `best` stays 4.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [4, 2, 5, 3], states: { 0: "compare", 1: "active" } },
            { kind: "calc", left: "2", op: "−", right: "4", result: "−2", verdict: "too-small", verdictText: "add 0" },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "i = 2: 2 → 5 is a rise",
          body:
            "`5 - 2 = 3` → `best = 4 + 3 = 7`. The valley 2 and peak 5 are the corners of the first hill: as a subsequence `[4, 2, 5] = 4 - 2 + 5 = 7`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [4, 2, 5, 3], states: { 1: "compare", 2: "active" } },
            { kind: "calc", left: "5", op: "−", right: "2", result: "3", verdict: "match", verdictText: "positive rise" },
            { kind: "calc", left: "4", op: "+", right: "3", result: "7" },
            { kind: "vars", items: [{ name: "best", value: "7", state: "found" }] },
          ],
        },
        {
          title: "i = 3: 5 → 3 is a drop",
          body:
            "`3 - 5 = -2` → add 0. The final 3 only matters if something lower follows it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [4, 2, 5, 3], states: { 2: "compare", 3: "active" } },
            { kind: "calc", left: "3", op: "−", right: "5", result: "−2", verdict: "too-small", verdictText: "add 0" },
            { kind: "vars", items: [{ name: "best", value: "7" }] },
          ],
        },
        {
          title: "Why the rises telescope",
          body:
            "The corners of the zig-zag are 4 (start), 2 (valley), 5 (peak). Walking them gives `4 - 2 + 5`, while summing rises gives `4 + (5 - 2)` - the same number, because the valley appears once with each sign.\n\nEvery in-between value cancels the same way, so the formula is exact.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
            { kind: "calc", left: "2", op: "+", right: "5", result: "7", verdict: "match", verdictText: "same total" },
            { kind: "vars", items: [{ name: "4 + (5 − 2)", value: "7" }] },
          ],
        },
        {
          title: "Return 7",
          body:
            "The loop is done; return `best = 7`.\n\nEach neighbour pair is touched once - O(n) time and O(1) space, the optimal approach.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 5, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
            },
            { kind: "answer", label: "return", value: "7", sub: "4 + (5 − 2), one pass" },
          ],
        },
      ],
    },
  ],
};
