import type { Lesson } from "../../lib/types";

export const minimumMovesII: Lesson = {
  question: 462,
  statement:
    "Given an integer array `nums`, one move picks a single element and increments or decrements it by 1. Return the minimum number of moves needed to make every element equal.",
  example: {
    input: "nums = [1, 2, 3]",
    output: "2",
    explanation: "Equalize on 2: |1 − 2| + |2 − 2| + |3 − 2| = 1 + 0 + 1 = 2 moves.",
  },
  tags: ["Array", "Math", "Sorting"],
  approaches: [
    {
      id: "try-every-target",
      name: "Try every target",
      tagline: "Every element must end on the same value - so try each candidate value and keep the cheapest.",
      time: "O(n · range)",
      space: "O(1)",
      pseudocode: [
        "best = infinity",
        "for target from min(nums) to max(nums):",
        "    moves = 0",
        "    for num in nums:",
        "        moves += |num - target|",
        "    if moves < best:",
        "        best = moves",
        "return best",
      ],
      code: `def min_moves2(nums):
    best = float("inf")
    for target in range(min(nums), max(nums) + 1):
        moves = 0
        for num in nums:
            moves += abs(num - target)
        if moves < best:
            best = moves
    return best`,
      steps: [
        {
          title: "Try target = 1 first",
          body:
            "All elements must end on one common value. Moving an element to `target` costs `|num - target|` moves, so the total cost of a target is just the sum of distances.\n\nThe cheapest target lies between the smallest and largest value, so we try every integer from 1 to 3, starting at 1 with `best = ∞`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "target", index: 0 }],
            },
            { kind: "vars", items: [{ name: "target", value: "1" }, { name: "best", value: "∞" }] },
          ],
        },
        {
          title: "Distances to 1: 0 + 1 + 2",
          body:
            "For each element, take its distance to the target: `|1−1| = 0`, `|2−1| = 1`, `|3−1| = 2`.\n\nSumming them gives `moves = 0 + 1 + 2 = 3` - the cost of making everything 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [{ name: "target", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "|1−1|", value: "0" },
                { name: "|2−1|", value: "1" },
                { name: "|3−1|", value: "2" },
                { name: "moves", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "3 < ∞ → best = 3",
          body:
            "3 beats the current best, so remember it: `best = 3`.\n\nThe outer loop then moves on to `target = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "visited" },
              pointers: [{ name: "target", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "moves", value: "3" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Distances to 2: 1 + 0 + 1",
          body:
            "Now `target = 2`: `|1−2| = 1`, `|2−2| = 0`, `|3−2| = 1`.\n\n`moves = 1 + 0 + 1 = 2` - already cheaper than 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "target", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "|1−2|", value: "1" },
                { name: "|2−2|", value: "0" },
                { name: "|3−2|", value: "1" },
                { name: "moves", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "2 < 3 → best = 2",
          body: "The new cost is smaller, so `best` drops to 2. Target 3 is the last candidate.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "target", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "moves", value: "2" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Distances to 3: 2 + 1 + 0",
          body:
            "`target = 3`: `|1−3| = 2`, `|2−3| = 1`, `|3−3| = 0`, so `moves = 2 + 1 + 0 = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "compare", 1: "compare", 2: "active" },
              pointers: [{ name: "target", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "|1−3|", value: "2" },
                { name: "|2−3|", value: "1" },
                { name: "|3−3|", value: "0" },
                { name: "moves", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "3 < 2? No → keep best = 2",
          body:
            "The condition fails, so `best` is unchanged. Every candidate has been tried and the loop ends.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "target", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "moves", value: "3", state: "muted" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "The cheapest target is 2, with a total of 2 moves.\n\nTrying every value is correct but the cost grows with the spread of the numbers - sorting will do much better.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "target 2 · |1−2| + |2−2| + |3−2|" }],
        },
      ],
    },
    {
      id: "sort-median",
      name: "Sort + median",
      tagline: "The best target is the median - sort once, take the middle value, sum the distances.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "nums.sort()",
        "median = nums[len(nums) // 2]",
        "moves = 0",
        "for num in nums:",
        "    moves += |num - median|",
        "return moves",
      ],
      code: `def min_moves2(nums):
    nums.sort()
    median = nums[len(nums) // 2]
    moves = 0
    for num in nums:
        moves += abs(num - median)
    return moves`,
      steps: [
        {
          title: "Sort the array",
          body:
            "Sorting puts the values in order so the middle one is easy to grab. `[1, 2, 3]` is already sorted, but the line still runs.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bars",
              label: "nums (sorted)",
              values: [1, 2, 3],
              caption: "ascending order",
            },
          ],
        },
        {
          title: "Median = nums[1] = 2",
          body:
            "`len(nums) // 2 = 1`, so the median is `nums[1] = 2`.\n\nWhy the middle? Move the target one step right: every element on the left gets 1 more expensive, every element on the right 1 cheaper. While more elements sit on the right, moving right is a win - the median is exactly where that balance flips.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "Any target between 1 and 3 costs the same here",
            text: "For an even count, every value between the two middle elements is optimal - the median is just the easiest one to pick.",
          },
          visual: [
            {
              kind: "bars",
              label: "nums (sorted)",
              values: [1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "median", index: 1 }],
            },
            { kind: "vars", items: [{ name: "median", value: "2" }, { name: "moves", value: "0" }] },
          ],
        },
        {
          title: "|1 − 2| = 1 → moves = 1",
          body:
            "Walk the array and add each distance to the median. First element: `|1 − 2| = 1`, so `moves = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "nums (sorted)",
              values: [1, 2, 3],
              states: { 0: "active", 1: "found" },
              pointers: [{ name: "median", index: 1 }],
            },
            { kind: "calc", left: "1", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "moves", value: "1", state: "new" }] },
          ],
        },
        {
          title: "|2 − 2| = 0 → moves = 1",
          body:
            "The median itself costs nothing: `|2 − 2| = 0`, so `moves` stays 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "nums (sorted)",
              values: [1, 2, 3],
              states: { 1: "found", 2: "active" },
              pointers: [{ name: "median", index: 1 }],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "moves", value: "1" }] },
          ],
        },
        {
          title: "|3 − 2| = 1 → moves = 2",
          body:
            "Last element: `|3 − 2| = 1`, so `moves = 1 + 1 = 2`.\n\nThe symmetric pair 1 and 3 contributes 1 + 1 = 2, the same as their gap of 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "nums (sorted)",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "found", 2: "visited" },
              pointers: [{ name: "median", index: 1 }],
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "moves", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "`moves = 2` is returned.\n\nSorting dominates the cost, and each element is touched once after it - O(n log n) instead of trying every target.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "median = 2 · O(n log n)" }],
        },
      ],
    },
    {
      id: "quickselect-median",
      name: "Quickselect median",
      tagline: "We only need the median - partition around a pivot and recurse into the side that contains it.",
      time: "O(n) average",
      space: "O(n) average",
      pseudocode: [
        "pivot = a random element of nums",
        "low  = elements < pivot",
        "mid  = elements == pivot",
        "high = elements > pivot",
        "if k < len(low): search low",
        "elif k < len(low) + len(mid): return pivot",
        "else: search high with k - len(low) - len(mid)",
        "median = kth_smallest(nums, len(nums) // 2)",
        "return sum of |n - median|",
      ],
      code: `import random

def min_moves2(nums):
    median = kth_smallest(nums, len(nums) // 2)
    return sum(abs(n - median) for n in nums)

def kth_smallest(nums, k):
    pivot = random.choice(nums)
    low = [n for n in nums if n < pivot]
    mid = [n for n in nums if n == pivot]
    high = [n for n in nums if n > pivot]
    if k < len(low):
        return kth_smallest(low, k)
    if k < len(low) + len(mid):
        return pivot
    return kth_smallest(high, k - len(low) - len(mid))`,
      steps: [
        {
          title: "We need index k = 1",
          body:
            "`len(nums) // 2 = 1`, so the median is whatever would sit at index 1 after sorting - but we never sort.\n\n`kth_smallest(nums, 1)` must find that element.",
          pseudoLine: 8,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 1: "active" },
              caption: "the element wanted at index 1",
            },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "Pick a pivot",
          body:
            "Quickselect is quicksort that only follows the side containing the k-th element. First choose a pivot value at random - say `random.choice` returns 2.\n\nThe pivot is a value, not a position: the next three lines split the array around it.",
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "pivot", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pivot", value: "2" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "low = values < 2",
          body: "Only 1 is smaller than the pivot, so `low = [1]`.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "compare" } },
            { kind: "array", label: "low", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "mid = values == 2",
          body: "Exactly one element equals the pivot: `mid = [2]`.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 1: "compare" } },
            { kind: "array", label: "mid", values: [2] },
          ],
        },
        {
          title: "high = values > 2",
          body: "Only 3 is larger: `high = [3]`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 2: "compare" } },
            { kind: "array", label: "high", values: [3] },
          ],
        },
        {
          title: "First test: is 1 < 1?",
          body:
            "The buckets are laid out in order - all of `low`, then `mid`, then `high` - so the k-th element is in `low` when `k < len(low)`.\n\nCompute it: `len(low) = 1`, and `1 < 1` is false. Line 13 is skipped.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "len(low)", value: "1" },
                { name: "k < len(low)", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Second test: is 1 < 2?",
          body:
            "Now add the middle bucket: `len(low) + len(mid) = 1 + 1 = 2`. The test `1 < 2` is true, so index 1 lies inside `mid`.\n\nEvery element of `mid` equals the pivot, so line 15 returns `median = 2` - no sort needed.",
          pseudoLine: 6,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "A different pivot just changes the road",
            text: "If the pivot had been 1, low would be empty and the search would recurse into high with k = 0 - same result, more rounds.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "len(low) + len(mid)", value: "2" },
                { name: "k < 2", value: "true", state: "found" },
                { name: "median", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Sum the distances to 2",
          body:
            "Back in `min_moves2`: `sum(abs(n - 2) for n in nums)` = `|1−2| + |2−2| + |3−2|` = `1 + 0 + 1` = 2.",
          pseudoLine: 9,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1 + 0", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "|1−2|", value: "1" },
                { name: "|2−2|", value: "0" },
                { name: "|3−2|", value: "1" },
                { name: "total", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "The median is found in linear time on average, and the final sum is one more linear pass.\n\nThe `O(n)` space is only for the bucket lists - an in-place partition would make it `O(1)`.",
          pseudoLine: 9,
          codeLine: 5,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "quickselect median = 2 · O(n) average" }],
        },
      ],
    },
  ],
};
