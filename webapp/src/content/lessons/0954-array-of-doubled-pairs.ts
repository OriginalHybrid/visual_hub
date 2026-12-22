import type { Lesson } from "../../lib/types";

export const arrayOfDoubledPairs: Lesson = {
  question: 954,
  statement:
    "Given an integer array `arr` of even length, return `true` if it can be reordered so that `arr[2*i+1] = 2 * arr[2*i]` for every `i`. In other words: can all numbers be split into pairs where one is exactly double the other?",
  example: {
    input: "arr = [4, -2, 2, -4]",
    output: "true",
    explanation: "Reorder as [-2, -4, 2, 4]: -2 · 2 = -4 and 2 · 2 = 4.",
  },
  tags: ["Array", "Hash Table", "Greedy", "Sorting"],
  approaches: [
    {
      id: "try-both-partners",
      name: "Try both partners",
      tagline:
        "Take the first number, try pairing it with its double or its half, and undo when a branch gets stuck.",
      time: "O(2ⁿ) worst case",
      space: "O(n)",
      pseudocode: [
        "def can_reorder(arr):",
        "    if arr is empty: return True",
        "    x, rest = arr[0], arr[1:]",
        "    partners = [2*x] + ([x//2] if x is even else [])",
        "    for partner in partners:",
        "        if partner in rest:",
        "            rest.remove(partner)",
        "            if can_reorder(rest): return True",
        "            rest.append(partner)      # undo, try the other",
        "    return False",
      ],
      code: `def can_reorder(arr):
    if not arr:
        return True
    x, rest = arr[0], arr[1:]
    partners = [2 * x] + ([x // 2] if x % 2 == 0 else [])
    for partner in partners:
        if partner in rest:
            rest.remove(partner)
            if can_reorder(rest):
                return True
            rest.append(partner)
    return False`,
      steps: [
        {
          title: "x = 4: double or half?",
          body:
            "The first number is `arr[0] = 4`. If it belongs to a pair, its partner is either `2 * x = 8` or `x // 2 = 2` - the half only makes sense when x is even.\n\nBoth candidates are computed first. Nothing is searched or removed yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, -2, 2, -4],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", label: "double", left: "2", op: "×", right: "4", result: "8" },
            { kind: "calc", label: "half", left: "4", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "Is 8 in the rest?",
          body:
            "The remaining numbers are `[-2, 2, -4]`. Scan them for 8 - no cell matches, so the double is not an option here.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, -2, 2, -4],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "rest", value: "[-2, 2, -4]" },
                { name: "8 in rest?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "2 is there → pair (4, 2)",
          body:
            "The second candidate, 2, sits at index 2. Remove it and recurse on `[-2, -4]`: the call on line 9 starts with a shorter list.\n\nThe pair is valid because `4 = 2 * 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, -2, 2, -4],
              states: { 0: "found", 2: "found", 1: "muted", 3: "muted" },
              connectors: [{ from: 0, to: 2, label: "4 = 2 · 2", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "rest after remove", value: "[-2, -4]" },
                { name: "recurse", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = -2: partners -4 and -1",
          body:
            "In the recursive call the first value is -2. Compute both candidates: `2 * (-2) = -4` and `(-2) // 2 = -1`.\n\nSame pattern: compute, then search.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr (same array, next call)",
              values: [4, -2, 2, -4],
              states: { 0: "visited", 2: "visited", 1: "active", 3: "muted" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", label: "double", left: "2", op: "×", right: "-2", result: "-4" },
            { kind: "calc", label: "half", left: "-2", op: "//", right: "2", result: "-1" },
          ],
        },
        {
          title: "-4 is there → pair (-2, -4)",
          body:
            "`-4` appears at index 3, so remove it. The candidate `-1` is never tested - the first partner already worked, so the call returns True up the chain.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, -2, 2, -4],
              states: { 1: "found", 3: "found", 0: "visited", 2: "visited" },
              connectors: [{ from: 1, to: 3, label: "-4 = 2 · (-2)", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "rest after remove", value: "[]" },
                { name: "-1 tested?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Empty list → True",
          body:
            "The next call receives `[]` and hits the base case: every number found a partner, so the answer is True.\n\nOn a failing branch the code would append the partner back and try the other candidate - that is the backtracking part.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "[-2, -4, 2, 4] is a valid reorder" },
          ],
        },
      ],
    },
    {
      id: "sort-scan",
      name: "Sort by |x| + scan",
      tagline:
        "Sort by absolute value so a partner always sits to the right, then linearly scan for the double of each unused number.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "arr = sorted by absolute value",
        "used = all False",
        "for i, x in enumerate(arr):",
        "    if used[i]: continue",
        "    scan j > i for the first unused arr[j] == 2*x",
        "    if none: return False",
        "    used[i] = used[j] = True",
        "return True",
      ],
      code: `def can_reorder(arr):
    arr = sorted(arr, key=abs)
    used = [False] * len(arr)
    for i, x in enumerate(arr):
        if used[i]:
            continue
        j = i + 1
        while j < len(arr) and (used[j] or arr[j] != 2 * x):
            j += 1
        if j == len(arr):
            return False
        used[i] = used[j] = True
    return True`,
      steps: [
        {
          title: "Sort by absolute value",
          body:
            "If x pairs with 2x, the double always has the larger absolute value (except 0). So in absolute-value order, x's partner is always to its right.\n\nThe example becomes `[-2, 2, -4, 4]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr sorted by |x|",
              values: [-2, 2, -4, 4],
              caption: "original order was [4, -2, 2, -4]",
            },
            { kind: "vars", items: [{ name: "used", value: "[F, F, F, F]" }] },
          ],
        },
        {
          title: "i = 0, x = -2 → need -4",
          body:
            "Take the first unused number, -2. Its only possible partner is exactly `2 * x`, so compute `2 * (-2) = -4` before scanning.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr sorted by |x|",
              values: [-2, 2, -4, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "partner = 2 * x", left: "2", op: "×", right: "-2", result: "-4" },
          ],
        },
        {
          title: "Scan right: 2 is not -4, -4 is",
          body:
            "`j` starts at 1. `arr[1] = 2` is unused but not -4, so j moves to 2. `arr[2] = -4` matches - stop.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr sorted by |x|",
              values: [-2, 2, -4, 4],
              states: { 0: "active", 1: "muted", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "arr[1] = 2", value: "≠ -4" },
                { name: "arr[2] = -4", value: "= -4 ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Mark both used",
          body: "`used[0] = used[2] = True`. This pair is settled and will never be scanned again.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr sorted by |x|",
              values: [-2, 2, -4, 4],
              states: { 0: "found", 2: "found", 1: "muted", 3: "muted" },
              connectors: [{ from: 0, to: 2, label: "pair", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "used", value: "[T, F, T, F]" }] },
          ],
        },
        {
          title: "i = 1, x = 2 → need 4",
          body:
            "The next unused number is 2 at index 1, so compute `2 * 2 = 4` and scan from j = 2.\n\n`arr[2]` is used, so the `used[j]` part of the while condition skips it; j = 3 holds 4.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr sorted by |x|",
              values: [-2, 2, -4, 4],
              states: { 0: "found", 1: "active", 2: "found", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "partner = 2 * x", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "j = 2", value: "used → skip" },
                { name: "arr[3] = 4", value: "= 4 ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All paired → True",
          body:
            "Mark `used[1] = used[3] = True`. Every index is used, so the array splits into doubled pairs and the function returns True.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr sorted by |x|",
              values: [-2, 2, -4, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sorted-count",
      name: "Sorted count",
      tagline:
        "Count the values, then process them from smallest absolute value: each x must have a 2x available, and pairs consume counts.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "count = frequencies of every value in arr",
        "for x in the keys sorted by absolute value:",
        "    if count[x] > count[2*x]: return False",
        "    count[2*x] -= count[x]        # pair every x with a 2x",
        "return True",
      ],
      code: `from collections import Counter

def can_reorder(arr):
    count = Counter(arr)
    for x in sorted(count, key=abs):
        if count[x] > count[2 * x]:
            return False
        count[2 * x] -= count[x]
    return True`,
      steps: [
        {
          title: "Count every value",
          body:
            "Instead of matching elements one by one, count how many copies of each value exist. In `[4, -2, 2, -4]` every value appears once.\n\nThe loop visits the keys in absolute-value order: `[-2, 2, 4, -4]` (ties keep insertion order).",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "count (in loop order)",
              entries: [
                { key: "-2", value: "1" },
                { key: "2", value: "1" },
                { key: "4", value: "1" },
                { key: "-4", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "keys sorted by |x|", value: "[-2, 2, 4, -4]" }] },
          ],
        },
        {
          title: "x = -2: 1 vs 1",
          body:
            "Smallest by absolute value is -2. Each -2 needs a -4, so compare the counts: `count[-2] = 1` and `count[-4] = 1`.\n\n`1 > 1` is False - there are enough -4s. If there were more -2s than -4s, the extra -2s could never be paired and we would return False.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "-2", value: "1", state: "active" },
                { key: "-4", value: "1", state: "active" },
                { key: "2", value: "1" },
                { key: "4", value: "1" },
              ],
            },
            { kind: "calc", label: "count[x] > count[2*x]", left: "1", op: ">", right: "1", result: "False" },
          ],
        },
        {
          title: "Pair them: count[-4] 1 → 0",
          body:
            "Reserve one -4 for the -2: `count[-4] -= count[-2]` leaves 0. Every -2 is now matched, and every -4 is spoken for.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "-2", value: "1", state: "muted" },
                { key: "-4", value: "0", state: "found" },
                { key: "2", value: "1" },
                { key: "4", value: "1" },
              ],
            },
            { kind: "calc", label: "count[-4] -= count[-2]", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "x = 2: 1 vs 1",
          body:
            "Next key is 2. Its double is 4, and `count[2] = 1`, `count[4] = 1` - again not greater, so a pair exists.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "-2", value: "1", state: "muted" },
                { key: "-4", value: "0", state: "found" },
                { key: "2", value: "1", state: "active" },
                { key: "4", value: "1", state: "active" },
              ],
            },
            { kind: "calc", label: "count[x] > count[2*x]", left: "1", op: ">", right: "1", result: "False" },
          ],
        },
        {
          title: "Pair them: count[4] 1 → 0",
          body: "`count[4] -= count[2]` leaves 0. Both the 2s and the 4s are matched.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "-2", value: "1", state: "muted" },
                { key: "-4", value: "0" },
                { key: "2", value: "1", state: "muted" },
                { key: "4", value: "0", state: "found" },
              ],
            },
            { kind: "calc", label: "count[4] -= count[2]", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "A failing input: [1, 2, 4, 16, 8, 4]",
          body:
            "Counts are `1:1, 2:1, 4:2, 8:1, 16:1`. First 1 pairs with 2 (count[2] → 0), then x = 2 has nothing left. At x = 4: `count[4] = 2 > count[8] = 1` is True → return False.\n\nOne 8 can absorb one 4; the second 4 would need an 8 that does not exist.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "0", state: "muted" },
                { key: "4", value: "2", state: "active" },
                { key: "8", value: "1", state: "active" },
                { key: "16", value: "1" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdict: "too-big",
              verdictText: "not enough 8s → return False",
            },
          ],
        },
        {
          title: "Return True for the example",
          body:
            "Back to `[4, -2, 2, -4]`: the remaining keys -4 and 4 now have count 0, so `0 > 0` is False twice and the loop ends - return True.\n\nSorting is O(n log n); every key is visited once with O(1) Counter work.",
          pseudoLine: 5,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "[2, 1, 2, 1] is true, not false",
            text: "It looks unordered, but [1, 2, 1, 2] pairs 1→2 twice. A genuinely false case is [1, 2, 4, 16, 8, 4] above.",
          },
          visual: [
            {
              kind: "hash",
              label: "count (end)",
              entries: [
                { key: "-2", value: "1", state: "muted" },
                { key: "2", value: "1", state: "muted" },
                { key: "4", value: "0" },
                { key: "-4", value: "0" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
