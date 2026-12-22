import type { Lesson } from "../../lib/types";

export const waysToMakeAFairArray: Lesson = {
  question: 1664,
  statement:
    "You are given an integer array `nums`. Choose exactly one index and remove that element - everything after it shifts one place left. The array is fair when the sum of the values at even indices equals the sum at odd indices. Return the number of indices whose removal makes the array fair.",
  example: {
    input: "nums = [2,1,6,4]",
    output: "1",
    explanation:
      "Removing index 1 leaves [2,6,4]: even positions sum 2 + 4 = 6, odd positions sum 6. Removing any other index is not fair.",
  },
  tags: ["Array", "Prefix Sum"],
  approaches: [
    {
      id: "rebuild-and-sum",
      name: "Rebuild and sum",
      tagline: "For every index, cut it out, rebuild the array, and add up both parities from scratch.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for skip in range(n):",
        "    rest = nums without nums[skip]",
        "    if sum(rest[0::2]) == sum(rest[1::2]):",
        "        best += 1",
        "return best",
      ],
      code: `def ways_to_make_fair(nums):
    n = len(nums)
    count = 0
    for skip in range(n):
        rest = nums[:skip] + nums[skip + 1:]
        if sum(rest[0::2]) == sum(rest[1::2]):
            count += 1
    return count`,
      steps: [
        {
          title: "Four candidate removals",
          body:
            "`n = 4`, so there are exactly 4 things to try: delete index 0, 1, 2 or 3. `count` starts at 0 and only grows when the rebuilt array is fair.\n\nFor each `skip`, `rest` is the array with that one element cut out - every later element slides one position left, which flips the parity of all of them.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 6, 4],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "candidates", value: "4" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "skip = 0: rest = [1, 6, 4]",
          body:
            "Deleting the 2 leaves `[1, 6, 4]`. Even positions hold 1 and 4 → 5, the odd position holds 6.\n\n5 ≠ 6, so this removal is not fair and `count` stays 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "rest",
              values: [1, 6, 4],
              states: { 0: "active", 1: "compare", 2: "active" },
              caption: "after removing nums[0] - even cells are solid, the odd cell is the compare tone",
            },
            {
              kind: "calc",
              label: "even vs odd",
              left: "5",
              op: "==",
              right: "6",
              result: "False",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "skip = 1: fair",
          body:
            "Deleting the 1 leaves `[2, 6, 4]`. Even positions: 2 + 4 = 6; the odd position: 6.\n\n6 == 6, so this removal is fair - `count` becomes 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "rest",
              values: [2, 6, 4],
              states: { 0: "active", 1: "compare", 2: "active" },
              caption: "after removing nums[1]",
            },
            {
              kind: "calc",
              label: "even vs odd",
              left: "6",
              op: "==",
              right: "6",
              result: "True",
              verdict: "match",
              verdictText: "fair → count += 1",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "skip = 2: rest = [2, 1, 4]",
          body:
            "Deleting the 6 leaves `[2, 1, 4]`. Even positions: 2 + 4 = 6; the odd position: 1.\n\n6 ≠ 1, not fair.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "rest",
              values: [2, 1, 4],
              states: { 0: "active", 1: "compare", 2: "active" },
              caption: "after removing nums[2]",
            },
            {
              kind: "calc",
              label: "even vs odd",
              left: "6",
              op: "==",
              right: "1",
              result: "False",
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "skip = 3: rest = [2, 1, 6]",
          body:
            "Deleting the 4 leaves `[2, 1, 6]`. Even positions: 2 + 6 = 8; the odd position: 1.\n\n8 ≠ 1, not fair. That was the last candidate.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "rest",
              values: [2, 1, 6],
              states: { 0: "active", 1: "compare", 2: "active" },
              caption: "after removing nums[3]",
            },
            {
              kind: "calc",
              label: "even vs odd",
              left: "8",
              op: "==",
              right: "1",
              result: "False",
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Return 1",
          body:
            "Only `skip = 1` produced a fair array, so the answer is 1.\n\nThe work was correct but expensive: each removal rebuilt and re-summed almost the whole array - O(n) removals × O(n) summing = **O(n²)**.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 6, 4],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: "1",
              sub: "one fair removal out of 4",
            },
          ],
        },
      ],
    },
    {
      id: "suffix-prefix-arrays",
      name: "Prefix tables",
      tagline: "Precompute the even/odd sums of every prefix once, then test each removal with pure lookups.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "even_pre[i] = even-index sum of nums[:i]",
        "odd_pre[i]  = odd-index sum of nums[:i]",
        "count = 0",
        "for i in range(n):",
        "    new_even = even_pre[i] + (odd_total - odd_pre[i+1])",
        "    new_odd  = odd_pre[i] + (even_total - even_pre[i+1])",
        "    if new_even == new_odd:",
        "        count += 1",
        "return count",
      ],
      code: `def ways_to_make_fair(nums):
    n = len(nums)
    even_pre = [0] * (n + 1)
    odd_pre = [0] * (n + 1)
    for i in range(n):
        even_pre[i + 1] = even_pre[i] + (nums[i] if i % 2 == 0 else 0)
        odd_pre[i + 1] = odd_pre[i] + (nums[i] if i % 2 else 0)
    count = 0
    for i in range(n):
        new_even = even_pre[i] + (odd_pre[n] - odd_pre[i + 1])
        new_odd = odd_pre[i] + (even_pre[n] - even_pre[i + 1])
        if new_even == new_odd:
            count += 1
    return count`,
      steps: [
        {
          title: "Build both prefix tables",
          body:
            "`even_pre[i]` sums the even-index elements of `nums[:i]`, `odd_pre[i]` sums the odd-index ones. One left-to-right pass fills both: copy the previous entry, then add `nums[i]` if `i` has that parity.\n\nThe last entries are the totals: `even_pre[4] = 2 + 6 = 8`, `odd_pre[4] = 1 + 4 = 5`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 6, 4],
              states: { 0: "active", 2: "active" },
            },
            {
              kind: "array",
              label: "even_pre",
              values: [0, 2, 2, 8, 8],
              states: { 4: "found" },
              caption: "entry i = even-index sum of the first i elements",
            },
            {
              kind: "array",
              label: "odd_pre",
              values: [0, 0, 1, 1, 5],
              states: { 4: "found" },
              caption: "entry i = odd-index sum of the first i elements",
            },
          ],
        },
        {
          title: "i = 0: right side flips parity",
          body:
            "Removing index 0 shifts everything to its right one place left, so parities swap. What is left of the gap keeps its parity (the prefix), what is right of it flips: new even = `even_pre[0] + (odd_total - odd_pre[1])`, new odd = `odd_pre[0] + (even_total - even_pre[1])`.\n\n0 + (5 - 0) = 5 versus 0 + (8 - 2) = 6 → not fair.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 6, 4],
              states: { 0: "out", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "calc",
              label: "new_even",
              left: "0",
              op: "+",
              right: "(5 − 0)",
              result: "5",
            },
            {
              kind: "calc",
              label: "new_odd",
              left: "0",
              op: "+",
              right: "(8 − 2)",
              result: "6",
            },
            { kind: "vars", items: [{ name: "fair?", value: "5 ≠ 6 → no" }] },
          ],
        },
        {
          title: "i = 1: 6 == 6 → fair",
          body:
            "Now the gap is at index 1. new even = `even_pre[1] + (5 - odd_pre[2])` = 2 + (5 - 1), new odd = `odd_pre[1] + (8 - even_pre[2])` = 0 + (8 - 2).\n\nBoth sides equal 6, so this removal is fair: `count` becomes 1.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 6, 4],
              states: { 0: "visited", 1: "out", 2: "muted", 3: "muted" },
            },
            {
              kind: "calc",
              label: "new_even",
              left: "2",
              op: "+",
              right: "(5 − 1)",
              result: "6",
            },
            {
              kind: "calc",
              label: "new_odd",
              left: "0",
              op: "+",
              right: "(8 − 2)",
              result: "6",
              verdict: "match",
              verdictText: "6 == 6 → count += 1",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 2: 6 vs 1",
          body:
            "new even = `even_pre[2] + (5 - odd_pre[3])` = 2 + (5 - 1) = 6; new odd = `odd_pre[2] + (8 - even_pre[3])` = 1 + (8 - 8) = 1.\n\nNot fair.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 6, 4],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "muted" },
            },
            {
              kind: "calc",
              label: "new_even",
              left: "2",
              op: "+",
              right: "(5 − 1)",
              result: "6",
            },
            {
              kind: "calc",
              label: "new_odd",
              left: "1",
              op: "+",
              right: "(8 − 8)",
              result: "1",
            },
            { kind: "vars", items: [{ name: "fair?", value: "6 ≠ 1 → no" }] },
          ],
        },
        {
          title: "i = 3: 8 vs 1",
          body:
            "new even = `even_pre[3] + (5 - odd_pre[4])` = 8 + (5 - 5) = 8; new odd = `odd_pre[3] + (8 - even_pre[4])` = 1 + (8 - 8) = 1.\n\nNot fair - the last index is done.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 6, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out" },
            },
            {
              kind: "calc",
              label: "new_even",
              left: "8",
              op: "+",
              right: "(5 − 5)",
              result: "8",
            },
            {
              kind: "calc",
              label: "new_odd",
              left: "1",
              op: "+",
              right: "(8 − 8)",
              result: "1",
            },
            { kind: "vars", items: [{ name: "fair?", value: "8 ≠ 1 → no" }] },
          ],
        },
        {
          title: "Return 1",
          body:
            "Only i = 1 was fair, so return 1. Two linear passes replace the nested rebuild-and-sum - **O(n)** time, with O(n) extra space for the tables.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 6, 4],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: "1",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "running-totals",
      name: "Running totals",
      tagline: "Keep a two-slot prefix and a two-slot suffix and update both during a single sweep.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "prefix = [0, 0]              # even, odd sums left of i",
        "suffix = [even total, odd total]",
        "count = 0",
        "for i, num in enumerate(nums):",
        "    suffix[i % 2] -= num    # remove nums[i]",
        "    if prefix[0] + suffix[1] == prefix[1] + suffix[0]:",
        "        count += 1",
        "    prefix[i % 2] += num",
        "return count",
      ],
      code: `def ways_to_make_fair(nums):
    prefix = [0, 0]
    suffix = [sum(nums[0::2]), sum(nums[1::2])]
    count = 0
    for i, num in enumerate(nums):
        suffix[i % 2] -= num
        if prefix[0] + suffix[1] == prefix[1] + suffix[0]:
            count += 1
        prefix[i % 2] += num
    return count`,
      steps: [
        {
          title: "Split the array into two sums",
          body:
            "The same prefix/suffix idea, but the tables shrink to two numbers each. `suffix` holds the even and odd totals (8 = 2 + 6, 5 = 1 + 4); `prefix` starts at [0, 0] and grows as the gap moves right.\n\nAt every index the check is `prefix[0] + suffix[1] == prefix[1] + suffix[0]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 6, 4],
            },
            {
              kind: "hash",
              label: "prefix (left of i)",
              entries: [
                { key: "even", value: "0" },
                { key: "odd", value: "0" },
              ],
            },
            {
              kind: "hash",
              label: "suffix (i and right)",
              entries: [
                { key: "even", value: "8", state: "new" },
                { key: "odd", value: "5", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "i = 0: remove 2 from suffix",
          body:
            "First take `nums[0] = 2` out of the suffix: the even total drops 8 → 6. Now compare: `prefix[0] + suffix[1]` = 0 + 5 = 5, `prefix[1] + suffix[0]` = 0 + 6 = 6.\n\nNot equal, so nothing is counted. Afterwards 2 joins the prefix.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 6, 4],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "even", value: "0" },
                { key: "odd", value: "0" },
              ],
            },
            {
              kind: "hash",
              label: "suffix",
              entries: [
                { key: "even", value: "6", state: "new" },
                { key: "odd", value: "5" },
              ],
            },
            {
              kind: "calc",
              left: "0 + 5",
              op: "==",
              right: "0 + 6",
              result: "False",
            },
          ],
        },
        {
          title: "i = 1: 6 == 6 → fair",
          body:
            "The 1 leaves the suffix: odd total 5 → 4. Compare: `2 + 4 = 6` and `0 + 6 = 6`.\n\nEqual - this index is fair, so `count` becomes 1. Then 1 joins the prefix.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 6, 4],
              states: { 0: "visited", 1: "active", 2: "muted", 3: "muted" },
            },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "even", value: "2" },
                { key: "odd", value: "0" },
              ],
            },
            {
              kind: "hash",
              label: "suffix",
              entries: [
                { key: "even", value: "6" },
                { key: "odd", value: "4", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "2 + 4",
              op: "==",
              right: "0 + 6",
              result: "True",
              verdict: "match",
              verdictText: "6 == 6 → count += 1",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 2: 6 vs 1",
          body:
            "Remove the 6 from the suffix: even total 6 → 0. Compare: `2 + 4 = 6` versus `1 + 0 = 1`.\n\nNot fair. Then 6 joins the prefix, making its even part 8.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 6, 4],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "muted" },
            },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "even", value: "2" },
                { key: "odd", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "suffix",
              entries: [
                { key: "even", value: "0", state: "new" },
                { key: "odd", value: "4" },
              ],
            },
            {
              kind: "calc",
              left: "2 + 4",
              op: "==",
              right: "1 + 0",
              result: "False",
            },
          ],
        },
        {
          title: "i = 3: 8 vs 1",
          body:
            "Remove the 4: odd total 4 → 0. Compare: `8 + 0 = 8` versus `1 + 0 = 1`.\n\nNot fair - the sweep is over.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 6, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "even", value: "8" },
                { key: "odd", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "suffix",
              entries: [
                { key: "even", value: "0" },
                { key: "odd", value: "0", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "8 + 0",
              op: "==",
              right: "1 + 0",
              result: "False",
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "Only i = 1 passed the check, so return 1. Each element is added to the prefix once and removed from the suffix once - **O(n)** time and O(1) extra space, the optimal shape of this solution.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 6, 4],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: "1",
              sub: "O(n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
