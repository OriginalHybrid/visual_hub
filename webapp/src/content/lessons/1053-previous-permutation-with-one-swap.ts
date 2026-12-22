import type { Lesson } from "../../lib/types";

export const previousPermutationWithOneSwap: Lesson = {
  question: 1053,
  statement:
    "Given an array of positive integers `arr`, return the lexicographically largest permutation that is smaller than `arr` and can be made with exactly one swap of two elements. If no such permutation exists, return `arr` unchanged.",
  example: {
    input: "arr = [3,2,1]",
    output: "[3,1,2]",
    explanation: "The one-swap results are [2,3,1], [1,2,3] and [3,1,2] - the largest one below [3,2,1] is [3,1,2].",
  },
  tags: ["Array", "Greedy", "Two Pointers"],
  approaches: [
    {
      id: "try-every-swap",
      name: "Brute force",
      tagline: "Try every pair, keep the largest result that is still smaller than the original.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "best = None",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        swap arr[i], arr[j]",
        "        if arr < original and (best is None or arr > best):",
        "            best = arr[:]",
        "        swap back",
        "return best if best is not None else original",
      ],
      code: `def prev_perm_opt1(arr):
    n = len(arr)
    original = arr[:]
    best = None
    for i in range(n):
        for j in range(i + 1, n):
            arr[i], arr[j] = arr[j], arr[i]
            if arr < original and (best is None or arr > best):
                best = arr[:]
            arr[i], arr[j] = arr[j], arr[i]
    return best if best is not None else original`,
      steps: [
        {
          title: "Three swaps to try",
          body:
            "With `n = 3` there are 3 unordered pairs. For each swap we ask two questions: is the result **smaller** than the original, and is it **larger** than the best candidate so far?\n\n`best` starts as `None` - no smaller permutation has been seen yet.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "arr", values: [3, 2, 1] },
            {
              kind: "vars",
              items: [
                { name: "pairs", value: "3" },
                { name: "best", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Swap 0 and 1 → [2, 3, 1]",
          body:
            "Exchange the first two cells, then compare the result with the original `[3, 2, 1]`. Python compares lists element by element, like words in a dictionary.\n\nFirst elements: 2 < 3, so `[2, 3, 1] < [3, 2, 1]` is already decided.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "arr after swap", values: [2, 3, 1], states: { 0: "compare", 1: "compare" } },
            {
              kind: "calc",
              label: "arr < original",
              left: "[2,3,1]",
              op: "<",
              right: "[3,2,1]",
              result: "True",
              verdict: "match",
              verdictText: "smaller - a candidate",
            },
          ],
        },
        {
          title: "best was None → keep [2, 3, 1]",
          body: "The first valid candidate always wins because there is nothing to compare it with: `best = [2, 3, 1]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "best", values: [2, 3, 1], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "best", value: "[2, 3, 1]", state: "found" }] },
          ],
        },
        {
          title: "Swap 0 and 2 → [1, 2, 3]",
          body:
            "Swap back to `[3, 2, 1]` first, then exchange cells 0 and 2. `[1, 2, 3]` is smaller than the original (1 < 3) - but the second test compares it with the current best.\n\n`[1, 2, 3] > [2, 3, 1]`? First elements: 1 < 2, so no.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "arr after swap", values: [1, 2, 3], states: { 0: "compare", 2: "compare" } },
            { kind: "calc", label: "arr < original", left: "[1,2,3]", op: "<", right: "[3,2,1]", result: "True" },
            {
              kind: "calc",
              label: "arr > best",
              left: "[1,2,3]",
              op: ">",
              right: "[2,3,1]",
              result: "False",
              verdict: "too-small",
              verdictText: "not better than best",
            },
          ],
        },
        {
          title: "Keep best = [2, 3, 1]",
          body: "The second test failed, so line 9 is skipped and `best` stays `[2, 3, 1]`. The swap is undone and the loop continues.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "best (unchanged)", values: [2, 3, 1], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "best", value: "[2, 3, 1]" }] },
          ],
        },
        {
          title: "Swap 1 and 2 → [3, 1, 2]",
          body:
            "The last pair. `[3, 1, 2]` is smaller than `[3, 2, 1]` (3 = 3, then 1 < 2) and larger than `[2, 3, 1]` (3 > 2).\n\nBoth comparisons are true at once.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "arr after swap", values: [3, 1, 2], states: { 1: "compare", 2: "compare" } },
            { kind: "calc", label: "arr < original", left: "[3,1,2]", op: "<", right: "[3,2,1]", result: "True" },
            {
              kind: "calc",
              label: "arr > best",
              left: "[3,1,2]",
              op: ">",
              right: "[2,3,1]",
              result: "True",
              verdict: "match",
              verdictText: "larger candidate found",
            },
          ],
        },
        {
          title: "best = [3, 1, 2]",
          body: "Both conditions hold, so the candidate replaces the old best.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "best", values: [3, 1, 2], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "best", value: "[3, 1, 2]", state: "found" }] },
          ],
        },
        {
          title: "Return [3, 1, 2]",
          body:
            "All 3 pairs are exhausted, so `best` is returned. If no swap had produced a smaller array (for example `[1, 1, 1]`), `best` would still be `None` and the original would come back unchanged.",
          pseudoLine: 8,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "The cost",
            text: "n² swaps, each compared in O(n): O(n³) overall. For n = 1000 that is a billion element comparisons.",
          },
          visual: [{ kind: "answer", label: "return", value: "[3, 1, 2]", sub: "the largest one-swap result below [3, 2, 1]" }],
        },
      ],
    },
    {
      id: "descent-and-candidates",
      name: "Rightmost descent + candidates",
      tagline: "Find where the array first drops, then swap with the largest value below it.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "i = n - 2",
        "while i >= 0 and arr[i] <= arr[i + 1]:",
        "    i -= 1",
        "if i < 0: return arr",
        "smaller = [v for v in arr[i + 1:] if v < arr[i]]",
        "target = max(smaller)",
        "j = arr.index(target, i + 1)",
        "swap arr[i], arr[j]",
        "return arr",
      ],
      code: `def prev_perm_opt1(arr):
    n = len(arr)
    i = n - 2
    while i >= 0 and arr[i] <= arr[i + 1]:
        i -= 1
    if i < 0:
        return arr
    smaller = [v for v in arr[i + 1:] if v < arr[i]]
    target = max(smaller)
    j = arr.index(target, i + 1)
    arr[i], arr[j] = arr[j], arr[i]
    return arr`,
      steps: [
        {
          title: "Scan from the right for a descent",
          body:
            "To make the array smaller with one swap, some position must decrease. The **rightmost** such position changes the array the least, so start at `i = n - 2` and walk left while `arr[i] <= arr[i + 1]`.\n\nHere `i = 1` and `2 <= 1` is false - stop immediately with `i = 1`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 1],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "arr[i] <= arr[i+1]", left: "2", op: "<=", right: "1", result: "False" },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "Collect values smaller than arr[i]",
          body:
            "The swap partner must be smaller than `arr[i] = 2`, otherwise the array would grow. Look only at the suffix `[1]` and filter: `smaller = [1]`.\n\nThe calc shows the filter test for the one suffix value.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 1],
              states: { 1: "active", 2: "compare" },
              window: { from: 2, to: 2 },
            },
            { kind: "calc", label: "1 < arr[i]", left: "1", op: "<", right: "2", result: "True", verdict: "match", verdictText: "keep it" },
            {
              kind: "vars",
              items: [
                { name: "suffix", value: "[1]" },
                { name: "smaller", value: "[1]" },
              ],
            },
          ],
        },
        {
          title: "The largest candidate is 1",
          body:
            "Among the candidates pick the **largest**: swapping 2 with the biggest smaller value loses as little as possible. `max([1]) = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "smaller", value: "[1]" },
                { name: "target", value: "1", state: "found" },
              ],
            },
            { kind: "array", label: "arr", values: [3, 2, 1], states: { 1: "active", 2: "found" } },
          ],
        },
        {
          title: "Leftmost occurrence: j = 2",
          body:
            "`arr.index(1, 2)` searches from position 2 and finds 1 at index 2. When the target appears several times we must take the **leftmost** copy - the duplicate example below shows why.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 1],
              states: { 2: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Swap i and j → [3, 1, 2]",
          body: "Exchange 2 and 1. The prefix `[3, 1]` is now smaller than `[3, 2]`, and the suffix holds the largest possible remainder.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "array", label: "arr", values: [3, 1, 2], states: { 1: "found", 2: "found" }, caption: "2 ↔ 1" },
            { kind: "vars", items: [{ name: "arr", value: "[3, 1, 2]" }] },
          ],
        },
        {
          title: "Duplicates: [3, 1, 1, 3]",
          body:
            "Here `i = 0` (3 > 1) and the suffix is `[1, 1, 3]`. Both 1s are candidates, the target is 1, and `arr.index(1, 1)` returns the **leftmost** index 1 - giving `[1, 3, 1, 3]`.\n\nSwapping with the second 1 (index 2) would give `[1, 1, 3, 3]`, which is smaller - not the answer. Always take the leftmost copy of the largest candidate.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 1, 1, 3],
              states: { 1: "found", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "wrong: swap with index 2",
              values: [1, 1, 3, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
              caption: "too small - lexicographically below [1, 3, 1, 3]",
            },
            { kind: "array", label: "right: [1, 3, 1, 3]", values: [1, 3, 1, 3], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Return [3, 1, 2]",
          body:
            "For the canonical input the array ends as `[3, 1, 2]`. If no descent exists (`i < 0`, e.g. `[1, 1, 1]`), the array is already the smallest permutation of its values and is returned untouched.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "[3, 1, 2]", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "in-place-right-scan",
      name: "In-place right scan",
      tagline: "The suffix is sorted, so scan it from the right: first smaller value wins, skip equal copies.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "left = n - 2",
        "while left >= 0 and arr[left] <= arr[left + 1]:",
        "    left -= 1",
        "if left < 0: return arr",
        "right = n - 1",
        "while arr[left] <= arr[right]:",
        "    right -= 1",
        "while arr[right - 1] == arr[right]:",
        "    right -= 1",
        "swap arr[left], arr[right]",
        "return arr",
      ],
      code: `def prev_perm_opt1(arr):
    n = len(arr)
    left = n - 2
    while left >= 0 and arr[left] <= arr[left + 1]:
        left -= 1
    if left < 0:
        return arr
    right = n - 1
    while arr[left] <= arr[right]:
        right -= 1
    while arr[right - 1] == arr[right]:
        right -= 1
    arr[left], arr[right] = arr[right], arr[left]
    return arr`,
      steps: [
        {
          title: "Find the rightmost descent",
          body:
            "Same scan as before: `left` starts at `n - 2 = 1` and walks left while `arr[left] <= arr[left + 1]`. Here `2 <= 1` is false, so it stops at once.\n\nEverything right of `left` is non-decreasing - that is the fact the next steps exploit.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 1],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "left", index: 1 }],
            },
            { kind: "calc", left: "2", op: "<=", right: "1", result: "False" },
          ],
        },
        {
          title: "Scan right to left for a smaller value",
          body:
            "Because the suffix is non-decreasing, the first value from the right that is below `arr[left] = 2` is automatically the largest one - no candidate list needed.\n\nStart `right = n - 1 = 2`: is `2 <= 1`? No, so `right` stays at 2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 1],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "<=", right: "1", result: "False" },
            { kind: "vars", items: [{ name: "right", value: "2" }] },
          ],
        },
        {
          title: "Skip equal copies: 2 == 1?",
          body:
            "If `arr[right - 1] == arr[right]`, move `right` left so the swap uses the first (leftmost) copy of the value. Here 2 == 1 is false and nothing moves.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 1],
              states: { 1: "compare", 2: "compare" },
              pointers: [
                { name: "right-1", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "Swap left and right",
          body: "Exchange the two cells: `[3, 2, 1]` becomes `[3, 1, 2]`. One swap, and the prefix `[3, 1]` is the largest prefix below `[3, 2]`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "array", label: "arr", values: [3, 1, 2], states: { 1: "found", 2: "found" }, caption: "2 ↔ 1" },
            { kind: "vars", items: [{ name: "arr", value: "[3, 1, 2]" }] },
          ],
        },
        {
          title: "Duplicates: [3, 1, 1, 3]",
          body:
            "`left` walks to 0 (3 > 1). `right` starts at 3: `3 <= 3` is true → right = 2; `3 <= 1` is false → stop. Then `arr[1] == arr[2]` (1 == 1) → right = 1.\n\nSwap 0 and 1 → `[1, 3, 1, 3]`. The second while loop is exactly what prevents the smaller `[1, 1, 3, 3]`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 1, 1, 3],
              states: { 0: "active", 1: "found", 2: "out", 3: "visited" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "array", label: "result", values: [1, 3, 1, 3], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "No descent: [1, 1, 1]",
          body:
            "If `left` falls off the array, `arr` is non-decreasing - already the smallest permutation of its values. No one-swap result can be smaller, so it is returned unchanged.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "arr", values: [1, 1, 1], states: { 0: "muted", 1: "muted", 2: "muted" } },
            { kind: "answer", label: "return unchanged", value: "[1, 1, 1]" },
          ],
        },
        {
          title: "Return [3, 1, 2]",
          body:
            "Two right-to-left scans, no extra memory: O(n) time and O(1) space - the optimal solution. Note how the sorted suffix turned the search for the swap partner into a single scan.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "[3, 1, 2]", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
