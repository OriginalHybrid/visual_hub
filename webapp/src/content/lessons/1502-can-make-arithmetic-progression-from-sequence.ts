import type { Lesson } from "../../lib/types";

export const canMakeArithmeticProgressionFromSequence: Lesson = {
  question: 1502,
  statement:
    "A sequence is an arithmetic progression if the difference between any two consecutive elements is the same. Given `arr`, return `true` if its elements can be rearranged into an arithmetic progression, otherwise return `false`.",
  example: {
    input: "arr = [3, 5, 1]",
    output: "true",
    explanation: "Reorder as [1, 3, 5]: the gaps are 3 − 1 = 2 and 5 − 3 = 2.",
  },
  tags: ["Array", "Sorting", "Math"],
  approaches: [
    {
      id: "sort-and-check",
      name: "Sort and check gaps",
      tagline: "Sort the values, then every neighbour pair must show the same gap.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "sort arr",
        "d = arr[1] - arr[0]",
        "for i from 2 to n-1:",
        "    if arr[i] - arr[i-1] != d:",
        "        return False",
        "return True",
      ],
      code: `def can_make_ap(arr):
    arr.sort()
    d = arr[1] - arr[0]
    for i in range(2, len(arr)):
        if arr[i] - arr[i - 1] != d:
            return False
    return True`,
      steps: [
        {
          title: "Sort to line the values up",
          body:
            "An arithmetic progression has a fixed gap, so order matters: after sorting, consecutive elements are exactly the neighbours in the final progression.\n\n`[3, 5, 1]` becomes `[1, 3, 5]`. From here on, every adjacent gap must be equal.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              caption: "sorted from [3, 5, 1]",
            },
          ],
        },
        {
          title: "The first gap fixes d",
          body:
            "Compute the reference gap from the first pair: `d = arr[1] - arr[0] = 3 - 1 = 2`.\n\nEvery remaining gap is compared against this one number.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "3 − 1", tone: "amber" }],
            },
            { kind: "calc", label: "d = arr[1] - arr[0]", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "i = 2 · next gap: 5 − 3",
          body:
            "Move to the next pair and just compute it: `arr[2] - arr[1] = 5 - 3 = 2`.\n\nNothing is decided yet - first the subtraction.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 1: "visited", 2: "compare" },
              connectors: [{ from: 1, to: 2, label: "5 − 3", tone: "amber" }],
            },
            { kind: "calc", left: "5", op: "−", right: "3", result: "2" },
          ],
        },
        {
          title: "2 equals d → no early exit",
          body:
            "The computed gap matches `d = 2`, so the `return False` branch is skipped and `i` advances to 3.\n\nThe loop range ends there, so every gap has passed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "found", 1: "visited", 2: "visited" },
            },
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "3",
              result: "2",
              verdict: "match",
              verdictText: "equals d = 2",
            },
          ],
        },
        {
          title: "Every gap matched → True",
          body:
            "No pair ever disagreed with `d`, so `arr` can be rearranged into the progression `1, 3, 5`.\n\nReturn `True`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "every gap is 2" },
          ],
        },
      ],
    },
    {
      id: "set-and-slots",
      name: "Expected slots with a set",
      tagline: "The smallest and largest value pin down every slot; a set tells you which slots are filled.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "lo, hi = min(arr), max(arr)",
        "if (hi - lo) % (n - 1) != 0:",
        "    return False",
        "d = (hi - lo) // (n - 1)",
        "values = set(arr)",
        "for k from 0 to n-1:",
        "    if lo + k*d not in values:",
        "        return False",
        "return True",
      ],
      code: `def can_make_ap(arr):
    lo, hi, n = min(arr), max(arr), len(arr)
    if (hi - lo) % (n - 1):
        return False
    d = (hi - lo) // (n - 1)
    values = set(arr)
    return all(lo + k * d in values for k in range(n))`,
      steps: [
        {
          title: "The ends of the progression",
          body:
            "In any rearrangement the smallest value must be first and the largest last, so they pin down the whole progression.\n\n`lo = min(arr) = 1`, `hi = max(arr) = 5`, `n = 3`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 5, 1],
              states: { 0: "active", 2: "found" },
              pointers: [
                { name: "max", index: 0 },
                { name: "min", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1", state: "active" },
                { name: "hi", value: "5", state: "active" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "The span: 5 − 1 = 4",
          body:
            "The progression covers the distance from the smallest to the largest value in `n - 1 = 2` equal gaps.\n\nSpan = `hi - lo = 5 - 1 = 4`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "hi - lo", left: "5", op: "−", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "n − 1", value: "2" }] },
          ],
        },
        {
          title: "4 % 2 = 0 → the guard passes",
          body:
            "If the span does not divide evenly by `n - 1`, no integer gap exists and we can answer immediately. Here `4 % 2 = 0`, so the early `return False` is skipped.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "divides evenly - no early return",
            },
          ],
        },
        {
          title: "The gap is d = 4 // 2 = 2",
          body:
            "Divide the span by the number of gaps: `d = 4 // 2 = 2`.\n\nSo the only progression that could fit is `1, 3, 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "d = (hi - lo) // (n - 1)", left: "4", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "Put the values in a set",
          body:
            "`values = {1, 3, 5}`. A set answers \"is this value present?\" in O(1) average time - exactly the question we are about to ask `n` times.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "values",
              entries: [
                { key: "1", value: "✓" },
                { key: "3", value: "✓" },
                { key: "5", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "k = 0 · need 1 + 0×2 = 1",
          body:
            "Walk the expected slots from the bottom: `lo + k*d`. For `k = 0`: `1 + 0 = 1`.\n\nLook it up in the set - it is there.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
            {
              kind: "hash",
              label: "values",
              entries: [
                { key: "1", value: "✓", state: "found" },
                { key: "3", value: "✓" },
                { key: "5", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "k = 1 · need 1 + 1×2 = 3",
          body: "Next slot: `1 + 2 = 3`. Present again - no miss so far.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "hash",
              label: "values",
              entries: [
                { key: "1", value: "✓", state: "found" },
                { key: "3", value: "✓", state: "found" },
                { key: "5", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "k = 2 · need 1 + 2×2 = 5",
          body:
            "Last slot: `1 + 4 = 5`. Present too - every slot is covered.\n\nAnd since `arr` has exactly `n` values, the set cannot hide anything extra: it has `n` distinct members, one per slot.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "4", result: "5" },
            {
              kind: "hash",
              label: "values",
              entries: [
                { key: "1", value: "✓", state: "found" },
                { key: "3", value: "✓", state: "found" },
                { key: "5", value: "✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All slots covered → True",
          body:
            "`all(...)` saw no miss, so return `True`: `[3, 5, 1]` is exactly the progression `1, 3, 5` in disguise.\n\nOne pass to build the set, one pass to check the slots - linear time.",
          pseudoLine: 9,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "The guard earns its keep",
            text: "For arr = [1, 2, 4] the span is 3 and n - 1 = 2: 3 % 2 = 1, so we return False immediately without touching the set.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "place-in-place",
      name: "Place values in place",
      tagline: "Every value knows its home index, so walk the array and swap each value home - no sorting, no set.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "lo, n = min(arr), len(arr)",
        "d = (max(arr) - lo) // (n - 1)",
        "if d == 0:",
        "    return True",
        "i = 0",
        "while i < n:",
        "    if arr[i] == lo + i*d:",
        "        i += 1",
        "    else:",
        "        j, r = divmod(arr[i] - lo, d)",
        "        if r or j >= n or arr[i] == arr[j]:",
        "            return False",
        "        swap arr[i], arr[j]",
        "return True",
      ],
      code: `def can_make_ap(arr):
    lo, n = min(arr), len(arr)
    d = (max(arr) - lo) // (n - 1)
    if d == 0:
        return True
    i = 0
    while i < n:
        if arr[i] == lo + i * d:
            i += 1
        else:
            j, r = divmod(arr[i] - lo, d)
            if r or j >= n or arr[i] == arr[j]:
                return False
            arr[i], arr[j] = arr[j], arr[i]
    return True`,
      steps: [
        {
          title: "Anchor on the minimum",
          body:
            "If a progression exists it must be `lo, lo+d, ..., lo+(n-1)d` with `lo = min(arr)`. So each value has a home index: `(value - lo) // d`.\n\nHere `lo = 1` and `n = 3`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 5, 1],
              states: { 2: "found" },
              pointers: [{ name: "min", index: 2, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1", state: "active" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "The span: 5 − 1 = 4",
          body: "From the minimum to the maximum there are `n - 1 = 2` gaps, so first measure the span: `max(arr) - lo = 5 - 1 = 4`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 5, 1],
              states: { 0: "active", 2: "found" },
              connectors: [{ from: 0, to: 2, label: "5 − 1", tone: "amber" }],
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
          ],
        },
        {
          title: "d = 4 // 2 = 2",
          body:
            "Divide the span into equal gaps: `d = 4 // 2 = 2`.\n\n`d` is not zero, so the `if d == 0: return True` shortcut (all values identical) is skipped.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "Why d == 0 is special",
            text: "If the minimum equals the maximum, every element is the same number - that is trivially a progression, and dividing by d would crash.",
          },
          visual: [
            { kind: "calc", label: "d = (max - lo) // (n - 1)", left: "4", op: "//", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "d", value: "2", state: "active" }] },
          ],
        },
        {
          title: "i = 0 · arr[0] = 3, expected 1",
          body:
            "Index 0 should hold `lo + 0*d = 1`, but `arr[0] = 3`. Compute the expected value first, then compare.\n\nA mismatch means 3 is a squatter - it must move to its own home.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 5, 1],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "expected = lo + i*d", left: "1", op: "+", right: "0", result: "1" },
          ],
        },
        {
          title: "j, r = divmod(3 − 1, 2) = (1, 0)",
          body:
            "Where does 3 belong? `(3 - 1) // 2 = 1` with remainder `0`, so its home is index 1 and it lands exactly on a slot.\n\n`r == 0` means no rounding error - the guard is happy so far.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "arr[i] − lo", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "j", value: "1", state: "active" },
                { name: "r", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Swap 3 and 5 → [5, 3, 1]",
          body:
            "The guard `r or j >= n or arr[i] == arr[j]` is false (r = 0, j = 1 < 3, 3 ≠ 5), so swap `arr[0]` with `arr[1]`.\n\n`i` does not move: index 0 now holds 5 and must be checked again.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 3, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "swap", tone: "mint" }],
            },
          ],
        },
        {
          title: "Still i = 0 · 5 ≠ 1 again",
          body:
            "Index 0 should hold 1, but now it holds 5. Compare again - `i` has not advanced.\n\nThe same rescue repeats until index 0 is correct.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 3, 1],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "arr[0]", value: "5", state: "active" },
                { name: "expected", value: "1" },
              ],
            },
          ],
        },
        {
          title: "j, r = divmod(5 − 1, 2) = (2, 0)",
          body:
            "Compute the home of 5: `(5 - 1) // 2 = 2`, remainder 0. Index 2 holds 1, and 5 ≠ 1, so the guard lets the swap happen.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "arr[i] − lo", left: "5", op: "−", right: "1", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "j", value: "2", state: "active" },
                { name: "r", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Swap 5 and 1 → [1, 3, 5]",
          body:
            "`arr[0], arr[2] = arr[2], arr[0]` puts 1 at index 0 and 5 at index 2.\n\nEvery value now sits on its home slot.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "found", 1: "visited", 2: "found" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 2, label: "swap", tone: "mint" }],
            },
          ],
        },
        {
          title: "i walks 0 → 1 → 2 → 3: True",
          body:
            "Now each check succeeds: `1 == 1 + 0×2`, `3 == 1 + 1×2`, `5 == 1 + 2×2`, so `i` reaches 3 and the loop ends.\n\nEvery value was moved home with at most one swap - O(n) time, O(1) extra space.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
