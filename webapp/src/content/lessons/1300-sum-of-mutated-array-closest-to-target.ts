import type { Lesson } from "../../lib/types";

export const sumOfMutatedArrayClosestToTarget: Lesson = {
  question: 1300,
  statement:
    "Given an integer array `arr` and a `target`, choose a value `v` and mutate every element to `min(v, arr[i])`. Return the value `v` that makes the mutated sum closest to `target` - and if several values tie, return the smallest one.",
  example: {
    input: "arr = [4, 9, 3], target = 10",
    output: "3",
    explanation:
      "v = 3 gives 3 + 3 + 3 = 9 (distance 1); v = 4 gives 4 + 4 + 3 = 11 (distance 1). The tie goes to the smaller value, 3.",
  },
  tags: ["Array", "Binary Search", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every cap from 0 to max(arr), compute the mutated sum, keep the closest.",
      time: "O(n · max(arr))",
      space: "O(1)",
      pseudocode: [
        "best_v, best_diff = 0, infinity",
        "for v in 0..max(arr):",
        "    total = sum(min(v, x) for x in arr)",
        "    diff = abs(total - target)",
        "    if diff < best_diff:        # ties keep the smaller v",
        "        best_v, best_diff = v, diff",
        "return best_v",
      ],
      code: `def find_best_value(arr, target):
    best_v, best_diff = 0, float("inf")
    for v in range(max(arr) + 1):
        total = sum(min(v, x) for x in arr)
        diff = abs(total - target)
        if diff < best_diff:            # strict: ties keep the smaller v
            best_v, best_diff = v, diff
    return best_v`,
      steps: [
        {
          title: "Every cap from 0 to max(arr)",
          body:
            "`v` can be anything from 0 to `max(arr)`: capping above the maximum changes nothing, so bigger values just repeat `v = max(arr)`.\n\nTry each cap, compute the mutated sum, and keep the cap with the smallest distance to `target`. Because `v` grows upward and the test is strictly `<`, a tie keeps the smaller `v`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "arr", values: [4, 9, 3], caption: "v will cap every element" },
            {
              kind: "vars",
              items: [
                { name: "target", value: "10" },
                { name: "best_v", value: "0" },
                { name: "best_diff", value: "∞" },
                { name: "v range", value: "0..9" },
              ],
            },
          ],
        },
        {
          title: "v = 0: total = 0",
          body:
            "Every element is capped at 0, so the mutated array is all zeros: `0 + 0 + 0 = 0`.\n\nThe distance is `|0 - 10| = 10`, which beats `∞` - the first best is `(0, 10)`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "min(0, arr)", values: [0, 0, 0] },
            { kind: "calc", label: "total", left: "0 + 0", op: "+", right: "0", result: "0" },
            { kind: "calc", label: "distance", left: "10", op: "-", right: "0", result: "10" },
            {
              kind: "vars",
              items: [
                { name: "best_v", value: "0", state: "new" },
                { name: "best_diff", value: "10", state: "new" },
              ],
            },
          ],
        },
        {
          title: "v = 1: total = 3",
          body:
            "Each element becomes `min(1, x) = 1`, so the total is 3. The distance `|3 - 10| = 7` is smaller than 10, so the best becomes `(1, 7)`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "min(1, arr)", values: [1, 1, 1] },
            { kind: "calc", label: "total", left: "1 + 1", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "distance", left: "10", op: "-", right: "3", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "best_v", value: "1", state: "new" },
                { name: "best_diff", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "v = 2: total = 6",
          body:
            "`2 + 2 + 2 = 6`, distance `|6 - 10| = 4 < 7` → new best `(2, 4)`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "min(2, arr)", values: [2, 2, 2] },
            { kind: "calc", label: "total", left: "2 + 2", op: "+", right: "2", result: "6" },
            { kind: "calc", label: "distance", left: "10", op: "-", right: "6", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "best_v", value: "2", state: "new" },
                { name: "best_diff", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "v = 3: total = 9",
          body:
            "`3 + 3 + 3 = 9`, distance `|9 - 10| = 1` → new best `(3, 1)`. Now the sum is just one below the target.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "min(3, arr)", values: [3, 3, 3] },
            { kind: "calc", label: "total", left: "3 + 3", op: "+", right: "3", result: "9", verdict: "too-small", verdictText: "9 < target 10" },
            { kind: "calc", label: "distance", left: "10", op: "-", right: "9", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "best_v", value: "3", state: "new" },
                { name: "best_diff", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "v = 4: distance 1 again - tie",
          body:
            "Capping at 4 gives `4 + 4 + 3 = 11`, one above the target. The distance is `|11 - 10| = 1`, which is **not** strictly smaller than the current best of 1.\n\nSo the update is skipped and `best_v` stays 3 - the tie-break rule in action.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "min(4, arr)", values: [4, 4, 3] },
            { kind: "calc", label: "total", left: "4 + 4", op: "+", right: "3", result: "11", verdict: "too-big", verdictText: "11 > target 10" },
            { kind: "calc", label: "distance", left: "11", op: "-", right: "10", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "best_v", value: "3", state: "found" },
                { name: "best_diff", value: "1" },
              ],
            },
          ],
        },
        {
          title: "v = 5..9: no improvement",
          body:
            "The totals keep growing: 12, 13, 14, 15, 16, so the distances are 2, 3, 4, 5, 6 - all worse than 1.\n\nThe bars show the distance for each `v`; the shortest bars are at 3 and 4, and the tie was already decided in favour of 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "|total(v) - 10|",
              values: [10, 7, 4, 1, 1, 2, 3, 4, 5, 6],
              states: { 3: "found", 4: "compare" },
              pointers: [{ name: "best", index: 3 }],
              caption: "v = 0..9, left to right",
            },
            { kind: "calc", label: "v = 9 (largest total)", left: "4 + 9", op: "+", right: "3", result: "16", verdict: "too-big", verdictText: "distance 6" },
          ],
        },
        {
          title: "Return 3",
          body:
            "The loop ends and `best_v = 3` is the answer. Correct, but the cost is `n` additions for each of the `max(arr) + 1` candidates.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "|total(v) - 10|",
              values: [10, 7, 4, 1, 1, 2, 3, 4, 5, 6],
              states: { 3: "found", 4: "compare" },
              pointers: [{ name: "best", index: 3 }],
            },
            { kind: "answer", label: "return", value: "3", sub: "smallest v with distance 1" },
          ],
        },
      ],
    },
    {
      id: "binary-search-value",
      name: "Binary search on the cap",
      tagline: "total(v) never decreases, so binary search the first v whose sum reaches the target.",
      time: "O(n log max(arr))",
      space: "O(1)",
      pseudocode: [
        "total(v) = sum(min(v, x) for x in arr)",
        "lo, hi = 1, max(arr)",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    if total(mid) >= target: hi = mid",
        "    else: lo = mid + 1",
        "# lo is the smallest v with total(v) >= target",
        "if target - total(lo-1) <= total(lo) - target:",
        "    return lo - 1",
        "return lo",
      ],
      code: `def find_best_value(arr, target):
    def total(v):
        return sum(min(v, x) for x in arr)
    lo, hi = 1, max(arr)
    while lo < hi:
        mid = (lo + hi) // 2
        if total(mid) >= target:
            hi = mid
        else:
            lo = mid + 1
    if target - total(lo - 1) <= total(lo) - target:
        return lo - 1
    return lo`,
      steps: [
        {
          title: "total(v) grows with v",
          body:
            "Raising the cap can only raise (or keep) each `min(v, x)`, so `total(v)` is non-decreasing. That means there is a first `v` where the sum reaches `target` - a perfect binary search boundary.\n\nSearch `v` in `[1, max(arr)]`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "arr", values: [4, 9, 3] },
            {
              kind: "vars",
              items: [
                { name: "target", value: "10" },
                { name: "lo", value: "1" },
                { name: "hi", value: "9" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 9) // 2 = 5",
          body:
            "Compute the middle cap first: `mid = 5`. Then read the sum it produces - every element caps at 5, and `4 + 5 + 3 = 12`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "min(5, arr)", values: [4, 5, 3], caption: "v = 5" },
            { kind: "calc", label: "mid", left: "(1 + 9)", op: "//", right: "2", result: "5" },
            { kind: "calc", label: "total(5)", left: "4 + 5", op: "+", right: "3", result: "12" },
          ],
        },
        {
          title: "12 >= 10 → hi = 5",
          body:
            "The sum at 5 is already above the target. Since `total` only grows, every `v >= 5` is also too big - the crossing point must be at 5 or to its left.\n\n`hi = mid = 5`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "12", op: ">=", right: "10", result: "True", verdict: "too-big", verdictText: "12 >= 10 → keep the left half" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "mid", value: "5" },
                { name: "hi", value: "5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 5) // 2 = 3",
          body:
            "The range shrank to `[1, 5]`. New middle: `mid = 3`, and `min(3, arr)` sums to `3 + 3 + 3 = 9`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "min(3, arr)", values: [3, 3, 3], caption: "v = 3" },
            { kind: "calc", label: "mid", left: "(1 + 5)", op: "//", right: "2", result: "3" },
            { kind: "calc", label: "total(3)", left: "3 + 3", op: "+", right: "3", result: "9" },
          ],
        },
        {
          title: "9 < 10 → lo = 4",
          body:
            "9 is below the target, so 3 is too small - and so is everything left of it. `lo = mid + 1 = 4`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "9", op: ">=", right: "10", result: "False", verdict: "too-small", verdictText: "9 < 10 → keep the right half" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "4", state: "active" },
                { name: "mid", value: "3" },
                { name: "hi", value: "5" },
              ],
            },
          ],
        },
        {
          title: "mid = (4 + 5) // 2 = 4",
          body:
            "Range `[4, 5]`, middle 4. The capped array is `4 + 4 + 3 = 11`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "min(4, arr)", values: [4, 4, 3], caption: "v = 4" },
            { kind: "calc", label: "mid", left: "(4 + 5)", op: "//", right: "2", result: "4" },
            { kind: "calc", label: "total(4)", left: "4 + 4", op: "+", right: "3", result: "11" },
          ],
        },
        {
          title: "11 >= 10 → hi = 4, loop ends",
          body:
            "`hi = mid = 4`, and now `lo == hi == 4`. The loop stops: 4 is the smallest cap whose sum reaches 10, because `total(3) = 9 < 10 <= total(4) = 11`.\n\nBut the closest sum might come from the value just below the crossing - we must compare 3 and 4.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "11", op: ">=", right: "10", result: "True", verdict: "too-big", verdictText: "11 >= 10 → hi = 4" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "4", state: "active" },
                { name: "hi", value: "4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Compare the two neighbours",
          body:
            "Only `lo - 1 = 3` and `lo = 4` can be closest. From the probes: `total(3) = 9` and `total(4) = 11`.\n\nDistances: `10 - 9 = 1` and `11 - 10 = 1`. The condition `<=` is true, so the tie is decided in favour of the smaller value.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "distance(lo-1) vs distance(lo)", left: "10 - 9", op: "<=", right: "11 - 10", result: "1 <= 1 → True", verdict: "match", verdictText: "tie → return the smaller value" },
            {
              kind: "vars",
              items: [
                { name: "total(3)", value: "9" },
                { name: "total(4)", value: "11" },
                { name: "dist(3)", value: "1" },
                { name: "dist(4)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Each probe did `n` additions and halved the range, so the cost is `O(n log max(arr))` - no sorting needed.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "|total(v) - 10|",
              values: [10, 7, 4, 1, 1, 2, 3, 4, 5, 6],
              states: { 3: "found", 4: "compare" },
              pointers: [{ name: "returned", index: 3 }],
              caption: "v = 0..9",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n log max(arr)) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "sort-and-shrink",
      name: "Sort + shrink the target",
      tagline: "Sort descending, drop the smallest elements that are always capped, then round the remaining target.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "arr.sort(reverse=True)",
        "largest = arr[0]",
        "while arr and arr[-1] * len(arr) <= target:",
        "    target -= arr.pop()",
        "if not arr: return largest",
        "k = len(arr)",
        "x = (target - 1) // k",
        "if target - x*k <= (x+1)*k - target: return x",
        "return x + 1",
      ],
      code: `def find_best_value(arr, target):
    arr.sort(reverse=True)
    largest = arr[0]
    while arr and arr[-1] * len(arr) <= target:
        target -= arr.pop()
    if not arr:
        return largest
    k = len(arr)
    x = (target - 1) // k
    if target - x * k <= (x + 1) * k - target:
        return x
    return x + 1`,
      steps: [
        {
          title: "Sort descending",
          body:
            "With the array sorted from largest to smallest, the smallest element sits at the end. That is the one that constrains a cap the most.\n\nKeep `largest` around: if every element gets dropped, `max(arr)` is the answer.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr (sorted desc)",
              values: [9, 4, 3],
              pointers: [{ name: "smallest", index: 2, tone: "mint" }],
              caption: "largest first, smallest last",
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "10" },
                { name: "largest", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Check the smallest: 3 × 3 = 9",
          body:
            "If we capped everything at 3, all three elements would contribute at most 3: `3 × 3 = 9 <= 10`.\n\nFor any cap `v >= 3` this element contributes exactly 3 - it is already saturated. It can never push us past the target, so it is safe to drop it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 3],
              states: { 2: "compare" },
              pointers: [{ name: "smallest", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "smallest × count", left: "3", op: "×", right: "3", result: "9", verdict: "too-small", verdictText: "9 <= target 10 → drop it" },
          ],
        },
        {
          title: "Drop 3 and aim the rest at 7",
          body:
            "Remove the 3 and subtract its fixed contribution: `target = 10 - 3 = 7`. The remaining problem is to make `[9, 4]` sum as close to 7 as possible.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "arr after pop", values: [9, 4] },
            { kind: "calc", label: "target shrinks", left: "10", op: "-", right: "3", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "3", state: "muted" },
                { name: "target", value: "7", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Next smallest: 4 × 2 = 8",
          body:
            "Now the smallest is 4 with 2 elements left: `4 × 2 = 8 > 7`. Capping at 4 already overshoots, so 4 is **not** saturated - stop dropping.\n\nThe best cap is somewhere at or below 4.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4],
              states: { 1: "compare" },
              pointers: [{ name: "smallest", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "4", op: "×", right: "2", result: "8", verdict: "too-big", verdictText: "8 > target 7 → stop" },
          ],
        },
        {
          title: "Ideal cap: x = (7 - 1) // 2 = 3",
          body:
            "With `k = 2` elements left, any cap `v` at or below the smallest (4) makes both elements saturate: the sum is `2v`. We want `2v ≈ 7`, i.e. `v ≈ 3.5`.\n\n`x = (target - 1) // k` is `ceil(7/2) - 1 = 3`: the candidate just below, so `x + 1 = 4` is the candidate just above. When the target divides exactly, `x + 1` hits it perfectly.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "one below the ideal", left: "(7 - 1)", op: "//", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "x", value: "3", state: "new" },
                { name: "x + 1", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Compare 3 and 4 → tie",
          body:
            "In the reduced problem: `3 × 2 = 6` and `4 × 2 = 8`, both 1 away from 7. Add back the dropped 3 and the real totals are 9 and 11 - both 1 away from 10.\n\n`target - x·k = 1 <= (x+1)·k - target = 1`, so `x = 3` wins the tie.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "distance(x) vs distance(x+1)", left: "7 - 3×2", op: "<=", right: "4×2 - 7", result: "1 <= 1 → True", verdict: "match", verdictText: "tie → keep the smaller" },
            {
              kind: "vars",
              label: "real totals (add the dropped 3)",
              items: [
                { name: "v = 3", value: "6 + 3 = 9" },
                { name: "v = 4", value: "8 + 3 = 11" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Sorting dominates the cost; the shrink loop and the final rounding are linear. This is the expected interview solution.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "|total(v) - 10|",
              values: [10, 7, 4, 1, 1, 2, 3, 4, 5, 6],
              states: { 3: "found", 4: "compare" },
              pointers: [{ name: "returned", index: 3 }],
              caption: "v = 0..9",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n log n) time" },
          ],
        },
      ],
    },
  ],
};
