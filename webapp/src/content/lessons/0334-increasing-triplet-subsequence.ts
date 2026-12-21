import type { Lesson } from "../../lib/types";

export const increasingTripletSubsequence: Lesson = {
  question: 334,
  statement:
    "Given an integer array `nums`, return `true` if there is a triple of indices `i < j < k` with `nums[i] < nums[j] < nums[k]`. Otherwise return `false`. The follow-up asks for O(n) time and O(1) extra space.",
  example: {
    input: "nums = [1, 2, 3, 4, 5]",
    output: "true",
    explanation:
      "Indices 0 < 1 < 2 hold 1 < 2 < 3. For the descending [5, 4, 3, 2, 1] no increasing triple exists, so the answer there is false.",
  },
  tags: ["Array", "Greedy"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every triple of indices and test the two inequalities.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "for i in 0..n-1:",
        "    for j in i+1..n-1:",
        "        for k in j+1..n-1:",
        "            if nums[i] < nums[j] < nums[k]:",
        "                return True",
        "return False",
      ],
      code: `def increasing_triplet(nums):
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                if nums[i] < nums[j] < nums[k]:
                    return True
    return False`,
      steps: [
        {
          title: "Pin i, then j, then k",
          body:
            "A triplet needs three different indexes in order: `i < j < k`. The three loops enumerate every such combination - first `i = 0`, then `j = 1`, then `k` starts at 2.\n\nWith `n = 5` there are 5·4·3/6 = 10 triples to test, and `(0, 1, 2)` is the first candidate.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "candidate triples", value: "10" },
              ],
            },
          ],
        },
        {
          title: "First link: 1 < 2",
          body:
            "The chain `nums[i] < nums[j] < nums[k]` is evaluated from the left. Compute the first link: `nums[0] = 1` against `nums[1] = 2`.\n\n`1 < 2` is true, so Python goes on to the second link.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "muted" },
              ],
              connectors: [{ from: 0, to: 1, label: "1 < 2", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True" },
          ],
        },
        {
          title: "Second link: 2 < 3",
          body:
            "Now `nums[1] = 2` against `nums[2] = 3`: `2 < 3` is also true.\n\nBoth links hold, so this triple is a witness - the `if` body runs on the very first candidate.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "muted" },
              ],
              connectors: [{ from: 1, to: 2, label: "2 < 3", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True" },
          ],
        },
        {
          title: "Return True",
          body:
            "The witness `1 < 2 < 3` at indices `0 < 1 < 2` is enough - return `True` without touching the remaining elements.\n\nWhen no triple works (for example the descending `[5, 4, 3, 2, 1]`) every one of the 10 candidates is tested before returning `False`. That exhaustive worst case is why this is O(n³).",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "The cost",
            text: "Each extra element multiplies the number of triples: n = 100 already means 161,700 checks.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "out" },
              pointers: [
                { name: "i", index: 0, tone: "mint" },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "mint" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "1 < 2 < 3 at indices 0, 1, 2" },
          ],
        },
      ],
    },
    {
      id: "middle-element",
      name: "Middle element + prefix/suffix",
      tagline: "For each j, know the smallest value on its left and the largest on its right.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "left_min[i] = min(nums[0..i-1])",
        "right_max[i] = max(nums[i+1..n-1])",
        "for j in 0..n-1:",
        "    if left_min[j] < nums[j] < right_max[j]:",
        "        return True",
        "return False",
      ],
      code: `def increasing_triplet(nums):
    n = len(nums)
    left_min = [float("inf")] * n
    for i in range(1, n):
        left_min[i] = min(left_min[i - 1], nums[i - 1])
    right_max = [float("-inf")] * n
    for i in range(n - 2, -1, -1):
        right_max[i] = max(right_max[i + 1], nums[i + 1])
    for j in range(n):
        if left_min[j] < nums[j] < right_max[j]:
            return True
    return False`,
      steps: [
        {
          title: "left_min: smallest value on the left",
          body:
            "Fix the middle index `j`. A triplet through `j` needs some smaller value to its left. Instead of rescanning the prefix every time, precompute `left_min[j]` = minimum of `nums[0..j-1]`.\n\nIndex 0 has nothing on its left, so it keeps the sentinel `∞`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "left_min",
              values: ["∞", 1, 1, 1, 1],
              states: { 0: "muted" },
              caption: "left_min[j] never includes nums[j] itself",
            },
          ],
        },
        {
          title: "right_max: largest value on the right",
          body:
            "The mirror image: `right_max[j]` = maximum of `nums[j+1..n-1]`, filled from the end backwards. The last index gets `-∞`.\n\nNow any position can be tested as the middle of a triplet with two O(1) lookups.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 4: "active" },
            },
            {
              kind: "array",
              label: "right_max",
              values: [5, 5, 5, 5, "-∞"],
              states: { 4: "muted" },
              caption: "right_max[j] never includes nums[j] itself",
            },
          ],
        },
        {
          title: "j = 0: nothing on the left",
          body:
            "Test positions in order, starting at `j = 0`. Compute the first half of the chain: `left_min[0] = ∞ < nums[0] = 1`?\n\n`∞ < 1` is false - nothing can be smaller than the first element when there is nothing before it. The chain short-circuits and this `j` is skipped.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left_min[0]", value: "∞" },
                { name: "right_max[0]", value: "5" },
              ],
            },
            { kind: "calc", left: "∞", op: "<", right: "1", result: "False" },
          ],
        },
        {
          title: "j = 1: 1 < 2?",
          body:
            "Move to `j = 1`. Its left minimum is `nums[0] = 1`, so compute `1 < 2` - the first half of the chain.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True" },
          ],
        },
        {
          title: "…and 2 < 5?",
          body:
            "Second half: `nums[1] = 2 < right_max[1] = 5` → true. That 5 comes from index 4, far to the right.\n\nBoth halves hold, so 2 is the middle of the increasing triplet `1 < 2 < 5`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "active", 4: "compare" },
              pointers: [{ name: "j", index: 1 }],
              connectors: [{ from: 1, to: 4, label: "2 < 5", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "<", right: "5", result: "True" },
          ],
        },
        {
          title: "Both hold → return True",
          body:
            "Return `True`. Both arrays took one pass to build and one pass to test - O(n) time, but O(n) extra memory.\n\nThe greedy approach next keeps the same information in just two numbers.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 4: "found", 2: "out", 3: "out" },
            },
            { kind: "answer", label: "return", value: "True", sub: "prefix + suffix arrays · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "greedy-two-smallest",
      name: "Greedy: first and second",
      tagline: "Track the smallest value and the smallest pair tail seen so far - one pass, two numbers.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "first = second = inf",
        "for num in nums:",
        "    if num <= first:",
        "        first = num",
        "    elif num <= second:",
        "        second = num",
        "    else:",
        "        return True      # first < second < num",
        "return False",
      ],
      code: `def increasing_triplet(nums):
    first = second = float("inf")
    for num in nums:
        if num <= first:
            first = num
        elif num <= second:
            second = num
        else:
            return True
    return False`,
      steps: [
        {
          title: "Two numbers carry the whole state",
          body:
            "`first` is the smallest value seen so far. `second` is the smallest possible tail of an increasing pair seen so far - some earlier value is strictly smaller than it.\n\nInitially nothing is seen, so both are `∞`. The moment a number is greater than `second`, we have `first < second < num` and the answer is `True`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "∞" },
                { name: "second", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "num = 1: compute 1 ≤ first",
          body:
            "First candidate: compare `1` with `first = ∞`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "∞" },
                { name: "second", value: "∞" },
              ],
            },
            { kind: "calc", left: "1", op: "≤", right: "∞", result: "True" },
          ],
        },
        {
          title: "first = 1",
          body:
            "The comparison was true, so `first` becomes 1. `second` stays `∞` - an increasing pair still needs a larger second value.\n\nThe `≤` is deliberate: equal values replace instead of extending, because the triplet needs strict inequalities.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited" },
              pointers: [{ name: "num", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "1", state: "new" },
                { name: "second", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "num = 2: compute 2 ≤ first",
          body:
            "Next candidate 2. Compare it with the current `first = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "1" },
                { name: "second", value: "∞" },
              ],
            },
            { kind: "calc", left: "2", op: "≤", right: "1", result: "False" },
          ],
        },
        {
          title: "elif: compute 2 ≤ second",
          body:
            "The `if` failed, so the `elif` runs: `2 ≤ second = ∞` → true.\n\nThis is the pair branch: 2 can be the tail of a pair because 1 < 2 already.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
            },
            { kind: "calc", left: "2", op: "≤", right: "∞", result: "True" },
          ],
        },
        {
          title: "second = 2",
          body:
            "`second` becomes 2, so `first = 1 < second = 2`: an increasing pair `(1, 2)` exists in that order.\n\nIf a smaller `first` shows up later, `second` stays valid - it was paired with an even smaller earlier value.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "num", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "1" },
                { name: "second", value: "2", state: "new" },
                { name: "pair", value: "1 < 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "num = 3: compute 3 ≤ first",
          body:
            "Candidate 3 against `first = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            { kind: "calc", left: "3", op: "≤", right: "1", result: "False" },
          ],
        },
        {
          title: "elif: compute 3 ≤ second",
          body:
            "`3 ≤ second = 2` is false too, so neither the `if` nor the `elif` fires.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "1" },
                { name: "second", value: "2" },
              ],
            },
            { kind: "calc", left: "3", op: "≤", right: "2", result: "False" },
          ],
        },
        {
          title: "else → return True",
          body:
            "Both comparisons failed, so 3 is greater than `second`: `first < second < 3` is `1 < 2 < 3`. Return `True`.\n\nOn the descending `[5, 4, 3, 2, 1]` every number only lowers `first` or `second`, the `else` never runs, and the loop returns `False`. One pass, two variables - the optimal O(n) time and O(1) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "out" },
              pointers: [{ name: "num", index: 2, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "1" },
                { name: "second", value: "2" },
                { name: "num", value: "3", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "1 < 2 < 3" },
          ],
        },
      ],
    },
  ],
};
